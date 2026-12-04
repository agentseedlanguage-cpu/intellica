// Tests for the Architecture Range engine and the lunchtime-spike lab (site/training/architecture-academy/range/).
// Positive controls: the resilient design passes both runs on every seed tried. Negative controls: the default design fails, more servers alone fail
// the cost limit and the changed condition, retries without a breaker make the slow-database run worse, and a receipt changes when the seed changes.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { simulate, judge, variant, receipt, validateModel, rng as erng, canonical as ecanon, ENGINE_VERSION } from '../site/training/architecture-academy/range/engine.mjs';
import { rng as krng, canonical as kcanon, receipt as kreceipt } from './range/kernel.mjs';
import { LAB, defaults, buildModel, clampControls } from '../site/training/architecture-academy/range/lunchtime-spike.mjs';

let n = 0; const ok = (name, fn) => Promise.resolve(fn()).then(() => { n++; console.log('ok ' + name); });
const sha = async (s) => crypto.createHash('sha256').update(s).digest('hex');
const RESILIENT = { webReplicas: 4, apiReplicas: 5, cacheHit: 0.6, dbTimeoutMs: 400, breaker: true, fallback: true };
const go = (over, seed, changed) => { const model = buildModel({ ...defaults(), ...over }), workload = variant(LAB.workload, seed), injects = changed ? LAB.changed.injects : []; return { model, workload, injects, result: simulate({ model, workload, injects, seed }) }; };
const verdict = (r, changed) => judge(r.result.metrics, changed ? LAB.changedScenarios : LAB.scenarios);

await ok('engine rng and canonical JSON match the kernel', () => { const a = erng(42), b = krng(42); for (let i = 0; i < 1000; i++) assert.equal(a(), b()); assert.equal(ecanon({ b: 1, a: [2, { d: 1, c: 2 }] }), kcanon({ a: [2, { c: 2, d: 1 }], b: 1 })); });
await ok('same model, workload and seed give identical results', () => { const a = go({}, 5), b = go({}, 5); assert.deepEqual(a.result, b.result); });
await ok('a different seed gives a different result', () => { assert.notDeepEqual(go({}, 5).result.metrics, go({}, 6).result.metrics); });
await ok('the default design fails the spike on errors (negative control)', () => { const v = verdict(go({}, 7), false); assert.equal(v.find((x) => x.id === 'S2').pass, false); assert.ok(go({}, 7).result.metrics.errorRate > 0.1); });
await ok('the resilient design passes both runs on ten seeds (positive control)', () => { for (let s = 1; s <= 10; s++) { for (const ch of [false, true]) { const v = verdict(go(RESILIENT, s * 1117, ch), ch); assert.ok(v.every((x) => x.pass), `seed ${s * 1117} ${ch ? 'changed' : 'base'}: ${JSON.stringify(v.filter((x) => !x.pass))}`); } } });
await ok('more servers alone pass the spike but break the cost limit and the changed run (negative)', () => { const o = { webReplicas: 6, apiReplicas: 6 }; const b = verdict(go(o, 9), false), c = verdict(go(o, 9, true), true); assert.ok(b.find((x) => x.id === 'S2').pass); assert.equal(b.find((x) => x.id === 'S3').pass, false); assert.equal(c.find((x) => x.id === 'S4').pass, false); });
await ok('the cache without a fallback fails the slow database run (negative)', () => { const o = { ...RESILIENT, fallback: false }; assert.equal(verdict(go(o, 3, true), true).find((x) => x.id === 'S4').pass, false); });
await ok('retries without a breaker make the slow database run worse (retry storm)', () => { const base = { webReplicas: 4, apiReplicas: 5, cacheHit: 0.6, dbTimeoutMs: 400 }; const r0 = go({ ...base, retries: 0 }, 4, true).result.metrics, r3 = go({ ...base, retries: 3 }, 4, true).result.metrics; assert.ok(r3.errorRate > r0.errorRate + 0.05, `${r3.errorRate} vs ${r0.errorRate}`); assert.ok(r3.wastedWorkPct > r0.wastedWorkPct); });
await ok('invalid models are refused with a plain message', () => {
  const m = buildModel(defaults());
  assert.match(validateModel({ ...m, entry: 'nope' }).join(), /entry node is missing/);
  const cyc = structuredClone(m); cyc.nodes.db.calls = [{ to: 'web', p: 1 }]; assert.match(validateModel(cyc).join(), /cycle/);
  const bad = structuredClone(m); bad.nodes.api.retries = 9; assert.match(validateModel(bad).join(), /retries/);
  const ghost = structuredClone(m); ghost.nodes.api.calls = [{ to: 'ghost', p: 1 }]; assert.match(validateModel(ghost).join(), /does not exist/);
  assert.throws(() => simulate({ model: { ...m, entry: 'nope' }, workload: LAB.workload, seed: 1 }), /invalid model/);
});
await ok('out-of-range control values are clamped, so any slider state is a valid model', () => { const c = clampControls({ webReplicas: 99, apiReplicas: -4, cacheHit: 5, retries: 'x', breaker: 1 }); assert.equal(c.webReplicas, 12); assert.equal(c.apiReplicas, 1); assert.equal(c.cacheHit, 0.9); assert.equal(c.retries, 0); assert.equal(c.breaker, true); assert.deepEqual(validateModel(buildModel(c)), []); });
await ok('variants are deterministic, differ per learner and stay within 10%', () => { const a = variant(LAB.workload, 1), a2 = variant(LAB.workload, 1), b = variant(LAB.workload, 2); assert.deepEqual(a, a2); assert.notDeepEqual(a, b); assert.ok(Math.abs(a.baseRps / 120 - 1) <= 0.1 + 1e-9); });
await ok('receipts: same inputs give the same hashes; a different seed or design changes them', async () => {
  const mk = async (over, seed) => { const x = go(over, seed); return receipt({ model: x.model, workload: x.workload, injects: x.injects, seed, scenarios: LAB.scenarios }, x.result, sha); };
  const r1 = await mk({}, 5), r2 = await mk({}, 5), r3 = await mk({}, 6), r4 = await mk({ webReplicas: 3 }, 5);
  assert.deepEqual(r1, r2); assert.notEqual(r1.inputHash, r3.inputHash); assert.notEqual(r1.resultHash, r3.resultHash); assert.notEqual(r1.inputHash, r4.inputHash); assert.equal(r1.inputHash.length, 64); assert.equal(r1.engine, ENGINE_VERSION);
});
await ok('kernel receipt hash now includes the seed (defect recorded in the cp66 review)', async () => {
  const model = { entry: 'web', nodes: { web: { capacity: 400, replicas: 2, baseMs: 20, timeoutMs: 2000, retries: 0, costPerHr: 0.1 } }, edges: [] };
  const args = { model, workload: { baseRps: 100, spikes: [] }, injects: [], durationS: 20, scenarios: [{ id: 'S1', label: 'p95', metric: 'p95Ms', op: '<=', value: 800 }], sha256: sha };
  const a = await kreceipt({ ...args, seed: 1 }), b = await kreceipt({ ...args, seed: 2 });
  assert.notEqual(a.modelHash, b.modelHash);
});
await ok('the whole lab runs in well under two seconds per run', () => { const t = Date.now(); go(RESILIENT, 1, true); assert.ok(Date.now() - t < 2000); });
console.log(`${n} tests passed`);
