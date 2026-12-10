// Tests for the Level 5 lab "The drift" (range/drift.mjs, engine drift-0.1.0, registered by platform in cp80 under REQ-0202).
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as D from '../site/training/architecture-academy/range/drift.mjs';
const sha = async (s) => crypto.createHash('sha256').update(s).digest('hex');
let n = 0; const ok = (name, fn) => Promise.resolve(fn()).then(() => { n++; console.log('ok ' + name); });
const ref = D.referenceRules();
const pass = (r, kind, s) => D.judge(D.evaluate(kind, s, r).metrics).every((v) => v.pass);
const forty = (r, kind) => { let p = 0; for (let s = 1; s <= 40; s++) if (pass(r, kind, s * 7919 + 13)) p++; return p; };
await ok('the reference rules pass both runs on forty seeds (positive control)', () => { assert.equal(forty(ref, 'base'), 40); assert.equal(forty(ref, 'changed'), 40); });
await ok('no rules catch nothing (negative control)', () => { const m = D.evaluate('base', 5, D.defaultRules()).metrics; assert.equal(m.caught, 0); assert.ok(m.missed >= 8); });
await ok('strict rules with the ratchet off block everything and leave the build red on day one', () => { const m = D.evaluate('base', 5, { ...ref, ratchet: 0 }).metrics; assert.equal(m.baselineRed, 1); assert.ok(m.falseBlocks >= 15); });
await ok('a ratchet that only blocks new violations misses a hub that grows', () => { assert.equal(forty({ ...ref, ratchet: 1 }, 'base'), 0); });
await ok('a fan-out limit of 9 blocks a good change and 11 misses a bad one', () => { assert.equal(forty({ ...ref, maxFanOut: 9 }, 'base'), 0); assert.equal(forty({ ...ref, maxFanOut: 11 }, 'base'), 0); });
await ok('leaving out the integration layer passes some weeks but fails next quarter', () => { const m = ref.matrix.map((v, i) => (Math.floor(i / 5) === 4 || i % 5 === 4 ? true : v)); assert.equal(forty({ ...ref, matrix: m }, 'changed'), 0); });
await ok('dropping the cycle rule or the payments rule fails', () => { assert.equal(forty({ ...ref, noCycles: false }, 'base'), 0); assert.equal(forty({ ...ref, gatewayOnly: false }, 'base'), 0); });
await ok('the same seed gives the same changes and the same result', () => { assert.deepEqual(D.generate('base', 77), D.generate('base', 77)); assert.notDeepEqual(D.generate('base', 77), D.generate('base', 78)); assert.deepEqual(D.evaluate('changed', 9, ref), D.evaluate('changed', 9, ref)); });
await ok('clampRules makes any input valid', () => { const c = D.clampRules({ matrix: [1], maxFanOut: 99, ratchet: 7, noCycles: 'x' }); assert.equal(c.matrix.length, 25); assert.equal(c.maxFanOut, 20); assert.equal(c.ratchet, 0); assert.equal(c.noCycles, true); });
await ok('receipts verify, and a changed rule or a forged hash does not', async () => {
  for (const kind of ['base', 'changed']) {
    const seed = 4242, res = D.evaluate(kind, seed, ref), rec = await D.makeReceipt(kind, seed, ref, res, sha);
    const good = await D.verifyRun({ lab: 'the-drift', kind, engine: D.ENGINE, seed, controls: ref, claimed: { inputHash: rec.inputHash, resultHash: rec.resultHash } }, sha);
    assert.equal(good.ok, true); assert.equal(good.passed, true);
    const bad = await D.verifyRun({ lab: 'the-drift', kind, engine: D.ENGINE, seed, controls: { ...ref, maxFanOut: 12 }, claimed: { inputHash: rec.inputHash, resultHash: rec.resultHash } }, sha);
    assert.equal(bad.ok, false);
    const forged = await D.verifyRun({ lab: 'the-drift', kind, engine: D.ENGINE, seed, controls: ref, claimed: { inputHash: rec.inputHash, resultHash: 'f'.repeat(64) } }, sha);
    assert.equal(forged.ok, false);
  }
});
console.log(`${n} tests passed`);
