// Architecture Range engine v0.2: a seeded, request-level discrete-event simulator for a service network.
// Requests arrive (Poisson, with spikes), wait for a worker at each tier, hold it while their downstream calls run, time out, retry with backoff,
// trip circuit breakers and get shed from full queues. Pure functions: no clock, no Math.random, no network, so the same model, workload and seed
// give the same receipt in a browser, in Node and on a server that re-runs a submission. Same rng and canonical JSON as tools/range/kernel.mjs
// (tools/test-arch-range.mjs checks the sequence matches). Fidelity limit: an abstraction. It shows how queues, timeouts, retries and capacity
// interact; it does not predict a real system's numbers, and a pass here is evidence of reasoning, not proof of production behaviour.
export const ENGINE_VERSION = '0.2.0';

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function canonical(v) {
  if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}';
  return JSON.stringify(v);
}
const round = (n, d = 3) => Math.round(n * 10 ** d) / 10 ** d;
const pct = (arr, p) => { if (!arr.length) return 0; const s = [...arr].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)]; };

/* Model: { entry, clientTimeoutMs, nodes: { id: { replicas, workersPerReplica, svcMs, queueMax, timeoutMs, retries, backoffMs, dropStale, breaker:{threshold,openMs}|null, costPerReplicaHr, calls:[{to,p,fallback?}] } } } */
export function validateModel(m) {
  const errs = [], ids = Object.keys(m.nodes || {});
  if (!ids.length) errs.push('the model has no nodes');
  if (!m.nodes?.[m.entry]) errs.push('the entry node is missing');
  if (!(m.clientTimeoutMs > 0)) errs.push('clientTimeoutMs must be above 0');
  for (const [id, n] of Object.entries(m.nodes || {})) {
    if (!(n.replicas >= 1 && Number.isInteger(n.replicas))) errs.push(`${id}: replicas must be a whole number, 1 or more`);
    if (!(n.workersPerReplica >= 1)) errs.push(`${id}: workersPerReplica must be 1 or more`);
    if (!(n.svcMs >= 0)) errs.push(`${id}: svcMs must be 0 or more`);
    if (!(n.queueMax >= 0)) errs.push(`${id}: queueMax must be 0 or more`);
    if (!(n.retries >= 0 && n.retries <= 5)) errs.push(`${id}: retries must be 0 to 5`);
    for (const c of n.calls || []) { if (!m.nodes[c.to]) errs.push(`${id} calls ${c.to}, which does not exist`); if (!(c.p >= 0 && c.p <= 1)) errs.push(`${id}: call probability must be 0 to 1`); }
  }
  const seen = new Set(), stack = new Set();
  const dfs = (id) => { if (stack.has(id)) { errs.push(`a call cycle runs through ${id}`); return; } if (seen.has(id) || !m.nodes[id]) return; seen.add(id); stack.add(id); for (const c of m.nodes[id].calls || []) dfs(c.to); stack.delete(id); };
  if (m.nodes?.[m.entry]) dfs(m.entry);
  return errs;
}

class Heap { // min-heap on [time, seq]
  constructor() { this.a = []; this.n = 0; }
  push(t, fn) { const e = [t, this.n++, fn], a = this.a; a.push(e); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (a[p][0] < e[0] || (a[p][0] === e[0] && a[p][1] < e[1])) break; a[i] = a[p]; i = p; } a[i] = e; }
  pop() { const a = this.a, top = a[0], last = a.pop(); if (a.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= a.length) break; if (c + 1 < a.length && (a[c + 1][0] < a[c][0] || (a[c + 1][0] === a[c][0] && a[c + 1][1] < a[c][1]))) c++; if (last[0] < a[c][0] || (last[0] === a[c][0] && last[1] < a[c][1])) break; a[i] = a[c]; i = c; } a[i] = last; } return top; }
  get size() { return this.a.length; }
}

export function simulate({ model, workload, injects = [], seed = 1 }) {
  const errs = validateModel(model); if (errs.length) throw new Error('invalid model: ' + errs.join('; '));
  const rand = rng(seed), H = new Heap(), dur = workload.durationS * 1000, BUCKET = 10000;
  const rateAt = (t) => workload.baseRps * (workload.spikes || []).reduce((m, s) => (t >= s.t0 * 1000 && t < s.t1 * 1000 ? Math.max(m, s.mult) : m), 1);
  const N = {};
  for (const [id, c] of Object.entries(model.nodes)) N[id] = { id, c, workers: c.replicas * c.workersPerReplica, busy: 0, q: [], shed: 0, served: 0, wasted: 0, busyMs: 0, maxQ: 0, fails: 0, open: 0, brk: 0 };
  const nb = Math.ceil(dur / BUCKET), B = Array.from({ length: nb }, () => ({ n: 0, ok: 0, lat: [] }));
  const R = { total: 0, ok: 0, fail: { timeout: 0, shed: 0, down: 0, downstream: 0, breaker: 0 }, lat: [], workMs: 0, wastedMs: 0, degraded: 0 };
  const injAt = (id, t, kind) => injects.find((i) => i.node === id && i.kind === kind && t >= i.t0 * 1000 && t < i.t1 * 1000);

  // attempt(nodeId, now, cb): cb(ok, reason, t). Returns a handle whose .dead flag marks the caller as having given up.
  function attempt(id, t, cb) {
    const n = N[id], h = { dead: false, cb, t0: t };
    if (injAt(id, t, 'nodeDown')) { H.push(t, () => cb(false, 'down', t)); return h; }
    if (n.busy < n.workers) start(n, h, t); else if (n.q.length < n.c.queueMax) { n.q.push(h); if (n.q.length > n.maxQ) n.maxQ = n.q.length; } else { n.shed++; H.push(t, () => cb(false, 'shed', t)); }
    return h;
  }
  function start(n, h, t) {
    n.busy++;
    const slow = injAt(n.id, t, 'slow'), svc = n.c.svcMs * (slow ? slow.factor : 1) * (0.6 + 0.8 * rand());
    n.busyMs += svc;
    H.push(t + svc, (tt) => runCalls(n, h, tt, 0, svc));
  }
  function release(n, t, work, h) {
    n.busy--; n.served++; if (h.dead) { n.wasted += work; R.wastedMs += work; } R.workMs += work;
    while (n.q.length && n.busy < n.workers) { const nx = n.q.shift(); if (nx.dead && n.c.dropStale) continue; start(n, nx, t); }
  }
  function runCalls(n, h, t, i, work) {
    const calls = n.c.calls || [];
    while (i < calls.length && !(rand() < calls[i].p)) i++;
    if (i >= calls.length) { release(n, t, work, h); h.cb(true, null, t); return; }
    callWithRetry(calls[i].to, n.c, t, 0, (ok, reason, tt) => {
      if (!ok && calls[i].fallback) { R.degraded++; runCalls(n, h, tt, i + 1, work + (tt - t)); return; } // degrade: answer from stale data instead of failing
      if (!ok) { n.fails++; release(n, tt, work, h); h.cb(false, 'downstream', tt); return; }
      runCalls(n, h, tt, i + 1, work + (tt - t));
    });
  }
  function callWithRetry(toId, caller, t, tries, done) {
    const to = N[toId];
    if (to.c.breaker && to.open > t) { H.push(t, () => done(false, 'breaker', t)); R.fail.breaker++; return; }
    let settled = false, handle;
    const finish = (ok, reason, tt) => {
      if (settled) return; settled = true;
      if (to.c.breaker) { if (ok) to.brk = 0; else if (++to.brk >= to.c.breaker.threshold) { to.open = tt + to.c.breaker.openMs; to.brk = 0; } }
      if (ok || tries >= caller.retries) { done(ok, reason, tt); return; }
      const back = caller.backoffMs * 2 ** tries * (0.5 + rand());
      H.push(tt + back, (t2) => callWithRetry(toId, caller, t2, tries + 1, done));
    };
    handle = attempt(toId, t, (ok, reason, tt) => finish(ok, reason, tt));
    H.push(t + caller.timeoutMs, (tt) => { if (!settled) { handle.dead = true; finish(false, 'timeout', tt); } });
  }
  function arrive(t) {
    const b = B[Math.min(nb - 1, Math.floor(t / BUCKET))]; b.n++; R.total++;
    let settled = false, handle;
    const end = (ok, reason, tt) => { if (settled) return; settled = true; const l = tt - t;
      if (ok && l <= model.clientTimeoutMs) { R.ok++; R.lat.push(l); b.ok++; b.lat.push(l); } else R.fail[ok ? 'timeout' : (reason === 'downstream' ? 'downstream' : reason)]++; };
    handle = attempt(model.entry, t, end);
    H.push(t + model.clientTimeoutMs, (tt) => { if (!settled) { handle.dead = true; end(false, 'timeout', tt); } });
  }
  let t = 0;
  for (;;) { const r = rateAt(t); t += (-Math.log(1 - rand()) / r) * 1000; if (t >= dur) break; const at = t; H.push(at, () => arrive(at)); }
  while (H.size) { const [tm, , fn] = H.pop(); fn(tm); }

  const failed = R.total - R.ok;
  const cost = Object.values(N).reduce((s, n) => s + n.c.replicas * (n.c.costPerReplicaHr || 0), 0);
  const metrics = {
    requests: R.total, errorRate: round(failed / Math.max(1, R.total), 4), p50Ms: round(pct(R.lat, 50), 1), p95Ms: round(pct(R.lat, 95), 1), p99Ms: round(pct(R.lat, 99), 1),
    costPerHour: round(cost, 2), wastedWorkPct: round(100 * R.wastedMs / Math.max(1, R.workMs), 1), failures: { ...R.fail },
    degradedPct: round(100 * R.degraded / Math.max(1, R.total), 1), peakQueue: Math.max(...Object.values(N).map((n) => n.maxQ)),
  };
  const nodes = Object.fromEntries(Object.values(N).map((n) => [n.id, { workers: n.workers, utilisation: round(n.busyMs / (n.workers * dur), 3), peakQueue: n.maxQ, shed: n.shed }]));
  const series = B.map((b, i) => ({ t: i * BUCKET / 1000, rps: round(b.n / (BUCKET / 1000), 1), errorRate: round(b.n ? 1 - b.ok / b.n : 0, 3), p95Ms: round(pct(b.lat, 95), 0) }));
  return { engine: ENGINE_VERSION, seed, metrics, nodes, series };
}

export function judge(metrics, scenarios) {
  const cmp = { '<=': (a, b) => a <= b, '<': (a, b) => a < b, '>=': (a, b) => a >= b };
  return scenarios.map((s) => { const v = metrics[s.metric]; return { id: s.id, label: s.label, value: v, op: s.op, target: s.value, pass: typeof v === 'number' && cmp[s.op](v, s.value) }; });
}

// Per-learner variant: traffic shifted by up to 10% and spike timing by up to 10 s, deterministically from the learner seed, so assessed runs differ per learner but verify the same way.
export function variant(workload, learnerSeed) {
  const r = rng(learnerSeed ^ 0x9e3779b9);
  return { ...workload, baseRps: round(workload.baseRps * (0.9 + 0.2 * r()), 1), spikes: (workload.spikes || []).map((s) => { const sh = Math.round((r() - 0.5) * 20); return { t0: Math.max(0, s.t0 + sh), t1: s.t1 + sh, mult: round(s.mult * (0.9 + 0.2 * r()), 2) }; }) };
}

// Receipt: a hash over the canonical submission and the result, so a server can re-run the same inputs and compare. The hash function is injected (SubtleCrypto in a browser, node:crypto on a server).
export async function receipt({ model, workload, injects, seed, scenarios }, result, sha256hex) {
  const input = canonical({ engine: ENGINE_VERSION, model, workload, injects, seed, scenarios });
  return { engine: ENGINE_VERSION, seed, inputHash: await sha256hex(input), resultHash: await sha256hex(canonical({ metrics: result.metrics, nodes: result.nodes })), metrics: result.metrics, verdicts: judge(result.metrics, scenarios) };
}
export const browserSha256 = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
