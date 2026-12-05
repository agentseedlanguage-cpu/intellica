// Tests for the AI governance inventory build, tier challenge and rule tester ranges v0.1 (Level 1, lessons 2 to 4): positive control, three or more negatives each,
// calibration on twelve seeds, determinism, receipts, and no truth leaking into the public case.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import * as I from './aigov-range/inventory.mjs';
import * as T from './aigov-range/tier.mjs';
import * as R from './aigov-range/rules.mjs';
const sha256 = async (s) => createHash('sha256').update(s).digest('hex');
const SEEDS = Array.from({ length: 12 }, (_, i) => 200 + i * 7);
const allPass = (v) => v.every((x) => x.pass);
// ---------- inventory build ----------
for (const seed of SEEDS) {
  const c = I.makeInventoryCase(seed), perfect = I.perfectLines(c);
  assert.equal(c.key.length, 6); assert.ok(c.items.length >= 9 && c.items.length <= 15);
  assert.ok(allPass(I.judge(I.score(c, perfect))), `perfect register passes on seed ${seed}`);
  assert.ok(!allPass(I.judge(I.score(c, []))), 'an empty register fails');
  // one line per sighting instead of one per use: splits uses that were seen twice, when there are any
  const perItem = c.items.filter((i) => i.use).map((i) => { const k = c.key.find((x) => x.use === i.use); return { name: k.name, owner: k.owner, purpose: k.purpose, data: k.data, tier: 'Medium', items: [i.id] }; });
  if (c.key.some((k) => k.items.length > 1)) assert.ok(!I.judge(I.score(c, perItem))[1].pass, 'one line per sighting splits a use');
  // everything in one line mixes uses
  assert.ok(!I.judge(I.score(c, [{ ...perfect[0], items: c.items.map((i) => i.id) }]))[2].pass, 'one big line mixes uses');
  // recording a decoy
  const decoy = c.items.find((i) => !i.use); assert.ok(!I.judge(I.score(c, [...perfect, { name: 'Spelling aid', owner: 'IT lead', purpose: 'check spelling', data: 'public', tier: 'Low', items: [decoy.id] }]))[3].pass, 'a decoy recorded');
  // wrong owners and missing fields
  assert.ok(!I.judge(I.score(c, perfect.map((l) => ({ ...l, owner: 'IT lead' }))))[4].pass || c.key.every((k) => k.owner === 'IT lead'), 'wrong owners fail');
  assert.ok(!I.judge(I.score(c, perfect.map((l) => ({ ...l, purpose: '' }))))[5].pass, 'a missing purpose is an unfinished line');
  const p = I.publicInventoryCase(seed); assert.ok(p.items.every((i) => !('use' in i)) && !JSON.stringify(p).includes('"key"'));
}
assert.deepEqual(I.makeInventoryCase(5), I.makeInventoryCase(5)); assert.notDeepEqual(I.makeInventoryCase(5).items, I.makeInventoryCase(6).items);
{ const c = I.makeInventoryCase(5), a = await I.receipt({ seed: 5, lines: I.perfectLines(c), sha256 }), a2 = await I.receipt({ seed: 5, lines: I.perfectLines(c), sha256 }), b = await I.receipt({ seed: 5, lines: [], sha256 });
  assert.deepEqual(a, a2); assert.equal(a.passed, true); assert.equal(b.passed, false); assert.notEqual(a.modelHash, b.modelHash); assert.match(I.receiptLine(a), /^INVENTORY aigov-inventory-0\.1\.0 seed 5 hash [0-9a-f]{8}: 6 of 6 uses recorded in 6 lines/);
  assert.ok(/AI-1: [^.]+\. OWNER: [^.]+\. PURPOSE: [^.]+\. DATA: [^.]+\. TIER: Medium\./.test(I.toText(I.perfectLines(c))), 'the register text is valid inventory lines'); }
// ---------- tier challenge ----------
for (const seed of SEEDS) {
  const c = T.makeTierCase(seed), ok = T.score(c, T.REFERENCE_RULE);
  assert.equal(c.uses.length, 10); assert.ok(allPass(T.judge(ok)), `the reference rule passes on seed ${seed}`);
  const anyYes = { use: T.REFERENCE_RULE.use, high: 1, medium: 1 }; assert.ok(!allPass(T.judge(T.score(c, anyYes))), 'any yes means High: too cautious');
  const strict = { use: T.REFERENCE_RULE.use, high: 5, medium: 3 }; assert.ok(!T.judge(T.score(c, strict))[1].pass || !c.uses.some((u) => u.tier === 'High' && Object.values(u.a).filter(Boolean).length === 4), 'High only at five misses High uses');
  const noCheck = { use: { ...T.REFERENCE_RULE.use, nocheck: false }, high: 4, medium: 2 }; assert.ok(!allPass(T.judge(T.score(c, noCheck))), 'ignoring the question about checking fails');
  assert.ok(!T.judge(T.score(c, { use: { person: true, nocheck: false, data: false, hard: false, public: false }, high: 1, medium: 1 }))[3].pass, 'counting one question fails');
  const p = T.publicTierCase(seed); assert.ok(p.uses.every((u) => !('tier' in u)));
}
assert.deepEqual(T.makeTierCase(9), T.makeTierCase(9)); assert.notDeepEqual(T.makeTierCase(9).uses.map((u) => u.id), T.makeTierCase(10).uses.map((u) => u.id));
{ const a = await T.receipt({ seed: 9, rule: T.REFERENCE_RULE, sha256 }), b = await T.receipt({ seed: 9, rule: { ...T.REFERENCE_RULE, high: 1, medium: 1 }, sha256 });
  assert.equal(a.passed, true); assert.equal(b.passed, false); assert.notEqual(a.modelHash, b.modelHash); assert.match(T.receiptLine(a, T.REFERENCE_RULE), /^TIER aigov-tier-0\.1\.0 seed 9 hash [0-9a-f]{8}: rule counts 5 questions, High at 4, Medium at 2; agreement 100 percent/); }
// ---------- rule tester ----------
for (const seed of SEEDS) {
  const c = R.makeRulesCase(seed), cls = { block: 0, review: 0, allow: 0 }; c.items.forEach((s) => { cls[R.expected(s)]++; });
  assert.equal(c.items.length, 24); assert.ok(cls.block >= 2 && cls.review >= 2 && cls.allow >= 8, `scenario mix on seed ${seed}: ${JSON.stringify(cls)}`);
  assert.ok(allPass(R.judge(R.score(c, R.REFERENCE_RULES))), `the reference rules pass on seed ${seed}`);
  assert.ok(!allPass(R.judge(R.score(c, []))), 'no rules: risky cases are allowed');
  assert.ok(!R.judge(R.score(c, [{ when: {}, then: 'block', check: 'block everything always' }]))[2].pass, 'block everything stops ordinary work');
  assert.ok(!R.judge(R.score(c, [R.REFERENCE_RULES[0]]))[1].pass, 'blocking only restricted pastes misses the others');
  assert.ok(!R.judge(R.score(c, [...R.REFERENCE_RULES, { when: { action: 'paste', reviewed: 'no' }, then: 'block', check: 'check the paste log monthly' }]))[3].pass, 'a rule that never fires is flagged');
  assert.ok(!R.judge(R.score(c, R.REFERENCE_RULES.map((r) => ({ ...r, check: '' }))))[4].pass, 'rules with no check fail');
  const p = R.publicRulesCase(seed); assert.ok(p.items.every((i) => Object.keys(i).sort().join() === 'id,text'));
}
assert.deepEqual(R.makeRulesCase(4), R.makeRulesCase(4)); assert.notDeepEqual(R.makeRulesCase(4).items, R.makeRulesCase(5).items);
{ const a = await R.receipt({ seed: 4, rules: R.REFERENCE_RULES, sha256 }), b = await R.receipt({ seed: 4, rules: [], sha256 });
  assert.equal(a.passed, true); assert.equal(b.passed, false); assert.match(R.receiptLine(a), /^RULES aigov-rules-0\.1\.0 seed 4 hash [0-9a-f]{8}: 3 rules, accuracy 100 percent/); }
console.log('ai governance range modules (inventory, tier, rules): ok');
