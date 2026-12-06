#!/usr/bin/env node
// Tests for the investigation engine and its scenarios (REQ-0101). Part of npm test.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as I from './investigation.mjs';
import { LAB } from './investigation-scenarios/phish-to-payroll.mjs';

const sha = async (s) => crypto.createHash('sha256').update(s).digest('hex');
let n = 0; const t = async (name, fn) => { try { await fn(); n++; } catch (e) { console.error('FAIL ' + name + ': ' + (e.stack || e.message)); process.exit(1); } };

await t('same seed gives the same evidence; ids are unique, sequential and time-ordered', () => {
  const a = I.generate(LAB, 5), b = I.generate(LAB, 5);
  assert.deepEqual(a, b);
  assert.equal(a.events.length, LAB.noise.count + LAB.story.length);
  a.events.forEach((e, i) => assert.equal(e.id, 'E' + String(i + 1).padStart(4, '0')));
  for (let i = 1; i < a.events.length; i++) assert.ok(a.events[i - 1].t <= a.events[i].t);
});
await t('learner view holds only id, time, source and text', () => {
  for (const e of I.generate(LAB, 9).events) assert.deepEqual(Object.keys(e).sort(), ['id', 'src', 't', 'text']);
});
await t('seeds change the answers (per-learner variation) and the evidence', () => {
  const users = new Set(), files = new Set(), ips = new Set();
  for (let s = 1; s <= 40; s++) { const { truth } = I.generate(LAB, s); users.add(truth.o1.answer); files.add(truth.o4.answer); ips.add(truth.o2.answer); }
  assert.ok(users.size >= 5 && files.size >= 2 && ips.size >= 30, `${users.size} ${files.size} ${ips.size}`);
  assert.notDeepEqual(I.generate(LAB, 1).events, I.generate(LAB, 2).events);
});
await t('every story answer appears in the evidence, and the compromised user also has benign activity', () => {
  for (const s of [3, 17, 256]) {
    const { events, truth } = I.generate(LAB, s), all = events.map((e) => e.text).join('\n');
    for (const o of LAB.objectives) assert.ok(all.includes(truth[o.id].answer), o.id);
    const benign = events.filter((e) => e.text.includes(truth.o1.answer) && !truth.o1.support.includes(e.id) && !LAB.story.some(() => false));
    assert.ok(benign.length >= 1);
    for (const o of LAB.objectives) for (const id of truth[o.id].support) assert.ok(events.find((e) => e.id === id), 'support id exists');
  }
});
await t('perfect findings pass every objective', () => {
  const r = I.judge(LAB, 12, I.solve(LAB, 12));
  assert.equal(r.metrics.score, 1); assert.ok(r.verdicts.every((v) => v.pass));
});
await t('a right answer without evidence, or with the wrong evidence, does not pass', () => {
  const good = I.solve(LAB, 12), { truth } = I.generate(LAB, 12);
  const noCite = good.map((f) => ({ ...f, cites: [] }));
  assert.equal(I.judge(LAB, 12, noCite).metrics.passed, 0); assert.equal(I.judge(LAB, 12, noCite).metrics.uncited, 5);
  const wrongCite = good.map((f) => ({ ...f, cites: ['E0001'] }));
  assert.ok(!truth.o4.support.includes('E0001'));
  assert.equal(I.judge(LAB, 12, wrongCite).metrics.passed, 0);
});
await t('wrong, missing and malformed findings fail without throwing', () => {
  const r = I.judge(LAB, 12, [{ objective: 'o1', answer: 'nobody', cites: ['E0001'] }, null, 'x']);
  assert.equal(r.metrics.passed, 0); assert.equal(r.metrics.wrong, 5);
  assert.equal(I.judge(LAB, 12, undefined).metrics.score, 0); assert.equal(I.judge(LAB, 12, 'text').metrics.score, 0);
});
await t('answers are compared without case or spaces', () => {
  const f = I.solve(LAB, 4).map((x) => ({ ...x, answer: '  ' + x.answer.toUpperCase() + ' ' }));
  assert.equal(I.judge(LAB, 4, f).metrics.score, 1);
});
await t('v1 receipt: shape, determinism, sensitivity to findings and seed, order-independent', async () => {
  const good = I.solve(LAB, 21);
  const a = await I.receipt(LAB, 21, good, sha), b = await I.receipt(LAB, 21, [...good].reverse(), sha);
  for (const k of ['engine', 'seed', 'inputHash', 'resultHash', 'metrics', 'verdicts']) assert.ok(k in a, k);
  assert.equal(a.engine, I.ENGINE_VERSION); assert.deepEqual(a, b);
  const changed = await I.receipt(LAB, 21, good.map((f, i) => (i === 0 ? { ...f, answer: 'someone.else' } : f)), sha);
  assert.notEqual(changed.inputHash, a.inputHash); assert.notEqual(changed.resultHash, a.resultHash);
  const other = await I.receipt(LAB, 22, I.solve(LAB, 22), sha);
  assert.notEqual(other.inputHash, a.inputHash); assert.notEqual(other.resultHash, a.resultHash);
});
await t('a forged receipt does not match a server re-run', async () => {
  const real = await I.receipt(LAB, 30, [{ objective: 'o1', answer: 'nobody', cites: [] }], sha);
  const claimed = { ...real, resultHash: (await I.receipt(LAB, 30, I.solve(LAB, 30), sha)).resultHash };
  assert.notEqual(claimed.resultHash, real.resultHash);
});
await t('seed must be a whole number from 1 to 999999', () => {
  for (const s of [0, -1, 1.5, 1e7, NaN, '5']) assert.throws(() => I.generate(LAB, s));
});
console.log(`investigation engine: ${n} checks passed`);
