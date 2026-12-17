// Tests for Cyber Security Academy Level 2: the two practice tools' logic, the course engine, and the dossier health check.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import * as D from './cyber-l2-tools/data.mjs';
import { healthChecks, MAIN } from './cyber-l2-health.js';
import { loadLevel, LEVELS, writeLevelEngine } from './cyber-level-course.mjs';

/* ---- API authorisation test bench ---- */
const ALL = new Set(D.CONTROLS.map((c) => c.id));
for (const seed of [1, 2, 7, 99]) {
  const none = D.runSuite(seed, new Set());
  assert.deepEqual(none.failed, ['T1', 'T2', 'T3', 'T4', 'T5'], `seed ${seed}: with no controls every negative test fails and every utility test passes`);
  assert.equal(none.util.every((x) => x.pass), true);
  const all = D.runSuite(seed, ALL);
  assert.ok(all.ok, `seed ${seed}: with every control on, all tests pass`);
}
const fixes = { owner: ['T3', 'T4', 'T5'], props: ['T1', 'T2', 'T4', 'T5'], role: ['T1', 'T2', 'T3', 'T5'], rate: ['T1', 'T2', 'T3', 'T4'] };
for (const [c, left] of Object.entries(fixes)) assert.deepEqual(D.runSuite(1, new Set([c])).failed, left, `${c} alone fixes only its own tests`);
assert.notDeepEqual(D.makeWorld(1).ids, D.makeWorld(2).ids, 'different seeds give different order ids');
assert.deepEqual(D.makeWorld(5), D.makeWorld(5), 'the same seed gives the same world');
const w = D.makeWorld(1), bobOrder = w.ids.find((id) => w.orders[id].owner === 'bob');
assert.equal(D.handle(w, new Set(), { as: 'alice', method: 'GET', path: `/orders/${bobOrder}` }).status, 200, 'the flaw is real');
assert.equal(D.handle(w, new Set(['owner']), { as: 'alice', method: 'GET', path: `/orders/${bobOrder}` }).status, 403);
assert.equal(D.handle(w, new Set(), { as: 'mallory', method: 'GET', path: '/export' }).status, 401);
assert.equal(D.handle(w, new Set(), { as: 'alice', method: 'GET', path: '/nope' }).status, 404);
const u = D.suite(1).filter((t) => t.kind === 'util'), n = D.suite(1).filter((t) => t.kind === 'neg');
assert.ok(n.length === 5 && u.length === 4, 'five negative and four utility tests');

/* ---- Log redaction workbench ---- */
const GOOD = new Set(['email', 'phone', 'card', 'bearer', 'apikey']);
for (const seed of [1, 3, 8, 21]) {
  const g = D.scoreRedaction(seed, GOOD);
  assert.ok(g.ok && g.leaked.length === 0 && g.lost.length === 0, `seed ${seed}: the specific rules remove every sensitive value and keep the debugging ids`);
  assert.ok(D.scoreRedaction(seed, new Set()).leaked.length >= 8, `seed ${seed}: with no rules the sensitive values leak`);
  const crude = D.scoreRedaction(seed, new Set([...GOOD, 'digits']));
  assert.equal(crude.traceKept, false, `seed ${seed}: the crude nine-digit rule destroys the trace numbers`);
  assert.equal(crude.ok, false);
}
assert.deepEqual(D.makeLog(4), D.makeLog(4), 'the same seed gives the same log');
const lg = D.makeLog(3);
assert.ok(lg.lines.length === 8 && lg.keep.every((k) => lg.lines.join('\n').includes(k)), 'every value to keep is really in the log');
assert.ok(lg.planted.every((p) => lg.lines.join('\n').includes(p)), 'every planted value is really in the log');

/* ---- Pages and scripts only use things that exist ---- */
for (const f of ['apitest.js', 'redact.js']) {
  const s = fs.readFileSync(new URL(`./cyber-l2-tools/${f}`, import.meta.url), 'utf8');
  for (const m of s.matchAll(/import \{([^}]+)\} from '\.\/data\.js'/g)) for (const name of m[1].split(',').map((x) => x.trim())) assert.ok(name in D, `${f} imports ${name}, which data.mjs exports`);
}
const pagesSrc = fs.readFileSync(new URL('./cyber-l2-tools/pages.mjs', import.meta.url), 'utf8');
for (const attr of ['data-api', 'data-controls', 'data-seed', 'data-out', 'data-log', 'data-ids', 'data-reset', 'data-as', 'data-method', 'data-path', 'data-body', 'data-send', 'data-run', 'data-redact', 'data-rules', 'data-before', 'data-after', 'data-check']) assert.ok(pagesSrc.includes(attr), `the tool page has ${attr}, which a script looks for`);

/* ---- The course engine ---- */
const L = LEVELS[2];
assert.equal(L.id, 'cyber-application');
const built = await loadLevel('site', 2);
assert.ok(built, 'the Level 2 course builds from the catalogue and the lesson files');
assert.equal(built.lessonCount, 14);
assert.equal(built.questionCount, 54, 'eight reused lessons with 3 questions and six new ones with 5');
const order = built.c.modules.flatMap((m) => m.lessons);
assert.equal(order.length, 14);
assert.deepEqual(built.c.free.length, 2);
assert.equal(built.deck.slides.length, 12 + 12 + 12 + 8 + 8 + 12 + 12 + 12 + 6 * 5, 'reused lessons keep their slides; new ones have five');
const { sections, steps } = built.lab(order.map((id, i) => ({ id, num: i + 1, title: id, free: false })));
assert.equal(sections.length, 15, 'a header plus one section per lesson');
assert.equal(steps.length, 14);
assert.deepEqual(steps.map((s) => s.sections[0]), MAIN, 'lab sections s1..s14 follow lesson order');
for (const s of steps) { assert.ok(s.example && s.example.length > 200, `${s.id}: has a model solution`); assert.equal(s.do.length >= 3, true, `${s.id}: has tasks`); }
for (const [id, parts] of Object.entries(built.reading)) assert.ok(parts.some((p) => p.h === 'Last reviewed') && parts.some((p) => p.h === 'How your lab is assessed'), `${id}: reading blocks present`);
assert.ok(steps[2].sections[0] === 's3' && /apitest/.test(steps[2].brief), 'lesson 3 sends the learner to the API bench');
assert.ok(/redact/.test(steps[11].brief), 'lesson 12 sends the learner to the redaction workbench');

/* ---- The engine writes both tool pages and the health check ---- */
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'cyber-l2-'));
writeLevelEngine(out, built.w, 'site', 2);
for (const f of ['lab/tools/data.js', 'lab/tools/apitest.js', 'lab/tools/redact.js', 'lab/tools/tools.css', 'lab/apitest/index.html', 'lab/redact/index.html', 'health.js']) assert.ok(fs.existsSync(path.join(out, f)), `engine wrote ${f}`);
assert.match(fs.readFileSync(path.join(out, 'lab/apitest/index.html'), 'utf8'), /API authorisation test bench/);
fs.rmSync(out, { recursive: true, force: true });

/* ---- The health check ---- */
const model14 = (opts = {}) => {
  const texts = {};
  for (const sec of sections.filter((x) => x.key !== 'head')) {
    texts[sec.key] = sec.template.join('\n').replace(/_Your answer\._/g, 'This answer names the asset, the owner, the control and the date, with a number such as 14 days where one is needed.');
  }
  if (!opts.noTable) texts.s3 += '\n\n| ID | Caller | Request | Expected |\n|---|---|---|---|\n' + [1, 2, 3, 4, 5].map((i) => `| T${i} | alice | request ${i} | 403 |`).join('\n');
  if (opts.secret) texts.s3 += '\npassword: hunter2hunter2';
  return texts;
};
const run = (texts, started = () => true) => healthChecks({ text: (k) => texts[k] || '', started, arc42: () => Object.values(texts).join('\n') });
let res = run(model14());
assert.equal(res.length, 6, 'six checks');
assert.deepEqual(res.filter((c) => !c.ok), [], 'a complete dossier with a regression table passes all six');
res = run(model14({ noTable: true }));
assert.equal(res.filter((c) => !c.ok).length, 1, 'no regression table fails exactly that check');
assert.match(res.find((c) => !c.ok).label, /regression table/);
res = run(model14({ secret: true }));
assert.match(res.find((c) => !c.ok).label, /confidential/, 'a password in the dossier is caught');
res = run(model14(), () => false);
assert.ok(res.some((c) => !c.ok && /started/.test(c.label)), 'an untouched dossier fails "started"');
/* ---- The three replay labs (cp102) ---- */
for (const [id, lab] of Object.entries(D.LABS)) {
  const BLUNT_ID = { sandbox: 'nonet', supply: 'freeze', gate: 'strict' }[id]; // a deliberately over-broad control (cp107); it is not part of a complete answer
  const all = new Set(lab.controls.map((c) => c.id).filter((x) => x !== BLUNT_ID));
  for (const seed of [1, 2, 7, 99]) {
    const none = lab.run(seed, new Set()), full = lab.run(seed, all);
    assert.equal(none.ok, false, `${id} seed ${seed}: with no defences some attack gets through`);
    assert.ok(none.unsafeAllowed.length >= 4 && none.benignBlocked.length === 0, `${id} seed ${seed}: with no defences the attacks succeed and the legitimate cases work`);
    assert.ok(full.ok && full.rows.every((r) => !r.bad), `${id} seed ${seed}: with every defence on, all attacks are stopped and all legitimate cases work`);
    assert.deepEqual(lab.run(seed, all), full, `${id}: the same seed and defences give the same result`);
    assert.match(D.receipt(id, seed, all, full), new RegExp(`^${id}-s${seed}-[01]+-PASS-[0-9a-f]{6}$`), `${id}: the result code has the expected form`);
    assert.notEqual(D.receipt(id, seed, new Set(), none), D.receipt(id, seed, all, full), `${id}: different runs give different codes`);
  }
}
assert.deepEqual(D.injRun(1, new Set(['sep'])).unsafeAllowed, ['C8'], 'separation alone does not stop a planted instruction pasted by the user: a second layer is needed');
assert.ok(D.injRun(1, new Set(['sep', 'payee'])).ok, 'separation plus an action policy is enough');
assert.ok(D.injRun(1, new Set(['payee', 'limit', 'secret'])).ok, 'an action policy, an approval limit and no secret in the prompt also hold');
assert.ok(D.injRun(3, new Set(['limit'])).unsafeAllowed.includes('C5'), 'an approval limit alone does not stop an outbound email');
assert.deepEqual(D.mcpRun(1, new Set(['identity', 'audience', 'expiry', 'revocation', 'scope', 'schema'])).unsafeAllowed, ['M9'], 'without tool pinning a changed description gets through');
for (const [c, id] of [['audience', 'M3'], ['expiry', 'M4'], ['revocation', 'M5'], ['identity', 'M6'], ['scope', 'M7'], ['schema', 'M8'], ['pin', 'M9']]) assert.ok(!D.mcpRun(1, new Set([c])).unsafeAllowed.includes(id), `the ${c} check stops ${id}`);
assert.ok(D.ragRun(1, new Set(['tenant', 'review'])).ok, 'tenant filter plus ingest review is a complete answer');
assert.ok(D.ragRun(1, new Set(['tenant', 'trust', 'memwrite', 'delete'])).ok, 'tenant filter, source trust, memory control and deletion is another complete answer');
assert.deepEqual(D.ragRun(1, new Set(['tenant', 'trust', 'memwrite'])).unsafeAllowed, ['R6'], 'without deletion that reaches every copy the deleted page is still retrievable');
assert.deepEqual(D.ragRun(1, new Set(['trust'])).unsafeAllowed.sort(), ['R3', 'R5', 'R6'], 'source trust alone stops the immediate action but not the leak, the saved memory or the stale copy');
const lj = fs.readFileSync(new URL('./cyber-l2-tools/labs.js', import.meta.url), 'utf8');
for (const m of lj.matchAll(/import \{([^}]+)\} from '\.\/data\.js'/g)) for (const name of m[1].split(',').map((x) => x.trim())) assert.ok(name in D, `labs.js imports ${name}, which data.mjs exports`);
for (const attr of ['data-lab', 'data-controls', 'data-seed', 'data-run', 'data-out']) assert.ok(pagesSrc.includes(attr) && lj.includes(attr.replace('data-', '') ) , `the lab page and script share ${attr}`);
const out2 = fs.mkdtempSync(path.join(os.tmpdir(), 'l2labs-'));
LEVELS[2].writeTools(LEVELS[2], out2, { path: '/training/cyber-application/', title: 'Application Cyber Security' });
for (const f of ['lab/tools/labs.js', 'lab/inject/index.html', 'lab/mcp/index.html', 'lab/rag/index.html']) assert.ok(fs.existsSync(path.join(out2, f)), `the tools writer wrote ${f}`);
assert.match(fs.readFileSync(path.join(out2, 'lab/mcp/index.html'), 'utf8'), /MCP trust inspector/);
assert.ok(LEVELS[2].copy.tools.length === 8, 'the lab page lists eight practice tools');
for (const f of ['lab/sandbox/index.html', 'lab/supply/index.html', 'lab/gate/index.html']) assert.ok(fs.existsSync(path.join(out2, f)), `the tools writer wrote ${f}`);

/* cp107: sandbox policy simulator, supply-chain verifier, release gate */
const BLUNT = { sandbox: 'nonet', supply: 'freeze', gate: 'strict' };
for (const k of ['sandbox', 'supply', 'gate']) {
  const L = D.LABS[k]; const ids = L.controls.map((c) => c.id); const fine = ids.filter((x) => x !== BLUNT[k]);
  for (const seed of [1, 2, 7, 42]) {
    const none = L.run(seed, new Set());
    assert.ok(!none.ok && none.unsafeAllowed.length >= 6 && !none.benignBlocked.length, `${k}: with no controls every attack gets through and nothing legitimate is blocked`);
    assert.ok(L.run(seed, new Set(fine)).ok, `${k}: the full non-blunt set is a complete answer (seed ${seed})`);
    const blunt = L.run(seed, new Set(ids)); assert.ok(!blunt.ok && blunt.benignBlocked.length >= 1, `${k}: the blunt control blocks legitimate work (seed ${seed})`);
    assert.equal(JSON.stringify(L.run(seed, new Set(fine))), JSON.stringify(L.run(seed, new Set(fine))), `${k}: same seed, same result`);
    for (const c of fine) { const r = L.run(seed, new Set(fine.filter((x) => x !== c))); assert.ok(!r.ok, `${k}: removing ${c} must let something through`); }
  }
  assert.match(D.receipt(k, 1, new Set(), L.run(1, new Set())), new RegExp(`^${k}-s1-0+-FAIL-[0-9a-f]{6}$`), `${k}: result code shape`);
}
assert.deepEqual(D.sbxRun(1, new Set(['nonet'])).unsafeAllowed.sort(), ['X3', 'X5', 'X6', 'X7', 'X8'], 'blocking all network stops exfiltration but not file, secret, resource, trigger or setup attacks, and breaks the install');
assert.ok(D.sbxRun(1, new Set(['egress'])).unsafeAllowed.includes('X8'), 'a locked-down run phase does not protect against an open setup phase');
assert.ok(D.scRun(1, new Set(['hash', 'signature', 'provenance', 'scripts', 'format', 'rollback'])).unsafeAllowed.includes('P6'), 'valid hash, signature and provenance do not stop a fresh malicious release; only a cooldown does');
assert.ok(D.gateRun(1, new Set(['sast', 'secretscan', 'deps', 'apineg', 'dast', 'utility'])).unsafeAllowed.includes('G8'), 'without a regression re-run a fix that does not fix gets released');
console.log('cyber level 2: ok (tools, replay labs, engine, health check)');
