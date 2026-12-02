#!/usr/bin/env node
// arch lane, Level 4 question repair (2026-12-02): adds this work's lines to the shared docs without replacing the files.
// Exact-match inserts, each skipped when already applied; a missing anchor stops that file with a message and changes nothing in it. Safe to run twice.
// Usage: node tools/patch-arch-level4-question-repair.mjs   (from the repo root; the install line runs it right after unzip)
import fs from 'node:fs';
let failed = 0;
const edit = (file, mark, fn, optional) => {
  if (!fs.existsSync(file)) { (optional ? console.warn : console.error)(`${optional ? 'skipped' : 'PATCH FAILED:'} ${file} does not exist`); if (!optional) failed++; return; }
  const src = fs.readFileSync(file, 'utf8');
  if (src.includes(mark)) { console.log(`already patched ${file}`); return; }
  const out = fn(src);
  if (out === null) { failed++; return; }
  if (out === false) { console.warn(`skipped ${file}: anchor not present (an earlier zip it needs is not installed)`); return; }
  fs.writeFileSync(file, out); console.log(`patched ${file}`);
};
const once = (src, find, file) => { const a = src.indexOf(find); if (a < 0) { console.error(`PATCH FAILED in ${file}: anchor not found:\n  ${find.slice(0, 120)}`); return -1; } if (a !== src.lastIndexOf(find)) { console.error(`PATCH FAILED in ${file}: anchor not unique:\n  ${find.slice(0, 120)}`); return -1; } return a; };

edit('CHECKPOINTS.md', '# Checkpoint: Level 4 question repair and the working agreement (arch, 2026-12-02)', (s) => `# Checkpoint: Level 4 question repair and the working agreement (arch, 2026-12-02)

**Install:** \`unzip -o Intellica_arch_level4-repair.zip && node tools/patch-arch-level4-question-repair.mjs && node tools/patch-platform-training-home-aigov-tile.mjs && rm Intellica_arch_level4-repair.zip && npm run training && git add -A && git commit -m "arch: Level 4 quiz repair, working agreement, AI Governance tile on Training home" && git push && npm run deploy -- home\`. Needs nothing else installed (the plan-status edit is skipped with a warning if the Architecture plan docs are not there yet). The deploy re-encrypts Level 4 with the new questions; course, lesson and certificate IDs are unchanged.

- **Level 4 questions (48 items) rewritten** in \`training-private/agentic-architecture/part1.mjs\` to \`part4.mjs\`. Same lessons, same topics, same 3 items per lesson. Every distractor is now a plausible misconception or partial truth, the rationale explains why the answer is right and why the others fail, and the cognitive-debt item that appeared in lessons 11 and 16 now appears only in 16 (lesson 11 asks about verified versus inferred claims instead). \`node tools/lint-quiz.mjs\`: Level 4 correct option clearly longest in 27% of items (was 92%), positions 12/12/12/12 (was 0/46/2/0).
- **\`tools/lint-quiz.mjs\` extended:** flags repeated stems, and the limit for a clearly longest correct option is now 35% per course (was 45%), as the master report asks. Levels 5 and 6 now report as over the limit until zips A2 and A3 repair them. \`--strict\` is not in \`npm test\`, so the test run is unaffected.
- **Training home now lists the AI Governance Academy** (second patch, \`tools/patch-platform-training-home-aigov-tile.mjs\`): fourth academy card with six level tiles, \"Four academies\" wording, 2x2 tile grid. It was in the catalogue and header strip but had no tile or link on /training/.
- **\`docs/platform/WORKING-AGREEMENT.md\` (new): read it.** Zips are named by lane and work, never by number; install order does not depend on numbers; shared files are patched not replaced; item-writing rules for every lane.
- **Shared files touched by the patch:** \`CHECKPOINTS.md\`, \`CLAUDE.md\` (new section 2e), \`docs/platform/ROADMAP.md\`, \`docs/platform/DEVLOG.md\`, \`docs/platform/research/RESEARCH-LEDGER.md\`, and \`docs/architecture-academy/IMPLEMENTATION-PLAN.md\` (status column, only if present).
- **Run:** \`npm test\` in a throwaway copy of the repo (passes) and the lint above. **Not run:** the deploy encryption (needs the owner's key); the Level 4 pages in a browser.
- **Not verified:** the item rationales cite the lesson sources already in the course; I did not re-read the AGENTA curriculum for this change. A subject reviewer should read the 48 items once before launch (report 44.3 asks for a reviewer and date per item).
- **NEXT:** zip A2, Level 5 question repair (48 items), same method. Owner questions still open: where the 19 Level 2 lessons were authored; whether "free to every learner" is a pricing decision; the report author's simulator package.

` + s);

edit('CLAUDE.md', '## 2e. Working agreement', (s) => {
  const a = '## 2a. Reading course content without the key';
  const at = once(s, a, 'CLAUDE.md'); if (at < 0) return null;
  return s.slice(0, at) + `## 2e. Working agreement: zips are named by work, not number

The owner no longer carries checkpoint numbers, and two chats once shipped the same number. Name every zip \`Intellica_<lane>_<work>_overlay.zip\`, every patch script \`tools/patch-<lane>-<work>.mjs\`, and every \`CHECKPOINTS.md\` entry by the work and date; commit messages say the work. Do not ask the owner for a number. Shared files are patched with exact-match idempotent scripts and never replaced. Full rules, the install line and the item-writing rules: \`docs/platform/WORKING-AGREEMENT.md\`. This section overrides any older text in this file that says the owner states the next number.

` + s.slice(at);
});

edit('docs/platform/ROADMAP.md', 'Architecture Academy question repair Level 4 done', (s) => s.replace(/\n*$/, '\n') + `| Architecture Academy question repair Level 4 done (arch, 2026-12-02); next Level 5 | none | Level 4 built; Level 5 next |\n`);

edit('docs/platform/DEVLOG.md', 'arch: rewrote the 48 Level 4 quiz items', (s) => {
  const line = '- 2026-12-02 arch: rewrote the 48 Level 4 quiz items (correct option clearly longest 92% to 27%, positions balanced), extended the quiz lint, added docs/platform/WORKING-AGREEMENT.md (zips named by work, not number). NEXT: Level 5 question repair.\n';
  const m = s.match(/^- \d{4}-\d{2}-\d{2} /m);
  if (!m) { console.error('PATCH FAILED in docs/platform/DEVLOG.md: no dated line to insert before'); return null; }
  return s.slice(0, m.index) + line + s.slice(m.index);
});

edit('docs/platform/research/RESEARCH-LEDGER.md', 'Multiple-choice item writing, applied to Level 4', (s) => {
  const nums = [...s.matchAll(/^## (\d+)\./gm)].map((m) => +m[1]);
  const n = (nums.length ? Math.max(...nums) : 0) + 1;
  return s.replace(/\n*$/, '\n') + `
## ${n}. Multiple-choice item writing, applied to Level 4 (2026-12-02)

| Finding | Source | Confidence |
|---|---|---|
| Item-writing guidelines (Haladyna, Downing and Rodriguez 2002): options of similar length, plausible distractors, no all or none of the above, one idea per item | Haladyna et al. 2002 as summarised in the CMU and Penn State guides (search results seen 2026-12-02; the full papers were not opened in this session) | summary level |
| Correct option clearly longest: Level 4 92% before, 27% after the rewrite; positions 0/46/2/0 before, 12/12/12/12 after | \`node tools/lint-quiz.mjs\` on the repo before and after | verified here |
| NOT VERIFIED: that the rewritten items discriminate between learners (needs response data from a pilot); the iSAQB CPSA-A examination rules and exam-task examples were found by search but not opened, so the report's reading of them is still unchecked |  | open |
`;
});

edit('docs/architecture-academy/IMPLEMENTATION-PLAN.md', 'Built (arch, 2026-12-02)', (s) => {
  const a = '| none | G1 for Level 4 | Next |';
  if (!s.includes(a)) return false;
  if (once(s, a, 'IMPLEMENTATION-PLAN.md') < 0) return null;
  let o = s.replace(a, '| none | G1 for Level 4 | Built (arch, 2026-12-02); install pending |');
  o = o.replace('| A1\'s lint | G1 for Level 5 | Queued |', '| A1\'s lint | G1 for Level 5 | Next |');
  return o;
}, true);

if (failed) { console.error(`\n${failed} file(s) not patched. Nothing in those files was changed.`); process.exit(1); }
console.log('arch Level 4 question repair patch complete');
