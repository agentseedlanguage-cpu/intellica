// Lab definition: "The lunchtime spike" (Level 3, Quality and Decisions). Pure data and one builder, shared by the page, the tests and any server that re-runs a submission.
// The company is invented (Illustrative). Costs are per replica per hour in invented currency units, chosen so that over-provisioning has a price.
export const LAB = {
  id: 'lunchtime-spike', title: 'The lunchtime spike', engine: '0.2.0',
  workload: { baseRps: 120, durationS: 300, spikes: [{ t0: 60, t1: 180, mult: 3 }] },
  changed: { id: 'slow-database', label: 'Changed condition: the database slows down eightfold for 60 seconds, in the middle of the spike', injects: [{ kind: 'slow', node: 'db', factor: 8, t0: 100, t1: 160 }] },
  scenarios: [
    { id: 'S1', label: 'p95 response time at most 800 ms', metric: 'p95Ms', op: '<=', value: 800 },
    { id: 'S2', label: 'Failed or timed-out requests at most 1%', metric: 'errorRate', op: '<=', value: 0.01 },
    { id: 'S3', label: 'Running cost at most 1.50 per hour', metric: 'costPerHour', op: '<=', value: 1.5 },
  ],
  changedScenarios: [
    { id: 'S1', label: 'p95 response time at most 800 ms', metric: 'p95Ms', op: '<=', value: 800 },
    { id: 'S4', label: 'Failed or timed-out requests at most 2% while the database is slow', metric: 'errorRate', op: '<=', value: 0.02 },
    { id: 'S3', label: 'Running cost at most 1.50 per hour', metric: 'costPerHour', op: '<=', value: 1.5 },
  ],
  groups: { web: 'Web tier', api: 'API tier', db: 'Database tier', cache: 'Cache', all: 'All tiers' },
  // What the learner may change. Every control has a range so the model is always valid.
  controls: [
    { id: 'webReplicas', label: 'Web servers', min: 1, max: 12, step: 1, def: 2, unit: 'servers', tier: 'web', help: 'Each web server handles 8 requests at once and holds a slot while the request waits for the tiers behind it. Costs 0.08 per hour.' },
    { id: 'apiReplicas', label: 'API servers', min: 1, max: 12, step: 1, def: 2, unit: 'servers', tier: 'api', help: 'Each API server handles 8 requests at once. Costs 0.12 per hour.' },
    { id: 'dbReplicas', label: 'Database replicas', min: 1, max: 4, step: 1, def: 1, unit: 'replicas', tier: 'db', help: 'Each replica handles 10 queries at once, about 25 ms each. Costs 0.40 per hour.' },
    { id: 'cacheHit', label: 'Cache hit ratio', min: 0, max: 0.9, step: 0.1, def: 0, unit: 'of reads', tier: 'cache', help: 'A cache in front of the database answers this share of reads without touching it. Any cache costs 0.15 per hour.' },
    { id: 'dbTimeoutMs', label: 'API waits for the database', min: 100, max: 2000, step: 100, def: 2000, unit: 'ms', tier: 'api', help: 'How long the API waits for one database call before giving up.' },
    { id: 'retries', label: 'API retries a failed database call', min: 0, max: 5, step: 1, def: 0, unit: 'times', tier: 'api', help: 'Each retry is more load on the database at the moment it is struggling.' },
    { id: 'queueMax', label: 'Waiting room per tier', min: 0, max: 200, step: 10, def: 50, unit: 'requests', tier: 'all', help: 'Requests beyond this wait length are turned away at once.' },
    { id: 'dropStale', label: 'Drop requests whose caller has given up', def: false, bool: true, tier: 'api', help: 'Without this, a tier keeps working on requests nobody is waiting for.' },
    { id: 'breaker', label: 'Circuit breaker on the database', def: false, bool: true, tier: 'db', help: 'After 5 failures in a row, stop calling the database for 5 seconds.' },
    { id: 'fallback', label: 'Serve stale data when the database fails', def: false, bool: true, tier: 'api', help: 'The API answers from a stale copy instead of failing. Some answers will be out of date.' },
  ],
};
export const defaults = () => Object.fromEntries(LAB.controls.map((c) => [c.id, c.def]));
export function clampControls(c) { const o = {}; for (const k of LAB.controls) { let v = c[k.id] ?? k.def; if (k.bool) o[k.id] = !!v; else { v = Number(v); if (!Number.isFinite(v)) v = k.def; o[k.id] = Math.min(k.max, Math.max(k.min, v)); } } return o; }
export function buildModel(raw) {
  const c = clampControls(raw);
  return {
    entry: 'web', clientTimeoutMs: 3000,
    nodes: {
      web: { replicas: c.webReplicas, workersPerReplica: 8, svcMs: 15, queueMax: c.queueMax, timeoutMs: 2500, retries: 0, backoffMs: 100, dropStale: false, breaker: null, costPerReplicaHr: 0.08, calls: [{ to: 'api', p: 1 }] },
      api: { replicas: c.apiReplicas, workersPerReplica: 8, svcMs: 40, queueMax: c.queueMax, timeoutMs: c.dbTimeoutMs, retries: c.retries, backoffMs: 100, dropStale: c.dropStale, breaker: null, costPerReplicaHr: 0.12, calls: [{ to: 'db', p: Math.round((1 - c.cacheHit) * 1000) / 1000, fallback: c.fallback }] },
      db: { replicas: c.dbReplicas, workersPerReplica: 10, svcMs: 25, queueMax: c.queueMax, timeoutMs: 1000, retries: 0, backoffMs: 100, dropStale: c.dropStale, breaker: c.breaker ? { threshold: 5, openMs: 5000 } : null, costPerReplicaHr: 0.4 + (c.cacheHit > 0 ? 0.15 / c.dbReplicas : 0), calls: [] },
    },
  };
}

// Presentation helpers read by range/lab.js (one lab page script serves every lab).
export const RUN = { base: 'Run the lunchtime spike', changed: 'Run the changed condition' };
export const BASE_TITLE = 'Result: the lunchtime spike';
export const HINTS = [
  'Run the spike once and open the tier table. Which tier turns requests away first, and what is it waiting for?',
  'A web server keeps its request slot while the request waits for the tiers behind it, so the busiest tier at the back limits everything in front. Fix the back before you buy at the front.',
  'Money alone will not pass both runs: the second condition punishes a database that is called on every request and a caller that keeps calling it when it is slow. Think about how many requests need the database at all, how long to wait, and what to do when it fails.',
  'Partial answer: the database fails first, so put a cache in front of it and make the API give up on the database sooner than the web tier gives up on the API. Then decide what the API should do for the customer when the database is slow.',
];
export const fmt = (c, v) => (c.id === 'cacheHit' ? (v === 0 ? 'no cache' : Math.round(v * 100) + '% of reads') : v + ' ' + c.unit);
export const show = (id, v) => (id === 'S2' || id === 'S4' ? (Math.round(v * 1000) / 10) + '%' : id === 'S3' ? v.toFixed(2) + ' per hour' : v + ' ms');
