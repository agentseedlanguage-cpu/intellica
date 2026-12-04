#!/usr/bin/env node
// cp71 (arch lane): wires the Level 3 Range link, the Range API test and this checkpoint's rows into shared files, by exact-match edits only.
// Each edit is skipped when already applied; a missing anchor skips that edit with a warning. Safe to run twice. Run from the repo root.
import fs from 'node:fs';
let failed = 0;
function edit(file, mark, fn, optional) {
  if (!fs.existsSync(file)) { console.warn(`skipped ${file}: does not exist`); if (!optional) failed++; return; }
  const src = fs.readFileSync(file, 'utf8');
  if (src.includes(mark)) { console.log(`already patched ${file}`); return; }
  const out = fn(src);
  if (out === false) { console.warn(`skipped ${file}: anchor not present or not unique`); if (!optional) failed++; return; }
  fs.writeFileSync(file, out); console.log(`patched ${file}`);
}
const once = (s, a) => { const i = s.indexOf(a); return i >= 0 && i === s.lastIndexOf(a) ? i : -1; };
const rep = (s, a, b) => (once(s, a) < 0 ? false : s.replace(a, () => b));

edit('tools/build-arch-academy.mjs', "sect('range', 'Range lab: the lunchtime spike'", (s) => rep(s, "      + sect('live', 'Lessons', ",
  "      + (v.n === 3 ? sect('range', 'Range lab: the lunchtime spike', 'Practise the quality decisions in a simulator.', `<p>Design a three-tier system, run it against a seeded traffic spike and then against a slow database, and write the decision record that explains your choices. Each learner gets a slightly different spike, and the result comes with a receipt that can be re-run.</p>` + btn(`${BASE}range/lunchtime-spike/`, 'Open the lab', true)) : '')\n      + sect('live', 'Lessons', "));
edit('package.json', 'tools/test-arch-range-api.mjs', (s) => rep(s, 'node tools/test-arch-range.mjs', 'node tools/test-arch-range.mjs && node tools/test-arch-range-api.mjs'));
edit('docs/arc42/A3-design-state-register.md', 'Built, not live (cp71): `worker/range-api.js`', (s) => rep(s, '| Server re-run of receipts | Specified | ADR-024, `worker/cert-api.js` | Kernel in tests; accounts for sync |', '| Server re-run of receipts | Built, not live (cp71): `worker/range-api.js` is switched off until `RANGE_VERIFY=1` (D17); the offline checker works now | `worker/range-api.js`, `tools/arch-academy/verify-range-receipts.mjs` | Plan with enough processor time; accounts for sync; signed token (D3) |'), true);
edit('docs/architecture-academy/IMPLEMENTATION-PLAN.md', 'Built (cp71)', (s) => {
  let o = rep(s, 'export and import | D0 | G3 | Queued |', 'export and import | none | G3 | Worker runner built (cp71); local-first save in IndexedDB still to do |'); if (o === false) return false;
  const d = rep(o, 'tamper tests | D0, owner approves new route | G3 | Queued |', 'tamper tests | owner approved the route (2026-12-04) | G3 | Built (cp71): stateless re-run, off until RANGE_VERIFY=1 (D17); signed token and hidden scenarios wait for accounts |'); return d === false ? o : d;
}, true);
if (failed) { console.error(`\n${failed} file(s) not patched.`); process.exit(1); }
console.log('cp71 arch patch complete');
