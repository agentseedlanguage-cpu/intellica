// Tests for Cyber Security Academy Level 3: the Range lab's model and rules, the course engine, and the dossier health check.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { simulate, judge, variant } from '../site/training/architecture-academy/range/engine.mjs';
import { LAB, defaults, clampControls, buildModel } from './cyber-l3-tools/cascade.mjs';
import { healthChecks, MAIN } from './cyber-l3-health.js';
import { loadLevel, LEVELS, writeLevelEngine } from './cyber-level-course.mjs';

/* ---- The Range lab: defaults fail, the reasoned design passes on every seed, shortcuts fail for the stated reasons ---- */
const run = (over, seed, changed) => {
  const model = buildModel({ ...defaults(), ...over });
  const r = simulate({ model, workload: variant(LAB.workload, seed), injects: changed ? LAB.changed.injects : [], seed });
  return { m: r.metrics, v: judge(r.metrics, changed ? LAB.changedScenarios : LAB.scenarios) };
};
const passes = (x) => x.v.every((s) => s.pass);
const GOOD = { agentReplicas: 8, toolReplicas: 2, retries: 0, queueMax: 40, toolTimeoutMs: 400, dropStale: true, breaker: true, fallback: true };
for (const seed of [1, 2, 3, 4, 7, 11, 19, 42, 77, 99]) {
  assert.ok(!passes(run({}, seed, false)), `seed ${seed}: the default design fails the traffic spike`);
  assert.ok(!passes(run({}, seed, true)), `seed ${seed}: the default design fails the changed condition`);
  assert.ok(passes(run(GOOD, seed, false)), `seed ${seed}: the reasoned design passes the traffic spike`);
  assert.ok(passes(run(GOOD, seed, true)), `seed ${seed}: the reasoned design passes the changed condition`);
}
// Money alone is not the answer: enough workers pass the spike or break the cost ceiling, and neither survives the slow tool.
const rich = { agentReplicas: 12, toolReplicas: 2 };
assert.ok(!run(rich, 7, false).v.find((s) => s.id === 'S3').pass, 'twelve agent workers break the cost ceiling');
const mid = { agentReplicas: 8, toolReplicas: 2 };
assert.ok(passes(run(mid, 7, false)), 'enough workers pass the plain spike');
assert.ok(!passes(run(mid, 7, true)), 'enough workers do not survive the slow tool with the default waits and retries');
// The controls that matter in the changed run.
for (const off of ['breaker', 'fallback']) assert.ok(!passes(run({ ...GOOD, [off]: false }, 7, true)), `without ${off} the changed run fails`);
assert.ok(!passes(run({ ...GOOD, toolTimeoutMs: 1500 }, 7, true)), 'a long wait for the tool holds agent slots and fails the changed run');
assert.ok(run({ ...GOOD, dropStale: false, queueMax: 150 }, 7, true).m.wastedWorkPct > run(GOOD, 7, true).m.wastedWorkPct, 'long waiting lines and no cancellation waste more work');
// Same seed, same result; clamping keeps hostile input inside the controls.
assert.deepEqual(run(GOOD, 5, true).m, run(GOOD, 5, true).m, 'the same seed and design give the same numbers');
const c = clampControls({ agentReplicas: 999, queueMax: -5, retries: 'x', breaker: 1 });
assert.equal(c.agentReplicas, 12); assert.equal(c.queueMax, 0); assert.equal(c.retries, defaults().retries); assert.equal(c.breaker, true);
assert.ok(LAB.controls.every((k) => k.bool || (k.min <= k.def && k.def <= k.max)), 'every default is inside its range');

/* ---- The page script only uses things that exist ---- */
const labJs = fs.readFileSync(new URL('./cyber-l3-tools/lab.js', import.meta.url), 'utf8');
assert.ok(/from '\.\/engine\.mjs'/.test(labJs) && /from '\.\/cascade\.mjs'/.test(labJs), 'the lab script imports the engine and the lab definition from its own folder');
for (const id of ['rg-run-base', 'rg-run-changed', 'rg-results', 'rg-export', 'rg-hints']) assert.ok(labJs.includes(id), `lab.js uses #${id}`);
const pagesSrc = fs.readFileSync(new URL('./cyber-l3-tools/pages.mjs', import.meta.url), 'utf8');
for (const id of ['lab-root', 'rg-hints']) assert.ok(pagesSrc.includes(id), `the lab page has #${id}`);

/* ---- The course engine ---- */
const L = LEVELS[3];
assert.equal(L.id, 'cyber-architect');
assert.notEqual(L.prefix, LEVELS[2].prefix); assert.notEqual(L.prefix, LEVELS[1].prefix);
const prefixes = new Set(Object.values(LEVELS).map((x) => x.prefix)); assert.equal(prefixes.size, Object.keys(LEVELS).length, 'every cyber level has its own storage prefix');
for (const p of [...prefixes]) assert.ok(!['iw-', 'iwc-', 'iwf-', 'iwq-', 'iwa-', 'iwg-', 'iwl-', 'iag-'].includes(p), `${p} is not shared with an architecture or governance course`);
const built = await loadLevel('site', 3);
assert.ok(built, 'the Level 3 course builds from the catalogue and the lesson files');
assert.equal(built.lessonCount, 16);
assert.equal(built.questionCount, 68, 'six reused lessons with 3 questions and ten new ones with 5');
const order = built.c.modules.flatMap((m) => m.lessons);
assert.equal(order.length, 16);
assert.deepEqual(built.c.free.length, 2);
assert.equal(built.deck.slides.length, 12 + 12 + 8 + 12 + 12 + 8 + 10 * 5, 'reused lessons keep their slides; new ones have five');
const { sections, steps } = built.lab(order.map((id, i) => ({ id, num: i + 1, title: id, free: false })));
assert.equal(sections.length, 17, 'a header plus one section per lesson');
assert.equal(steps.length, 16);
assert.deepEqual(steps.map((s) => s.sections[0]), MAIN, 'lab sections s1..s16 follow lesson order');
for (const s of steps) { assert.ok(s.example && s.example.length > 200, `${s.id}: has a model solution`); assert.equal(s.do.length >= 3, true, `${s.id}: has tasks`); }
for (const [id, parts] of Object.entries(built.reading)) assert.ok(parts.some((p) => p.h === 'Last reviewed') && parts.some((p) => p.h === 'How your lab is assessed'), `${id}: reading blocks present`);
assert.ok(/course\/lab\/cascade/.test(steps[8].brief), 'lesson 9 sends the learner to the Range lab');

/* ---- The engine writes the lab page, the engine copy and the health check ---- */
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'cyber-l3-'));
writeLevelEngine(out, built.w, 'site', 3);
for (const f of ['lab/tools/engine.mjs', 'lab/tools/cascade.mjs', 'lab/tools/lab.js', 'lab/tools/tools.css', 'lab/cascade/index.html', 'health.js']) assert.ok(fs.existsSync(path.join(out, f)), `engine wrote ${f}`);
assert.equal(fs.readFileSync(path.join(out, 'lab/tools/engine.mjs'), 'utf8'), fs.readFileSync('site/training/architecture-academy/range/engine.mjs', 'utf8'), 'the lab uses the one shared engine, unchanged');
assert.match(fs.readFileSync(path.join(out, 'lab/cascade/index.html'), 'utf8'), /The agent platform under load/);
fs.rmSync(out, { recursive: true, force: true });

/* ---- The dossier health check ---- */
const empty = (k) => '';
const mk = (txt) => ({ text: (k) => txt[k] ?? '', started: (k) => k in txt, arc42: () => Object.values(txt).join('\n') });
const answer = 'This answer has well over twelve words so that it counts as a real answer for the check to accept it.';
const full = {}; for (const k of MAIN) full[k] = `## ${k.slice(1)}. Heading\n**Task 1.** Do it\n${answer} 7 numbers 12\n`;
full.s3 += '| A1 | a | b | c | d | e |\n| A2 | a | b | c | d | e |\n| A3 | a | b | c | d | e |\n| A4 | a | b | c | d | e |\n| A5 | a | b | c | d | e |\n';
const good = healthChecks(mk(full)); assert.equal(good.length, 6); assert.ok(good.every((x) => x.ok), JSON.stringify(good.filter((x) => !x.ok)));
const noGraph = healthChecks(mk({ ...full, s3: `## 3. Heading\n**Task 1.** x\n${answer} 4\n` })); assert.equal(noGraph[4].ok, false, 'fewer than five permission-graph rows fails');
const noNums = healthChecks(mk({ ...full, s9: `## 9. Heading\n**Task 1.** x\n${answer}\n` })); assert.equal(noNums[3].ok, false, 'no numbers in the resilience section fails');
const secret = healthChecks(mk({ ...full, s2: full.s2 + 'password: hunter2hunter2\n' })); assert.equal(secret[5].ok, false, 'a password-looking line fails');
void empty;
console.log('cyber level 3: ok');
