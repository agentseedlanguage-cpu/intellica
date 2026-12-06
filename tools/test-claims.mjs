#!/usr/bin/env node
// Tests for the claims register checker (cp80). Part of npm test.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { checkRegister, scan, LEXICON } from './check-claims.mjs';

let n = 0; const t = (name, fn) => { try { fn(); n++; } catch (e) { console.error('FAIL ' + name + ': ' + (e.stack || e.message)); process.exit(1); } };
const base = { id: 'c1', type: 'capability', owner: 'platform', status: 'draft', text: 'A learner can do the thing.', evidence: [] };
const errs = (c, o) => checkRegister({ claims: [{ ...base, ...c }] }, { root: process.cwd(), today: '2026-12-06', ...o });

t('the real register has no structural errors', () => assert.deepEqual(checkRegister(JSON.parse(fs.readFileSync('docs/registry/claims.json', 'utf8')), { root: process.cwd(), computed: { 'gold-labs': 99 } }).filter((e) => !e.includes('c-gold-lab-count')), []));
t('a draft claim needs nothing; a substantiated one needs the level its type needs', () => {
  assert.deepEqual(errs({}), []);
  assert.ok(errs({ status: 'substantiated' }).some((e) => e.includes('E2')));
  assert.deepEqual(errs({ status: 'substantiated', evidence: [{ level: 'E2', ref: 'package.json' }] }), []);
});
t('comparison needs E3, comparators, metric, method and date; superlative needs E4', () => {
  const full = { type: 'comparison', status: 'substantiated', evidence: [{ level: 'E3', ref: 'package.json' }], basis: { comparators: ['X'], metric: 'm', method: 'meth', asOf: '2026-12-06' } };
  assert.deepEqual(errs(full), []);
  assert.ok(errs({ ...full, evidence: [{ level: 'E2', ref: 'package.json' }] }).some((e) => e.includes('E3')));
  assert.ok(errs({ ...full, basis: { comparators: ['X'] } }).some((e) => e.includes('basis.metric')));
  assert.ok(errs({ ...full, basis: { ...full.basis, comparators: [] } }).some((e) => e.includes('comparators')));
  assert.ok(errs({ ...full, type: 'superlative' }).some((e) => e.includes('E4')));
});
t('credential claims need E5; blockers stop substantiation; published claims go stale', () => {
  assert.ok(errs({ type: 'credential', status: 'substantiated', evidence: [{ level: 'E4', ref: 'package.json' }], basis: { metric: 'a', method: 'b', asOf: 'c' } }).some((e) => e.includes('E5')));
  assert.ok(errs({ status: 'substantiated', evidence: [{ level: 'E2', ref: 'package.json' }], blockers: ['x'] }).some((e) => e.includes('blockers')));
  assert.ok(errs({ status: 'published', evidence: [{ level: 'E2', ref: 'package.json' }] }).some((e) => e.includes('reviewBy')));
  assert.deepEqual(errs({ status: 'published', evidence: [{ level: 'E2', ref: 'package.json' }], reviewBy: '2027-01-01' }), []);
  assert.ok(errs({ status: 'published', evidence: [{ level: 'E2', ref: 'package.json' }], reviewBy: '2026-01-01' }).some((e) => e.includes('reviewBy')));
});
t('evidence refs must exist and levels must be E0 to E5; ids unique; types and statuses known', () => {
  assert.ok(errs({ evidence: [{ level: 'E2', ref: 'no/such/file.md' }] }).some((e) => e.includes('does not exist')));
  assert.ok(errs({ evidence: [{ level: 'E9', ref: 'package.json' }] }).some((e) => e.includes('E0 to E5')));
  assert.ok(checkRegister({ claims: [base, base] }, { root: process.cwd() }).some((e) => e.includes('repeated')));
  assert.ok(errs({ type: 'vibes' }).some((e) => e.includes('type')) && errs({ status: 'maybe' }).some((e) => e.includes('status')));
});
t('count claims are computed from the repository, and a stated value must match', () => {
  assert.ok(errs({ type: 'count' }).some((e) => e.includes('computed')));
  assert.ok(errs({ type: 'count', computed: 'gold-labs', value: 1500 }, { computed: { 'gold-labs': 3 } }).some((e) => e.includes('differs')));
  assert.deepEqual(errs({ type: 'count', computed: 'gold-labs', value: 3 }, { computed: { 'gold-labs': 3 } }), []);
});
t('the phrase lexicon catches the claims regulators care about, and not ordinary words', () => {
  for (const [k, s] of [['superlative', 'We are the world-class number one provider'], ['superlative', 'ranked #1'], ['comparison', 'Better than Hack The Box'], ['comparison', 'This beats TryHackMe'], ['credential', 'an accredited course'], ['outcome', 'We guarantee you will get hired'], ['count', 'Join 2,000+ learners']]) assert.match(s, LEXICON[k], s);
  for (const s of ['The cache beats the database here', 'This is better than the previous design', 'Choose the best answer', 'accredit']) for (const re of Object.values(LEXICON)) assert.doesNotMatch(s, re, s);
});
t('the page scan reads marketing pages every run and lesson bodies only at the gate', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'claims-'));
  for (const [f, text] of [['site/training/index.html', '<p>Better than Hack The Box</p>'], ['site/training/x/course/lesson1/index.html', '<p>an accredited body</p>'], ['site/ok.html', '<script>var a="number one"</script><p>fine</p>']]) { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), text); }
  assert.deepEqual(Object.keys(scan(d, { deep: false })), ['site/training/index.html']);
  assert.deepEqual(Object.keys(scan(d, { deep: true })).sort(), ['site/training/index.html', 'site/training/x/course/lesson1/index.html']);
});
console.log(`claims register: ${n} checks passed`);
