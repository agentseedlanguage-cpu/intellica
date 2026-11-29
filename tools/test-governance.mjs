// Unit tests for the Level 5 practice tools, the health check and the course source.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as D from './governance-tools/data.mjs';
import { healthChecks, MAIN } from './governance-health.js';
// practice tools
for (const c of D.LOG_CASES) assert.equal(D.lintLog(c.text).ok, c.ok, c.text);
for (const c of D.RISK_CASES) assert.equal(D.lintRisks(c.text).ok, c.finished, c.text);
assert.equal(D.lintLog('nothing here').total, 0);
assert.equal(D.lintRisks('nothing here').total, 0);
assert.ok(D.lintLog(D.LOG_EXAMPLE).ok && D.lintRisks(D.RISK_EXAMPLE).ok, 'the examples must pass');
assert.ok(D.lintLog('ADR-0001: a. Status: superseded. Date: 2026-01-01. Superseded by: ADR-0002.\nADR-0002: b. Status: superseded. Date: 2026-02-01. Supersedes: ADR-0001. Superseded by: ADR-0001.').problems.some((p) => /loop/.test(p.msg)), 'a supersession loop is found');
assert.ok(!D.lintLog(D.LOG_EXAMPLE.replace('Status: accepted. Date: 2026-10-21.', 'Status: wip. Date: 2026-10-21.')).ok, 'an unknown status fails');
assert.ok(!D.lintRisks(D.RISK_EXAMPLE.replace('Because', 'Since')).ok, 'a risk needs a cause');
// course source
const cat = JSON.parse(fs.readFileSync('site/training/catalog.json', 'utf8'));
const ent = cat.ladder.levels.find((x) => x.id === 'architecture-governance');
const lessons = [];
for (const f of ['part1', 'part2', 'part3', 'part4']) lessons.push(...(await import(`../training-private/architecture-governance/${f}.mjs`)).default);
assert.equal(lessons.length, 16);
lessons.forEach((l, i) => {
  assert.equal(l.n, i + 1);
  assert.equal(l.slides.length, 4, l.title); assert.equal(l.quiz.length, 3, l.title); assert.equal(l.rubric.length, 4, l.title); assert.equal(l.lab.tasks.length, 4, l.title);
  assert.ok(l.sources.length >= 3, l.title); assert.ok(l.guide.length >= 2, l.title);
  for (const s of l.slides) { assert.equal(s.length, 6, l.title); assert.ok(s[5].length > 20, `${l.title}: check is too short`); }
  for (const q of l.quiz) { assert.equal(q[1].length, 4); assert.ok(q[2] >= 0 && q[2] < 4); }
  assert.ok(l.lab.model.length > 200, l.title);
  // wording: say what the course is; do not describe it by what it lacks (owner rule, cp47)
  assert.ok(!/not (an? )?(iSAQB|accredited)|no (iSAQB|accreditation)/i.test(JSON.stringify(l)), `${l.title}: state what the course is, not what it lacks`);
});
const inMods = ent.modules.flatMap((m) => m.lessons);
assert.deepEqual(inMods, lessons.map((l) => l.title), 'catalogue modules must list the lessons in order');
assert.deepEqual(ent.lab.steps, lessons.map((l) => l.lab.title));
assert.equal(ent.course.enabled, true);
// health check: template fails, the model solutions pass, and each rule fails when broken
const tpl = (k) => `## ${k.slice(1)}. Title\n\n**Lab:** x\n\n**Task 1.** do it\n\n_Your answer._\n\n**Evidence to include:** e`;
const run = (m, started = () => true) => healthChecks({ text: (k) => m[k], started, arc42: () => Object.values(m).join('\n') });
assert.ok(run(Object.fromEntries(MAIN.map((k) => [k, tpl(k)])), () => false).some((c) => !c.ok));
const filler = 'This answer describes the portfolio, the owners and the thresholds in enough words to count as a real answer.';
const done = Object.fromEntries(lessons.map((l, i) => [`s${i + 1}`, `## ${i + 1}. ${l.title}\n\n**Lab:** ${l.lab.title}\n\n**Task 1.** ${l.lab.tasks[0]}\n\n${l.lab.model}\n\n**Task 2.** ${l.lab.tasks[1]}\n\n${filler}\n\n**Evidence to include:** ${l.lab.evidence}`]));
const res = run(done);
assert.equal(res.length, 6, 'the certificate rule expects 6 checks');
assert.ok(res.every((c) => c.ok), JSON.stringify(res.filter((c) => !c.ok)));
assert.ok(D.lintRisks(lessons[8].lab.model).ok, 'the lesson 9 model risks must pass the risk checker');
const fails = (m) => run(m).filter((c) => !c.ok).length;
assert.equal(fails({ ...done, s1: done.s1.replace(/ TEST: [^.]*\./, '') }), 1, 'a principle with no test fails');
assert.equal(fails({ ...done, s5: done.s5.replace(/ROLLBACK:/g, 'BACK:') }), 1, 'a step with no rollback fails');
assert.equal(fails({ ...done, s9: done.s9.replace(/OWNER: platform lead\./, '') }), 1, 'a risk with no owner fails');
assert.equal(fails({ ...done, s9: done.s9.replace(/REVIEW: 2027-01-15/g, 'REVIEW: soon') }), 1, 'a risk with no date fails');
assert.equal(fails({ ...done, s3: done.s3.split('\n').map((l, i) => (i === 0 ? l : l.replace(/\d+/g, 'x'))).join('\n') }), 1, 'the checks section needs numbers');
assert.equal(fails({ ...done, s2: done.s2 + '\nkey: ' + 'sk_' + 'live_' + 'abcdefghijklmnopqrstuvwxyz0123456789' }), 1, 'a secret fails');
console.log('level 5 tools and course source: ok');
