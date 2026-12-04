// Tests for the AI governance sweep range v0.1 (Lesson 1 and 2 discovery lab).
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { makeCase, publicCase, score, judge, receipt, receiptLine, ROUTES, DATA } from './aigov-range/sweep.mjs';
const sha256 = async (s) => createHash('sha256').update(s).digest('hex');
const perfect = (c) => Object.fromEntries(c.key.map((k) => [k.item, { ai: true, route: k.route, data: k.data }]));
for (const seed of [1, 7, 42, 2026]) {
  const c = makeCase(seed);
  assert.equal(c.key.length, 8, 'eight AI uses'); assert.equal(c.items.length, 13, 'eight AI lines and five decoys');
  assert.equal(new Set(c.items.map((i) => i.id)).size, 13); assert.equal(new Set(c.key.map((k) => k.use)).size, 8);
  for (const k of c.key) { assert.ok(ROUTES.includes(k.route) && DATA.includes(k.data)); }
  // positive control: perfect answers pass every scenario
  const r = score(c, perfect(c)); assert.equal(r.metrics.recall, 1); assert.equal(r.metrics.falseAlarms, 0); assert.ok(judge(r).every((v) => v.pass), `seed ${seed}`);
  // negative controls
  const ids = c.key.map((k) => k.item);
  const half = Object.fromEntries(ids.slice(0, 3).map((i) => [i, perfect(c)[i]]));
  assert.ok(!judge(score(c, half))[0].pass, 'finding 3 of 8 fails recall');
  const decoy = c.items.find((i) => !i.use); const alarms = { ...perfect(c) }; for (const i of c.items.filter((x) => !x.use).slice(0, 3)) alarms[i.id] = { ai: true, route: 'feature', data: 'public' };
  assert.ok(!judge(score(c, alarms))[1].pass, 'three false alarms fail S2'); assert.ok(decoy);
  const wrong = Object.fromEntries(c.key.map((k) => [k.item, { ai: true, route: ROUTES[(ROUTES.indexOf(k.route) + 1) % 4], data: k.data }]));
  assert.ok(!judge(score(c, wrong))[2].pass, 'wrong routes fail S3'); assert.equal(score(c, wrong).metrics.dataAccuracy, 1);
  assert.equal(score(c, {}).metrics.found, 0, 'no answers: nothing found, no false alarms'); assert.equal(score(c, {}).metrics.falseAlarms, 0);
  // the public case leaks no truth
  const p = publicCase(seed); assert.ok(p.items.every((i) => !('use' in i) && !('route' in i) && !('data' in i) && !('truth' in i)), 'no truth fields in the public case');
  assert.ok(!JSON.stringify(p).includes('"key"'));
}
// calibration (range lab guide): the default fails, obvious shortcuts fail a second way, correct reasoning passes on at least ten seeds with margin
for (let seed = 100; seed < 112; seed++) {
  const c = makeCase(seed), ok = score(c, perfect(c));
  assert.ok(judge(ok).every((v) => v.pass), `perfect answers pass on seed ${seed}`);
  assert.ok(!judge(score(c, {})).every((v) => v.pass), 'doing nothing fails');
  const everything = Object.fromEntries(c.items.map((i) => [i.id, { ai: true, route: 'feature', data: 'personal' }]));
  assert.ok(!judge(score(c, everything))[1].pass, 'flagging every line fails on false alarms');
  const onlyBuys = Object.fromEntries(c.key.filter((k) => k.route === 'purchased' || k.route === 'build').map((k) => [k.item, { ai: true, route: k.route, data: k.data }]));
  assert.ok(!judge(score(c, onlyBuys))[0].pass, 'looking only at purchases and projects misses the switched-on features and staff accounts');
}
// determinism and variants: same seed same case, different seeds differ but keep the structure
assert.deepEqual(makeCase(7), makeCase(7)); assert.notDeepEqual(makeCase(7).items.map((i) => i.text), makeCase(8).items.map((i) => i.text));
assert.notDeepEqual(makeCase(7).key.map((k) => k.use), makeCase(9).key.map((k) => k.use));
// receipt: stable hash, changes with answers, one-line text
const c7 = makeCase(7), a = await receipt({ seed: 7, answers: perfect(c7), sha256 }), a2 = await receipt({ seed: 7, answers: perfect(c7), sha256 });
assert.deepEqual(a, a2); assert.equal(a.passed, true); assert.match(a.modelHash, /^[0-9a-f]{64}$/);
const b = await receipt({ seed: 7, answers: {}, sha256 }); assert.notEqual(b.modelHash, a.modelHash); assert.equal(b.passed, false);
assert.match(receiptLine(a), /^SWEEP aigov-sweep-0\.1\.0 seed 7 hash [0-9a-f]{8}: found 8 of 8, false alarms 0, route accuracy 100 percent, data accuracy 100 percent, passed\.$/);
console.log('ai governance sweep range: ok');
