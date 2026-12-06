#!/usr/bin/env node
// Tests for the knowledge-protocol tools (cp70). Part of npm test.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseFrontMatter, globToRegExp, laneOf, idsIn } from './docs-lib.mjs';
import { checkOverlay, stateViolations } from './check-overlay.mjs';
import { brief } from './docs-brief.mjs';

let n = 0; const t = (name, fn) => { fn(); n++; };
const owners = JSON.parse(fs.readFileSync('docs/registry/owners.json', 'utf8'));

t('front matter: scalars, lists, quotes', () => {
  const fm = parseFrontMatter('---\ncheckpoint: 70\nlane: platform\nnext: "do x"\nneeds:\n  - a\n  - b\ntags: [p, q]\n---\nbody');
  assert.equal(fm.checkpoint, '70'); assert.equal(fm.next, 'do x'); assert.deepEqual(fm.needs, ['a', 'b']); assert.deepEqual(fm.tags, ['p', 'q']);
  assert.equal(parseFrontMatter('no front matter'), null);
});
t('globs', () => {
  assert.ok(globToRegExp('docs/arc42/**').test('docs/arc42/09-x.md'));
  assert.ok(!globToRegExp('tools/aigov-*').test('tools/aigov/x.mjs'));
  assert.equal(laneOf('tools/aigov-course.mjs', owners), 'aigov');
  assert.equal(laneOf('tools/range/kernel.mjs', owners), 'platform');
});
t('ids', () => assert.deepEqual(idsIn('| ADR-001 | a |\n| ADR-002 | b |\n| text |', 'ADR'), ['ADR-001', 'ADR-002']));
t('state vocabulary', () => {
  const md = '| Element | State |\n|---|---|\n| a | Built, live as a tool |\n| b | Target |\n| c | Planned, revenue-gated |';
  assert.deepEqual(stateViolations(md), ['Target']);
});

const goodHand = '---\ncheckpoint: 71\nlane: cyber\nwork: x\ndate: 2026-12-04\nbase: cp70\ninstall: "u"\nstate-changes:\n  - "a: Planned -> Built, not live"\ntouches-shared: []\nnext: "n"\n---\nbody';
const run = (name, files, extra = {}) => checkOverlay({ name, files: Object.keys(files), read: (f) => files[f], owners, ...extra });
t('good overlay passes', () => {
  const r = run('Intellica_cp71_cyber_x_overlay.zip', { 'docs/handoffs/cp71-cyber.md': goodHand, 'tools/cyber-foo.mjs': 'x', 'docs/cyber-academy/A.md': 'x' });
  assert.deepEqual(r.errors, []);
});
t('shared file, root file, cross-lane and missing handoff are errors', () => {
  const r = run('Intellica_cp71_cyber_x_overlay.zip', { 'CHECKPOINTS.md': 'x', 'README-CP71.md': 'x', 'tools/range/kernel.mjs': 'x', 'docs/arc42/A3-design-state-register.md': 'x' });
  const rules = r.errors.map((e) => e.match(/^\[(\w+-?\w*)\]/)[1]);
  for (const need of ['shared', 'root', 'cross-lane', 'handoff']) assert.ok(rules.includes(need), need);
});
t('cross-lane edit of a platform file needs a declaration and an answered request', () => {
  const decl = (line) => goodHand.replace('touches-shared: []', 'touches-shared:\n  - ' + line);
  const files = (h) => ({ 'docs/handoffs/cp71-cyber.md': h, 'tools/range/kernel.mjs': 'x', 'tools/patch-cyber-cp71.mjs': 'x' });
  assert.ok(run('Intellica_cp71_cyber_x_overlay.zip', files(decl('tools/range/kernel.mjs (patch)'))).errors.some((e) => e.startsWith('[protected]')));
  assert.deepEqual(run('Intellica_cp71_cyber_x_overlay.zip', files(decl('tools/range/kernel.mjs (patch, REQ-0101)'))).errors, []);
});
t('a lane may edit its own registry and cards inside the platform Range folder', () => {
  assert.equal(laneOf('tools/range/labs/cyber.json', owners), 'cyber');
  assert.equal(laneOf('tools/range/cards/aigov-x.json', owners), 'aigov');
  assert.equal(laneOf('tools/range/investigation-scenarios/arch-x.mjs', owners), 'arch');
  assert.equal(laneOf('tools/range/engines.json', owners), 'platform');
  const r = run('Intellica_cp71_cyber_x_overlay.zip', { 'docs/handoffs/cp71-cyber.md': goodHand, 'tools/range/labs/cyber.json': '{}', 'tools/range/cards/cyber-x.json': '{}' });
  assert.deepEqual(r.errors, []);
  const bad = run('Intellica_cp71_cyber_x_overlay.zip', { 'docs/handoffs/cp71-cyber.md': goodHand, 'tools/range/labs/arch.json': '{}' });
  assert.ok(bad.errors.some((e) => e.startsWith('[cross-lane]')));
});
t('zip name without a lane is an error', () => {
  assert.ok(run('Intellica_cp66_complete_arc42_design_overlay.zip', {}).errors.some((e) => e.startsWith('[naming]')));
});
t('dropped, repeated and re-meant risk numbers are errors', () => {
  const base = '| R-01 | Alpha | x |\n| R-02 | Beta | x |\n';
  const files = { 'docs/arc42/11-risks-and-technical-debt.md': '| R-01 | Different | x |\n| R-01 | Different | x |\n' };
  const r = run('Intellica_cp71_platform_x_overlay.zip', files, { baseRead: () => base });
  const msgs = r.errors.join('\n');
  assert.match(msgs, /repeats R-01/); assert.match(msgs, /drops R-02/); assert.match(msgs, /R-01 now means something else/);
});
t('secrets never ship', () => {
  assert.ok(run('Intellica_cp71_cyber_x_overlay.zip', { '.course-key': 'k', 'dist/a.js': 'x' }).errors.filter((e) => e.startsWith('[secrets]')).length === 2);
});
t('brief runs for every lane', () => {
  for (const l of ['platform', 'arch', 'cyber', 'aibiz', 'aigov']) assert.match(brief(process.cwd(), l), /READ THESE, IN THIS ORDER/);
});
console.log(`docs tools: ${n} tests passed`);
