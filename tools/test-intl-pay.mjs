// Card checkout (Polar): real worker code against real SQLite, with Polar's API replaced by a stub and webhooks signed the Standard Webhooks way.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { handle } from '../worker/pay-api.js';
import { config, verifySignature } from '../worker/intl-pay.js';

const sqlite = new DatabaseSync(':memory:');
const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), first: async () => sqlite.prepare(sql).get(...args) ?? null, all: async () => ({ results: sqlite.prepare(sql).all(...args) }), run: async () => { sqlite.prepare(sql).run(...args); return {}; }, _run: () => sqlite.prepare(sql).run(...args) });
const DB = { prepare: (sql) => stmt(sql), batch: async (l) => { for (const s of l) s._run(); return []; } };
const KEY = crypto.randomBytes(32).toString('base64url');
const PRODUCT = '6b0f5b2e-1111-4c3a-9a55-0a1b2c3d4e5f';
const RAW_SECRET = 'whsec_' + crypto.randomBytes(24).toString('base64');
const ENV = { DB, SECRETS: { courseKey: KEY, adminKey: 'k', polar: { token: 'polar_oat_test', webhookSecret: RAW_SECRET, products: { arc42: PRODUCT }, server: 'sandbox' } } };
const NOW = Date.parse('2026-11-28T12:00:00Z');
const call = (path, init = {}, env = ENV) => handle({ request: new Request('https://meeting-mind.com/api/pay/' + path, init), env, now: NOW });
const post = (path, body) => call(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
let n = 0; const ok = (m) => console.log('ok   ' + m + (n++ ? '' : ''));

// Polar stub
const seen = [];
globalThis.fetch = async (url, init) => { seen.push({ url, init, body: JSON.parse(init.body) }); return new Response(JSON.stringify({ id: 'co_123', url: 'https://sandbox.polar.sh/checkout/co_123' }), { status: 201 }); };

const sign = (secret, id, ts, raw, mode) => {
  const key = mode === 'utf8' ? Buffer.from(secret, 'utf8') : Buffer.from(secret.slice(6), 'base64');
  return 'v1,' + crypto.createHmac('sha256', key).update(`${id}.${ts}.${raw}`).digest('base64');
};
const hook = (event, { id = 'msg_' + crypto.randomUUID(), ts = String(Math.floor(NOW / 1000)), mode = 'b64', secret = RAW_SECRET, tamper = false } = {}) => {
  const raw = JSON.stringify(event);
  return call('intl/webhook', { method: 'POST', headers: { 'webhook-id': id, 'webhook-timestamp': ts, 'webhook-signature': sign(secret, id, ts, raw, mode) }, body: tamper ? raw.replace('paid', 'pAid') : raw });
};

// region flag
assert.equal((await (await call('region')).json()).intl, true);
assert.equal((await (await call('region', {}, { DB, SECRETS: { courseKey: KEY } })).json()).intl, false);
ok('region reports whether card checkout is switched on');
assert.equal(config({ SECRETS: { polar: { token: 't' } } }), null);
assert.equal(config({ POLAR_TOKEN: 't', POLAR_WEBHOOK_SECRET: 's', POLAR_PRODUCTS: '{"arc42":"p"}' }).server, 'production');
ok('config reads Cloudflare variables or SECRETS.polar, and refuses partial setups');

// checkout
const off = await post('intl/checkout', { course: 'arc42', name: 'Ada Lovelace', email: 'ada@example.com' });
assert.equal(off.status, 200);
const co = await off.json();
assert.match(co.url, /^https:\/\/sandbox\.polar\.sh\//);
const sent = seen[0];
assert.equal(sent.url, 'https://sandbox-api.polar.sh/v1/checkouts/');
assert.equal(sent.init.headers.authorization, 'Bearer polar_oat_test');
assert.deepEqual(sent.body.products, [PRODUCT]);
assert.equal(sent.body.metadata.order, co.id);
assert.match(sent.body.success_url, new RegExp(`/training/arc42/course/welcome/\\?o=${co.id}&p=card$`));
assert.equal(sqlite.prepare('SELECT status, amount FROM orders WHERE id = ?').get(co.id).status, 'awaiting');
assert.equal(sqlite.prepare('SELECT amount FROM orders WHERE id = ?').get(co.id).amount, 129);
ok('checkout makes an order and a Polar session with our order id in metadata');
assert.equal((await post('intl/checkout', { course: 'arc42', name: 'x', email: 'ada@example.com' })).status, 400);
assert.equal((await post('intl/checkout', { course: 'arc42', name: 'Ada Lovelace', email: 'nope' })).status, 400);
assert.equal((await post('intl/checkout', { course: 'cybersecurity', name: 'Ada Lovelace', email: 'ada@example.com' })).status, 404);
ok('bad name, bad email and a course with no Polar product are refused');

// unpaid claim, then webhook
assert.equal((await call('claim?o=' + co.id)).status, 202);
const paid = (id) => ({ type: 'order.paid', timestamp: '2026-11-28T12:00:00Z', data: { id: 'ord_1', status: 'paid', product_id: PRODUCT, metadata: { order: id, course: 'arc42' } } });
assert.equal((await hook(paid(co.id), { tamper: true })).status, 400);
assert.equal((await call('claim?o=' + co.id)).status, 202);
ok('a tampered webhook body is refused and unlocks nothing');
assert.equal((await hook(paid(co.id), { secret: 'whsec_' + Buffer.from('another-secret-another-secret').toString('base64') })).status, 400);
assert.equal((await hook(paid(co.id), { ts: String(Math.floor(NOW / 1000) - 3600) })).status, 400);
ok('a wrong secret and a stale timestamp are refused');
assert.equal((await hook({ ...paid(co.id), data: { ...paid(co.id).data, product_id: 'other' } })).status, 202);
assert.equal((await call('claim?o=' + co.id)).status, 202);
ok('an order.paid for a different product does not unlock the course');
const id1 = 'msg_fixed_1';
assert.equal((await hook(paid(co.id), { id: id1 })).status, 200);
const cl = await call('claim?o=' + co.id), code = await cl.json();
assert.equal(cl.status, 200); assert.equal(code.status, 'paid'); assert.ok(code.code && code.learn);
assert.equal(JSON.parse(Buffer.from(code.code, 'base64url').toString()).b, 'Ada Lovelace');
ok('a signed order.paid marks the order paid and /claim returns the access code');
assert.equal((await (await hook(paid(co.id), { id: id1 })).json()).duplicate, true);
ok('a replayed webhook id is ignored');

// old-style secret derivation (UTF-8 bytes of the whole string) also verifies
const raw2 = '{"a":1}', ts2 = String(Math.floor(NOW / 1000));
const h = new Headers({ 'webhook-id': 'm', 'webhook-timestamp': ts2, 'webhook-signature': 'v1,AAAA ' + sign(RAW_SECRET, 'm', ts2, raw2, 'utf8') });
assert.equal(await verifySignature(RAW_SECRET, h, raw2, NOW), true);
ok('both Polar secret derivations verify (before and after 2026-09-08)');

// refund pauses access like a revoked deposit
const refund = { type: 'order.refunded', data: { id: 'ord_1', metadata: { order: co.id } } };
assert.equal((await hook(refund)).status, 200);
assert.equal((await call('claim?o=' + co.id)).status, 403);
ok('a refund pauses access (claim answers 403, the course page closes the stored code)');

// polar down
globalThis.fetch = async () => new Response('no', { status: 500 });
const down = await post('intl/checkout', { course: 'arc42', name: 'Ada Lovelace', email: 'ada@example.com' });
assert.equal(down.status, 502);
assert.equal(sqlite.prepare("SELECT count(*) AS c FROM orders WHERE status = 'failed'").get().c, 1);
ok('if Polar is down the buyer gets a clear message and the order is marked failed');

// not configured
const off2 = await call('intl/checkout', { method: 'POST', body: JSON.stringify({ course: 'arc42', name: 'Ada Lovelace', email: 'ada@example.com' }) }, { DB, SECRETS: { courseKey: KEY } });
assert.equal(off2.status, 503);
ok('without Polar secrets the endpoint says card payment is not switched on');
console.log('intl pay tests passed');
