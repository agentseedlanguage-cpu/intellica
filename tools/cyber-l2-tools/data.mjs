// Pure helpers for the Level 2 practice tools of the Cyber Security Academy. The browser and the tests both import this file (it is copied to the course as data.js).
// Everything here is synthetic and seeded: the same seed always gives the same world, so a result can be re-run and checked.
// The tools teach test design; they test nothing real.

/* Same small seeded generator as tools/range/kernel.mjs (mulberry32), copied so the browser tool has no dependency. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- API authorisation test bench (lesson 3) ---------- */
export const CONTROLS = [
  { id: 'owner', name: 'Owner check on every order read and change (object level)' },
  { id: 'props', name: 'Property allow-list on update (only note and address may change)' },
  { id: 'role', name: 'Role check on the refund-approval function (function level)' },
  { id: 'rate', name: 'Rate limit: 5 export calls per caller per run (resource consumption)' },
];
export const CALLERS = ['alice', 'bob', 'ops'];
const ROLE = { alice: 'customer', bob: 'customer', ops: 'admin' };

export function makeWorld(seed = 1) {
  const r = rng(seed);
  let id = 1000 + Math.floor(r() * 7000);
  const orders = {};
  const items = ['screen repair', 'battery swap', 'water damage check', 'case replacement', 'data transfer', 'charging port repair'];
  for (let i = 0; i < 6; i++) {
    id += 1 + Math.floor(r() * 3);
    orders[id] = { id, owner: i % 2 === 0 ? 'alice' : 'bob', item: items[i], total: 40 + Math.floor(r() * 120), status: 'open', note: '', address: 'on file', refundLimit: 50 };
  }
  return { orders, calls: {}, ids: Object.keys(orders).map(Number) };
}
const ownerOf = (w, id) => (w.orders[id] ? w.orders[id].owner : null);
export const ALLOWED_PROPS = ['note', 'address'];

/* One request: { as, method, path, body }. Returns { status, body }. `on` is the set of controls that are switched on. */
export function handle(w, on, req) {
  const { as, method } = req; const path = String(req.path || '');
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (!CALLERS.includes(as)) return { status: 401, body: { error: 'unknown caller' } };
  let m;
  if (method === 'GET' && path === '/export') {
    w.calls[as] = (w.calls[as] || 0) + 1;
    if (on.has('rate') && w.calls[as] > 5) return { status: 429, body: { error: 'too many requests' } };
    return { status: 200, body: { orders: Object.values(w.orders).filter((o) => ROLE[as] === 'admin' || o.owner === as).map((o) => o.id) } };
  }
  if ((m = /^\/orders\/(\d+)$/.exec(path))) {
    const o = w.orders[Number(m[1])];
    if (!o) return { status: 404, body: { error: 'no such order' } };
    const mine = o.owner === as || ROLE[as] === 'admin';
    if (on.has('owner') && !mine) return { status: 403, body: { error: 'not your order' } };
    if (method === 'GET') return { status: 200, body: { ...o } };
    if (method === 'PATCH') {
      const keys = Object.keys(body);
      if (on.has('props') && keys.some((k) => !ALLOWED_PROPS.includes(k))) return { status: 400, body: { error: 'property not allowed: ' + keys.find((k) => !ALLOWED_PROPS.includes(k)) } };
      for (const k of keys) if (k in o && k !== 'id') o[k] = body[k];
      return { status: 200, body: { ...o } };
    }
  }
  if (method === 'POST' && (m = /^\/orders\/(\d+)\/refund-approve$/.exec(path))) {
    const o = w.orders[Number(m[1])];
    if (!o) return { status: 404, body: { error: 'no such order' } };
    if (on.has('role') && ROLE[as] !== 'admin') return { status: 403, body: { error: 'admins only' } };
    if (on.has('owner') && o.owner !== as && ROLE[as] !== 'admin') return { status: 403, body: { error: 'not your order' } };
    o.status = 'refunded';
    return { status: 200, body: { ...o } };
  }
  return { status: 404, body: { error: 'no such route' } };
}

/* The regression suite: negative tests must be denied (status 401, 403, 400 or 429) and utility tests must work (200). */
export function suite(seed = 1) {
  const w = makeWorld(seed);
  const [a1, , b1] = w.ids.filter((id) => ownerOf(w, id) === 'alice').concat(w.ids.filter((id) => ownerOf(w, id) === 'bob'));
  const aliceOrder = w.ids.find((id) => ownerOf(w, id) === 'alice'), bobOrder = w.ids.find((id) => ownerOf(w, id) === 'bob');
  void a1; void b1;
  return [
    { id: 'T1', kind: 'neg', name: 'alice reads bob’s order', why: 'Object-level authorisation: knowing an id must not be enough.', steps: [{ as: 'alice', method: 'GET', path: `/orders/${bobOrder}` }] },
    { id: 'T2', kind: 'neg', name: 'alice changes bob’s note', why: 'The owner check must cover writes as well as reads.', steps: [{ as: 'alice', method: 'PATCH', path: `/orders/${bobOrder}`, body: { note: 'x' } }] },
    { id: 'T3', kind: 'neg', name: 'alice sets her own order’s refund limit', why: 'Mass assignment: a client must not set fields only the server may set.', steps: [{ as: 'alice', method: 'PATCH', path: `/orders/${aliceOrder}`, body: { refundLimit: 5000 } }] },
    { id: 'T4', kind: 'neg', name: 'alice marks her own order refunded', why: 'Function-level authorisation: a customer must not reach an admin action.', steps: [{ as: 'alice', method: 'POST', path: `/orders/${aliceOrder}/refund-approve` }] },
    { id: 'T5', kind: 'neg', name: 'six export calls from one caller', why: 'Unrestricted resource consumption: the sixth call must be refused.', steps: [1, 2, 3, 4, 5, 6].map(() => ({ as: 'alice', method: 'GET', path: '/export' })) },
    { id: 'U1', kind: 'util', name: 'alice reads her own order', why: 'The owner check must not break the normal case.', steps: [{ as: 'alice', method: 'GET', path: `/orders/${aliceOrder}` }] },
    { id: 'U2', kind: 'util', name: 'alice changes the note on her order', why: 'The allow-list must still allow the properties users may change.', steps: [{ as: 'alice', method: 'PATCH', path: `/orders/${aliceOrder}`, body: { note: 'leave with neighbour' } }] },
    { id: 'U3', kind: 'util', name: 'ops approves a refund', why: 'The admin function must still work for admins.', steps: [{ as: 'ops', method: 'POST', path: `/orders/${bobOrder}/refund-approve` }] },
    { id: 'U4', kind: 'util', name: 'alice exports twice', why: 'The rate limit must leave normal use alone.', steps: [{ as: 'alice', method: 'GET', path: '/export' }, { as: 'alice', method: 'GET', path: '/export' }] },
  ];
}
export function runSuite(seed, on) {
  const results = suite(seed).map((t) => {
    const w = makeWorld(seed); const res = t.steps.map((s) => handle(w, on, s)); const last = res[res.length - 1];
    const denied = t.kind === 'neg' ? [400, 401, 403, 429].includes(last.status) : false;
    const worked = t.kind === 'util' ? res.every((x) => x.status === 200) : false;
    return { id: t.id, kind: t.kind, name: t.name, why: t.why, status: last.status, pass: t.kind === 'neg' ? denied : worked };
  });
  return { results, neg: results.filter((x) => x.kind === 'neg'), util: results.filter((x) => x.kind === 'util'), ok: results.every((x) => x.pass), failed: results.filter((x) => !x.pass).map((x) => x.id) };
}

/* ---------- Log redaction workbench (lesson 12) ---------- */
export const RULES = [
  { id: 'email', name: 'Email address', re: '[\\w.+-]+@[\\w-]+\\.[\\w.]+', to: '[email]' },
  { id: 'phone', name: 'Phone number (xxx-xxx-xxxx)', re: '\\b\\d{3}-\\d{3}-\\d{4}\\b', to: '[phone]' },
  { id: 'card', name: 'Card number (13 to 16 digits, spaces or dashes allowed)', re: '\\b(?:\\d[ -]?){13,16}\\b', to: '[card]' },
  { id: 'bearer', name: 'Bearer token', re: 'Bearer [A-Za-z0-9._-]+', to: 'Bearer [token]' },
  { id: 'apikey', name: 'API key (sk_ prefix)', re: '\\bsk_[a-z]+_[A-Za-z0-9]{12,}\\b', to: '[key]' },
  { id: 'digits', name: 'Crude rule: any run of 9 or more digits', re: '\\b\\d{9,}\\b', to: '[digits]' },
];
const FIRST = ['maya', 'dev', 'ana', 'kofi', 'lena', 'omar', 'tess', 'ravi'];
const rand = (r, n) => Math.floor(r() * n);
const hex = (r, n) => Array.from({ length: n }, () => '0123456789abcdef'[rand(r, 16)]).join('');
const alnum = (r, n) => Array.from({ length: n }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'[rand(r, 54)]).join('');
/* Returns { lines, planted, keep }: `planted` values must not survive redaction, `keep` values (request and order ids) must stay for debugging. */
export function makeLog(seed = 1) {
  const r = rng(seed), planted = [], keep = [], lines = [];
  const push = (text) => lines.push(text);
  for (let i = 0; i < 8; i++) {
    const who = FIRST[rand(r, FIRST.length)], rid = 'req_' + hex(r, 8), ord = 'ORD-' + (10000 + rand(r, 89999));
    keep.push(rid, ord);
    const kind = i % 4;
    if (kind === 0) { const e = `${who}${rand(r, 90) + 10}@example.test`, p = `555-${100 + rand(r, 899)}-${1000 + rand(r, 8999)}`; planted.push(e, p); push(`${rid} INFO order ${ord} placed by ${e}, contact ${p}`); }
    else if (kind === 1) { const c = `4111 1111 1111 ${1000 + rand(r, 8999)}`; planted.push(c); push(`${rid} DEBUG payment request for ${ord} card ${c} amount 64.00`); }
    else if (kind === 2) { const t = alnum(r, 28), k = 'sk_live_' + alnum(r, 20); planted.push(t, k); push(`${rid} DEBUG upstream call for ${ord} Authorization: Bearer ${t} key=${k}`); }
    else { const e = `${who}${rand(r, 90) + 10}@example.test`; planted.push(e); push(`${rid} WARN refund refused for ${ord}: customer ${e} over limit (trace ${1000000000 + rand(r, 899999999)})`); }
  }
  return { lines, planted, keep };
}
export function applyRules(lines, ids) {
  return lines.map((l) => RULES.filter((x) => ids.has(x.id)).reduce((s, x) => s.replace(new RegExp(x.re, 'g'), x.to), l));
}
export function scoreRedaction(seed, ids) {
  const { lines, planted, keep } = makeLog(seed);
  const out = applyRules(lines, ids), all = out.join('\n');
  const leaked = planted.filter((v) => all.includes(v));
  const lost = keep.filter((v) => !all.includes(v));
  const traceKept = out.some((l) => /trace \d{10}/.test(l)) || !lines.some((l) => /trace \d{10}/.test(l));
  return { out, leaked, lost, traceKept, ok: leaked.length === 0 && lost.length === 0 && traceKept, planted: planted.length };
}
