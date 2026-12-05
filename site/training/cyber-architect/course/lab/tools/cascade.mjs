// Range lab definition: "The agent platform under load" (Cyber Level 3, lessons 7 and 9). Pure data and one builder, shared by the page, the tests and any server that re-runs a submission.
// It runs on the shared Range engine (site/training/architecture-academy/range/engine.mjs). The company is invented (Illustrative); costs are invented units per replica per hour.
export const LAB = {
  id: 'agent-cascade', title: 'The agent platform under load', engine: '0.2.0',
  workload: { baseRps: 20, durationS: 300, spikes: [{ t0: 60, t1: 180, mult: 3 }] },
  changed: { id: 'slow-tool', label: 'Changed condition: the supplier tool slows eightfold for 60 seconds, in the middle of the spike', injects: [{ kind: 'slow', node: 'tool', factor: 8, t0: 100, t1: 160 }] },
  scenarios: [
    { id: 'S1', label: 'p95 response time at most 2,500 ms', metric: 'p95Ms', op: '<=', value: 2500 },
    { id: 'S2', label: 'Failed or timed-out requests at most 1%', metric: 'errorRate', op: '<=', value: 0.01 },
    { id: 'S3', label: 'Running cost at most 3.00 per hour', metric: 'costPerHour', op: '<=', value: 3.0 },
  ],
  changedScenarios: [
    { id: 'S1', label: 'p95 response time at most 2,500 ms', metric: 'p95Ms', op: '<=', value: 2500 },
    { id: 'S4', label: 'Failed or timed-out requests at most 2% while the tool is slow', metric: 'errorRate', op: '<=', value: 0.02 },
    { id: 'S5', label: 'Work spent on requests nobody is waiting for at most 10%', metric: 'wastedWorkPct', op: '<=', value: 10 },
    { id: 'S3', label: 'Running cost at most 3.00 per hour', metric: 'costPerHour', op: '<=', value: 3.0 },
  ],
  controls: [
    { id: 'agentReplicas', label: 'Agent workers', min: 1, max: 12, step: 1, def: 3, unit: 'workers', tier: 'agent', help: 'Each agent worker handles 4 tasks at once and holds its slot while the task waits for the tool. Costs 0.30 per hour.' },
    { id: 'toolReplicas', label: 'Tool servers', min: 1, max: 6, step: 1, def: 1, unit: 'servers', tier: 'tool', help: 'Each tool server handles 10 calls at once, about 120 ms each. Costs 0.10 per hour.' },
    { id: 'queueMax', label: 'Waiting room per tier', min: 0, max: 200, step: 10, def: 150, unit: 'requests', tier: 'all', help: 'Requests beyond this wait length are turned away at once, and they never wait for a worker.' },
    { id: 'toolTimeoutMs', label: 'Agent waits for the tool', min: 200, max: 5000, step: 100, def: 5000, unit: 'ms', tier: 'agent', help: 'How long the agent waits for one tool call before giving up.' },
    { id: 'retries', label: 'Agent retries a failed tool call', min: 0, max: 5, step: 1, def: 3, unit: 'times', tier: 'agent', help: 'Each retry is more load on the tool at the moment it is struggling.' },
    { id: 'dropStale', label: 'Cancel work whose caller has given up', def: false, bool: true, tier: 'agent', help: 'Without this, a tier keeps working on tasks nobody is waiting for, and you pay for it.' },
    { id: 'breaker', label: 'Circuit breaker on the tool', def: false, bool: true, tier: 'tool', help: 'After 5 failures in a row, stop calling the tool for 5 seconds.' },
    { id: 'fallback', label: 'Queue to a human when the tool fails', def: false, bool: true, tier: 'agent', help: 'The agent hands the task to a person instead of failing. The answer is delayed; it is counted as degraded, not failed.' },
  ],
};
export const defaults = () => Object.fromEntries(LAB.controls.map((c) => [c.id, c.def]));
export function clampControls(c) { const o = {}; for (const k of LAB.controls) { let v = c[k.id] ?? k.def; if (k.bool) o[k.id] = !!v; else { v = Number(v); if (!Number.isFinite(v)) v = k.def; o[k.id] = Math.min(k.max, Math.max(k.min, v)); } } return o; }
export function buildModel(raw) {
  const c = clampControls(raw);
  return {
    entry: 'gateway', clientTimeoutMs: 8000,
    nodes: {
      gateway: { replicas: 1, workersPerReplica: 40, svcMs: 5, queueMax: c.queueMax, timeoutMs: 7500, retries: 0, backoffMs: 100, dropStale: false, breaker: null, costPerReplicaHr: 0.05, calls: [{ to: 'agent', p: 1 }] },
      agent: { replicas: c.agentReplicas, workersPerReplica: 4, svcMs: 300, queueMax: c.queueMax, timeoutMs: c.toolTimeoutMs, retries: c.retries, backoffMs: 150, dropStale: c.dropStale, breaker: null, costPerReplicaHr: 0.3, calls: [{ to: 'tool', p: 1, fallback: c.fallback }] },
      tool: { replicas: c.toolReplicas, workersPerReplica: 10, svcMs: 120, queueMax: c.queueMax, timeoutMs: 1000, retries: 0, backoffMs: 100, dropStale: c.dropStale, breaker: c.breaker ? { threshold: 5, openMs: 5000 } : null, costPerReplicaHr: 0.1, calls: [] },
    },
  };
}
