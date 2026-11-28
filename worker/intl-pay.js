// Card checkout for buyers outside Trinidad and Tobago, through a merchant of record (Polar). The bank-deposit flow is unchanged.
// How it fits: createCheckout() makes an order in the same `orders` table and returns a Polar checkout URL. Polar takes the card, handles
// sales tax and VAT as seller of record, and calls our webhook. The webhook marks the order paid, and the buyer's existing claim flow
// (/api/pay/claim) hands over the access code. Nothing here sees a card number.
//
// Secrets (either as Cloudflare environment variables or inside SECRETS.polar):
//   POLAR_TOKEN           an Organization Access Token with the checkouts:write scope
//   POLAR_WEBHOOK_SECRET  the signing secret shown when you create the webhook endpoint in Polar
//   POLAR_PRODUCTS        JSON {"<course id>": "<Polar product UUID>"}, one product per course, priced in USD
//   POLAR_SERVER          "production" (default) or "sandbox"
// Webhook URL to register in Polar: https://meeting-mind.com/api/pay/intl/webhook   events: order.paid, order.refunded
//
// Status of the facts this relies on (docs/platform/research/RESEARCH-LEDGER.md section 5): endpoint, fields and header names were read in
// Polar's docs; the exact path of the customer email in the webhook payload was not published, so the code only relies on metadata.order,
// which we set ourselves. Run one sandbox purchase before going live.

export const BASES = { production: 'https://api.polar.sh', sandbox: 'https://sandbox-api.polar.sh' };
const NAME = /^[^<>{}\\\u0000-\u001f]{2,60}$/u, EMAIL = /^[^\s@<>]{1,64}@[^\s@<>]{1,190}\.[^\s@<>]{2,}$/;
const hex = (u8) => [...u8].map((b) => b.toString(16).padStart(2, '0')).join('');
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
const bad = (m, s = 400) => json({ error: m }, s);

export function config(env) {
  const S = (env && env.SECRETS) || {}, P = S.polar || {};
  const token = env.POLAR_TOKEN || P.token, secret = env.POLAR_WEBHOOK_SECRET || P.webhookSecret;
  let products = env.POLAR_PRODUCTS || P.products;
  if (typeof products === 'string') { try { products = JSON.parse(products); } catch { products = null; } }
  if (!token || !secret || !products || typeof products !== 'object') return null;
  const server = env.POLAR_SERVER || P.server || 'production';
  return { token, secret, products, base: BASES[server] || BASES.production, server };
}
export const intlEnabled = (env) => Boolean(config(env));

const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS webhooks_seen (id TEXT PRIMARY KEY, at INTEGER NOT NULL)',
];
let ready = null;
const ensure = (db) => ready || (ready = db.batch(SCHEMA.map((s) => db.prepare(s))).catch((e) => { ready = null; throw e; }));

async function createCheckout(db, env, body, now, origin, OFFERS) {
  const c = config(env);
  if (!c) return bad('Card payment is not switched on yet. Please message us on WhatsApp.', 503);
  const offer = OFFERS[body.course], product = c.products[body.course];
  if (!offer || !product) return bad('This course is not on sale by card yet.', 404);
  const name = String(body.name || '').trim().replace(/\s+/g, ' '), email = String(body.email || '').trim();
  if (!NAME.test(name)) return bad('Enter your name (2 to 60 characters). It is printed on your lessons and certificate.');
  if (!EMAIL.test(email)) return bad('Enter a valid email address.');
  const id = hex(crypto.getRandomValues(new Uint8Array(16)));
  const ref = 'IC-' + [...crypto.getRandomValues(new Uint8Array(6))].map((b) => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');
  await db.prepare('INSERT INTO orders (id, ref, course, name, email, amount, status, created, note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(id, ref, body.course, name, email, offer.usd, 'awaiting', now, 'card').run();
  let res;
  try {
    res = await fetch(c.base + '/v1/checkouts/', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + c.token, 'content-type': 'application/json' },
      body: JSON.stringify({ products: [product], customer_email: email, customer_name: name, success_url: `${origin}${offer.welcome}?o=${id}&p=card`, metadata: { order: id, course: body.course, ref } }),
    });
  } catch { res = null; }
  if (!res || !res.ok) {
    await db.prepare("UPDATE orders SET status = 'failed', note = 'card: checkout not created' WHERE id = ?").bind(id).run();
    return bad('We could not open the card page. Please try again, or message us on WhatsApp.', 502);
  }
  const co = await res.json();
  if (!co || typeof co.url !== 'string' || !co.url.startsWith('https://')) return bad('We could not open the card page. Please try again, or message us on WhatsApp.', 502);
  await db.prepare('UPDATE orders SET note = ? WHERE id = ?').bind('card:' + String(co.id || '').slice(0, 64), id).run();
  return json({ id, ref, url: co.url });
}

const b64d = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), (ch) => ch.charCodeAt(0));
const same = (a, b) => a.length === b.length && [...a].reduce((x, ch, i) => x | (ch.charCodeAt(0) ^ b.charCodeAt(i)), 0) === 0;

// Standard Webhooks: HMAC-SHA256 over "<id>.<timestamp>.<raw body>", base64, header "v1,<sig> v1,<sig>". Polar changed how it derives the key
// on 2026-09-08, so both derivations are tried: the UTF-8 bytes of the whole secret, and the base64 part after "whsec_".
export async function verifySignature(secret, headers, raw, nowMs) {
  const id = headers.get('webhook-id'), ts = headers.get('webhook-timestamp'), sig = headers.get('webhook-signature');
  if (!id || !ts || !sig) return false;
  if (!/^\d{9,12}$/.test(ts) || Math.abs(nowMs / 1000 - Number(ts)) > 300) return false;
  const keys = [new TextEncoder().encode(secret)];
  try { if (secret.startsWith('whsec_')) keys.push(b64d(secret.slice(6))); } catch { /* ignore */ }
  const msg = new TextEncoder().encode(`${id}.${ts}.${raw}`), given = sig.split(' ').filter((p) => p.startsWith('v1,')).map((p) => p.slice(3));
  for (const k of keys) {
    const key = await crypto.subtle.importKey('raw', k, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const mac = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign('HMAC', key, msg))));
    if (given.some((g) => same(g, mac))) return true;
  }
  return false;
}

async function webhook(db, env, request, now, notify) {
  const c = config(env);
  if (!c) return bad('Not set up.', 503);
  const raw = await request.text();
  if (!(await verifySignature(c.secret, request.headers, raw, now))) return bad('Bad signature.', 400);
  let ev; try { ev = JSON.parse(raw); } catch { return bad('Bad body.', 400); }
  const wid = request.headers.get('webhook-id');
  if (await db.prepare('SELECT id FROM webhooks_seen WHERE id = ?').bind(wid).first()) return json({ ok: true, duplicate: true });
  await db.prepare('INSERT OR IGNORE INTO webhooks_seen (id, at) VALUES (?, ?)').bind(wid, now).run();
  const d = ev.data || {}, oid = d.metadata && d.metadata.order;
  if (ev.type !== 'order.paid' && ev.type !== 'order.refunded') return json({ ok: true, ignored: ev.type }, 202);
  if (typeof oid !== 'string' || !/^[0-9a-f]{32}$/.test(oid)) return json({ ok: true, ignored: 'no order id' }, 202);
  const o = await db.prepare('SELECT * FROM orders WHERE id = ?').bind(oid).first();
  if (!o) return json({ ok: true, ignored: 'unknown order' }, 202);
  const product = c.products[o.course];
  if (ev.type === 'order.paid') {
    if (d.product_id && product && d.product_id !== product) return json({ ok: true, ignored: 'product mismatch' }, 202);
    if (d.status && d.status !== 'paid') return json({ ok: true, ignored: 'not paid' }, 202);
    await db.prepare("UPDATE orders SET status = 'paid', decided = ?, note = ? WHERE id = ? AND status IN ('awaiting', 'review', 'failed')").bind(now, 'card:paid:' + String(d.id || '').slice(0, 64), oid).run();
    if (notify) await notify(env.SECRETS, { title: 'Card payment received', message: `${o.name} <${o.email}> paid US$${o.amount} for ${o.course}, ref ${o.ref}.`, priority: 3, tags: 'credit_card' });
  } else {
    // A refund pauses access the same way a revoked bank deposit does (claim answers 403, the course page closes the stored code).
    await db.prepare("UPDATE orders SET status = 'rejected', decided = ?, note = ? WHERE id = ?").bind(now, 'card:refunded', oid).run();
    if (notify) await notify(env.SECRETS, { title: 'Card payment refunded', message: `${o.name} <${o.email}> ref ${o.ref} was refunded. Access paused.`, priority: 4, tags: 'warning' });
  }
  return json({ ok: true });
}

export async function handleIntl({ db, env, request, route, now, origin, OFFERS, notify }) {
  await ensure(db);
  if (request.method === 'POST' && route === 'intl/checkout') return await createCheckout(db, env, await request.json(), now, origin, OFFERS);
  if (request.method === 'POST' && route === 'intl/webhook') return await webhook(db, env, request, now, notify);
  return bad('Not found.', 404);
}
