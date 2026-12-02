#!/usr/bin/env node
// cp64 (platform chat, Architecture Academy plan): adds this checkpoint's lines to the shared docs without replacing the files,
// so nothing another chat wrote is lost. Every edit is an exact-match insert and is skipped when already applied.
// A missing or repeated anchor stops that file with a message and changes nothing in it. Safe to run twice.
// Usage: node tools/patch-arch-cp64.mjs   (from the repo root; the install line runs it right after unzip)
import fs from 'node:fs';
let failed = 0;
const read = (f) => fs.readFileSync(f, 'utf8');
function edit(file, mark, fn) {
  if (!fs.existsSync(file)) { console.error(`PATCH FAILED: ${file} does not exist`); failed++; return; }
  const src = read(file);
  if (src.includes(mark)) { console.log(`already patched ${file}`); return; }
  const out = fn(src);
  if (out === null) { failed++; return; }
  fs.writeFileSync(file, out); console.log(`patched ${file}`);
}
const once = (src, find, file) => {
  const at = src.indexOf(find);
  if (at < 0) { console.error(`PATCH FAILED in ${file}: anchor not found:\n  ${find.slice(0, 120)}`); return -1; }
  if (at !== src.lastIndexOf(find)) { console.error(`PATCH FAILED in ${file}: anchor is not unique:\n  ${find.slice(0, 120)}`); return -1; }
  return at;
};

/* CHECKPOINTS.md: newest entry first */
edit('CHECKPOINTS.md', '# Checkpoint 64: Architecture Academy implementation plan', (s) => `# Checkpoint 64: Architecture Academy implementation plan from the owner's master report v7

**Install:** \`unzip -o Intellica_cp64_arch_overlay.zip && node tools/patch-arch-cp64.mjs && rm Intellica_cp64_arch_overlay.zip && git add -A && git commit -m "cp64" && git push && npm run deploy -- home\`. On top of cp62 and cp63. Docs and one patch script only: no page, lesson, tool or worker file changed, so the deploy republishes the same site. This overlay replaces no shared file; the patch script adds this entry and the lines below with exact-match edits. (First drafted as cp63; renumbered because the AI governance chat shipped its own cp63.)

Platform-level chat, owner's brief of 2026-12-01: read the external Architecture Academy master report (v7) and plan its implementation in zips that fit a usage window, one checkpoint per message.

- **\`docs/architecture-academy/MASTER-REPORT-V7.html\`:** the owner's report, stored unchanged (1.3 MB).
- **\`docs/architecture-academy/IMPLEMENTATION-PLAN.md\`:** claim check against the cp61 repo (\`node tools/lint-quiz.mjs\`: Level 4 92%, Level 5 92%, Level 6 94%, Level 3 21% of items have the correct option clearly longest); zip roadmap A1 to H2 in dependency order with a status column; ground rules; owner decisions D9 to D16; collision risks.
- **Findings that change work:** (1) the report's V6 and V7 code (queue simulator, service-network simulator, two Level 3 lab pages, quiz balancer, edits to \`package.json\`, \`tools/build-course.mjs\`, \`training-private/quality-decisions/part1.mjs\`) exists only in the report author's working copy; it needs its own numbered overlay, and no zip from this chat edits those three files until the current copies are supplied. (2) The report's Level 2 "no plaintext source" claim is partly true: deck, quiz and \`lab.json\` are plaintext, equality with the 19 encrypted lessons is not established. (3) The report's "free to every learner" premise conflicts with the live Polar checkout and is logged as decision D16; checkout is unchanged. (4) The report says the 2026 iSAQB rules reject an arc42-shaped CPSA-A submission; that is the report's reading, not re-verified here.
- **Owner direction recorded:** accreditation and credit points are a post-launch partner application; build for real skill and exam-format practice.
- **Number collision:** two chats named a zip cp63. The AI governance chat's cp63 was installed; this one is cp64 and its file name carries the lane (\`_arch_\`). Rule added to \`CLAUDE.md\` section 2d.
- **Shared files touched by the patch:** \`CLAUDE.md\` (section 2d), \`CHECKPOINTS.md\`, \`docs/platform/ROADMAP.md\`, \`docs/platform/DEVLOG.md\`, \`docs/platform/research/RESEARCH-LEDGER.md\`, \`docs/platform/ARCHITECTURE-RANGE-PLAN.md\` (status note in section 6).
- **Not run:** \`npm test\` and \`npm run check\` (docs only). NEXT: zip A1, Level 4 question repair.

` + s);

/* CLAUDE.md: new section 2d before 2a */
edit('CLAUDE.md', '## 2d. Architecture Academy implementation plan', (s) => {
  const a = '## 2a. Reading course content without the key';
  const at = once(s, a, 'CLAUDE.md'); if (at < 0) return null;
  const add = `## 2d. Architecture Academy implementation plan (cp64)

The owner's external master report is stored at \`docs/architecture-academy/MASTER-REPORT-V7.html\`; the zip-by-zip plan, claim check, ground rules and decisions D9 to D16 are in \`docs/architecture-academy/IMPLEMENTATION-PLAN.md\` (its status column is updated every checkpoint). Order: question repair for Levels 4, 5, 6 and 1 (A1 to A4; confirmed defect: the correct option is clearly longest in 92%, 92% and 94% of items), registry and Level 2 source check (B1, B2), integration of the report author's simulator package (D0, waiting for it), then the lab standard, the Level 3 lunchtime-spike pack, server verification and the other levels. Do not edit \`package.json\`, \`tools/build-course.mjs\` or \`training-private/quality-decisions/part1.mjs\` for this work until the current copies from the report author's package are in hand. Accreditation and credit points are a post-launch partner application, not a build driver.

**Zip naming and numbers (added after two chats shipped a cp63).** Every zip file name carries its lane, for example \`Intellica_cp64_arch_overlay.zip\`, and the owner states the next number at the start of each message. A chat that edits shared files delivers an exact-match patch script (\`tools/patch-<lane>-cpNN.mjs\`, idempotent) and replaces no shared file.

`;
  return s.slice(0, at) + add + s.slice(at);
});

/* ROADMAP.md rows */
edit('docs/platform/ROADMAP.md', 'Architecture Academy zips A1 to A4', (s) => s.replace(/\n*$/, '\n') + `| Architecture Academy zips A1 to A4 (question repair, Levels 4, 5, 6, 1) | none | Next (docs/architecture-academy/IMPLEMENTATION-PLAN.md) |
| Registry and completeness check; Level 2 source comparison (B1, B2) | A1 lint; owner confirms Level 2 authoring source | Specified |
| Integrate report author's simulators and Level 3 lab pages (D0) | The package and its checkpoint number from the owner | Waiting |
| Lab standard, lunchtime-spike pack, server verification, other levels (C1 onward, D1 to D3, E1 to E2, F1 to F4) | D0, owner decision D16 | Specified |
`);

/* DEVLOG.md: newest first, after the intro lines */
edit('docs/platform/DEVLOG.md', 'cp64: read the owner master report v7', (s) => {
  const line = "- 2026-12-02 cp64: read the owner master report v7, archived it, wrote the zip-by-zip Architecture Academy plan with a claim check against the repo; renumbered from cp63 after a collision with the AI governance chat. Docs only. NEXT: A1 Level 4 question repair; need the report author's simulator package and its checkpoint number; owner decision D16.\n";
  const m = s.match(/^- \d{4}-\d{2}-\d{2} cp\d+/m);
  if (!m) { console.error('PATCH FAILED in docs/platform/DEVLOG.md: no dated line to insert before'); return null; }
  return s.slice(0, m.index) + line + s.slice(m.index);
});

/* RESEARCH-LEDGER.md: next section number */
edit('docs/platform/research/RESEARCH-LEDGER.md', 'Owner-supplied Architecture Academy master report v7', (s) => {
  const nums = [...s.matchAll(/^## (\d+)\./gm)].map((m) => +m[1]);
  const n = (nums.length ? Math.max(...nums) : 0) + 1;
  return s.replace(/\n*$/, '\n') + `
## ${n}. Owner-supplied Architecture Academy master report v7 (2026-12-02)

| Finding | Source | Confidence |
|---|---|---|
| Question cues: Level 4 correct option clearly longest 92% (positions 0/46/2/0 of 48), Level 5 92% of 48, Level 6 94% of 72, Level 3 21% of 100 | \`node tools/lint-quiz.mjs\` run on the cp61 repo; matches the report | verified here |
| Level 1 lesson checks: 68 of 70 correct options clearly longest (97%), position B dominates | Report section 40; the lint does not cover Level 1 | report; not re-run |
| Level 2 plaintext present: workshop deck (112 KB), quiz, \`lab.json\`; equality with the 19 encrypted lessons not established | repo inspection | verified present; equivalence open |
| V6 and V7 simulator code, lab pages, quiz balancer and test results (npm test passed in the author's copy) | Report sections 51 and 52 | report; code not seen |
| iSAQB CPSA-A 2026 rules reject an arc42-shaped submission, with AI constraints and an oral defence; OGEA-102 eight gradient scenarios, 90 minutes, 60%; OGEA-101 40 questions, 60 minutes; Open CA experience-based with peer review | Report sections 41, 42 and 49 (primary pages opened by the report author) | report; not re-opened here |
| Cloudflare free-tier figures (static assets free, Pages 20,000 files and 25 MiB per file, R2 10 GB-month free) | Report sections 27 to 36 | report; quotas change, recheck before launch |
| NOT VERIFIED: the simulator code and its tests; the report's reading of the iSAQB rules; the free-launch premise as an owner decision; the Level 1 cue figure |  | open |
`;
});

/* ARCHITECTURE-RANGE-PLAN.md: status note in section 6 */
edit('docs/platform/ARCHITECTURE-RANGE-PLAN.md', 'Status note, 2026-12-02 (cp64)', (s) => {
  const h = '## 6. Objective 2: accreditation and exam alignment\n\n';
  if (once(s, h, 'docs/platform/ARCHITECTURE-RANGE-PLAN.md') < 0) return null;
  return s.replace(h, () => h + 'Status note, 2026-12-02 (cp64): the owner has set accreditation and credit points aside until after launch (a partner application later). Treat the iSAQB credit-point table below as background only. The build driver for objective 2 is skill coverage: the practice formats and the core skills each external exam tests, as set out in `docs/architecture-academy/IMPLEMENTATION-PLAN.md` and the master report.\n\n');
});

if (failed) { console.error(`\n${failed} file(s) not patched. Nothing in those files was changed. Send the failing anchor text to the platform chat.`); process.exit(1); }
console.log('cp64 shared-file patch complete');
