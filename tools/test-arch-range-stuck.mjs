// Tests for the never-stuck layer (range/stuck-logic.mjs and range/help.mjs): the gates never lock a learner out, the checklist follows real progress, and every
// worked solution really passes both runs of its lab on many seeds (positive control), while the help covers every target of every lab.
import assert from 'node:assert/strict';
import { simulate, judge, variant } from '../site/training/architecture-academy/range/engine.mjs';
import * as L from '../site/training/architecture-academy/range/stuck-logic.mjs';
import { HELP } from '../site/training/architecture-academy/range/help.mjs';
import * as D from '../site/training/architecture-academy/range/drift.mjs';

let n = 0; const ok = (name, fn) => Promise.resolve(fn()).then(() => { n++; console.log('ok ' + name); });
const P = (o = {}) => ({ ...L.blank(), ...o, passed: { base: false, changed: false, both: false, ...(o.passed || {}) } });

await ok('stored progress is cleaned: junk, negatives and wrong types become safe numbers', () => {
  const p = L.normalise({ activeMs: -5, hints: 'x', fails: 2.9, runs: 3, solutionShown: 1, lastFailed: ['S1', 7, 'S2'], passed: { both: true } });
  assert.deepEqual([p.activeMs, p.hints, p.fails, p.runs], [0, 0, 2, 3]); assert.equal(p.solutionShown, true); assert.deepEqual(p.lastFailed, ['S1', 'S2']); assert.equal(p.passed.both, true);
  assert.deepEqual(L.normalise(null), L.blank()); assert.deepEqual(L.normalise('x'), L.blank());
});
await ok('hints follow attempts and also open on time, so a learner who does not know what to try is not locked out', () => {
  assert.equal(L.hintUnlocked(0, P()), false); assert.equal(L.hintUnlocked(0, P({ activeMs: 180000 })), true);
  assert.equal(L.hintUnlocked(1, P()), false); assert.equal(L.hintUnlocked(1, P({ fails: 1 })), true); assert.equal(L.hintUnlocked(1, P({ activeMs: 420000 })), true);
  assert.equal(L.hintUnlocked(2, P({ fails: 1 })), false); assert.equal(L.hintUnlocked(2, P({ fails: 2 })), true); assert.equal(L.hintUnlocked(2, P({ activeMs: 660000 })), true);
  assert.equal(L.hintUnlocked(3, P({ hints: 2 })), false); assert.equal(L.hintUnlocked(3, P({ hints: 3 })), true);
  for (let i = 0; i < 6; i++) assert.ok(L.hintRule(i).length > 5);
});
await ok('the worked solution is offered after real attempts or enough time, never required', () => {
  assert.equal(L.solutionReady(P(), 4), false); assert.equal(L.solutionReady(P({ fails: 3, hints: 3 }), 4), true);
  assert.equal(L.solutionReady(P({ fails: 3, hints: 2 }), 4), false); assert.equal(L.solutionReady(P({ fails: 3, hints: 2 }), 2), true); // a lab with two hints needs two
  assert.equal(L.solutionReady(P({ activeMs: 20 * 60000 }), 4), true);
});
await ok('the checklist follows real progress and always names a next step until the end', () => {
  let items = L.checklist(P()); assert.equal(items.filter((x) => x.done).length, 0); assert.equal(L.nextStep(items).id, 'run1');
  items = L.checklist(P({ runs: 1, passed: { base: true } })); assert.equal(L.nextStep(items).id, 'changed');
  items = L.checklist(P({ runs: 2, passed: { base: true, changed: true, both: true } }), 130); assert.equal(L.nextStep(items).id, 'receipt');
  items = L.checklist(P({ runs: 2, exported: true, passed: { base: true, changed: true, both: true } }), 130); assert.equal(L.nextStep(items), null);
});
await ok('the stuck measure and the receipt summary are plain numbers', () => {
  assert.equal(L.isStuck(P()), false); assert.equal(L.isStuck(P({ fails: 3 })), true); assert.equal(L.isStuck(P({ fails: 5, passed: { both: true } })), false); assert.equal(L.isStuck(P({ activeMs: 15 * 60000 })), true);
  const s = L.summary(P({ activeMs: 125000, hints: 2, fails: 1, runs: 3, solutionShown: true })); assert.deepEqual(s, { activeMinutes: 2.1, hintsUsed: 2, failedRuns: 1, runs: 3, solutionShown: true, solutionLoaded: false, passedBoth: false });
});

const DIR = '../site/training/architecture-academy/range/';
for (const id of ['lunchtime-spike', 'agent-desk', 'the-merger']) {
  const M = await import(DIR + id + '.mjs'), { LAB, defaults, buildModel } = M, help = HELP[id];
  await ok(`${id}: help covers every target of both runs and has a cheat sheet and next steps`, () => {
    assert.ok(help.cheat.length >= 3 && help.after.length >= 2 && help.solution.why.length > 60);
    for (const s of [...LAB.scenarios, ...LAB.changedScenarios]) assert.ok(help.byScenario[s.id], 'no reading for ' + s.id);
    for (const t of [...help.cheat, ...help.after, ...Object.values(help.byScenario), help.solution.why]) assert.ok(!/guarantee|proves you|certified/i.test(t));
  });
  await ok(`${id}: the worked solution passes both runs on forty seeds (positive control)`, () => {
    for (let s = 1; s <= 40; s++) for (const ch of [false, true]) {
      const model = buildModel({ ...defaults(), ...help.solution.controls }), workload = variant(LAB.workload, s * 7919 + 13), injects = ch ? LAB.changed.injects : [];
      const r = simulate({ model, workload, injects, seed: s * 7919 + 13 });
      const v = judge(r.metrics, ch ? LAB.changedScenarios : LAB.scenarios); assert.ok(v.every((x) => x.pass), `seed ${s} changed=${ch}: ${JSON.stringify(v.filter((x) => !x.pass))}`);
    }
  });
  await ok(`${id}: every control the solution sets exists in the lab`, () => { const ids = new Set(LAB.controls.map((c) => c.id)); for (const k of Object.keys(help.solution.controls)) assert.ok(ids.has(k), k); });
}
await ok('the-drift: help covers every target and the solution rules pass both runs on forty seeds', () => {
  const help = HELP['the-drift'];
  for (const s of D.LAB.scenarios) assert.ok(help.byScenario[s.id], s.id);
  for (const kind of ['base', 'changed']) for (let s = 1; s <= 40; s++) assert.ok(D.judge(D.evaluate(kind, s * 7919 + 13, help.solution.controls).metrics).every((v) => v.pass), `${kind} ${s}`);
  assert.ok(help.cheat.length >= 3 && help.after.length >= 2);
});
console.log(`${n} tests passed`);
