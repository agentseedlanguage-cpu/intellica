#!/usr/bin/env node
// Tests for the academy scenario copy (tools/arch-academy/scenarios.mjs) and the pages it is built into.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SCENARIOS, LEVEL_WORK, METHOD } from './arch-academy/scenarios.mjs';
const html = (p) => fs.readFileSync('site' + p + 'index.html', 'utf8');
test('six scenarios, one per level, eight tasks each, with evidence and something to open', () => {
  assert.equal(SCENARIOS.length, 6);
  SCENARIOS.forEach((s, i) => { assert.equal(s.n, i + 1); assert.equal(s.level, i + 1); assert.equal(s.tasks.length, 8); assert.ok(s.evidence && s.lead && s.now.length >= 1); });
  assert.equal(Object.keys(LEVEL_WORK).length, 6); assert.equal(METHOD.length, 3);
});
test('every link in the scenario cards points at a page that exists', () => {
  for (const s of SCENARIOS) for (const [, u] of s.now) assert.ok(fs.existsSync('site' + u.split('#')[0] + 'index.html'), u);
});
test('copy names no competitor, ranking, price or outcome claim', () => {
  const text = JSON.stringify([SCENARIOS, LEVEL_WORK, METHOD]).toLowerCase();
  for (const bad of ['hack the box', 'tryhackme', 'best in the world', 'number one', 'guarantee', 'accredited', 'job-ready', 'us$']) assert.ok(!text.includes(bad), bad);
});
test('public copy has no study sample sizes, which the claims check treats as risky', () => {
  const home = html('/training/architecture-academy/');
  assert.ok(!/\b\d[\d,]* (students|participants|learners|developers)\b/i.test(home));
});
test('the academy is named Software Engineering Academy on its pages and levels have their new names', async () => {
  const { NAME, LEVEL_NAMES } = await import('./arch-academy/brand.mjs');
  const home = html('/training/architecture-academy/');
  assert.ok(home.includes('<title>' + NAME) && !home.includes('Software Architecture Academy'));
  for (let n = 1; n <= 6; n++) { assert.ok(home.includes(LEVEL_NAMES[n]), 'home lists level ' + n); assert.ok(html(`/training/architecture-academy/level-${n}/`).includes(LEVEL_NAMES[n]), 'level page ' + n); }
});
test('the overview page and each level page carry the new sections and the stylesheet', () => {
  const home = html('/training/architecture-academy/');
  for (const id of ['scenarios', 'limits', 'research']) assert.ok(home.includes(`id="${id}"`), id);
  assert.ok(home.includes('/training/architecture-academy/scenarios.css'));
  assert.ok(home.indexOf('id="scenarios"') < home.indexOf('id="today"'));
  for (let n = 1; n <= 6; n++) assert.ok(html(`/training/architecture-academy/level-${n}/`).includes('id="work"'), 'level ' + n);
});
