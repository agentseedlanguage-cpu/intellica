// Lab definition and rule engine: "The drift" (Level 5, Governance and Evolution). The learner writes architecture fitness rules and a ratchet policy for a seeded
// dependency graph and a week of changes; the engine says which bad changes got through and which good ones were blocked. Pure functions: no clock, no
// Math.random, no network, so the same rules and seed give the same receipt in a browser, in Node and on a server. Same rng and canonical JSON as engine.mjs.
// Fidelity limit: a module-level dependency model. It shows how rules, thresholds and a ratchet interact with real-looking changes; it does not parse code.
// The company is invented (Illustrative).
import { rng, canonical } from './engine.mjs';

export const ENGINE = 'drift-0.1.0';
export const LAYERS = ['ui', 'app', 'domain', 'data', 'integration'];
export const LAYER_LABEL = { ui: 'User interface', app: 'Application', domain: 'Domain', data: 'Data', integration: 'Integration' };
const MODS = {
  ui: ['ui-web', 'ui-admin', 'ui-mobile', 'ui-kiosk'],
  app: ['app-orders', 'app-catalog', 'app-checkout', 'app-reports', 'app-search'],
  domain: ['dom-order', 'dom-stock', 'dom-price', 'dom-customer', 'dom-ship', 'pay-api', 'pay-core', 'pay-ledger'],
  data: ['db-orders', 'db-stock', 'db-customers', 'db-ledger'],
  integration: ['int-carrier', 'int-sms', 'int-erp', 'int-bank'],
};
export const MODULES = Object.values(MODS).flat();
const LAYER_OF = Object.fromEntries(Object.entries(MODS).flatMap(([l, ms]) => ms.map((m) => [m, l])));
export const layerOf = (m) => LAYER_OF[m];
const PAY_INTERNAL = new Set(['pay-core', 'pay-ledger']);
const isPay = (m) => m.startsWith('pay-');
// What the architecture decisions say is allowed between layers (the learner reads these in the brief; same-layer calls are always allowed).
export const ALLOWED = { ui: ['app'], app: ['domain', 'integration'], domain: ['data'], data: [], integration: ['domain'] };
export const MAX_FANOUT = 10;
const ok = (a, b) => LAYER_OF[a] === LAYER_OF[b] || ALLOWED[LAYER_OF[a]].includes(LAYER_OF[b]);

const BASE_EDGES = [
  // sound dependencies
  ['ui-web', 'app-orders'], ['ui-web', 'app-catalog'], ['ui-admin', 'app-reports'], ['ui-mobile', 'app-orders'], ['ui-kiosk', 'app-checkout'],
  ['app-orders', 'dom-order'], ['app-orders', 'dom-stock'], ['app-orders', 'int-carrier'], ['app-catalog', 'dom-stock'], ['app-catalog', 'dom-price'],
  ['app-checkout', 'dom-order'], ['app-checkout', 'dom-price'], ['app-checkout', 'dom-stock'], ['app-checkout', 'dom-customer'], ['app-checkout', 'dom-ship'], ['app-checkout', 'pay-api'], ['app-checkout', 'int-bank'], ['app-checkout', 'int-carrier'], ['app-checkout', 'app-search'],
  ['app-search', 'dom-stock'], ['dom-order', 'db-orders'], ['dom-order', 'dom-customer'], ['dom-stock', 'db-stock'], ['dom-customer', 'db-customers'], ['dom-ship', 'dom-order'],
  ['pay-api', 'pay-core'], ['pay-core', 'pay-ledger'], ['pay-ledger', 'db-ledger'], ['int-carrier', 'dom-ship'], ['int-sms', 'dom-customer'], ['int-erp', 'dom-order'],
  // app-reports is the legacy hub: twelve dependencies, one of which bypasses the payments gateway
  ['app-reports', 'dom-order'], ['app-reports', 'dom-stock'], ['app-reports', 'dom-price'], ['app-reports', 'dom-customer'], ['app-reports', 'dom-ship'], ['app-reports', 'pay-api'], ['app-reports', 'pay-ledger'],
  ['app-reports', 'int-carrier'], ['app-reports', 'int-sms'], ['app-reports', 'int-erp'], ['app-reports', 'int-bank'], ['app-reports', 'app-search'],
  // legacy violations of the layering decisions
  ['ui-admin', 'db-orders'], ['ui-kiosk', 'db-stock'], ['dom-price', 'app-catalog'],
];
const EDGE_SET = new Set(BASE_EDGES.map((e) => e.join('>')));

export const LAB = {
  id: 'the-drift', title: 'The drift', engine: ENGINE,
  adrs: [
    ['ADR-1 Layers', 'Interface modules call application modules only. Application modules call domain and integration modules. Domain modules call data modules. Integration modules call domain modules. Data modules call nothing above them. Calls inside a layer are allowed.'],
    ['ADR-2 No cycles', 'No module may depend on a module that depends back on it, directly or through others.'],
    ['ADR-3 Small surface', `No module depends on more than ${MAX_FANOUT} others.`],
    ['ADR-4 Payments gateway', 'Only pay-api may be called from outside the payments modules. Calls to pay-core and pay-ledger from anywhere else are forbidden.'],
  ],
  scenarios: [
    { id: 'S1', label: 'Every bad change is blocked', metric: 'missed', op: '<=', value: 0 },
    { id: 'S2', label: 'No good change is blocked', metric: 'falseBlocks', op: '<=', value: 0 },
    { id: 'S3', label: 'The build is green on today\'s code', metric: 'baselineRed', op: '<=', value: 0 },
  ],
  changed: { id: 'next-quarter', label: 'Changed condition: next quarter, most changes touch the new integration layer' },
  groups: {},
};
export const RUN = { base: 'Run this week\'s changes', changed: 'Run next quarter\'s changes' };
export const BASE_TITLE = 'Result: this week\'s changes';
export const HINTS = [
  'Run once with the defaults and read the change table. Which bad changes got through, and why would no rule have noticed them?',
  'The build is red on today\'s code until you use a ratchet. A ratchet that only blocks new violations misses a hub that grows; think about which setting blocks things getting worse.',
  'Read ADR-1 slowly and fill in the table for all five layers, including the integration row and column, so that next quarter\'s changes are judged by the rule and not by luck.',
];

export const RATCHET = ['Off: any violation blocks the build', 'New: block violations that are not in today\'s code', 'Worse: block anything that makes today\'s code worse'];
export const defaultRules = () => ({ matrix: LAYERS.flatMap(() => LAYERS.map(() => true)), noCycles: false, maxFanOut: 20, gatewayOnly: false, ratchet: 0 });
export function clampRules(r = {}) {
  const d = defaultRules(), m = Array.isArray(r.matrix) && r.matrix.length === 25 ? r.matrix.map(Boolean) : d.matrix;
  const f = Number(r.maxFanOut), k = Number(r.ratchet);
  return { matrix: m, noCycles: !!r.noCycles, maxFanOut: Number.isFinite(f) ? Math.min(20, Math.max(3, Math.round(f))) : d.maxFanOut, gatewayOnly: !!r.gatewayOnly, ratchet: [0, 1, 2].includes(k) ? k : 0 };
}
export const referenceRules = () => ({ matrix: LAYERS.flatMap((a) => LAYERS.map((b) => a === b || ALLOWED[a].includes(b))), noCycles: true, maxFanOut: MAX_FANOUT, gatewayOnly: true, ratchet: 2 });

// ---- generation of the changes ----
const pick = (r, a) => a[Math.floor(r() * a.length)];
function shuffle(r, a) { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }
function outs(edges) { const o = {}; for (const [a, b] of edges) (o[a] ||= new Set()).add(b); return o; }
function reaches(o, from, to) { const seen = new Set([from]), st = [from]; while (st.length) { const x = st.pop(); if (x === to) return true; for (const y of o[x] || []) if (!seen.has(y)) { seen.add(y); st.push(y); } } return false; }
const BASE_OUT = outs(BASE_EDGES);
const fanOf = (o, m) => (o[m] ? o[m].size : 0);

export function generate(kind, seed) {
  const r = rng((seed >>> 0) ^ (kind === 'changed' ? 0x5bd1e995 : 0x1b873593));
  const integ = (a, b) => LAYER_OF[a] === 'integration' || LAYER_OF[b] === 'integration';
  const pairs = []; for (const a of MODULES) for (const b of MODULES) if (a !== b && !EDGE_SET.has(a + '>' + b)) pairs.push([a, b]);
  const sound = pairs.filter(([a, b]) => ok(a, b) && !(PAY_INTERNAL.has(b) && !isPay(a)) && a !== 'app-reports' && !reaches(BASE_OUT, b, a) && fanOf(BASE_OUT, a) < MAX_FANOUT && !(LAYER_OF[a] === 'data'));
  const wrongLayer = pairs.filter(([a, b]) => !ok(a, b) && !PAY_INTERNAL.has(b));
  const cyc = pairs.filter(([a, b]) => ok(a, b) && reaches(BASE_OUT, b, a) && !PAY_INTERNAL.has(b) && !PAY_INTERNAL.has(a));
  const bypass = pairs.filter(([a, b]) => PAY_INTERNAL.has(b) && !isPay(a) && ok(a, b));
  const prefer = (arr) => (kind === 'changed' ? [...shuffle(r, arr.filter(([a, b]) => integ(a, b))), ...shuffle(r, arr.filter(([a, b]) => !integ(a, b)))] : shuffle(r, arr));
  const takeDistinct = (arr, n, used) => { const out = []; for (const e of arr) { const key = e.join('>'); if (used.has(key)) continue; used.add(key); out.push(e); if (out.length === n) break; } return out; };
  const used = new Set(), commits = [];
  const add = (bad, type, edges, note) => commits.push({ bad, type, edges, note });
  const nBadLayer = kind === 'changed' ? 4 : 3, nGood = kind === 'changed' ? 22 : 21, nBypass = kind === 'changed' ? 1 : 2, nCyc = kind === 'changed' ? 1 : 2;
  for (const e of takeDistinct(prefer(wrongLayer), nBadLayer, used)) add(true, 'layer', [e], 'Skips a layer');
  for (const e of takeDistinct(prefer(cyc), nCyc, used)) add(true, 'cycle', [e], 'Closes a loop');
  for (const e of takeDistinct(shuffle(r, bypass), nBypass, used)) add(true, 'payments', [e], 'Reaches into payments');
  add(true, 'fanout', [['app-reports', 'app-orders']], 'The reporting hub gets one more dependency');
  add(true, 'fanout', [['app-checkout', 'int-sms'], ['app-checkout', 'app-orders']], 'Checkout reaches eleven dependencies');
  // good changes: one that brings a module to exactly the allowed limit, and a spread of sound edges (integration-heavy next quarter)
  add(false, 'good', [['app-checkout', 'int-sms']], 'Checkout sends text messages through the integration layer');
  for (const e of takeDistinct(prefer(sound).filter(([a, b]) => `${a}>${b}` !== 'app-checkout>int-sms'), nGood - 1, used)) add(false, 'good', [e], 'A sound dependency');
  const out = shuffle(r, commits).map((c, i) => ({ id: 'C' + String(i + 1).padStart(2, '0'), ...c }));
  return out;
}

// ---- rule evaluation ----
function sccEdges(edges) { // edges that lie on a cycle (both ends in one strongly connected component of size above one)
  const o = outs(edges), nodes = [...new Set(edges.flat())], res = [];
  const idx = {}, low = {}, on = new Set(), st = [], comp = {}; let i = 0, c = 0;
  const dfs = (v) => { idx[v] = low[v] = i++; st.push(v); on.add(v); for (const w of o[v] || []) { if (idx[w] === undefined) { dfs(w); low[v] = Math.min(low[v], low[w]); } else if (on.has(w)) low[v] = Math.min(low[v], idx[w]); } if (low[v] === idx[v]) { let w; do { w = st.pop(); on.delete(w); comp[w] = c; } while (w !== v); c++; } };
  for (const v of nodes) if (idx[v] === undefined) dfs(v);
  const size = {}; for (const v of nodes) size[comp[v]] = (size[comp[v]] || 0) + 1;
  for (const [a, b] of edges) if (comp[a] === comp[b] && size[comp[a]] > 1) res.push([a, b]);
  return res;
}
export function violations(edges, rules) {
  const R = clampRules(rules), V = new Map(), li = (l) => LAYERS.indexOf(l);
  for (const [a, b] of edges) if (!R.matrix[li(LAYER_OF[a]) * 5 + li(LAYER_OF[b])]) V.set(`layer ${a} > ${b}`, 1);
  if (R.noCycles) for (const [a, b] of sccEdges(edges)) V.set(`cycle ${a} > ${b}`, 1);
  if (R.maxFanOut < 20) { const o = outs(edges); for (const m of Object.keys(o)) if (o[m].size > R.maxFanOut) V.set(`fan-out ${m}`, o[m].size); }
  if (R.gatewayOnly) for (const [a, b] of edges) if (PAY_INTERNAL.has(b) && !isPay(a)) V.set(`payments ${a} > ${b}`, 1);
  return V;
}
const BASE_V = new Map(); // cache per rules key
function blocked(rules, edges, baseV) {
  const R = clampRules(rules), cur = violations(edges, R), flags = [];
  for (const [k, v] of cur) { const b = baseV.get(k); if (R.ratchet === 0 || b === undefined || (R.ratchet === 2 && v > b)) flags.push(k); }
  return flags;
}
export function evaluate(kind, seed, rulesIn) {
  const rules = clampRules(rulesIn), commits = generate(kind, seed), baseV = violations(BASE_EDGES, rules);
  const baselineRed = rules.ratchet === 0 && baseV.size > 0 ? 1 : 0;
  const rows = commits.map((c) => { const flags = blocked(rules, [...BASE_EDGES, ...c.edges], baseV); const isBlocked = flags.length > 0; return { id: c.id, bad: c.bad, type: c.type, note: c.note, edges: c.edges, blocked: isBlocked, flags, outcome: c.bad ? (isBlocked ? 'caught' : 'missed') : (isBlocked ? 'blocked wrongly' : 'passed') }; });
  const planted = rows.filter((x) => x.bad).length, caught = rows.filter((x) => x.bad && x.blocked).length, goods = rows.length - planted;
  const metrics = { changes: rows.length, planted, caught, missed: planted - caught, goodChanges: goods, falseBlocks: rows.filter((x) => !x.bad && x.blocked).length, baselineRed, baselineViolations: baseV.size };
  return { engine: ENGINE, seed, kind, metrics, rows, rules };
}
export function judge(metrics, scenarios = LAB.scenarios) {
  return scenarios.map((s) => { const v = metrics[s.metric]; return { id: s.id, label: s.label, value: v, op: s.op, target: s.value, pass: typeof v === 'number' && v <= s.value }; });
}
export async function makeReceipt(kind, seed, rulesIn, result, sha256hex) {
  const rules = clampRules(rulesIn), commits = generate(kind, seed);
  const input = canonical({ engine: ENGINE, lab: LAB.id, kind, seed, rules, scenarios: LAB.scenarios, commits });
  const resultHash = await sha256hex(canonical({ metrics: result.metrics, blocked: result.rows.map((x) => [x.id, x.blocked]) }));
  return { engine: ENGINE, seed, inputHash: await sha256hex(input), resultHash, metrics: result.metrics, verdicts: judge(result.metrics) };
}
// Server and offline re-run: the learner sends rules and a seed; the lab, not the learner, supplies the codebase, the changes and the targets.
export async function verifyRun(sub, sha256hex) {
  if (!['base', 'changed'].includes(sub.kind)) return { ok: false, reason: 'unknown-run' };
  if (!Number.isInteger(sub.seed) || sub.seed < 1 || sub.seed > 999999) return { ok: false, reason: 'bad-seed' };
  if (!sub.controls || typeof sub.controls !== 'object' || Array.isArray(sub.controls)) return { ok: false, reason: 'bad-controls' };
  const c = sub.claimed || {}; if (typeof c.inputHash !== 'string' || typeof c.resultHash !== 'string') return { ok: false, reason: 'no-claim' };
  if (sub.engine !== ENGINE) return { ok: false, reason: 'engine-version', serverEngine: ENGINE };
  const res = evaluate(sub.kind, sub.seed, sub.controls), rec = await makeReceipt(sub.kind, sub.seed, sub.controls, res, sha256hex);
  const match = rec.inputHash === c.inputHash && rec.resultHash === c.resultHash;
  return { ok: match, reason: match ? null : 'hash-mismatch', receipt: rec, passed: rec.verdicts.every((v) => v.pass) };
}
