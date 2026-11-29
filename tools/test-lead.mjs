// Unit tests for the Level 6 practice tools, the health check and the course source.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as D from './lead-tools/data.mjs';
import { healthChecks, MAIN } from './lead-health.js';
// practice tools
for (const c of D.MEMO_CASES) assert.equal(D.lintMemos(c.text).ok, c.finished, c.text);
for (const c of D.ROAD_CASES) assert.equal(D.lintRoad(c.text).ok, c.finished, c.text);
assert.equal(D.lintMemos('nothing here').total, 0);
assert.equal(D.lintRoad('nothing here').total, 0);
assert.ok(D.lintMemos(D.MEMO_EXAMPLE).ok && D.lintRoad(D.ROAD_EXAMPLE).ok, 'the examples must pass');
assert.ok(!D.lintRoad(D.ROAD_EXAMPLE.replace('HORIZON: now', 'HORIZON: soon')).ok, 'an unknown horizon fails');
assert.ok(!D.lintMemos(D.MEMO_EXAMPLE.replace('DEADLINE: 2027-01-15', 'DEADLINE: soon')).ok, 'a memo needs a dated deadline');
const crowded = [1, 2, 3].map((n) => D.ROAD_EXAMPLE.replace('ROAD-2', 'ROAD-' + n)).join('\n');
assert.ok(D.lintRoad(crowded).notes.length === 1, 'a crowded now column is noted');
// course source
const cat = JSON.parse(fs.readFileSync('site/training/catalog.json', 'utf8'));
const ent = cat.ladder.levels.find((x) => x.id === 'lead-architect');
const lessons = [];
for (const f of ['part1', 'part2', 'part3']) lessons.push(...(await import(`../training-private/lead-architect/${f}.mjs`)).default);
assert.equal(lessons.length, 24);
lessons.forEach((l, i) => {
  assert.equal(l.n, i + 1);
  assert.equal(l.slides.length, 4, l.title); assert.equal(l.quiz.length, 3, l.title); assert.equal(l.rubric.length, 4, l.title); assert.equal(l.lab.tasks.length, 4, l.title);
  assert.ok(l.sources.length >= 3, l.title); assert.ok(l.guide.length >= 2, l.title);
  for (const s of l.slides) { assert.equal(s.length, 6, l.title); assert.ok(s[5].length > 20, `${l.title}: check is too short`); }
  for (const q of l.quiz) { assert.equal(q[1].length, 4); assert.ok(q[2] >= 0 && q[2] < 4); }
  assert.ok(l.lab.model.length > 200, l.title);
  assert.ok(/^Illustrative case\./.test(l.case), `${l.title}: the case must be labelled Illustrative`);
  assert.ok(!/not (an? )?(iSAQB|accredited)|no (iSAQB|accreditation)/i.test(JSON.stringify(l)), `${l.title}: state what the course is, not what it lacks`);
});
// answer positions are spread, not bunched on one letter
const pos = [0, 0, 0, 0]; lessons.forEach((l) => l.quiz.forEach((q) => { pos[q[2]]++; }));
assert.ok(Math.max(...pos) <= 30, 'answer positions are spread: ' + pos.join(','));
const inMods = ent.modules.flatMap((m) => m.lessons);
assert.deepEqual(inMods, lessons.map((l) => l.title), 'catalogue modules must list the lessons in order');
assert.deepEqual(ent.lab.steps, lessons.map((l) => l.lab.title));
assert.equal(ent.modules.length, 6);
assert.equal(ent.course.enabled, true);
// health check: template fails, the model solutions pass, and each rule fails when broken
const tpl = (k) => `## ${k.slice(1)}. Title\n\n**Lab:** x\n\n**Task 1.** do it\n\n_Your answer._\n\n**Evidence to include:** e`;
const run = (m, started = () => true) => healthChecks({ text: (k) => m[k], started, arc42: () => Object.values(m).join('\n') });
assert.ok(run(Object.fromEntries(MAIN.map((k) => [k, tpl(k)])), () => false).some((c) => !c.ok));
const filler = 'This answer describes the strategy, the owners and the numbers in enough words to count as a real answer.';
const done = Object.fromEntries(lessons.map((l, i) => [`s${i + 1}`, `## ${i + 1}. ${l.title}\n\n**Lab:** ${l.lab.title}\n\n**Task 1.** ${l.lab.tasks[0]}\n\n${l.lab.model}\n\n**Task 2.** ${l.lab.tasks[1]}\n\n${filler}\n\n**Evidence to include:** ${l.lab.evidence}`]));
const res = run(done);
assert.equal(res.length, 6, 'the certificate rule expects 6 checks');
assert.ok(res.every((c) => c.ok), JSON.stringify(res.filter((c) => !c.ok)));
assert.ok(D.lintRoad(lessons[3].lab.model).ok, 'the lesson 4 model roadmap must pass the roadmap checker');
assert.ok(D.lintMemos(lessons[6].lab.model).ok, 'the lesson 7 model memos must pass the memo checker');
const fails = (m) => run(m).filter((c) => !c.ok).length;
assert.equal(fails({ ...done, s1: done.s1.replace(/ MEASURE: [^.]*\./g, '') }), 1, 'a bet with no measure fails');
assert.equal(fails({ ...done, s4: done.s4.replace(/HORIZON:/g, 'WHEN:') }), 1, 'a roadmap item with no horizon fails');
assert.equal(fails({ ...done, s4: done.s4.replace(/REVIEW: 2027-\d\d-\d\d/g, 'REVIEW: soon') }), 1, 'a roadmap item with no date fails');
assert.equal(fails({ ...done, s7: done.s7.replace(/DEADLINE: 2027-01-15/, 'DEADLINE: soon') }), 1, 'a memo with no deadline fails');
assert.equal(fails({ ...done, s3: done.s3.split('\n').map((l, i) => (i === 0 ? l : l.replace(/\d+/g, 'x'))).join('\n') }), 1, 'the business case section needs numbers');
assert.equal(fails({ ...done, s2: done.s2 + '\nkey: ' + 'sk_' + 'live_' + 'abcdefghijklmnopqrstuvwxyz0123456789' }), 1, 'a secret fails');
console.log('level 6 tools and course source: ok');
