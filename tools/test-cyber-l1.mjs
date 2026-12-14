// Tests for Cyber Security Academy Level 1: the three practice tools' logic, the course engine, and the dossier health check.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as D from './cyber-l1-tools/data.mjs';
import { healthChecks, MAIN } from './cyber-l1-health.js';
import { loadLevel, LEVELS } from './cyber-level-course.mjs';

/* ---- Evidence hasher ---- */
assert.equal(await D.sha256Hex('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'SHA-256 of "abc" is the published test vector');
assert.equal(await D.sha256Hex(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
assert.notEqual(await D.sha256Hex('abc'), await D.sha256Hex('abc\n'), 'a trailing newline changes the hash');
assert.deepEqual(D.toUtc('05:58:44', -4), { time: '09:58:44', dayShift: 0 });
assert.deepEqual(D.toUtc('23:30', -4), { time: '03:30:00', dayShift: 1 });
assert.deepEqual(D.toUtc('01:15:00', 5.5), { time: '19:45:00', dayShift: -1 });
assert.equal(D.toUtc('nonsense', 0), null);
assert.match(D.registerRow('E1', { what: 'a|b', source: 's', by: 'me', utc: '09:58:44', hash: 'h', notes: '' }), /^\| E1 \| a\/b \|/, 'pipes are removed so the row stays one row');

/* ---- Packet trace detective ---- */
for (const t of D.TRACES) {
  const truth = t.lines.map((l, i) => (l[3] ? i : -1)).filter((i) => i >= 0);
  assert.ok(truth.length >= 3 && truth.length < t.lines.length, `${t.id}: some lines are problems and some are normal`);
  assert.ok(D.scoreTrace(t.id, truth).perfect, `${t.id}: marking exactly the problem lines is perfect`);
  assert.ok(!D.scoreTrace(t.id, []).perfect && D.scoreTrace(t.id, []).missed.length === truth.length);
  assert.equal(D.scoreTrace(t.id, [...truth, t.lines.findIndex((l) => !l[3])]).falseAlarms.length, 1);
  for (const l of t.lines) if (l[3]) assert.ok(D.TRACE_PROBLEMS[l[3]], `${t.id}: ${l[3]} has a name and a fix`);
}

/* ---- Permission matrix tester ---- */
const start = D.startMatrix();
const r0 = D.runMatrix(start);
assert.equal(r0.ok, false, 'the shared-admin starting state fails the tests');
assert.ok(r0.neg.filter((x) => !x.pass).length >= 3, 'several negative tests fail at the start');
const model = {}; for (const p of D.PRINCIPALS) for (const a of D.ACTIONS) model[D.cell(p, a)] = D.MODEL.has(D.cell(p, a));
const r1 = D.runMatrix(model);
assert.ok(r1.ok && r1.excess.length === 0, 'the model answer passes every test with no excess grants');
const over = { ...model, [D.cell('Support agent', 'Draft a reply')]: false };
assert.equal(D.runMatrix(over).ok, false, 'removing a permission the agent needs fails a utility test');
const loose = { ...model, [D.cell('Support staff', 'Read a customer record')]: true, [D.cell('Customer', 'Read a customer record')]: true };
assert.ok(D.runMatrix(loose).ok && D.runMatrix(loose).excess.length === 1, 'a grant outside the model can still pass the tests, and is reported as excess');
for (const [p, a] of [...D.NEGATIVE, ...D.UTILITY].map((x) => [x[0], x[1]])) assert.ok(D.PRINCIPALS.includes(p) && D.ACTIONS.includes(a), `${p} / ${a} exist in the matrix`);

/* ---- Pages and scripts only use things that exist ---- */
for (const f of ['packets.js', 'matrix.js', 'hash.js']) {
  const s = fs.readFileSync(new URL(`./cyber-l1-tools/${f}`, import.meta.url), 'utf8');
  for (const m of s.matchAll(/import \{([^}]+)\} from '\.\/data\.js'/g)) for (const name of m[1].split(',').map((x) => x.trim())) assert.ok(name in D, `${f} imports ${name}, which data.mjs exports`);
}

/* ---- The course engine ---- */
const L = LEVELS[1];
const built = await loadLevel('site', 1);
assert.ok(built, 'the Level 1 course builds from the catalogue and the lesson files');
assert.equal(built.lessonCount, 15);
assert.equal(built.questionCount, 67, 'four reused lessons with 3 questions and eleven new ones with 5');
assert.equal(built.c.modules.flatMap((m) => m.lessons).length, 15);
assert.deepEqual(built.c.free.length, 2);
assert.equal(built.deck.slides.length, 4 * 12 + 11 * 5);
const { sections, steps } = built.lab(built.c.modules.flatMap((m) => m.lessons).map((id, i) => ({ id, num: i + 1, title: id, free: false })));
assert.equal(sections.length, 16, 'a header plus one section per lesson');
assert.equal(steps.length, 15);
assert.deepEqual(steps.map((s) => s.sections[0]), MAIN, 'lab sections s1..s15 follow lesson order');
for (const s of steps) { assert.ok(s.example && s.example.length > 200, `${s.id}: has a model solution`); assert.equal(s.do.length >= 3, true, `${s.id}: has tasks`); }
for (const [id, parts] of Object.entries(built.reading)) assert.ok(parts.some((p) => p.h === 'Last reviewed') && parts.some((p) => p.h === 'How your lab is assessed'), `${id}: reading blocks present`);

/* ---- The health check ---- */
const model15 = (opts = {}) => {
  const texts = {};
  for (const sec of sections.filter((x) => x.key !== 'head')) {
    const body = sec.template.join('\n').replace(/_Your answer\._/g, 'This answer names the asset, the owner, the control and the date, with a number such as 14 days where one is needed.');
    texts[sec.key] = body;
  }
  if (!opts.noRegister) texts.s14 += '\n\n| ID | What | Source | By | UTC | SHA-256 | Notes |\n|---|---|---|---|---|---|---|\n' +
    [1, 2, 3, 4, 5].map((i) => `| E${i} | item ${i} | system | analyst | 09:5${i}:00 | ${i <= (opts.hashes ?? 2) ? 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad' : 'not hashed'} | note |`).join('\n');
  if (opts.secret) texts.s3 += '\npassword: hunter2hunter2';
  return texts;
};
const run = (texts, started = (k) => true) => healthChecks({ text: (k) => texts[k] || '', started, arc42: () => Object.values(texts).join('\n') });
let res = run(model15());
assert.equal(res.length, 6, 'six checks');
assert.deepEqual(res.filter((c) => !c.ok), [], 'a complete dossier with a register passes all six');
res = run(model15({ noRegister: true }));
assert.equal(res.filter((c) => !c.ok).length, 1, 'no register fails exactly the register check');
assert.match(res.find((c) => !c.ok).label, /evidence register/);
res = run(model15({ hashes: 1 }));
assert.match(res.find((c) => !c.ok).detail, /at least two items/);
res = run(model15({ secret: true }));
assert.match(res.find((c) => !c.ok).label, /confidential/, 'a password in the dossier is caught, but a SHA-256 hash is not');
res = run(model15(), () => false);
assert.ok(res.some((c) => !c.ok && /started/.test(c.label)), 'an untouched dossier fails "started"');
console.log('cyber level 1: ok (tools, engine, health check)');
