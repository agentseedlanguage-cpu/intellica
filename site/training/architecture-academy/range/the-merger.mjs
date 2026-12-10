// Lab definition: "The merger" (Level 6, Lead Architect). Pure data and one builder, shared by the page, the tests and any server that re-runs a submission.
// The companies are invented (Illustrative). Costs are per unit per hour in invented currency units, chosen so that keeping the old system alive and over-provisioning both have a price.
// Two rules of the brief, set by people the architect does not control, are enforced by clamping the controls:
//   1. Regulator sign-off covers moving at most 60% of the acquired customers before day one (migrate is capped at 0.6).
//   2. Policy balances must be live for at least half of the legacy reads, so at most 50% of legacy reads may come from a snapshot (snapshot is capped at 0.5).
// The old system also has a licence ceiling of 3 servers, so the architect cannot simply buy a way out.
export const LAB = {
  id: 'the-merger', title: 'The merger', engine: '0.2.0',
  workload: { baseRps: 20, durationS: 300, spikes: [{ t0: 60, t1: 180, mult: 2.5 }] },
  changed: { id: 'month-end-batch', label: 'Changed condition: the old system runs its month-end batch and answers eight times slower for 60 seconds, in the middle of the launch surge', injects: [{ kind: 'slow', node: 'old', factor: 8, t0: 100, t1: 160 }] },
  scenarios: [
    { id: 'S1', label: 'p95 response time at most 4 s', metric: 'p95Ms', op: '<=', value: 4000 },
    { id: 'S2', label: 'Failed or timed-out requests at most 2%', metric: 'errorRate', op: '<=', value: 0.02 },
    { id: 'S3', label: 'Running cost at most 4.50 per hour', metric: 'costPerHour', op: '<=', value: 4.5 },
    { id: 'S5', label: 'Customers shown an out-of-date summary at most 8%', metric: 'degradedPct', op: '<=', value: 8 },
  ],
  changedScenarios: [
    { id: 'S1', label: 'p95 response time at most 4 s', metric: 'p95Ms', op: '<=', value: 4000 },
    { id: 'S4', label: 'Failed or timed-out requests at most 4% while the old system is slow', metric: 'errorRate', op: '<=', value: 0.04 },
    { id: 'S3', label: 'Running cost at most 4.50 per hour', metric: 'costPerHour', op: '<=', value: 4.5 },
    { id: 'S6', label: 'Customers shown an out-of-date summary at most 12% while the old system is slow', metric: 'degradedPct', op: '<=', value: 14 },
  ],
  groups: { front: 'Front door', layer: 'Integration layer', plan: 'Migration plan', neu: 'New platform', old: 'Old system', all: 'All tiers' },
  controls: [
    { id: 'portalReplicas', label: 'Front door servers', min: 1, max: 6, step: 1, def: 1, unit: 'servers', tier: 'front', help: 'Each server holds 60 open requests. Costs 0.05 per hour.' },
    { id: 'layerReplicas', label: 'Integration layer workers', min: 1, max: 12, step: 1, def: 4, unit: 'workers', tier: 'layer', help: 'The layer gives customers one answer from two systems. Each worker runs 12 requests at once and keeps its place while the platforms answer. Costs 0.10 per hour.' },
    { id: 'migrate', label: 'Customers moved to the new platform before day one', min: 0, max: 0.6, step: 0.1, def: 0, unit: 'of customers', tier: 'plan', help: 'Moved customers no longer need the old system. Regulator sign-off covers at most 60%, so the old system stays for the rest. Every customer still needs the new platform for sign-in and profile; moved customers need it for their policies too.' },
    { id: 'snapshot', label: 'Old-system reads answered from a nightly snapshot', min: 0, max: 0.5, step: 0.1, def: 0, unit: 'of reads', tier: 'plan', help: 'A copy of old-system data, up to a day old. Policy rule: balances must be live for at least half of the old-system reads, so the most you may serve from the copy is 50%. Any snapshot costs 0.25 per hour.' },
    { id: 'newReplicas', label: 'New platform servers', min: 1, max: 8, step: 1, def: 1, unit: 'servers', tier: 'neu', help: 'Each server runs 6 requests at once, about 0.25 s each. Costs 0.30 per hour.' },
    { id: 'legacyReplicas', label: 'Old system servers', min: 1, max: 3, step: 1, def: 1, unit: 'servers', tier: 'old', help: 'Each server runs 4 requests at once, about 0.8 s each. The licence allows at most 3. Costs 1.10 per hour.' },
    { id: 'waitMs', label: 'Layer waits for one call', min: 500, max: 6000, step: 500, def: 6000, unit: 'ms', tier: 'layer', help: 'How long the layer waits for one call to the old system or the new platform before giving up.' },
    { id: 'retries', label: 'Layer retries a failed call', min: 0, max: 5, step: 1, def: 0, unit: 'times', tier: 'layer', help: 'A retry is more load on the old system at the moment it is struggling.' },
    { id: 'queueMax', label: 'Waiting room per tier', min: 0, max: 200, step: 10, def: 50, unit: 'requests', tier: 'all', help: 'Requests beyond this wait length are turned away at once.' },
    { id: 'dropStale', label: 'Drop requests whose customer has given up', def: false, bool: true, tier: 'layer', help: 'Without this, a tier keeps working on requests nobody is waiting for.' },
    { id: 'breaker', label: 'Circuit breaker on the old system', def: false, bool: true, tier: 'old', help: 'After 5 failures in a row, stop calling the old system for 5 seconds.' },
    { id: 'fallback', label: 'Show a last-known policy summary when the old system fails', def: false, bool: true, tier: 'layer', help: 'The customer sees the summary from the last snapshot with a banner, instead of an error. Some customers see out-of-date details.' },
  ],
};
export const RUN = { base: 'Run launch day', changed: 'Run the changed condition' };
export const BASE_TITLE = 'Result: launch day';
export const HINTS = [
  'Run launch day once and open the tier table. Which tier has the longest wait line, and which system is every customer on the old side waiting for?',
  'The old system is the slowest and the only one you cannot scale past three servers. Every customer you move, and every read you answer from the snapshot, is a request it never has to handle. But the new platform has to take the extra load.',
  'Money alone will not pass: the old system is expensive, so servers there blow the cost limit, and the changed condition punishes a layer that keeps calling it and keeps retrying. Think about how many customers need the old system at all, how long to wait for it, and what a customer sees when it fails.',
  'Partial answer: the old system can handle about 5 requests per second per server. Launch day peaks near 50 requests per second, so the old system sees 50 times the share not moved times the share not answered from the snapshot. Move the most you are allowed, use the snapshot to the allowed limit, size the old system from that, then decide what the layer shows when the old system is slow.',
];
export const fmt = (c, v) => (c.id === 'migrate' ? (v === 0 ? 'none' : Math.round(v * 100) + '% of customers') : c.id === 'snapshot' ? (v === 0 ? 'no snapshot' : Math.round(v * 100) + '% of reads') : c.id === 'waitMs' ? v / 1000 + ' s' : v + ' ' + c.unit);
export const show = (id, v) => (id === 'S2' || id === 'S4' ? (Math.round(v * 1000) / 10) + '%' : id === 'S5' || id === 'S6' ? (Math.round(v * 10) / 10) + '%' : id === 'S3' ? v.toFixed(2) + ' per hour' : (Math.round(v / 100) / 10) + ' s');
export const defaults = () => Object.fromEntries(LAB.controls.map((c) => [c.id, c.def]));
export function clampControls(c) { const o = {}; for (const k of LAB.controls) { let v = c[k.id] ?? k.def; if (k.bool) o[k.id] = !!v; else { v = Number(v); if (!Number.isFinite(v)) v = k.def; o[k.id] = Math.min(k.max, Math.max(k.min, v)); } } return o; }
export function buildModel(raw) {
  const c = clampControls(raw), r3 = (x) => Math.round(x * 1000) / 1000;
  return {
    entry: 'portal', clientTimeoutMs: 10000,
    nodes: {
      portal: { replicas: c.portalReplicas, workersPerReplica: 60, svcMs: 10, queueMax: c.queueMax, timeoutMs: 9000, retries: 0, backoffMs: 100, dropStale: false, breaker: null, costPerReplicaHr: 0.05, calls: [{ to: 'layer', p: 1 }] },
      layer: { replicas: c.layerReplicas, workersPerReplica: 12, svcMs: 50, queueMax: c.queueMax, timeoutMs: c.waitMs, retries: c.retries, backoffMs: 200, dropStale: c.dropStale, breaker: null, costPerReplicaHr: 0.1 + (c.snapshot > 0 ? 0.25 / c.layerReplicas : 0), calls: [{ to: 'neu', p: r3(0.35 + 0.65 * c.migrate) }, { to: 'old', p: r3((1 - c.migrate) * (1 - c.snapshot)), fallback: c.fallback }] },
      neu: { replicas: c.newReplicas, workersPerReplica: 6, svcMs: 250, queueMax: c.queueMax, timeoutMs: 8000, retries: 0, backoffMs: 100, dropStale: c.dropStale, breaker: null, costPerReplicaHr: 0.3, calls: [] },
      old: { replicas: c.legacyReplicas, workersPerReplica: 4, svcMs: 800, queueMax: c.queueMax, timeoutMs: 8000, retries: 0, backoffMs: 100, dropStale: c.dropStale, breaker: c.breaker ? { threshold: 5, openMs: 5000 } : null, costPerReplicaHr: 1.1, calls: [] },
    },
  };
}
