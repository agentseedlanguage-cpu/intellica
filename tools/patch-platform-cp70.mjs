#!/usr/bin/env node
// cp70 platform patch: knowledge protocol wiring. Exact-match, repeatable, tolerant (skips with a warning when text is not there).
// Run from the repository root after unzipping. Safe to run twice.
import fs from 'node:fs';
import path from 'node:path';

const DATA = {
 "rows": [
  "| R-20 | In-browser machines are slow, memory-hungry and 32-bit only | Medium | High | Prototype gate; kernel-only alternative for every machine lab; labs say what they cannot show |",
  "| R-21 | A machine on the learner's device can be read or altered by the learner | Medium | High | Layered assessment; never claim a flag alone proves skill |",
  "| R-22 | Subscriptions cannot work with non-revocable access codes | High | Certain | ADR-022 design; accounts first |",
  "| R-23 | Card revenue is not live; subscription timing depends on accounts, provider choice and owner decisions | High | Medium | Keep bank deposit for one-offs; sequence accounts early |",
  "| R-24 | Image size and the 20,000-file Pages limit | Medium | Medium | Chunking, shared base images, R2 |",
  "| R-25 | Catalogue by generation produces shallow variants | Medium | Medium | Quality gate per template; pilot with real learners; calibration samples |",
  "| R-26 | Chats drift from the design because documents disagree | High | Medium | Layers and precedence (section 1.6), A3 register, session protocol |",
  "| R-27 | Cyber Level 1 labs are still self-marked | Medium | Certain today | Seed and receipt the three tools; calibration samples; viva |",
  "| R-28 | Fixed costs creep in (licences, hosted events) against the zero-cost rule | Medium | Medium | Revenue gate; owner decision for each |"
 ],
 "subs": [
  [
   "Start: read this file, the lane plan, the A3 rows for your work, the newest CHECKPOINTS entries and the DEVLOG top; confirm the repo's newest commit against your base. Say in one sentence what you will do.",
   "Start: read this file, then run `node tools/docs-brief.mjs <lane>` and read only the reading path it prints; confirm the repo's newest commit against your base. Say in one sentence what you will do."
  ],
  [
   "End: one zip; update the A3 rows, the ROADMAP row, the DEVLOG line and a CHECKPOINTS entry (install line, needs, next step and open questions at the top); reply with what changed state, what was and was not tested, the install line, the next step, and any owner decisions needed. Full text: A4 section D.2.",
   "End: one zip with one handoff file `docs/handoffs/cpNN-<lane>.md` (install line, state changes, needs, next step) and your A3 rows by patch; run `node tools/check-overlay.mjs <zip> --base .`; reply with what changed state, what was and was not tested, the install line, the next step, and any owner decisions needed. Full text: `docs/platform/KNOWLEDGE-PROTOCOL.md` sections 5 and 7."
  ],
  [
   "`CHECKPOINTS.md` entry `# Checkpoint NN: <work> (<lane>, YYYY-MM-DD)`; commit `cpNN <lane>: <work>`; DEVLOG line `- YYYY-MM-DD cpNN <lane>: <work>. NEXT: ...`.",
   "handoff file `docs/handoffs/cpNN-<lane>.md` (replaces the `CHECKPOINTS.md` entry and the DEVLOG line, both frozen after cp69); commit `cpNN <lane>: <work>`."
  ],
  [
   "(the first lines of each `CHECKPOINTS.md` entry repeat it, and the message states it)",
   "(the handoff file repeats it, and the message states it)"
  ],
  [
   "Last updated: cp65 (platform, 2026-12-02).",
   "Last updated: cp70 (platform, 2026-12-03)."
  ]
 ],
 "section": "## 0e. Knowledge protocol (cp70; binding from cp71)\n\nWhy: documents had spread to 130 files with several homes per topic and chats overwrote each other. Research basis, formats and checks: `docs/platform/KNOWLEDGE-PROTOCOL.md`. Index of every document: `docs/INDEX.md`.\n\n- **Precedence:** when any document disagrees with the code or the tests, follow the code and say so in your reply; fix the document in the same change. (A stale instruction file otherwise wins over working code.)\n- **Read:** run `node tools/docs-brief.mjs <lane>` and read only its reading path. Do not read the other documents unless a handoff, a request or the manifest sends you there.\n- **Write:** one new file per checkpoint, `docs/handoffs/cpNN-<lane>.md`, from the template in `docs/platform/templates/`. Cross-lane asks and owner questions are `docs/board/REQ-NNNN-<slug>.md`. Research is a new dated file `docs/research/<lane>-<slug>-<date>.md`. `CHECKPOINTS.md`, `docs/platform/DEVLOG.md` and the research ledger are frozen history.\n- **Never:** replace a shared file; add files at the repository root (no README, UPLOAD-INSTRUCTIONS or manifest files in a zip); create a folder under `docs/`; reuse or remove an ADR or risk number; use a design state other than the five.\n- **Numbers:** ADR and risk numbers come from your lane block in `docs/registry/owners.json`.\n- **Before sending:** `node tools/check-overlay.mjs <zip> --base .` must print \"ok to install\". `npm test` runs `node tools/check-docs.mjs`.\n- Where sections 0d, 2e and 5 below mention `CHECKPOINTS.md` or the DEVLOG, this section wins.\n\n",
 "anchor": "## 2. Academy state"
};
const root = process.cwd();
const P = (rel) => path.join(root, rel);
const read = (rel) => (fs.existsSync(P(rel)) ? fs.readFileSync(P(rel), 'utf8') : null);
const ok = (m) => console.log('ok    ' + m);
const warn = (m) => console.log('WARN  ' + m);

// 1. CLAUDE.md: section 0e plus four exact sentence updates.
{
  let t = read('CLAUDE.md');
  if (t == null) warn('CLAUDE.md not found');
  else if (t.includes('## 0e. Knowledge protocol')) ok('CLAUDE.md already patched');
  else {
    let n = 0;
    for (const [a, b] of DATA.subs) { if (t.includes(a)) { t = t.replace(a, b); n++; } else warn('CLAUDE.md: expected text not found, skipped: ' + a.slice(0, 60)); }
    if (t.includes(DATA.anchor)) { t = t.replace(DATA.anchor, DATA.section + DATA.anchor); n++; } else warn('CLAUDE.md: anchor "' + DATA.anchor + '" not found; section 0e not added');
    fs.writeFileSync(P('CLAUDE.md'), t);
    ok(`CLAUDE.md: ${n} edits`);
  }
}

// 2. Frozen-history notes (one line each).
for (const [rel, find, add] of [
  ['CHECKPOINTS.md', null, '> Frozen after cp69. From cp70 each checkpoint is one file in `docs/handoffs/` (see `docs/platform/KNOWLEDGE-PROTOCOL.md`).\n\n'],
  ['docs/platform/DEVLOG.md', 'Newest first. One line per unit of work; the last line says what is next.', '\n\nFrozen after cp69. From cp70 see `docs/handoffs/`.']]) {
  const t = read(rel);
  if (t == null) { warn(rel + ' not found'); continue; }
  if (t.includes('Frozen after cp69')) { ok(rel + ' already noted'); continue; }
  if (find == null) fs.writeFileSync(P(rel), add + t);
  else if (t.includes(find)) fs.writeFileSync(P(rel), t.replace(find, find + add));
  else { warn(rel + ': anchor not found, note skipped'); continue; }
  ok(rel + ' note added');
}

// 3. package.json: add the documentation checks and the kernel test to the test script (survives other chats' edits).
{
  const t = read('package.json');
  if (t == null) warn('package.json not found');
  else {
    const m = /("test":\s*")([^"]*)(")/.exec(t);
    if (!m) warn('package.json: test script not found');
    else {
      const add = [' && node tools/check-docs.mjs', ' && node tools/test-docs.mjs', ' && node tools/range/test-kernel.mjs'].filter((c) => !m[2].includes(c.slice(4)));
      if (!add.length) ok('package.json already wired');
      else { fs.writeFileSync(P('package.json'), t.replace(m[0], m[1] + m[2] + add.join('') + m[3])); ok('package.json test script: +' + add.length); }
    }
  }
}

// 4. Repair what the cp66 overlay dropped: risks R-20 to R-28 (original meanings), cp66's own R-20 becomes R-30.
{
  const rel = 'docs/arc42/11-risks-and-technical-debt.md';
  let t = read(rel);
  if (t == null) warn(rel + ' not found');
  else if (/^\| R-21 \|/m.test(t)) ok('risks R-21 to R-28 present');
  else {
    if (/^\| R-20 \| Research misapplied/m.test(t)) t = t.replace(/^\| R-20 \| Research misapplied/m, '| R-30 | Research misapplied');
    t = t.replace(/\s*$/, '\n') + '\n## Risks added 2026-12-02 (restored at cp70; the cp66 overlay had dropped them)\n\n| ID | Risk or debt | Impact | Likelihood | Action |\n|---|---|---|---|---|\n' + DATA.rows.join('\n') + '\n';
    fs.writeFileSync(P(rel), t);
    ok('risks R-20 to R-28 restored; cp66 "Research misapplied" renumbered R-30');
  }
}

// 5. Identifier registry grows with what is installed.
{
  const rel = 'docs/registry/ids.json';
  const ids = JSON.parse(read(rel));
  const adr = read('docs/arc42/09-architecture-decisions.md') || '';
  const risks = read('docs/arc42/11-risks-and-technical-debt.md') || '';
  const upto = (text, prefix, from) => { let n = from; while (new RegExp('^\\|\\s*' + prefix + '-' + String(n + 1).padStart(2, '0') + '\\s*\\|', 'm').test(text)) n++; return n; };
  const a = upto(adr, 'ADR', ids.known.ADR[0][1]);
  const r = upto(risks, 'R', 16);
  ids.known.ADR = [[1, a]];
  ids.known.R = r > 16 ? [[1, r], [20, 28]] : [[1, 16], [20, 28]];
  fs.writeFileSync(P(rel), JSON.stringify(ids, null, 1) + '\n');
  ok(`ids.json: ADR 1-${a}, risks to R-${r} and R-20 to R-28`);
}

// 6. Manifest: entries whose files have now arrived stop being "pending".
{
  const rel = 'docs/DOCS-MANIFEST.json';
  const m = JSON.parse(read(rel));
  let n = 0;
  for (const d of m.docs) if (d.pending && fs.existsSync(P(d.path))) { delete d.pending; n++; }
  fs.writeFileSync(P(rel), JSON.stringify(m, null, 1) + '\n');
  ok(`manifest: ${n} entries no longer pending`);
}

// 6b. Root clutter that an overlay left behind moves to the archive (nothing is deleted).
for (const f of ['README-CP66.md', 'UPLOAD-INSTRUCTIONS.md', 'OVERLAY-MANIFEST.json']) {
  if (!fs.existsSync(P(f))) continue;
  fs.mkdirSync(P('docs/archive/cp66-overlay'), { recursive: true });
  fs.renameSync(P(f), P('docs/archive/cp66-overlay/' + f));
  ok('moved ' + f + ' to docs/archive/cp66-overlay/');
}

// 7. Regenerate the two index files.
const { build } = await import(path.join(root, 'tools/docs-index.mjs'));
for (const [rel, text] of Object.entries(build(root))) { fs.mkdirSync(path.dirname(P(rel)), { recursive: true }); fs.writeFileSync(P(rel), text); ok('wrote ' + rel); }
console.log('cp70 platform patch done.');
