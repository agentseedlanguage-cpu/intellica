// Lab definition: "The agent desk" (Level 4, Agentic AI Architecture). Pure data and one builder, shared by the page, the tests and any server that re-runs a submission.
// The company is invented (Illustrative). Costs are per unit per hour in invented currency units, chosen so that over-provisioning and over-staffing have a price.
// Rule of the brief: a policy floor of 5% of requests (irreversible actions) must always go to a human reviewer. The learner may raise it, never lower it.
export const LAB = {
  id: 'agent-desk', title: 'The agent desk', engine: '0.2.0',
  workload: { baseRps: 12, durationS: 300, spikes: [{ t0: 60, t1: 180, mult: 3 }] },
  changed: { id: 'provider-slowdown', label: 'Changed condition: the model provider slows down sixfold for 60 seconds, in the middle of the surge', injects: [{ kind: 'slow', node: 'model', factor: 6, t0: 100, t1: 160 }] },
  scenarios: [
    { id: 'S1', label: 'p95 response time at most 6 s', metric: 'p95Ms', op: '<=', value: 6000 },
    { id: 'S2', label: 'Failed or timed-out requests at most 2%', metric: 'errorRate', op: '<=', value: 0.02 },
    { id: 'S3', label: 'Running cost at most 6.00 per hour', metric: 'costPerHour', op: '<=', value: 6 },
  ],
  changedScenarios: [
    { id: 'S1', label: 'p95 response time at most 6 s', metric: 'p95Ms', op: '<=', value: 6000 },
    { id: 'S4', label: 'Failed or timed-out requests at most 4% while the provider is slow', metric: 'errorRate', op: '<=', value: 0.04 },
    { id: 'S3', label: 'Running cost at most 6.00 per hour', metric: 'costPerHour', op: '<=', value: 6 },
  ],
  groups: { gateway: 'Front door', agent: 'Agent tier', model: 'Model provider', human: 'Human review', all: 'All tiers' },
  controls: [
    { id: 'gatewayReplicas', label: 'Gateway servers', min: 1, max: 8, step: 1, def: 1, unit: 'servers', tier: 'gateway', help: 'Each gateway server holds 60 open conversations. Costs 0.05 per hour.' },
    { id: 'agentReplicas', label: 'Agent workers', min: 1, max: 12, step: 1, def: 2, unit: 'workers', tier: 'agent', help: 'Each agent worker runs 12 conversations at once and holds its place while the model and the reviewer are working. Costs 0.10 per hour.' },
    { id: 'cacheHit', label: 'Answer cache hit ratio', min: 0, max: 0.8, step: 0.1, def: 0, unit: 'of questions', tier: 'agent', help: 'Repeat questions are answered from stored answers without calling the model. Any cache costs 0.20 per hour.' },
    { id: 'modelUnits', label: 'Model capacity', min: 1, max: 10, step: 1, def: 3, unit: 'units', tier: 'model', help: 'Each unit lets 4 model calls run at once, about 1.2 s each. Costs 0.45 per unit per hour.' },
    { id: 'modelTimeoutMs', label: 'Agent waits for one call', min: 500, max: 6000, step: 500, def: 6000, unit: 'ms', tier: 'agent', help: 'How long the agent waits for one model call or one reviewer before giving up.' },
    { id: 'retries', label: 'Agent retries a failed model call', min: 0, max: 5, step: 1, def: 0, unit: 'times', tier: 'agent', help: 'A retry is more load on the provider at the moment it is struggling.' },
    { id: 'escalate', label: 'Share sent to a human reviewer', min: 0.05, max: 0.4, step: 0.05, def: 0.3, unit: 'of requests', tier: 'human', help: 'Policy floor 5%: irreversible actions always need a person. Every extra percent is a reviewer you must pay for and a customer who waits.' },
    { id: 'reviewers', label: 'Reviewers on shift', min: 1, max: 10, step: 1, def: 2, unit: 'reviewers', tier: 'human', help: 'Each reviewer handles one case at a time, about 2 s each. Costs 0.40 per hour.' },
    { id: 'queueMax', label: 'Waiting room per tier', min: 0, max: 200, step: 10, def: 50, unit: 'requests', tier: 'all', help: 'Requests beyond this wait length are turned away at once.' },
    { id: 'dropStale', label: 'Drop requests whose customer has given up', def: false, bool: true, tier: 'agent', help: 'Without this, a tier keeps working on conversations nobody is waiting for.' },
    { id: 'breaker', label: 'Circuit breaker on the model provider', def: false, bool: true, tier: 'model', help: 'After 5 failures in a row, stop calling the provider for 5 seconds.' },
    { id: 'fallback', label: 'Answer with a safe template when the model fails', def: false, bool: true, tier: 'agent', help: 'The agent sends a short, pre-approved reply instead of failing. Some customers get a less helpful answer.' },
  ],
};
export const RUN = { base: 'Run the Monday surge', changed: 'Run the changed condition' };
export const BASE_TITLE = 'Result: the Monday surge';
export const HINTS = [
  'Run the surge once and open the tier table. Which tier has the longest wait line, and which tier is the customer really waiting for?',
  'The human reviewers are the slowest tier. Sending 30% of requests to them needs far more people than the policy floor requires, and an agent worker holds its place while it waits for a reviewer.',
  'Money alone will not pass both runs: the second condition punishes an agent that keeps calling a slow provider and keeps retrying. Think about how many questions need the model at all, how long to wait, and what a customer gets when the model fails.',
  'Partial answer: the reviewers fail first because 30% of requests go to them. The policy floor is 5%: set it there and size the reviewers from arrivals times handling time (about 36 requests a second, 5% of them, 2 s each, so about 4). Then decide what the agent should do when the model is slow.',
];
export const fmt = (c, v) => (c.id === 'cacheHit' ? (v === 0 ? 'no cache' : Math.round(v * 100) + '% of questions') : c.id === 'escalate' ? Math.round(v * 100) + '% of requests' : c.id === 'modelTimeoutMs' ? v / 1000 + ' s' : v + ' ' + c.unit);
export const show = (id, v) => (id === 'S2' || id === 'S4' ? (Math.round(v * 1000) / 10) + '%' : id === 'S3' ? v.toFixed(2) + ' per hour' : (Math.round(v / 100) / 10) + ' s');
export const defaults = () => Object.fromEntries(LAB.controls.map((c) => [c.id, c.def]));
export function clampControls(c) { const o = {}; for (const k of LAB.controls) { let v = c[k.id] ?? k.def; if (k.bool) o[k.id] = !!v; else { v = Number(v); if (!Number.isFinite(v)) v = k.def; o[k.id] = Math.min(k.max, Math.max(k.min, v)); } } return o; }
export function buildModel(raw) {
  const c = clampControls(raw);
  return {
    entry: 'gateway', clientTimeoutMs: 12000,
    nodes: {
      gateway: { replicas: c.gatewayReplicas, workersPerReplica: 60, svcMs: 10, queueMax: c.queueMax, timeoutMs: 11000, retries: 0, backoffMs: 100, dropStale: false, breaker: null, costPerReplicaHr: 0.05, calls: [{ to: 'agent', p: 1 }] },
      agent: { replicas: c.agentReplicas, workersPerReplica: 12, svcMs: 60, queueMax: c.queueMax, timeoutMs: c.modelTimeoutMs, retries: c.retries, backoffMs: 200, dropStale: c.dropStale, breaker: null, costPerReplicaHr: 0.1 + (c.cacheHit > 0 ? 0.2 / c.agentReplicas : 0), calls: [{ to: 'model', p: Math.round((1 - c.cacheHit) * 1000) / 1000, fallback: c.fallback }, { to: 'human', p: c.escalate }] },
      model: { replicas: c.modelUnits, workersPerReplica: 4, svcMs: 1200, queueMax: c.queueMax, timeoutMs: 8000, retries: 0, backoffMs: 100, dropStale: c.dropStale, breaker: c.breaker ? { threshold: 5, openMs: 5000 } : null, costPerReplicaHr: 0.45, calls: [] },
      human: { replicas: c.reviewers, workersPerReplica: 1, svcMs: 2000, queueMax: c.queueMax, timeoutMs: 10000, retries: 0, backoffMs: 100, dropStale: c.dropStale, breaker: null, costPerReplicaHr: 0.4, calls: [] },
    },
  };
}
