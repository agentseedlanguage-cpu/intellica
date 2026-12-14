#!/usr/bin/env node
// Tests for the do-it-now engine and the Level 1 tasks: every task builds, the worked answer passes, a wrong answer fails, receipts verify and tampering is caught.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { TASKS_L1 } from '../site/training/architecture-academy/practice/tasks-l1.mjs';
import { TASKS_L2 } from '../site/training/architecture-academy/practice/tasks-l2.mjs';
import { TASKS_L3 } from '../site/training/architecture-academy/practice/tasks-l3.mjs';
const ALL = [...TASKS_L1, ...TASKS_L2, ...TASKS_L3];
import { buildCase, check, solve, wrong, bestOption, makeReceipt, verifyReceipt, ENGINE } from '../site/training/architecture-academy/practice/engine.mjs';
const sha = async (s) => createHash('sha256').update(s).digest('hex');
const SEEDS = Array.from({ length: 200 }, (_, i) => i + 1);

test('there is one task for each of the 14 Level 1 lessons, with two rounds, hints and an account prompt', () => {
  assert.equal(TASKS_L1.length, 14);
  TASKS_L1.forEach((t, i) => { assert.equal(t.lesson, i + 1); assert.equal(t.id, `1-${i + 1}`); assert.equal(t.rounds.length, 2); assert.ok(t.hints.length >= 2 && t.account && t.title); });
});
test('Level 2 has one task for each arc42 section lesson, with the lesson number in the id', () => {
  assert.equal(TASKS_L2.length, 13);
  TASKS_L2.forEach((t) => { assert.equal(t.level, 2); assert.equal(t.id, `2-${t.lesson}`); assert.equal(t.rounds.length, 2); assert.ok(t.hints.length >= 2 && t.account && t.title); });
  assert.equal(new Set(ALL.map((t) => t.id)).size, ALL.length);
});
test('Level 3 has one task for each of the 20 lessons', () => {
  assert.equal(TASKS_L3.length, 20);
  TASKS_L3.forEach((t, i) => { assert.equal(t.level, 3); assert.equal(t.lesson, i + 1); assert.equal(t.id, `3-${i + 1}`); assert.equal(t.rounds.length, 2); assert.ok(t.hints.length >= 2 && t.account && t.title); });
  assert.equal(new Set(ALL.map((t) => t.id)).size, ALL.length);
});
test('every round builds for 200 seeds, the worked answer passes and a wrong answer fails', () => {
  for (const t of ALL) for (const seed of SEEDS) t.rounds.forEach((r, i) => {
    const c = buildCase(r, seed, `${t.id}:${i}`);
    const good = check(c, solve(c));
    assert.ok(good.pass, `${t.id} r${i + 1} seed ${seed} worked answer fails: ${JSON.stringify(good.verdicts.filter((v) => !v.pass).map((v) => v.label))}`);
    assert.ok(!check(c, wrong(c)).pass, `${t.id} r${i + 1} seed ${seed} wrong answer passes`);
  });
});
test('choose rounds have exactly one best option and the unmet constraint is reported', () => {
  for (const t of ALL) t.rounds.forEach((r, i) => { if (r.kind !== 'choose') return; r.variants.forEach((v, k) => { const c = buildCase({ ...r, variants: [v] }, 1, 'x'); assert.ok(bestOption(c), `${t.id} r${i + 1} variant ${k} has no unique best`); }); });
});
test('spot and match rounds mix right and wrong answers so ticking everything fails', () => {
  for (const t of ALL) for (const seed of [1, 2, 3, 50, 99]) t.rounds.forEach((r, i) => {
    const c = buildCase(r, seed, `${t.id}:${i}`);
    if (c.kind === 'spot') { assert.ok(c.items.some((x) => x.yes) && c.items.some((x) => !x.yes)); assert.ok(!check(c, c.items.map(() => true)).pass); }
    if (c.kind === 'match') assert.ok(new Set(c.items.map((x) => x.a)).size >= 2, `${t.id} match round uses one answer only`);
  });
});
test('the same seed gives the same case and different seeds give different cases', () => {
  const r = TASKS_L1[0].rounds[0];
  assert.deepEqual(buildCase(r, 7, 'a'), buildCase(r, 7, 'a'));
  assert.ok(new Set(SEEDS.map((s) => JSON.stringify(buildCase(r, s, 'a')))).size > 5);
});
test('lint rules catch a vague copy and accept the model rewrite', () => {
  const r = TASKS_L1[2].rounds[0], c = buildCase(r, 1, 'x');
  assert.ok(!check(c, c.source).pass);
  assert.ok(!check(c, 'It must be fast, secure and reliable for every patient.').pass);
  assert.ok(check(c, c.model).pass);
  assert.ok(!check(c, 5).pass);
});
test('receipts verify, and a changed answer, seed or result is caught', async () => {
  for (const t of ALL) {
    const answers = t.rounds.map((r, i) => solve(buildCase(r, 42, `${t.id}:${i}`)));
    const rec = await makeReceipt(t, 42, answers, sha, { hints: 0, worked: 0 }, 12);
    assert.equal(rec.engine, ENGINE); assert.equal(rec.passed, true);
    assert.ok((await verifyReceipt(t, rec, sha)).ok, t.id);
    assert.ok(!(await verifyReceipt(t, { ...rec, seed: 43 }, sha)).ok);
    assert.ok(!(await verifyReceipt(t, { ...rec, passed: false }, sha)).ok);
    assert.ok(!(await verifyReceipt(t, { ...rec, resultHash: 'x' }, sha)).ok);
    assert.ok(!(await verifyReceipt(t, { ...rec, answers: [answers[0]] }, sha)).ok);
  }
});
test('the engine file is not a Range lab', async () => {
  const m = await import('../site/training/architecture-academy/practice/engine.mjs');
  assert.equal(m.LAB, undefined);
});
