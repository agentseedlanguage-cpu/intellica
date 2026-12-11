// Tests for Cyber Security Academy Level 5: the course engine entry, the engagement-file health check, and the engagement-audit investigation lab.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { healthChecks, MAIN } from './cyber-l5-health.js';
import { loadLevel, LEVELS } from './cyber-level-course.mjs';

/* ---- The course engine ---- */
const L = LEVELS[5];
assert.ok(L, 'Level 5 has an engine entry');
assert.equal(L.id, 'cyber-assurance');
assert.deepEqual(L.reuse, { 16: 2, 23: 16, 24: 17, 21: 18 }, 'four lessons come from the live course');
const prefixes = new Set(Object.values(LEVELS).map((x) => x.prefix)); assert.equal(prefixes.size, Object.keys(LEVELS).length, 'every cyber level has its own storage prefix');
const built = await loadLevel('site', 5);
assert.ok(built, 'the Level 5 course builds from the catalogue and the lesson files');
assert.equal(built.lessonCount, 20);
assert.equal(built.questionCount, 92, 'four reused lessons with 3 questions and sixteen new ones with 5');
const order = built.c.modules.flatMap((m) => m.lessons);
assert.equal(order.length, 20);
assert.equal(new Set(order).size, 20, 'no lesson appears twice');
assert.equal(built.c.free.length, 2);
const live = JSON.parse(fs.readFileSync(new URL('../site/training/catalog.json', import.meta.url), 'utf8')).series.courses.find((c) => c.id === 'cyber-assurance');
assert.equal(live.course.price.ttd, 2799); assert.equal(live.course.price.label, 'US$399');
assert.equal(live.modules.flatMap((m) => m.lessons).length, 20);
assert.ok(built.deck.slides.length >= 16 * 5 + 4 * 5, 'every lesson has at least five slides');
const { sections, steps } = built.lab(order.map((id, i) => ({ id, num: i + 1, title: id, free: false })));
assert.equal(sections.length, 21, 'a header plus one section per lesson');
assert.equal(steps.length, 20);
assert.deepEqual(steps.map((s) => s.sections[0]), MAIN, 'lab sections s1..s20 follow lesson order');
for (const s of steps) { assert.ok(s.example && s.example.length > 200, `${s.id}: has a model solution`); assert.ok(s.do.length >= 3, `${s.id}: has tasks`); }
for (const [id, parts] of Object.entries(built.reading)) assert.ok(parts.some((p) => p.h === 'Last reviewed') && parts.some((p) => p.h === 'How your lab is assessed'), `${id}: reading blocks present`);

/* ---- Public copy carries no competitor names ---- */
const text = JSON.stringify(live) + fs.readdirSync(new URL('../training-private/cyber-level-5/', import.meta.url)).map((f) => fs.readFileSync(new URL('../training-private/cyber-level-5/' + f, import.meta.url), 'utf8')).join('');
assert.ok(!/hack the box|htb\b|tryhackme|offsec|offensive security/i.test(text), 'no competitor is named in public course text');

/* ---- The dossier health check ---- */
const mk = (txt) => ({ text: (k) => txt[k] ?? '', started: (k) => k in txt, arc42: () => Object.values(txt).join('\n') });
const answer = 'This answer has well over twelve words so that it counts as a real answer for the check to accept it.';
const full = {}; for (const k of MAIN) full[k] = `## ${k.slice(1)}. Heading\n**Task 1.** Do it\n${answer} 7 numbers 12\n`;
full.s7 += '| 1 | a | b | c |\n| 2 | a | b | c |\n| 3 | a | b | c |\n| 4 | a | b | c |\n| 5 | a | b | c |\n';
const good = healthChecks(mk(full)); assert.equal(good.length, 6); assert.ok(good.every((x) => x.ok), JSON.stringify(good.filter((x) => !x.ok)));
assert.equal(healthChecks(mk({ ...full, s7: `## 7. Heading\n**Task 1.** x\n${answer} 4\n| 1 | a |\n| 2 | a |\n` }))[4].ok, false, 'fewer than five attack-path steps fails');
assert.equal(healthChecks(mk({ ...full, s12: `## 12. Heading\n**Task 1.** x\n${answer}\n` }))[3].ok, false, 'no numbers in the memory section fails');
assert.equal(healthChecks(mk({ ...full, s2: full.s2 + 'password: hunter2hunter2\n' }))[5].ok, false, 'a password-looking line fails');
assert.equal(healthChecks(mk({ ...full, s5: `## 5. Heading\n**Task 1.** short\n` }))[2].ok, false, 'a short answer fails');
const hash = 'a'.repeat(64);
assert.ok(healthChecks(mk({ ...full, s3: full.s3 + `evidence hash ${hash}\n` })).every((x) => x.ok), 'a SHA-256 hash is not mistaken for a secret');
const partial = {}; for (const k of MAIN.slice(0, 3)) partial[k] = full[k];
assert.equal(healthChecks(mk(partial))[1].ok, false, 'sections not started fail');

/* ---- The engagement audit (investigation lab on engine inv-0.1.0) ---- */
{
  const { LAB } = await import('./range/investigation-scenarios/cyber-engagement-audit.mjs'); const I = await import('./range/investigation.mjs');
  const sha = async (s) => createHash('sha256').update(s).digest('hex');
  assert.equal(LAB.engine, I.ENGINE_VERSION);
  for (let seed = 1; seed <= 300; seed++) {
    const { events, truth } = I.generate(LAB, seed);
    assert.equal(I.judge(LAB, seed, I.solve(LAB, seed)).metrics.passed, 5, 'a perfect solve passes, seed ' + seed);
    const support = new Set(Object.values(truth).flatMap((x) => x.support));
    for (const o of LAB.objectives) assert.equal(events.filter((e) => !support.has(e.id) && e.text.includes(truth[o.id].answer)).length, 0, `${o.id} answer is not in background records, seed ${seed}`);
    assert.equal(events.filter((e) => /out of scope/.test(e.text) && e.src === 'roe').length, 1, 'one signed scope record');
  }
  const best = I.solve(LAB, 12);
  assert.equal(I.judge(LAB, 12, []).metrics.passed, 0, 'no findings, no pass');
  assert.equal(I.judge(LAB, 12, best.map((f) => ({ ...f, cites: [] }))).metrics.uncited, 5, 'right answers with no citation are not proved');
  assert.equal(I.judge(LAB, 12, best.map((f) => ({ ...f, cites: ['E0001'] }))).metrics.passed, 0, 'citing an unrelated record does not prove a finding');
  const r1 = await I.receipt(LAB, 12, best, sha), r2 = await I.receipt(LAB, 12, best, sha);
  assert.deepEqual(r1, r2, 'same inputs, same receipt'); assert.notEqual((await I.receipt(LAB, 13, I.solve(LAB, 13), sha)).inputHash, r1.inputHash);
  const reg = JSON.parse(fs.readFileSync(new URL('./range/labs/cyber.json', import.meta.url), 'utf8')).labs;
  assert.ok(reg.some((l) => l.id === 'engagement-audit'), 'engagement-audit is registered in the cyber lane file');
  assert.ok(fs.existsSync(new URL('./range/cards/cyber-engagement-audit.json', import.meta.url)), 'the lab card exists');
}
console.log('cyber level 5: ok');
