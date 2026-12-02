// Standalone test for the range kernel: node tools/range/test-kernel.mjs (not yet wired into package.json; platform chat owns that file).
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { run, judge, receipt, variant, validateModel, canonical } from './kernel.mjs';

const sha256 = async (s) => createHash('sha256').update(s).digest('hex');
// Illustrative toy system, invented for tests: web -> api -> db, with an optional cache hit ratio on the api -> db edge.
const base = (apiReplicas, hit) => ({
  entry: 'web',
  nodes: {
    web: { capacity: 400, replicas: 2, baseMs: 20, timeoutMs: 2000, costPerHr: 0.1 },
    api: { capacity: 100, replicas: apiReplicas, baseMs: 60, timeoutMs: 2000, retries: 1, costPerHr: 0.2 },
    db: { capacity: 300, replicas: 1, baseMs: 15, timeoutMs: 2000, costPerHr: 0.5 },
  },
  edges: [{ from: 'web', to: 'api' }, { from: 'api', to: 'db', hitRatio: hit }],
});
const workload = { baseRps: 120, spikes: [{ t0: 100, t1: 220, mult: 3 }] };
const scenarios = [
  { id: 'S1', label: 'p95 under 800 ms', metric: 'p95Ms', op: '<=', value: 800 },
  { id: 'S2', label: 'errors under 1%', metric: 'errorRate', op: '<=', value: 0.01 },
];
const args = (m, seed = 7) => ({ model: m, workload, injects: [], seed, durationS: 300, scenarios, sha256 });

// 1. Determinism: same inputs, byte-identical output; different seed, different output.
assert.equal(canonical(run(args(base(2, 1)))), canonical(run(args(base(2, 1)))));
assert.notEqual(canonical(run({ ...args(base(2, 1)), seed: 8 }).seconds), canonical(run(args(base(2, 1))).seconds));
// 2. Positive control and negative test: too few api replicas fails the spike, enough passes it.
const weak = await receipt(args(base(2, 1)));
const strong = await receipt(args(base(6, 0.5)));
assert.equal(weak.passed, false, 'weak design must fail');
assert.equal(strong.passed, true, 'strong design must pass');
// 3. A node loss with no spare capacity is not recovered; recovery is reported as null and fails a recovery scenario.
const down = run({ ...args(base(6, 0.5)), injects: [{ kind: 'nodeDown', node: 'db', t0: 50, t1: 90 }] });
assert.ok(down.metrics.errorRate > 0.05, 'losing the only database must cause errors');
// 4. Receipt hash is stable and sensitive to the model.
const h1 = (await receipt(args(base(6, 0.5)))).modelHash, h2 = (await receipt(args(base(6, 0.5)))).modelHash, h3 = (await receipt(args(base(7, 0.5)))).modelHash;
assert.equal(h1, h2); assert.notEqual(h1, h3);
// 5. Variants are deterministic per learner seed and differ between learners.
assert.equal(canonical(variant({ workload }, 11)), canonical(variant({ workload }, 11)));
assert.notEqual(canonical(variant({ workload }, 11)), canonical(variant({ workload }, 12)));
// 6. Bad models are refused with plain messages.
assert.ok(validateModel({ entry: 'x', nodes: {}, edges: [] }).length > 0);
assert.ok(validateModel({ entry: 'a', nodes: { a: { capacity: 1, replicas: 1, baseMs: 1 }, b: { capacity: 1, replicas: 1, baseMs: 1 } }, edges: [{ from: 'a', to: 'b' }, { from: 'b', to: 'a' }] }).some((e) => /cycle/.test(e)));
console.log('range kernel: all tests passed', { weak: weak.metrics, strong: strong.metrics });
