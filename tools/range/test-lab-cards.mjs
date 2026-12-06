#!/usr/bin/env node
// Tests for the lab card standard and the registry lint (cp77). Part of npm test.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateCard, lint, loadRegistry, tierOf } from './lint-labs.mjs';

let n = 0; const t = (name, fn) => { try { fn(); n++; } catch (e) { console.error('FAIL ' + name + ': ' + (e.stack || e.message)); process.exit(1); } };
const good = JSON.parse(fs.readFileSync('tools/range/cards/platform-phish-to-payroll.json', 'utf8'));
const clone = () => JSON.parse(JSON.stringify(good));
const has = (c, frag) => validateCard(c).some((m) => m.includes(frag));

t('the exemplar card meets the gold standard', () => assert.deepEqual(validateCard(good), []));
t('a scaffolded card with TODO text fails', () => { const c = clone(); c.title = 'TODO'; assert.ok(has(c, '"title"')); });
t('outcomes need two statements with an allowed verb', () => { const c = clone(); c.outcomes = [c.outcomes[0]]; assert.ok(has(c, 'outcomes')); const d = clone(); d.outcomes[0].verb = 'understand'; assert.ok(has(d, 'outcomes')); });
t('hints: three needed, no going down, first is a question, last is a partial solution', () => {
  const a = clone(); a.hints = a.hints.slice(0, 2); assert.ok(has(a, 'at least three'));
  const b = clone(); [b.hints[1], b.hints[2]] = [b.hints[2], b.hints[1]]; assert.ok(has(b, 'must not go down'));
  const c = clone(); c.hints[0].level = 3; assert.ok(has(c, 'first hint'));
  const d = clone(); d.hints[3].level = 3; assert.ok(has(d, 'last hint'));
  const e = clone(); delete e.hints[0].unlockWhen; assert.ok(has(e, 'unlockWhen'));
});
t('fade rule, walkthrough, assessment and seeded variation are required', () => {
  for (const [k, frag] of [['fadeRule', 'fadeRule'], ['walkthrough', 'walkthrough'], ['assessment', 'assessment'], ['variation', 'variation']]) { const c = clone(); delete c[k]; assert.ok(has(c, frag), k); }
  const c = clone(); c.variation.kind = 'fixed'; assert.ok(has(c, 'variation'));
});
t('facilitator guide: debrief, misconceptions and time boxes', () => {
  const a = clone(); a.facilitator.debrief = a.facilitator.debrief.slice(0, 2); assert.ok(has(a, 'debrief'));
  const b = clone(); b.facilitator.misconceptions = []; assert.ok(has(b, 'misconceptions'));
  const c = clone(); c.facilitator.timeBoxes.do = 5; assert.ok(has(c, 'timeBoxes'));
});
t('minutes and difficulty ranges', () => { const a = clone(); a.minutes = 5; assert.ok(has(a, 'minutes')); const b = clone(); b.difficulty = 9; assert.ok(has(b, 'difficulty')); });

t('tier follows the minutes, and a card that names the wrong tier fails', () => {
  assert.equal(tierOf(15), 'micro'); assert.equal(tierOf(45), 'standard'); assert.equal(tierOf(90), 'flagship');
  const a = clone(); a.tier = 'flagship'; assert.ok(has(a, 'tier')); const b = clone(); b.tier = 'standard'; assert.deepEqual(validateCard(b), []);
});
t('gold needs a stable engine with a v1 receipt', () => {
  const d = tree((dir) => { const e = JSON.parse(fs.readFileSync(path.join(dir, 'tools/range/engines.json'), 'utf8')); e.engines.find((x) => x.id === 'inv-0.1.0').stability = 'experimental'; fs.writeFileSync(path.join(dir, 'tools/range/engines.json'), JSON.stringify(e)); });
  assert.ok(lint(d).errors.some((x) => x.includes('stable engine')));
});
function tree(mutate) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lab-'));
  fs.cpSync('tools/range', path.join(dir, 'tools/range'), { recursive: true });
  mutate(dir); return dir;
}
const reg = (dir, lane, labs) => fs.writeFileSync(path.join(dir, `tools/range/labs/${lane}.json`), JSON.stringify({ lane, labs }));
t('the real registry lints clean and reports the count', () => { const r = lint(process.cwd()); assert.deepEqual(r.errors, []); const gold = loadRegistry(process.cwd()).filter((l) => l.quality === 'gold').length; assert.match(r.notes[0], new RegExp(`\\b${gold} gold`)); });
t('a new lab may not claim legacy; a gold lab needs its card; an orphan card is an error', () => {
  const d1 = tree((d) => reg(d, 'cyber', [{ id: 'new-lab', engine: '0.2.0', module: 'x.mjs', serverVerified: false, quality: 'legacy' }]));
  assert.ok(lint(d1).errors.some((e) => e.includes('frozen')));
  const d2 = tree((d) => reg(d, 'cyber', [{ id: 'new-lab', engine: '0.2.0', module: 'x.mjs', serverVerified: false, quality: 'gold' }]));
  assert.ok(lint(d2).errors.some((e) => e.includes('no card')));
  const d3 = tree((d) => fs.writeFileSync(path.join(d, 'tools/range/cards/cyber-orphan.json'), '{}'));
  assert.ok(lint(d3).errors.some((e) => e.includes('no registry entry')));
});
t('a draft lab needs only a matching card; duplicate ids are errors', () => {
  const d = tree((dir) => { reg(dir, 'aigov', [{ id: 'd1', engine: 'inv-0.1.0', module: 'x.mjs', serverVerified: false, quality: 'draft' }]); fs.writeFileSync(path.join(dir, 'tools/range/cards/aigov-d1.json'), JSON.stringify({ id: 'd1', lane: 'aigov', engine: 'inv-0.1.0' })); });
  assert.deepEqual(lint(d).errors, []);
  const dup = tree((dir) => reg(dir, 'aigov', [{ id: 'phish-to-payroll', engine: 'inv-0.1.0', module: 'x.mjs', serverVerified: false, quality: 'draft' }]));
  assert.ok(lint(dup).errors.some((e) => e.includes('registered twice')));
});
console.log(`lab cards: ${n} checks passed`);
