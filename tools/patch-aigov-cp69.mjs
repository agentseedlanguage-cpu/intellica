#!/usr/bin/env node
// cp69 (aigov): Level 1 lesson 1 as a range-lab work order, AI sweep range. Exact-match, idempotent; code edits stop the script, document edits only warn.
// Touches: the ai-governance-foundations entry in site/training/catalog.json, one line of package.json, and (as the cp65 rules require) CHECKPOINTS.md,
// the A3 design-state register row, the ROADMAP row and the DEVLOG line. Usage: node tools/patch-aigov-cp69.mjs (repo root).
import fs from 'node:fs';
const DATE = '2026-12-04';
let failed = 0;
const read = (f) => fs.readFileSync(f, 'utf8');
function code(file, mark, find, replace) {
  const src = read(file);
  if (src.includes(mark)) return console.log(`already patched ${file}`);
  if (src.split(find).length !== 2) { console.error(`PATCH FAILED in ${file}: anchor not found or not unique:\n  ${find.slice(0, 160)}`); failed++; return; }
  fs.writeFileSync(file, src.replace(find, () => replace)); console.log(`patched ${file}`);
}
function doc(file, mark, find, replace, before = false) {
  if (!fs.existsSync(file)) return console.warn(`note: ${file} is not in this repo; skipped`);
  const src = read(file);
  if (src.includes(mark)) return console.log(`already patched ${file}`);
  if (src.split(find).length !== 2) return console.warn(`note: ${file}: anchor not found or not unique, skipped (add this line by hand): ${replace.slice(0, 120)}`);
  fs.writeFileSync(file, src.replace(find, () => (before ? replace + find : replace))); console.log(`patched ${file}`);
}
{ // catalogue entry for this lane's course
  const f = 'site/training/catalog.json', raw = read(f), c = JSON.parse(raw), entry = (await import('./aigov-academy/catalog-entry.mjs')).default;
  const at = c.series.courses.findIndex((x) => x.id === entry.id);
  if (at < 0) { console.error('PATCH FAILED: catalogue has no ai-governance-foundations entry; install the AI governance wiring (cp63) first.'); failed++; }
  else if (JSON.stringify(c.series.courses[at]) === JSON.stringify(entry)) console.log(`already patched ${f}`);
  else { c.series.courses[at] = entry; fs.writeFileSync(f, JSON.stringify(c, null, 2) + (raw.endsWith('\n') ? '\n' : '')); console.log(`patched ${f}`); }
}
code('package.json', 'node tools/test-aigov-sweep.mjs', 'node tools/test-aigov-inspect.mjs && ', 'node tools/test-aigov-inspect.mjs && node tools/test-aigov-sweep.mjs && ');
// CHECKPOINTS.md entry at the top
{
  const f = 'CHECKPOINTS.md', entry = `# Checkpoint 69: Level 1 lesson 1 as a range-lab work order, AI sweep range (aigov, ${DATE})

**Install:** \`unzip -o Intellica_cp69_aigov_l1-range-lab_overlay.zip && node tools/patch-aigov-cp69.mjs && rm Intellica_cp69_aigov_l1-range-lab_overlay.zip && git add -A && git commit -m "cp69 aigov: Level 1 range lab" && git push && npm run deploy -- home\`. Needs the AI governance wiring (cp63) installed; the patch stops with a message if the catalogue entry is missing. The deploy re-encrypts the course (lesson 1's lab text changes for buyers); course, lesson and certificate IDs and the rule (12 lessons, 12 sections, 6 checks, 60 questions) are unchanged. Then \`git add -A && git commit -m "cp69 aigov: Level 1 range lab generated" && git push\` if the deploy creates generated files.

**Next step:** R2, Level 1 lessons 2 to 4 as work orders with the inventory build, tier challenge and rule tester ranges (\`docs/ai-governance-academy/ROUND-PLAN.md\`). **Open questions:** Level 1 price (US$199 / TT$1,399 is a proposal); quiz review while taking the course; whether the range panel will sit in the course player (platform) or stay as per-lesson tool pages.

- **Lesson 1 amended** (\`training-private/ai-governance-foundations/part1.mjs\`): work order with Ticket, Scope, Baseline, Hypothesis, Action, Acceptance, Stop and reset, Fidelity; mission brief; worked example with the expert's reasoning; a passing sweep receipt as evidence; route hypothesis; debrief. Rubric rewritten. Same four tasks, so the health check and certificate rule are unchanged.
- **AI sweep range lab:** \`tools/aigov-range/sweep.mjs\` (seeded, deterministic, pure; \`rng\` and \`canonical\` from \`tools/range/kernel.mjs\`, checked against the cp68 kernel), page \`/training/ai-governance-foundations/course/lab/sweep/\`, \`tools/aigov-tools/sweep.js\`. Invented company, eight AI uses and five decoys, classified by route and data class, scored on recall, false alarms and route accuracy, receipt line for the pack. Calibrated as the range lab guide asks: perfect answers pass on 12 seeds; doing nothing, flagging every line and looking only at purchases each fail.
- **Tests:** \`tools/test-aigov-sweep.mjs\` (in \`npm test\` via the patch), work-order assertions in \`tools/test-aigov.mjs\`. Run in a throwaway copy with cp53 to cp68 applied: patch twice, \`npm test\`, \`npm run sync\`, \`npm run check\`, and a headless Chromium run of the sweep page (13 lines, perfect answers pass, receipt shown, New case works, no console errors).
- **Plan:** \`docs/ai-governance-academy/ROUND-PLAN.md\`: release rule for every range lab, a range lab per Level 1 lesson, rounds R1 to R24, and a check against \`docs/architecture/ACADEMY-AND-CURRICULUM-STANDARD.md\` section 8 (every AI Governance topic has a lesson; lab-standard gaps listed).
- **Shared files touched, by the patch only:** \`site/training/catalog.json\` (this lane's entry), \`package.json\` (one line), \`CHECKPOINTS.md\`, \`docs/arc42/A3-design-state-register.md\`, \`docs/platform/ROADMAP.md\`, \`docs/platform/DEVLOG.md\` (document edits warn if an anchor moved).
- **Not done:** lessons 2 to 12 are not yet work orders; range panel and server re-run are platform lane; \`WORKING-AGREEMENT.md\`, the cyber \`BUILD-PLAN-V7.md\` and the live pages were not read (GitHub blocks folders from this chat); outside review; re-reading ISO/IEC 42001, NIST AI RMF, OECD and the EU Act text for Level 1.

`;
  if (!fs.existsSync(f)) console.warn('note: CHECKPOINTS.md missing; skipped');
  else { const src = read(f); if (src.includes('# Checkpoint 69: Level 1 lesson 1 as a range-lab work order')) console.log(`already patched ${f}`); else { const i = src.search(/^# Checkpoint /m); fs.writeFileSync(f, i < 0 ? entry + src : src.slice(0, i) + entry + src.slice(i)); console.log(`patched ${f}`); } }
}
doc('docs/arc42/A3-design-state-register.md', 'AI sweep', '| Governance Range (`tools/aigov-range/`, an inspector so far) | Built (first piece) | Adopt the kernel |', '| Governance Range (`tools/aigov-range/`: the inspector and the AI sweep, both on kernel 0.1 `rng` and `canonical`; Level 1 lesson 1 runs the sweep) | Built (two pieces) | A range lab per Level 1 lesson, R2 onward (aigov ROUND-PLAN) |');
doc('docs/arc42/A3-design-state-register.md', 'work order, cp69', '| Level 1 course `ai-governance-foundations` (12 lessons) | Built, live | Per the aigov plan |', '| Level 1 course `ai-governance-foundations` (12 lessons; lesson 1 is a range-lab work order, cp69) | Built, live | Lessons 2 to 12 as work orders (aigov ROUND-PLAN R2 to R4) |');
doc('docs/platform/ROADMAP.md', 'AI Governance range labs', '| Cyber Range: lab families by level, machine catalogue, tiers T0 to T4 | Kernel v0, prototype gate | Specified (CYBER-RANGE-PLAN.md) |', '| Cyber Range: lab families by level, machine catalogue, tiers T0 to T4 | Kernel v0, prototype gate | Specified (CYBER-RANGE-PLAN.md) |\n| AI Governance range labs: a work order and range per Level 1 lesson (sweep built cp69; inspector built cp63) | Kernel 0.1, `docs/ai-governance-academy/ROUND-PLAN.md` | Lesson 1 built cp69; lessons 2 to 12 in R2 to R4 |');
doc('docs/platform/DEVLOG.md', `${DATE} cp69 aigov`, 'Newest first. One line per unit of work; the last line says what is next.\n\n', `Newest first. One line per unit of work; the last line says what is next.\n\n- ${DATE} cp69 aigov: Level 1 lesson 1 as a range-lab work order and the AI sweep range (\`tools/aigov-range/sweep.mjs\`, page, tests, calibration on 12 seeds); round plan R1 to R24 in the range-lab format. NEXT: R2, lessons 2 to 4 (inventory build, tier challenge, rule tester).\n`);
if (failed) { console.error('\nA code file was not patched; nothing in it changed. Send the message above to the AI governance chat.'); process.exit(1); }
console.log('cp69 aigov patch complete');
