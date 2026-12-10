#!/usr/bin/env node
// cp83 (arch lane): wires the Level 5 Range lab "The drift" into two shared files by exact-match edits: the Level 5 page section in
// tools/build-arch-academy.mjs and the new test in package.json. Each edit is skipped when already applied; a missing anchor skips that edit
// with a warning. Safe to run twice. Run from the repo root.
import fs from 'node:fs';
let failed = 0;
function edit(file, mark, fn, optional) {
  if (!fs.existsSync(file)) { console.warn(`skipped ${file}: does not exist`); if (!optional) failed++; return; }
  const src = fs.readFileSync(file, 'utf8');
  if (src.includes(mark)) { console.log(`already patched ${file} (${mark.slice(0, 40)})`); return; }
  const out = fn(src);
  if (out === false) { console.warn(`skipped ${file}: anchor not present or not unique (${mark.slice(0, 40)})`); if (!optional) failed++; return; }
  fs.writeFileSync(file, out); console.log(`patched ${file}`);
}
const once = (s, a) => { const i = s.indexOf(a); return i >= 0 && i === s.lastIndexOf(a) ? i : -1; };
const rep = (s, a, b) => (once(s, a) < 0 ? false : s.replace(a, () => b));

edit('tools/build-arch-academy.mjs', "Range lab: the drift", (s) => rep(s, "      + (v.n === 6 ? sect('range', 'Range lab: the merger'",
  "      + (v.n === 5 ? sect('range', 'Range lab: the drift', 'Practise turning architecture decisions into checks in a simulator.', `<p>Four architecture decisions are written down and nobody checks them. Turn them into build rules, choose a ratchet for code that already breaks them, and see which changes in a seeded week your rules catch and which good changes they block. Then face next quarter's changes.</p>` + btn(`${BASE}range/the-drift/`, 'Open the lab', true)) : '')\n"
  + "      + (v.n === 6 ? sect('range', 'Range lab: the merger'"));
edit('package.json', 'tools/test-arch-range-drift.mjs', (s) => rep(s, 'node tools/test-arch-range-l6.mjs', 'node tools/test-arch-range-l6.mjs && node tools/test-arch-range-drift.mjs'));
// The drift is installed, so the parked proposal files are removed (the engine registry's pending flag no longer needs them).
const prop = 'docs/architecture-academy/proposals';
if (fs.existsSync(prop)) { fs.rmSync(prop, { recursive: true, force: true }); console.log(`removed ${prop}`); } else console.log(`already removed ${prop}`);
if (failed) { console.error(`cp83 patch: ${failed} edit(s) could not be applied`); process.exit(1); }
