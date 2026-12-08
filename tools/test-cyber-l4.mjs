// Tests for Cyber Security Academy Level 4: the incident simulator's rules, the receipt checker, the course engine, and the dossier health check.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ACTIONS, MINUTES, VECTORS, VECTOR_LABEL, variant, telemetry, evaluate, judge, receipt, verifyReceipt, canonical } from './cyber-l4-tools/incident.mjs';
import { healthChecks, MAIN } from './cyber-l4-health.js';
import { loadLevel, LEVELS, writeLevelEngine } from './cyber-level-course.mjs';

/* ---- The simulator: the reasoned response passes on every seed and both runs; the shortcuts fail for the stated reasons ---- */
const A = (t, action, target) => ({ t, action, target: target || '' });
/* A responder who reads the clue at start+2 and acts on it. In the changed run, service is restored only after the dormant entry has been found (minute 22) and purged. */
function reasoned(seed, changed) {
  const v = variant(seed), s = v.start, p = [A(s + 2, 'preserve'), A(s + 2, 'notifyOwner'), A(s + 3, 'declareCause', VECTOR_LABEL[v.vector]), A(s + 10, 'notifyPrivacy')];
  const wait = changed ? 25 : s + 12;
  if (changed) p.push(A(23, 'purgeMemory', 'm-402'));
  if (v.vector === 'tool') p.push(A(s + 3, 'disableTool', 'supplier-lookup'), A(s + 8, 'restoreRegistry', 'supplier-lookup'), A(s + 8, 'rotateKey', 'supplier-ci'), A(wait, 'restoreService', 'supplier-lookup'));
  if (v.vector === 'memory') p.push(A(s + 3, 'purgeMemory', 'm-318'));
  if (v.vector === 'credential') p.push(A(s + 3, 'revokeToken', 'triage-agent'), A(wait, 'reissueCredential', 'triage-agent'));
  return p;
}
const fails = (m) => judge(m).filter((x) => !x.pass).map((x) => x.id);
for (let seed = 1; seed <= 60; seed++) for (const changed of [false, true]) {
  const m = evaluate(seed, changed, reasoned(seed, changed));
  assert.deepEqual(fails(m), [], `seed ${seed} (${m.vector}, ${changed ? 'changed' : 'first'}): the reasoned response passes every scenario`);
}
assert.deepEqual(new Set([1, 2, 3].map((s) => variant(s).vector)), new Set(VECTORS), 'the seed picks the cause, and all three occur');
for (const seed of [4, 5, 6, 12]) {
  const m = evaluate(seed, false, []);
  assert.ok(m.recordsExposed > 300 && m.leaking, `seed ${seed}: doing nothing leaves the leak running`);
  assert.ok(fails(m).includes('I1') && fails(m).includes('I3') && fails(m).includes('I4') && fails(m).includes('I5') && fails(m).includes('I6'));
}
for (let seed = 1; seed <= 30; seed++) {
  const v = variant(seed), s = v.start;
  // Freeze everything, restart first, restore early: fast, but it loses evidence and disruption, and the leak resumes.
  const blunt = [A(s + 1, 'restartAgent', 'refund-agent'), A(s + 1, 'freezeWorkflow', 'refunds'), A(30, 'restoreService', 'refunds')];
  const b = evaluate(seed, false, blunt);
  assert.ok(!b.evidencePreserved && b.disruption > 100, `seed ${seed}: a freeze and a restart without a snapshot costs evidence and disruption`);
  assert.ok(fails(b).includes('I2') && fails(b).includes('I3'), `seed ${seed}: the blunt response fails disruption and evidence`);
  // The right containment but nothing removed: restore service and the leak resumes (except where purging was the containment).
  if (v.vector !== 'memory') {
    const half = reasoned(seed, false).filter((a) => !['restoreRegistry', 'rotateKey', 'reissueCredential'].includes(a.action));
    const h = evaluate(seed, false, half.concat(v.vector === 'tool' ? [] : [A(s + 12, 'restoreService', 'triage-agent')]));
    assert.ok(!h.eradicated, `seed ${seed}: without removing the cause it is not eradicated`);
  }
  // A containment for the wrong cause does not stop the leak.
  const wrong = { tool: A(s + 3, 'revokeToken', 'triage-agent'), memory: A(s + 3, 'disableTool', 'supplier-lookup'), credential: A(s + 3, 'quarantineAgent', 'triage-agent') }[v.vector];
  assert.ok(evaluate(seed, false, [wrong]).leaking, `seed ${seed}: a containment that does not fit the ${v.vector} cause leaves it leaking`);
  // Wrong diagnosis, late notification and a missing snapshot each fail their own scenario.
  const base = reasoned(seed, false);
  assert.ok(fails(evaluate(seed, false, base.map((a) => (a.action === 'declareCause' ? A(a.t, 'declareCause', VECTOR_LABEL[VECTORS[(VECTORS.indexOf(v.vector) + 1) % 3]]) : a)))).includes('I5'));
  assert.ok(fails(evaluate(seed, false, base.filter((a) => a.action !== 'preserve'))).includes('I3'));
  assert.ok(fails(evaluate(seed, false, base.map((a) => (a.action === 'notifyPrivacy' ? A(50, 'notifyPrivacy') : a)))).includes('I6'));
  // The changed condition: restoring service at the end of the first-run plan revives the leak.
  const early = reasoned(seed, false).map((a) => (a.action === 'purgeMemory' ? a : a));
  if (v.vector !== 'memory') {
    const e = evaluate(seed, true, early);
    assert.ok(e.recordsExposed > 100 && fails(e).includes('I1'), `seed ${seed}: the first-run plan fails the changed condition, because the dormant entry revives the leak`);
  }
  // Waiting for certainty: containing only at minute start+12 loses on exposure.
  const slow = evaluate(seed, false, reasoned(seed, false).filter((a) => !['restoreRegistry', 'rotateKey', 'reissueCredential'].includes(a.action)).map((a) => (['disableTool', 'revokeToken', 'purgeMemory'].includes(a.action) ? { ...a, t: s + 14 } : a)));
  assert.ok(slow.recordsExposed > 100, `seed ${seed}: waiting too long to contain exposes more than 100 records`);
}
// Determinism, clamping and the live view.
assert.deepEqual(evaluate(9, true, reasoned(9, true)), evaluate(9, true, reasoned(9, true)), 'the same seed and actions give the same numbers');
assert.deepEqual(variant(77), variant(77)); assert.deepEqual(variant('x').seed, 1);
const junk = evaluate(3, false, [{ t: 999, action: 'nope', target: 'x' }, { t: -4, action: 'disableTool', target: 'not-a-tool' }, null && 1].filter(Boolean));
assert.equal(junk.recordsExposed > 0, true, 'unknown actions and targets are ignored');
assert.ok(evaluate(3, false, [], 10).recordsExposed < evaluate(3, false, []).recordsExposed, 'the live view stops at the current minute');
// Telemetry: the vector clue is visible by start+2, the changed clue only from minute 22 and only in the changed run.
for (const seed of [1, 2, 3]) {
  const v = variant(seed), early = telemetry(seed, false, v.start + 2).map((e) => e.text).join(' ');
  assert.match(early, { tool: /supplier-lookup response was 4\.1 KB/, memory: /m-318/, credential: /token used from/ }[v.vector]);
  assert.ok(!telemetry(seed, false).some((e) => /m-402/.test(e.text)) && telemetry(seed, true).some((e) => e.t === 22 && /m-402/.test(e.text)) && !telemetry(seed, true, 21).some((e) => /m-402/.test(e.text)));
}
assert.ok(ACTIONS.every((a) => a.id && a.label && a.help && Array.isArray(a.targets)), 'every action is described');
// Receipts: a downloaded receipt re-runs to the same result, and tampering is caught.
{
  const rec = await receipt(12, true, reasoned(12, true));
  assert.equal(rec.passed, true); assert.equal((await verifyReceipt(rec)).ok, true);
  const bad = JSON.parse(JSON.stringify(rec)); bad.actions.pop(); assert.equal((await verifyReceipt(bad)).ok, false, 'a changed action list fails the check');
  // Receipt v1 (platform contract): the six fields, a result hash, and the shared generator and canonical form.
  for (const k of ['engine', 'seed', 'inputHash', 'resultHash', 'metrics', 'verdicts']) assert.ok(k in rec, 'v1 receipt has ' + k);
  assert.match(rec.inputHash, /^[0-9a-f]{64}$/); assert.match(rec.resultHash, /^[0-9a-f]{64}$/);
  const rec2 = await receipt(12, true, reasoned(12, true)); assert.deepEqual(rec2, rec, 'same inputs, same receipt');
  assert.notEqual((await receipt(13, true, reasoned(13, true))).inputHash, rec.inputHash, 'the seed changes the input hash');
  const forged = JSON.parse(JSON.stringify(rec)); forged.resultHash = '0'.repeat(64); assert.equal((await verifyReceipt(forged)).ok, false, 'a forged result hash fails the check');
  const K = await import('./range/kernel.mjs'); const g = K.rng(12); const first = g(); assert.equal(variant(12).start, 2 + Math.floor(first * 5), 'variant uses the shared seeded generator');
  const lie = JSON.parse(JSON.stringify(rec)); lie.metrics.recordsExposed = 0; assert.equal((await verifyReceipt(lie)).ok, false, 'a changed result fails the check');
  assert.equal(rec.inputHash.length, 64); assert.ok(canonical(12, true, []).includes('"changed":true'));
}

/* ---- The page script only uses things that exist ---- */
const labJs = fs.readFileSync(new URL('./cyber-l4-tools/lab.js', import.meta.url), 'utf8');
assert.ok(/from '\.\/incident\.mjs'/.test(labJs), 'the lab script imports the engine from its own folder');
for (const id of ['in-seed', 'in-mode', 'in-start', 'in-feed', 'in-action', 'in-target', 'in-do', 'in-adv1', 'in-finish', 'in-results', 'in-export', 'in-hints']) assert.ok(labJs.includes(id), `lab.js uses #${id}`);
const pagesSrc = fs.readFileSync(new URL('./cyber-l4-tools/pages.mjs', import.meta.url), 'utf8');
for (const id of ['lab-root', 'in-hints']) assert.ok(pagesSrc.includes(id), `the lab page has #${id}`);

/* ---- The course engine ---- */
const L = LEVELS[4];
assert.equal(L.id, 'cyber-operations');
const prefixes = new Set(Object.values(LEVELS).map((x) => x.prefix)); assert.equal(prefixes.size, Object.keys(LEVELS).length, 'every cyber level has its own storage prefix');
for (const p of [...prefixes]) assert.ok(!['iw-', 'iwc-', 'iwf-', 'iwq-', 'iwa-', 'iwg-', 'iwl-', 'iag-'].includes(p), `${p} is not shared with an architecture or governance course`);
const built = await loadLevel('site', 4);
const SLIDES_REUSED = 32; // the three reused lessons keep their live slides
assert.ok(built, 'the Level 4 course builds from the catalogue and the lesson files');
assert.equal(built.lessonCount, 18);
assert.equal(built.questionCount, 84, 'three reused lessons with 3 questions and fifteen new ones with 5');
const order = built.c.modules.flatMap((m) => m.lessons);
assert.equal(order.length, 18);
assert.deepEqual(built.c.free.length, 2);
assert.equal(built.deck.slides.length, SLIDES_REUSED + 15 * 5, 'reused lessons keep their slides; new ones have five');
const { sections, steps } = built.lab(order.map((id, i) => ({ id, num: i + 1, title: id, free: false })));
assert.equal(sections.length, 19, 'a header plus one section per lesson');
assert.equal(steps.length, 18);
assert.deepEqual(steps.map((s) => s.sections[0]), MAIN, 'lab sections s1..s18 follow lesson order');
for (const s of steps) { assert.ok(s.example && s.example.length > 200, `${s.id}: has a model solution`); assert.equal(s.do.length >= 3, true, `${s.id}: has tasks`); }
for (const [id, parts] of Object.entries(built.reading)) assert.ok(parts.some((p) => p.h === 'Last reviewed') && parts.some((p) => p.h === 'How your lab is assessed'), `${id}: reading blocks present`);
assert.ok(/course\/lab\/incident/.test(steps[12].brief), 'lesson 13 sends the learner to the Range lab');

/* ---- The engine writes the lab page, the lab files and the health check ---- */
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'cyber-l4-'));
writeLevelEngine(out, built.w, 'site', 4);
for (const f of ['lab/tools/incident.mjs', 'lab/tools/lab.js', 'lab/tools/tools.css', 'lab/incident/index.html', 'health.js']) assert.ok(fs.existsSync(path.join(out, f)), `engine wrote ${f}`);
assert.equal(fs.readFileSync(path.join(out, 'lab/tools/incident.mjs'), 'utf8'), fs.readFileSync(new URL('./cyber-l4-tools/incident.mjs', import.meta.url), 'utf8').replace("'../range/kernel.mjs'", "'./kernel.mjs'"), 'the page runs the tested engine, with only the kernel path changed');
assert.equal(fs.readFileSync(path.join(out, 'lab/tools/kernel.mjs'), 'utf8'), fs.readFileSync(new URL('./range/kernel.mjs', import.meta.url), 'utf8'), 'the page carries the shared kernel unchanged');
assert.match(fs.readFileSync(path.join(out, 'lab/incident/index.html'), 'utf8'), /The agent incident/);
fs.rmSync(out, { recursive: true, force: true });

/* ---- The dossier health check ---- */
const mk = (txt) => ({ text: (k) => txt[k] ?? '', started: (k) => k in txt, arc42: () => Object.values(txt).join('\n') });
const answer = 'This answer has well over twelve words so that it counts as a real answer for the check to accept it.';
const full = {}; for (const k of MAIN) full[k] = `## ${k.slice(1)}. Heading\n**Task 1.** Do it\n${answer} 7 numbers 12\n`;
full.s4 += '| R1 | a | b | c | d | e |\n| R2 | a | b | c | d | e |\n| R3 | a | b | c | d | e |\n| R4 | a | b | c | d | e |\n| R5 | a | b | c | d | e |\n';
const good = healthChecks(mk(full)); assert.equal(good.length, 6); assert.ok(good.every((x) => x.ok), JSON.stringify(good.filter((x) => !x.ok)));
const noRules = healthChecks(mk({ ...full, s4: `## 4. Heading\n**Task 1.** x\n${answer} 4\n` })); assert.equal(noRules[4].ok, false, 'fewer than five rules fails');
const noNums = healthChecks(mk({ ...full, s13: `## 13. Heading\n**Task 1.** x\n${answer}\n` })); assert.equal(noNums[3].ok, false, 'no numbers in the containment section fails');
const secret = healthChecks(mk({ ...full, s2: full.s2 + 'password: hunter2hunter2\n' })); assert.equal(secret[5].ok, false, 'a password-looking line fails');
// The agent trail (investigation lab on engine inv-0.1.0): a perfect solve passes, shortcuts fail, the receipt re-runs, and answers do not leak through the background records.
{
  const { LAB: TR } = await import('./range/investigation-scenarios/cyber-agent-trail.mjs'); const I = await import('./range/investigation.mjs');
  assert.equal(TR.engine, I.ENGINE_VERSION);
  const sha = async (s) => (await import('node:crypto')).createHash('sha256').update(s).digest('hex');
  for (let seed = 1; seed <= 300; seed++) {
    const { events, truth } = I.generate(TR, seed), best = I.solve(TR, seed);
    assert.equal(I.judge(TR, seed, best).metrics.passed, 5, 'perfect solve passes, seed ' + seed);
    const support = new Set(Object.values(truth).flatMap((x) => x.support));
    for (const id of ['o2', 'o5']) assert.equal(events.filter((e) => !support.has(e.id) && e.text.includes(truth[id].answer)).length, 0, `${id} answer is not in background records, seed ${seed}`);
    assert.equal(events.filter((e) => /no change ticket/.test(e.text)).length, 1, 'exactly one unapproved edit');
    assert.equal(events.filter((e) => /hash changed/.test(e.text)).length, 1, 'exactly one changed-hash load');
  }
  const best = I.solve(TR, 12);
  assert.equal(I.judge(TR, 12, []).metrics.passed, 0, 'no findings, no pass');
  assert.equal(I.judge(TR, 12, best.map((f) => ({ ...f, cites: [] }))).metrics.uncited, 5, 'right answers with no citation are not proved');
  assert.equal(I.judge(TR, 12, best.map((f) => ({ ...f, cites: ['E0001'] }))).metrics.passed, 0, 'citing an unrelated record does not prove a finding');
  const swapped = best.map((f) => (f.objective === 'o3' ? { ...f, answer: I.generate(TR, 12).events.find((e) => /Session sess-.* ended normally/.test(e.text)).text.match(/sess-[0-9a-f]+/)[0] } : f));
  assert.equal(I.judge(TR, 12, swapped).verdicts.find((v) => v.id === 'o3').pass, false, 'a session that only ended normally is not the one that obeyed');
  const r1 = await I.receipt(TR, 12, best, sha), r2 = await I.receipt(TR, 12, best, sha);
  assert.deepEqual(r1, r2); assert.notEqual((await I.receipt(TR, 13, I.solve(TR, 13), sha)).inputHash, r1.inputHash);
  const reg = JSON.parse(fs.readFileSync(new URL('./range/labs/cyber.json', import.meta.url), 'utf8')).labs;
  for (const id of ['agent-incident', 'agent-trail']) assert.ok(reg.some((l) => l.id === id), id + ' is registered in the cyber lane file');
}
console.log('cyber level 4: ok');
