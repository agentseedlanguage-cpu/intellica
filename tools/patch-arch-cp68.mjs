#!/usr/bin/env node
// cp68 (arch lane, Range engine and the lunchtime-spike lab): adds this checkpoint's lines to shared files without replacing them.
// Exact-match edits, each skipped when already applied; a missing anchor skips that edit with a warning (an earlier zip it needs is not installed) and changes nothing in it.
// Safe to run twice. Usage: node tools/patch-arch-cp68.mjs   (from the repo root; the install line runs it right after unzip)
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

edit('tools/build-arch-academy.mjs', "import './build-arch-range.mjs';", (s) => {
  let o = rep(s, "import { AREAS, SUBTASKS", "import './build-arch-range.mjs'; // Range lab page (cp68)\nimport { AREAS, SUBTASKS"); if (o === false) return false;
  const nav = "['exam-practice/', 'Exam practice'],"; const o2 = rep(o, nav, nav + " ['range/lunchtime-spike/', 'Range lab'],");
  return o2 === false ? o : o2;
});
edit('package.json', 'tools/test-arch-range.mjs', (s) => rep(s, 'node tools/test-aigov-inspect.mjs', 'node tools/test-aigov-inspect.mjs && node tools/range/test-kernel.mjs && node tools/test-arch-range.mjs'));

edit('CHECKPOINTS.md', '# Checkpoint 68: Architecture Range engine and the lunchtime-spike lab', (s) => `# Checkpoint 68: Architecture Range engine and the lunchtime-spike lab (arch, 2026-12-03)

**Install:** \`unzip -o Intellica_cp68_arch_range-lab_overlay.zip && node tools/patch-arch-cp68.mjs && rm Intellica_cp68_arch_range-lab_overlay.zip && npm run training && git add -A && git commit -m "cp68 arch: Range engine and the lunchtime-spike lab" && git push && npm run deploy -- home\`. Needs cp62 (kernel) only. Adds a public page, so the deploy changes the site. Numbered 68 as the highest checkpoint seen was cp67.

Arch lane. The owner said the simulator work is ours to build (the report author's job was the report), so this checkpoint builds it.

- **Engine 0.2** (\`site/training/architecture-academy/range/engine.mjs\`): seeded request-level simulator of a service network: random arrivals with spikes, request slots, waiting lines, time-outs, retries with backoff, circuit breaker, dropping abandoned requests, stale-data fallback, load shedding. Pure and deterministic, so the browser, Node and a future server give the same receipt. Includes \`judge\`, per-learner \`variant\`, \`receipt\` (hashes cover model, workload, injects, seed, scenarios and engine version).
- **First lab, "The lunchtime spike"** (Level 3): page \`/training/architecture-academy/range/lunchtime-spike/\` (also in the academy nav). Learners set servers, cache, time-out, retries, breaker, fallback; run a seeded spike and a changed condition (database slows eightfold); see verdicts, charts, tier table and a receipt; get hints one at a time; write a decision record against a four-criterion rubric with weak, partial and strong samples; download receipts. Brief is Illustrative; limits stated on the page. Verified in a real browser (no console errors, both runs pass with the resilient design).
- **Calibration:** the default design fails (about 30% errors); buying servers alone passes the spike but breaks the cost limit and fails the slow-database run; retries without a breaker make that run worse; only cache, short time-out, breaker and stale-data fallback pass both, on ten seeds.
- **Tests:** \`tools/test-arch-range.mjs\` (14 tests, positive and negative controls) and the kernel test are now in \`npm test\`. Kernel defect from the cp66 review fixed: its receipt hash now includes the seed.
- **Docs:** \`docs/architecture-academy/RANGE-LAB-GUIDE.md\` (how any chat builds a lab on the engine; extension order; the server re-run design).
- **Shared files touched by the patch:** \`tools/build-arch-academy.mjs\` (import and nav item), \`package.json\` (test script), \`CHECKPOINTS.md\`, \`docs/platform/DEVLOG.md\`, \`docs/platform/ROADMAP.md\`, \`docs/arc42/A3-design-state-register.md\`, \`docs/architecture-academy/IMPLEMENTATION-PLAN.md\`.
- **Not done:** server re-run route (zip D2, needs the owner's approval for a new route); Web Worker runner; save to an account; the lab is not yet linked from the Level 3 lesson pages (the course source is encrypted and owned by the quality-decisions chat); a subject reviewer has not read the page text or the rubric samples; no learner has used it (no pilot), so no effectiveness claim.
- **Engine change request for the platform lane:** none. The page needs no engine change.
- **NEXT:** Level 5 and Level 6 question repair (the strict quiz lint still fails on them), then the lab standard and a second lab (retry storm, Level 4).

` + s);

edit('docs/platform/DEVLOG.md', 'cp68 arch: built Range engine 0.2', (s) => {
  const line = '- 2026-12-03 cp68 arch: built Range engine 0.2 (request-level seeded simulator) and the first learner-facing lab, the Level 3 lunchtime spike, with tests in npm test and a kernel receipt-hash fix. NEXT: Level 5 and 6 question repair.\n';
  const m = s.match(/^- \d{4}-\d{2}-\d{2} /m); if (!m) return false; return s.slice(0, m.index) + line + s.slice(m.index);
});
edit('docs/platform/ROADMAP.md', 'Architecture Range lunchtime-spike lab built', (s) => s.replace(/\n*$/, '\n') + '| Architecture Range lunchtime-spike lab built (cp68); next a second lab, server re-run and Worker runner | engine 0.2 | Built |\n', true);
edit('docs/arc42/A3-design-state-register.md', 'Architecture Level 3 vertical slice (cp68)', (s) => {
  let o = rep(s, '| Architecture Level 3 vertical slice | Specified | ARCHITECTURE-RANGE-PLAN section 8 | Slice build |', '| Architecture Level 3 vertical slice (cp68): engine 0.2 and the lunchtime-spike lab | Built, live once deployed | `site/training/architecture-academy/range/`, `tools/build-arch-range.mjs`, RANGE-LAB-GUIDE | Server re-run; Worker runner; pilot |');
  if (o === false) return false;
  const k = rep(o, '| Range kernel v0 (seed, judge, receipt, variants) | Built, live as a tool, not in `npm test` |', '| Range kernel v0 (seed, judge, receipt, variants) | Built, live as a tool, in `npm test` (cp68; receipt hash now includes the seed) |');
  return k === false ? o : k;
}, true);
edit('docs/architecture-academy/IMPLEMENTATION-PLAN.md', 'Built (cp68)', (s) => {
  let o = s; const a = '| the package from the owner | G3 start | Waiting for the package |';
  const r = rep(o, a, '| none: built here, not integrated from a package | G3 start | Built (cp68): engine 0.2 and the Level 3 lab |'); if (r === false) return false; o = r;
  const c = rep(o, '| C1, D0 | G2, G3 | Queued |', '| C1, D0 | G2, G3 | First lab built (cp68); C1 standard still to do |'); return c === false ? o : c;
}, true);
if (failed) { console.error(`\n${failed} file(s) not patched.`); process.exit(1); }
console.log('cp68 shared-file patch complete');
