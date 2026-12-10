// Tests for the Level 6 Range lab "The merger" (site/training/architecture-academy/range/the-merger.mjs) on engine 0.2.
// Positive control: the reasoned plan passes both runs on twenty seeds. Negative controls: the default fails; money alone fails the cost limit;
// the regulator and compliance limits cannot be exceeded; each decisive control removed fails; receipts verify through the shared verifier.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { simulate, judge, variant, receipt } from '../site/training/architecture-academy/range/engine.mjs';
import { LAB, defaults, buildModel, clampControls } from '../site/training/architecture-academy/range/the-merger.mjs';
import { verifySubmission } from '../site/training/architecture-academy/range/verify.mjs';

let n = 0; const ok = (name, fn) => Promise.resolve(fn()).then(() => { n++; console.log('ok ' + name); });
const sha = async (s) => crypto.createHash('sha256').update(s).digest('hex');
const PLAN = { layerReplicas: 5, migrate: 0.6, snapshot: 0.5, newReplicas: 3, legacyReplicas: 2, waitMs: 3000, breaker: true, fallback: true, dropStale: true };
const go = (over, seed, changed) => { const model = buildModel({ ...defaults(), ...over }), workload = variant(LAB.workload, seed), injects = changed ? LAB.changed.injects : []; return { model, workload, injects, seed, result: simulate({ model, workload, injects, seed }) }; };
const pass = (o, s, ch) => judge(go(o, s, ch).result.metrics, ch ? LAB.changedScenarios : LAB.scenarios).every((v) => v.pass);

await ok('the default design fails launch day (negative control)', () => assert.equal(pass({}, 7, false), false));
await ok('the changed condition slows the old system: it targets a node that exists', () => assert.ok(LAB.changed.injects.every((i) => i.node in buildModel(defaults()).nodes)));
await ok('the reasoned plan passes both runs on twenty seeds (positive control)', () => { for (let s = 1; s <= 20; s++) for (const ch of [false, true]) assert.ok(pass(PLAN, s * 7919 + 13, ch), `seed ${s * 7919 + 13} changed=${ch}`); });
await ok('the regulator and compliance limits cannot be exceeded', () => { assert.equal(clampControls({ migrate: 1 }).migrate, 0.6); assert.equal(clampControls({ snapshot: 0.9 }).snapshot, 0.5); assert.equal(clampControls({ legacyReplicas: 9 }).legacyReplicas, 3); });
await ok('money alone fails: three old-system servers break the cost limit (negative)', () => { const o = { ...PLAN, legacyReplicas: 3 }; assert.equal(pass(o, 9, false), false); assert.ok(go(o, 9).result.metrics.costPerHour > 4.5); });
await ok('buying everything fails on cost (negative)', () => assert.equal(pass({ portalReplicas: 6, layerReplicas: 12, migrate: 0.6, snapshot: 0.5, newReplicas: 8, legacyReplicas: 3 }, 9, false), false));
await ok('moving less than the allowed share fails (negative)', () => assert.equal(pass({ ...PLAN, migrate: 0.4 }, 3, false), false));
await ok('no snapshot fails (negative)', () => assert.equal(pass({ ...PLAN, snapshot: 0 }, 3, false), false));
await ok('one old-system server fails launch day (negative)', () => assert.equal(pass({ ...PLAN, legacyReplicas: 1 }, 3, false), false));
await ok('one new-platform server fails (negative)', () => assert.equal(pass({ ...PLAN, newReplicas: 1 }, 3, false), false));
await ok('no last-known-summary fallback fails the month-end run (negative)', () => { assert.equal(pass({ ...PLAN, fallback: false }, 3, true), false); });
await ok('waiting six seconds for the old system fails on some seeds (negative)', () => { let f = 0; for (let s = 1; s <= 6; s++) if (!pass({ ...PLAN, waitMs: 6000 }, s * 31, true) || !pass({ ...PLAN, waitMs: 6000 }, s * 31, false)) f++; assert.ok(f >= 1); });
await ok('retries without a breaker make the month-end run worse (retry storm)', () => { const base = { ...PLAN, breaker: false }; const a = go({ ...base, retries: 0 }, 5, true).result.metrics, b = go({ ...base, retries: 3 }, 5, true).result.metrics; assert.ok(b.errorRate >= a.errorRate && b.p95Ms >= a.p95Ms, `${a.errorRate}/${a.p95Ms} vs ${b.errorRate}/${b.p95Ms}`); });
await ok('a run takes well under two seconds', () => { const t = Date.now(); go(PLAN, 1, true); assert.ok(Date.now() - t < 2000); });
await ok('the shared verifier re-runs a the-merger submission and matches the browser-side receipt', async () => {
  for (const kind of ['base', 'changed']) {
    const seed = 4242, ch = kind === 'changed', x = go(PLAN, seed, ch);
    const rec = await receipt({ model: x.model, workload: x.workload, injects: x.injects, seed, scenarios: ch ? LAB.changedScenarios : LAB.scenarios }, x.result, sha);
    const c = clampControls({ ...defaults(), ...PLAN });
    const v = await verifySubmission({ lab: 'the-merger', kind, engine: rec.engine, seed, controls: c, claimed: { inputHash: rec.inputHash, resultHash: rec.resultHash } }, sha);
    assert.equal(v.ok, true, kind); assert.equal(v.passed, true);
    const bad = await verifySubmission({ lab: 'the-merger', kind, engine: rec.engine, seed, controls: { ...c, legacyReplicas: 1 }, claimed: { inputHash: rec.inputHash, resultHash: rec.resultHash } }, sha);
    assert.equal(bad.ok, false);
  }
});
console.log(`${n} tests passed`);
