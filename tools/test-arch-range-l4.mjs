// Tests for the Level 4 Range lab "The agent desk" (site/training/architecture-academy/range/agent-desk.mjs) on engine 0.2.
// Positive control: the reasoned design passes both runs on forty seeds. Negative controls: the default fails; money alone fails; the policy floor
// cannot be lowered; no fallback fails the slow-provider run; retries without a breaker make it worse; receipts verify through the shared verifier.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { simulate, judge, variant, receipt } from '../site/training/architecture-academy/range/engine.mjs';
import { LAB, defaults, buildModel, clampControls } from '../site/training/architecture-academy/range/agent-desk.mjs';
import { verifySubmission } from '../site/training/architecture-academy/range/verify.mjs';

let n = 0; const ok = (name, fn) => Promise.resolve(fn()).then(() => { n++; console.log('ok ' + name); });
const sha = async (s) => crypto.createHash('sha256').update(s).digest('hex');
const RESILIENT = { gatewayReplicas: 1, agentReplicas: 4, cacheHit: 0.6, modelUnits: 6, modelTimeoutMs: 4000, escalate: 0.05, reviewers: 5, breaker: true, fallback: true, dropStale: true };
const go = (over, seed, changed) => { const model = buildModel({ ...defaults(), ...over }), workload = variant(LAB.workload, seed), injects = changed ? LAB.changed.injects : []; return { model, workload, injects, seed, result: simulate({ model, workload, injects, seed }) }; };
const verdict = (r, changed) => judge(r.result.metrics, changed ? LAB.changedScenarios : LAB.scenarios);
const pass = (o, s, ch) => verdict(go(o, s, ch), ch).every((v) => v.pass);

await ok('the default design fails the surge (negative control)', () => { const v = verdict(go({}, 7), false); assert.equal(v.find((x) => x.id === 'S2').pass, false); });
await ok('the reasoned design passes both runs on forty seeds (positive control)', () => { for (let s = 1; s <= 40; s++) for (const ch of [false, true]) assert.ok(pass(RESILIENT, s * 7919 + 13, ch), `seed ${s * 1117} changed=${ch}`); });
await ok('money alone fails the cost limit and the changed run (negative)', () => { const o = { gatewayReplicas: 2, agentReplicas: 8, modelUnits: 10, reviewers: 10 }; assert.equal(pass(o, 9, false), false); assert.equal(pass(o, 9, true), false); assert.ok(go(o, 9).result.metrics.costPerHour > 6); });
await ok('sending 30% to reviewers fails even with every other control sound (negative)', () => { assert.equal(pass({ ...RESILIENT, escalate: 0.3 }, 3, false), false); });
await ok('the policy floor cannot be lowered: escalate is clamped to 5% or more', () => { assert.equal(clampControls({ escalate: 0 }).escalate, 0.05); assert.equal(clampControls({ escalate: -1 }).escalate, 0.05); assert.equal(clampControls({ escalate: 9 }).escalate, 0.4); });
await ok('without the template fallback the slow-provider run fails (negative)', () => { assert.equal(pass({ ...RESILIENT, fallback: false }, 3, true), false); assert.ok(pass({ ...RESILIENT, fallback: false }, 3, false)); });
await ok('retries without a breaker make the slow-provider run worse (retry storm)', () => { const base = { ...RESILIENT, breaker: false }; const a = go({ ...base, retries: 0 }, 5, true).result.metrics, b = go({ ...base, retries: 3 }, 5, true).result.metrics; assert.ok(b.errorRate > a.errorRate, `${b.errorRate} vs ${a.errorRate}`); });
await ok('no cache fails the surge on errors (negative)', () => { assert.equal(pass({ ...RESILIENT, cacheHit: 0 }, 3, false), false); });
await ok('the lab runs in well under two seconds per run', () => { const t = Date.now(); go(RESILIENT, 1, true); assert.ok(Date.now() - t < 2000); });
await ok('the shared verifier re-runs an agent-desk submission and matches the browser-side receipt', async () => {
  for (const kind of ['base', 'changed']) {
    const seed = 4242, ch = kind === 'changed', x = go(RESILIENT, seed, ch);
    const rec = await receipt({ model: x.model, workload: x.workload, injects: x.injects, seed, scenarios: ch ? LAB.changedScenarios : LAB.scenarios }, x.result, sha);
    const v = await verifySubmission({ lab: 'agent-desk', kind, engine: rec.engine, seed, controls: clampControls({ ...defaults(), ...RESILIENT }), claimed: { inputHash: rec.inputHash, resultHash: rec.resultHash } }, sha);
    assert.equal(v.ok, true, kind); assert.equal(v.passed, true);
    const bad = await verifySubmission({ lab: 'agent-desk', kind, engine: rec.engine, seed, controls: { ...clampControls({ ...defaults(), ...RESILIENT }), reviewers: 2 }, claimed: { inputHash: rec.inputHash, resultHash: rec.resultHash } }, sha);
    assert.equal(bad.ok, false);
  }
});
console.log(`${n} tests passed`);
