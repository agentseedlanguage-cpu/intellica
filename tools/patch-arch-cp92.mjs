#!/usr/bin/env node
// cp92 (arch lane): adds the curriculum-map test to the shared package.json test script, after the cp91 never-stuck test (or after the drift test if cp91 is not installed).
// Skipped when already applied; a missing or non-unique anchor warns. Safe to run twice. Run from the repo root.
import fs from 'node:fs';
const f = 'package.json', mark = 'tools/test-arch-curriculum-map.mjs', anchors = ['node tools/test-arch-range-stuck.mjs', 'node tools/test-arch-range-drift.mjs'];
if (!fs.existsSync(f)) { console.warn(`skipped ${f}: does not exist`); process.exit(1); }
const s = fs.readFileSync(f, 'utf8');
if (s.includes(mark)) { console.log('already patched package.json'); process.exit(0); }
const a = anchors.find((x) => s.indexOf(x) >= 0 && s.indexOf(x) === s.lastIndexOf(x));
if (!a) { console.warn('skipped package.json: no unique anchor found (' + anchors.join(' or ') + ')'); process.exit(1); }
fs.writeFileSync(f, s.replace(a, () => a + ' && node ' + mark)); console.log('patched package.json after ' + a);
