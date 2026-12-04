// Unit tests for the AI Governance Foundations practice tools, the health check, the course source and the catalogue entry (cp58).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as D from './aigov-tools/data.mjs';
import { healthChecks, MAIN } from './aigov-health.js';
import { lintItems } from './lint-quiz.mjs';
import { lessonsFromSource } from './aigov-course.mjs';
// practice tools
for (const c of D.INV_CASES) assert.equal(D.lintInventory(c.text).ok, c.finished, c.text);
for (const c of D.CTRL_CASES) assert.equal(D.lintControls(c.text).ok, c.finished, c.text);
assert.equal(D.lintInventory('nothing here').total, 0);
assert.equal(D.lintControls('nothing here').total, 0);
assert.ok(D.lintInventory(D.INV_EXAMPLE).ok && D.lintControls(D.CTRL_EXAMPLE).ok, 'the examples must pass');
assert.ok(!D.lintInventory(D.INV_EXAMPLE.replace('TIER: Medium', 'TIER: Critical')).ok, 'an unknown tier fails');
assert.ok(!D.lintInventory(D.INV_EXAMPLE.replace(/ OWNER: [^.]*\./, '')).ok, 'an inventory line needs an owner');
assert.ok(!D.lintControls(D.CTRL_EXAMPLE.replace('REVIEW: 2027-03-01', 'REVIEW: soon')).ok, 'a control needs a dated review');
assert.ok(!D.lintControls(D.CTRL_EXAMPLE.replace(/ EVIDENCE: [^.]*\./, '')).ok, 'a control needs evidence');
// course source
const cat = JSON.parse(fs.readFileSync('site/training/catalog.json', 'utf8'));
const ent = cat.series.courses.find((x) => x.id === 'ai-governance-foundations');
assert.ok(ent, 'catalogue entry exists');
const raw = [];
for (const f of ['part1', 'part2']) raw.push(...(await import(`../training-private/ai-governance-foundations/${f}.mjs`)).default);
assert.equal(raw.length, 12);
raw.forEach((l, i) => {
  assert.equal(l.n, i + 1);
  assert.equal(l.slides.length, 4, l.title); assert.equal(l.quiz.length, 5, l.title); assert.equal(l.rubric.length, 4, l.title); assert.equal(l.lab.tasks.length, 4, l.title);
  assert.ok(l.sources.length >= 3, l.title); assert.ok(l.guide.length >= 2, l.title);
  for (const s of l.slides) { assert.equal(s.length, 6, l.title); assert.ok(s[5].length > 20, `${l.title}: check is too short`); }
  for (const q of l.quiz) { assert.equal(q.length, 6, `${l.title}: quiz item is [question, correct, wrong, wrong, wrong, why]`); assert.ok(q[5].length >= 20, `${l.title}: a reason is needed`); }
  assert.ok(l.lab.model.length > 200, l.title);
  assert.ok(/^Illustrative case\./.test(l.case), `${l.title}: the case must be labelled Illustrative`);
  assert.ok(!/not (an? )?(iSAQB|accredited)|no (iSAQB|accreditation)/i.test(JSON.stringify(l)), `${l.title}: state what the course is, not what it lacks`);
  assert.ok(!/\b(coming soon|in development|under development|first edition|open now|live today)\b/i.test(JSON.stringify(l)), `${l.title}: no progress language`);
});
// Lesson 1 is a work order in the range-lab format: ticket, scope, acceptance, fidelity, a range receipt and a debrief
const l1 = raw[0];
for (const k of ['Ticket:', 'Scope:', 'Baseline:', 'Hypothesis:', 'Action:', 'Acceptance:', 'Stop and reset:', 'Fidelity:']) assert.ok(l1.lab.intro.includes(k), `lesson 1 work order needs ${k}`);
assert.ok(/sweep/i.test(l1.lab.tasks[1]) && /debrief/i.test(l1.lab.tasks[3]), 'lesson 1 tasks run the sweep and end with a debrief');
assert.match(l1.lab.model, /SWEEP aigov-sweep-\d+\.\d+\.\d+ seed \d+ hash [0-9a-f]{8}: found \d+ of \d+/, 'the model solution shows a receipt line');
// the quiz as the learner sees it: positions spread, no length cue, no all-of-the-above
const built = await lessonsFromSource();
assert.equal(built.length, 12);
const items = built.flatMap((l) => l.quiz.map((q) => [q.q, q.o, q.a, q.why]));
const r = lintItems(items);
assert.equal(r.total, 60); assert.equal(r.aota, 0); assert.equal(r.dup, 0); assert.equal(r.noWhy, 0);
assert.ok(r.skew <= 1.3, `answer positions are spread: ${r.pos.join(',')}`);
assert.ok(r.longest / r.total <= 0.2, `the correct answer is the clearly longest option in ${r.longest} of ${r.total} items`);
// catalogue: modules list the lessons in order; lab steps match; counts match the certificate rule
const inMods = ent.modules.flatMap((m) => m.lessons);
assert.deepEqual(inMods, raw.map((l) => l.title), 'catalogue modules must list the lessons in order');
assert.deepEqual(ent.lab.steps, raw.map((l) => `Lesson ${l.n}: ${l.lab.title}`));
assert.equal(ent.course.enabled, true);
assert.equal(ent.course.checks, undefined);
assert.equal(ent.lab.checks.length, 6);
const issuable = fs.readFileSync('worker/cert-api.js', 'utf8').match(/'ai-governance-foundations': \{ lessons: (\d+), sections: (\d+), checks: (\d+), questions: (\d+) \}/);
assert.deepEqual(issuable.slice(1).map(Number), [12, 12, 6, 60], 'ISSUABLE must match the course');
const offer = fs.readFileSync('worker/pay-api.js', 'utf8').match(/'ai-governance-foundations': \{ ttd: (\d+), usd: (\d+)/);
assert.deepEqual(offer.slice(1).map(Number), [1399, 199]);
assert.equal(ent.course.price.label, 'US$199'); assert.equal(ent.course.price.ttd, 1399);
// health check: template fails, the model solutions pass, and each rule fails when broken
const tpl = (k) => `## ${k.slice(1)}. Title\n\n**Lab:** x\n\n**Task 1.** do it\n\n_Your answer._\n\n**Evidence to include:** e`;
const run = (m, started = () => true) => healthChecks({ text: (k) => m[k], started, arc42: () => Object.values(m).join('\n') });
assert.ok(run(Object.fromEntries(MAIN.map((k) => [k, tpl(k)])), () => false).some((c) => !c.ok));
const filler = 'This answer describes the owners, the data and the numbers in enough words to count as a real answer.';
const done = Object.fromEntries(raw.map((l, i) => [`s${i + 1}`, `## ${i + 1}. ${l.title}\n\n**Lab:** ${l.lab.title}\n\n**Task 1.** ${l.lab.tasks[0]}\n\n${l.lab.model}\n\n**Task 2.** ${l.lab.tasks[1]}\n\n${filler}\n\n**Evidence to include:** ${l.lab.evidence}`]));
const res = run(done);
assert.equal(res.length, 6, 'the certificate rule expects 6 checks');
assert.ok(res.every((c) => c.ok), JSON.stringify(res.filter((c) => !c.ok)));
assert.ok(D.lintInventory(raw[1].lab.model).ok && D.lintInventory(raw[1].lab.model).total >= 6, 'the lesson 2 model inventory must pass the checker');
assert.ok(D.lintControls(raw[9].lab.model).ok && D.lintControls(raw[9].lab.model).total >= 5, 'the lesson 10 model controls must pass the checker');
const fails = (m) => run(m).filter((c) => !c.ok).length;
assert.equal(fails({ ...done, s2: done.s2.replace(/ TIER: High\./, '.') }), 1, 'an inventory line with no tier fails');
assert.equal(fails({ ...done, s7: done.s7.replace(/ EVIDENCE: [^.]*\./g, '') }), 1, 'an obligation with no evidence fails');
assert.equal(fails({ ...done, s10: done.s10.replace(/REVIEW: 2027-\d\d-\d\d/g, 'REVIEW: soon') }), 1, 'a control with no review date fails');
assert.equal(fails({ ...done, s6: done.s6.split('\n').map((l, i) => (i === 0 ? l : l.replace(/\d+/g, 'x'))).join('\n') }), 1, 'the appetite section needs numbers');
assert.equal(fails({ ...done, s3: done.s3 + '\nkey: ' + 'sk_' + 'live_' + 'abcdefghijklmnopqrstuvwxyz0123456789' }), 1, 'a secret fails');
console.log('ai governance foundations tools and course source: ok');
