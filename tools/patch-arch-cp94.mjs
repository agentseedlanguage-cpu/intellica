#!/usr/bin/env node
// cp94 (arch lane): (1) the level pages list the do-it-now tasks; (2) the practice test joins the test script; (3) the two cp92 research notes are renamed to arch-se-academy-* (copies ship in this zip).
// Exact-match edits, skipped when already applied, a missing anchor warns. Safe to run twice. Run from the repo root.
import fs from 'node:fs';
let bad = 0;
const edit = (f, mark, pairs) => {
  if (!fs.existsSync(f)) { console.warn(`skipped ${f}: does not exist`); bad++; return; }
  let s = fs.readFileSync(f, 'utf8');
  if (s.includes(mark)) { console.log(`already patched ${f}`); return; }
  for (const [a, b] of pairs) { if (s.indexOf(a) < 0 || s.indexOf(a) !== s.lastIndexOf(a)) { console.warn(`skipped ${f}: anchor not found once: ${a.slice(0, 60)}`); bad++; return; } s = s.replace(a, () => b); }
  fs.writeFileSync(f, s); console.log(`patched ${f}`);
};
edit('tools/build-arch-academy.mjs', 'practiceSection', [
  ["import './build-arch-range.mjs';", "import { practiceSection } from './build-arch-practice.mjs'; // do-it-now tasks (cp94)\nimport './build-arch-range.mjs';"],
  ["      + (v.n === 3 ? sect('range', 'Range lab: the lunchtime spike'", "      + practiceSection(v.n)\n      + (v.n === 3 ? sect('range', 'Range lab: the lunchtime spike'"],
]);
{
  const f = 'package.json', mark = 'tools/test-arch-practice.mjs', anchors = ['node tools/test-arch-curriculum-map.mjs', 'node tools/test-arch-range-stuck.mjs', 'node tools/test-arch-range-drift.mjs'];
  const s = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  if (s.includes(mark)) console.log('already patched package.json');
  else { const a = anchors.find((x) => s.indexOf(x) >= 0 && s.indexOf(x) === s.lastIndexOf(x)); if (!a) { console.warn('skipped package.json: no unique anchor'); bad++; } else { fs.writeFileSync(f, s.replace(a, () => a + ' && node ' + mark)); console.log('patched package.json after ' + a); } }
}
for (const o of ['docs/research/se-academy-research-round-2026-12-12.md', 'docs/research/se-academy-lab-benchmark-2026-12-12.md']) {
  const n = o.replace('research/se-', 'research/arch-se-');
  if (fs.existsSync(o) && fs.existsSync(n)) { fs.unlinkSync(o); console.log('removed misnamed ' + o); } else if (fs.existsSync(o)) { console.warn('kept ' + o + ': renamed copy missing'); bad++; }
}
process.exit(bad ? 1 : 0);
