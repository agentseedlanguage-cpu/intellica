// Range kernel v0: a seeded, deterministic one-second-tick simulator for an architecture model.
// Pure functions, no I/O, no clocks, no Math.random: the same model, workload and seed always give the same result,
// so a server can re-run a learner's submission and confirm it. Spec: docs/platform/ARCHITECTURE-RANGE-PLAN.md section 4 and
// docs/platform/RANGE-KERNEL-BRIEF.md. This is an abstraction (fluid queues, no packets); each lab must say what it cannot prove.
export const KERNEL_VERSION = '0.1.0';

// mulberry32: small, fast, seedable. Integer maths only, so results match in Node, browsers and Workers.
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

// Stable JSON (sorted keys) so a hash of a model does not depend on key order.
export function canonical(v) {
  if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}';
  return JSON.stringify(v);
}

const round = (n, d = 3) => Math.round(n * 10 ** d) / 10 ** d;
const rate = (w, t) => w.baseRps * w.spikes.reduce((m, s) => (t >= s.t0 && t < s.t1 ? Math.max(m, s.mult) : m), 1);

export function validateModel(model) {
  const errs = [];
  const ids = Object.keys(model.nodes || {});
  if (!ids.length) errs.push('model has no nodes');
  if (!model.nodes?.[model.entry]) errs.push('entry node is missing');
  for (const [id, n] of Object.entries(model.nodes || {})) {
    if (!(n.capacity > 0)) errs.push(`${id}: capacity must be above 0`);
    if (!(n.replicas >= 1)) errs.push(`${id}: replicas must be 1 or more`);
    if (!(n.baseMs >= 0)) errs.push(`${id}: baseMs must be 0 or more`);
  }
  for (const e of model.edges || []) if (!model.nodes[e.from] || !model.nodes[e.to]) errs.push(`edge ${e.from}->${e.to} names a missing node`);
  // Order is by edge list; cycles are refused so a second is computed in one pass.
  const seen = new Set(), stack = new Set();
  const out = (id) => (model.edges || []).filter((e) => e.from === id).map((e) => e.to);
  const dfs = (id) => { if (stack.has(id)) { errs.push('the model has a cycle'); return; } if (seen.has(id)) return; seen.add(id); stack.add(id); out(id).forEach(dfs); stack.delete(id); };
  if (model.nodes?.[model.entry]) dfs(model.entry);
  return errs;
}

function topo(model) {
  const order = [], seen = new Set();
  const visit = (id) => { if (seen.has(id)) return; seen.add(id); (model.edges || []).filter((e) => e.to === id).forEach((e) => visit(e.from)); order.push(id); };
  Object.keys(model.nodes).forEach(visit);
  return order;
}

export function run({ model, workload, injects = [], seed = 1, durationS = 600 }) {
  const errs = validateModel(model);
  if (errs.length) return { ok: false, errors: errs };
  const rand = rng(seed), order = topo(model);
  const retryCarry = {}; // retried requests from the previous second, per node
  const secs = [];
  let costHr = 0;
  for (const id of order) costHr += (model.nodes[id].costPerHr || 0) * model.nodes[id].replicas;
  for (let t = 0; t < durationS; t++) {
    const served = {}, offered = {}, lat = {}, errFrac = {};
    for (const id of order) {
      const n = model.nodes[id];
      const down = injects.some((x) => x.kind === 'nodeDown' && x.node === id && t >= x.t0 && t < x.t1);
      const slow = injects.reduce((m, x) => (x.kind === 'slow' && x.node === id && t >= x.t0 && t < x.t1 ? Math.max(m, x.factor) : m), 1);
      let load = id === model.entry ? rate(workload, t) : 0;
      for (const e of model.edges || []) if (e.to === id) load += (served[e.from] || 0) * (e.fanout ?? 1) * (e.hitRatio ?? 1);
      load += retryCarry[id] || 0;
      const cap = down ? 0 : n.capacity * n.replicas;
      const util = cap > 0 ? load / cap : 9;
      const ms = n.baseMs * slow * (1 / (1 - Math.min(util, 0.95))) * (0.9 + 0.2 * rand());
      const timedOut = n.timeoutMs && ms > n.timeoutMs;
      const ok = timedOut ? 0 : Math.min(load, cap);
      offered[id] = load; served[id] = ok; lat[id] = down ? (n.timeoutMs || 1000) : ms;
      errFrac[id] = load > 0 ? 1 - ok / load : 0;
      retryCarry[id] = 0;
    }
    // Retries land on the same node next second (a retry storm emerges when a node is saturated).
    for (const id of order) { const n = model.nodes[id]; if (n.retries) retryCarry[id] = (offered[id] - served[id]) * n.retries; }
    // End-to-end: slowest path latency, and the product of per-node success ratios on the entry path (simplified: entry and its worst child chain).
    const path = (id) => lat[id] + Math.max(0, ...(model.edges || []).filter((e) => e.from === id).map((e) => path(e.to) * (e.hitRatio === undefined ? 1 : 1)));
    const entryLoad = offered[model.entry] || 0;
    const success = (id) => (1 - errFrac[id]) * (model.edges || []).filter((e) => e.from === id).reduce((m, e) => Math.min(m, success(e.to)), 1);
    secs.push({ t, rps: round(rate(workload, t), 1), latMs: round(path(model.entry), 1), err: round(1 - success(model.entry), 4), entryLoad: round(entryLoad, 1) });
  }
  const sorted = secs.map((s) => s.latMs).sort((a, b) => a - b);
  const p95Ms = sorted[Math.floor(0.95 * (sorted.length - 1))];
  const totalReq = secs.reduce((a, s) => a + s.rps, 0);
  const errorRate = round(secs.reduce((a, s) => a + s.err * s.rps, 0) / (totalReq || 1), 4);
  const lastInject = injects.reduce((m, x) => Math.max(m, x.t1), 0);
  let recoveryS = null;
  if (lastInject) { const r = secs.slice(lastInject).findIndex((s) => s.err < 0.01); recoveryS = r < 0 ? null : r; }
  return { ok: true, version: KERNEL_VERSION, seed, metrics: { p95Ms: round(p95Ms, 1), errorRate, costPerHour: round(costHr, 2), recoveryS }, seconds: secs };
}

const OPS = { '<=': (a, b) => a <= b, '<': (a, b) => a < b, '>=': (a, b) => a >= b, '>': (a, b) => a > b };
// Scenario = {id, label, metric, op, value}. A null metric (for example recoveryS never reached) fails the scenario.
export function judge(result, scenarios) {
  return scenarios.map((s) => { const v = result.metrics[s.metric]; return { id: s.id, label: s.label, metric: s.metric, value: v, want: `${s.op} ${s.value}`, pass: v !== null && v !== undefined && OPS[s.op](v, s.value) }; });
}

// Per-learner variants: same method, different numbers, so an answer cannot be copied. Deterministic from the learner seed.
export function variant(base, seed) {
  const r = rng(seed);
  const jitter = (x, pct) => Math.round(x * (1 + (r() * 2 - 1) * pct));
  return { ...base, workload: { ...base.workload, baseRps: jitter(base.workload.baseRps, 0.15), spikes: base.workload.spikes.map((s) => ({ ...s, mult: round(s.mult * (1 + (r() * 2 - 1) * 0.15), 2) })) } };
}

// A run receipt. modelHash needs a sha256 function injected (node:crypto on the server, SubtleCrypto in the browser).
export async function receipt({ model, workload, injects, seed, durationS, scenarios, sha256 }) {
  const res = run({ model, workload, injects, seed, durationS });
  if (!res.ok) return res;
  const verdicts = judge(res, scenarios);
  const modelHash = await sha256(canonical({ model, workload, injects, seed, durationS, scenarios }));
  return { kernel: KERNEL_VERSION, seed, modelHash, metrics: res.metrics, verdicts, passed: verdicts.every((v) => v.pass) };
}
