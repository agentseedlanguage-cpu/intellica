#!/usr/bin/env node
// cp91 (arch lane): adds the never-stuck test to the shared package.json test script. Skipped when already applied; a missing anchor warns. Safe to run twice. Run from the repo root.
import fs from 'node:fs';
const f = 'package.json', mark = 'tools/test-arch-range-stuck.mjs', a = 'node tools/test-arch-range-drift.mjs';
if (!fs.existsSync(f)) { console.warn(`skipped ${f}: does not exist`); process.exit(1); }
const s = fs.readFileSync(f, 'utf8');
if (s.includes(mark)) console.log('already patched package.json');
else if (s.indexOf(a) < 0 || s.indexOf(a) !== s.lastIndexOf(a)) { console.warn('skipped package.json: anchor not present or not unique (' + a + ')'); process.exit(1); }
else { fs.writeFileSync(f, s.replace(a, () => a + ' && node ' + mark)); console.log('patched package.json'); }
