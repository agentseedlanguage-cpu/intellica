#!/usr/bin/env node
// cp82 (arch lane): wires the Level 6 Range lab "The merger" into two shared files by exact-match edits: the Level 6 page section in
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

edit('tools/build-arch-academy.mjs', "Range lab: the merger", (s) => rep(s, "      + sect('live', 'Lessons', ",
  "      + (v.n === 6 ? sect('range', 'Range lab: the merger', 'Practise the integration decisions of a merger in a simulator.', `<p>Plan the integration after a merger under a regulator limit, a compliance limit and a cost ceiling, run it against a seeded launch day and then an old-system slowdown, and write the decision record that defends your trade-offs. The limits are fixed by people you do not control; how you plan around them, and what you would ask them to change, is the decision.</p>` + btn(`${BASE}range/the-merger/`, 'Open the lab', true)) : '')\n"
  + "      + sect('live', 'Lessons', "));
edit('package.json', 'tools/test-arch-range-l6.mjs', (s) => rep(s, 'node tools/test-arch-range-l4.mjs', 'node tools/test-arch-range-l4.mjs && node tools/test-arch-range-l6.mjs'));
if (failed) { console.error(`cp82 patch: ${failed} edit(s) could not be applied`); process.exit(1); }
