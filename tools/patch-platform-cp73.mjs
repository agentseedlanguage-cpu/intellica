#!/usr/bin/env node
// cp73 platform patch (supersedes the cp70 patch; safe on top of it): knowledge protocol wiring and repair. Exact-match, repeatable, tolerant (skips with a warning when text is not there).
// Run from the repository root after unzipping. Safe to run twice.
import fs from 'node:fs';
import path from 'node:path';

const DATA = {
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
 "anchor": "## 2. Academy state",
 "orig11": "# 11. Risks and technical debt\n\n| ID | Risk or debt | Impact | Likelihood | Action |\n|---|---|---|---|---|\n| R-01 | **Shared registries and one catalogue.** Courses are registered by hand in about nine shared files; overlay zips replace whole files. Parallel chats can erase each other's entries. | High | High | ADR-019 now; ADR-018, ADR-015 next. Interim rules in `CLAUDE.md` section 6. |\n| R-02 | **Infrastructure not in code.** D1 schema, bindings, domain attachment and token only in the dashboard/owner machine. | High | Medium | ADR-017; export schema and document rebuild. |\n| R-03 | **Secret swap at deploy.** Interruption can leave real values in tracked files; `git add -A` would commit them. | High | Low | Short term: pre-commit check that `SECRETS = null` and `PROOF = ''`; long term ADR-016. |\n| R-04 | **Single point of release.** One machine, one key, one maintainer. | High | Medium | Back up the master key offline; document recovery; consider a second authorised deployer. |\n| R-05 | **Stale checkout or stale overlay.** Publishing old files over new. | High | Medium | Mitigated for deploy (ADR-014); overlay staleness needs ADR-019. |\n| R-06 | Bank details and offer prices in public client-visible code. | Low | Certain | Accept as payee details; confirm with owner; derive prices from catalogue (ADR-018). |\n| R-07 | **Text-patched engines.** `replaceAll` over engine source breaks silently if the shared source changes. | Medium | Medium | Replace with parameters (engine takes a COPY object) and a test that every patch matched at least once. |\n| R-08 | Generated files in git cause noisy diffs and two-commit deploys. | Low | Certain | Keep (ADR-013) but add CI check that regenerated output equals committed output (needs key-free path for non-encrypted parts). |\n| R-09 | Monolith files: `build-course.mjs` (about 890 lines), `browser-test.mjs` (about 1,260), `build-training.mjs` (about 670). | Medium | Certain | Split by course/concern while keeping output identical. |\n| R-10 | Sync order is an undocumented-in-code dependency chain in one npm script. | Medium | Medium | Move the chain into `tools/pipeline.mjs` with named steps and declared inputs/outputs. |\n| R-11 | CI runs sync with a temporary key, so it cannot prove the real ciphertext is current. | Medium | Medium | Document; verify ciphertext decrypts with the real key during deploy gate. |\n| R-12 | Level 4 is a first edition with no outside review and no learner trial (academy gap G11). Level 1 bank incomplete until 82 questions arrive. | Medium | Certain | Reviewer; learner pilot; supply files. |\n| R-13 | Handover documents drift from the repo (this happened: the old arc42 described a different system). | Medium | High | `CLAUDE.md` and arc42 updated in every checkpoint; a check that `CLAUDE.md` lists every course in `code.mjs`. |\n| R-14 | Receipt reading by an AI model could be fooled or wrong. | Medium | Low | Already advisory with human approval; keep it so. |\n| R-15 | Level 5 is a first edition with no outside review and no learner trial (academy gap G12). | Medium | Certain | Reviewer; learner pilot. |\n| R-16 | Level 6 is a first edition with no outside review and no learner trial (academy gap G13); several classic sources were not re-read. | Medium | Certain | Reviewer; learner pilot; re-read marked sources. |\n\n## Standards alignment (what \"international standard\" means here)\nDocumented with arc42 and ADRs; viewpoints per ISO/IEC/IEEE 42010; quality model per ISO/IEC 25010; delivery practice per continuous-delivery principles (single build, verified release, fast rollback) and the twelve-factor idea of config in the environment (ADR-016). Gaps against that bar are R-01, R-02, R-03, R-08, R-10. No claim of formal certification is made.\n\n## Risks added 2026-12-02\n\n| ID | Risk or debt | Impact | Likelihood | Action |\n|---|---|---|---|---|\n| R-20 | In-browser machines are slow, memory-hungry and 32-bit only | Medium | High | Prototype gate; kernel-only alternative for every machine lab; labs say what they cannot show |\n| R-21 | A machine on the learner's device can be read or altered by the learner | Medium | High | Layered assessment; never claim a flag alone proves skill |\n| R-22 | Subscriptions cannot work with non-revocable access codes | High | Certain | ADR-022 design; accounts first |\n| R-23 | Card revenue is not live; subscription timing depends on accounts, provider choice and owner decisions | High | Medium | Keep bank deposit for one-offs; sequence accounts early |\n| R-24 | Image size and the 20,000-file Pages limit | Medium | Medium | Chunking, shared base images, R2 |\n| R-25 | Catalogue by generation produces shallow variants | Medium | Medium | Quality gate per template; pilot with real learners; calibration samples |\n| R-26 | Chats drift from the design because documents disagree | High | Medium | Layers and precedence (section 1.6), A3 register, session protocol |\n| R-27 | Cyber Level 1 labs are still self-marked | Medium | Certain today | Seed and receipt the three tools; calibration samples; viva |\n| R-28 | Fixed costs creep in (licences, hosted events) against the zero-cost rule | Medium | Medium | Revenue gate; owner decision for each |\n"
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

// 4. Repair cp66's risk table. It reused R-01 to R-16 and R-20 for different risks and dropped R-21 to R-28.
//    The original table is restored whole; cp66's twenty risks keep their text under new numbers R-30 to R-49.
{
  const rel = 'docs/arc42/11-risks-and-technical-debt.md';
  const t = read(rel);
  if (t == null) warn(rel + ' not found');
  else if (!/^\| R-01 \| Shared registry\/engine coupling/m.test(t)) ok('risk numbers: original meanings in place');
  else {
    const cut = t.indexOf('\n## Risks added 2026-12-02 (restored at cp70');
    const rows = (cut >= 0 ? t.slice(0, cut) : t).split('\n').filter((l) => /^\| R-\d{2} \|/.test(l));
    const moved = rows.map((l, i) => l.replace(/^\| R-\d{2} \|/, '| R-' + (30 + i) + ' |'));
    fs.writeFileSync(P(rel), DATA.orig11.replace(/\s*$/, '\n') + '\n## Risks added by cp66 (renumbered at cp73; they had reused the numbers R-01 to R-20)\n\n| ID | Risk | Treatment |\n|---|---|---|\n' + moved.join('\n') + '\n');
    ok(`risks: original table restored (R-01 to R-16, R-20 to R-28); ${moved.length} cp66 risks now R-30 to R-${29 + moved.length}`);
    const tr = 'docs/architecture/REQUIREMENTS-AND-TRACEABILITY.md';
    const tt = read(tr);
    if (tt && tt.includes('R-06]')) { fs.writeFileSync(P(tr), tt.replace('R-06]', 'R-35]')); ok(tr + ': R-06 (cp66 numbering) -> R-35'); }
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
  ids.known.ADR = [[1, a]];
  ids.known.R = [[1, 16], [20, 28]];
  const r2 = upto(risks, 'R', 29);
  if (r2 > 29) ids.known.R.push([30, r2]);
  fs.writeFileSync(P(rel), JSON.stringify(ids, null, 1) + '\n');
  ok(`ids.json: ADR 1-${a}, risks R-01 to R-16, R-20 to R-28 and R-30 up`);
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

// 5b. Answers owed by platform: REQ-0003 (cp71) and an evidence note on REQ-0001 (cp72 built on engine 0.2).
{
  const r3 = 'docs/board/REQ-0003-range-api-in-platform-folders.md';
  const t3 = read(r3);
  if (t3 && /^status: open/m.test(t3)) {
    fs.writeFileSync(P(r3), t3.replace(/^status: open/m, 'status: answered').replace('(platform: reply here with the date)', 'platform, 2026-12-04: accepted. worker/range-api.js and functions/api/range/ are platform-owned from this checkpoint (docs/registry/owners.json already assigns worker/ and functions/ to platform). Conditions: stateless, no secrets, off unless RANGE_VERIFY=1; when REQ-0001 is settled only range/verify.mjs changes; a new route needs a request first.'));
    ok('REQ-0003 answered');
  } else if (t3) ok('REQ-0003 already answered'); else warn('REQ-0003 not found');
  const r1 = 'docs/board/REQ-0001-range-engine-convergence.md';
  const t1 = read(r1);
  if (t1 && !t1.includes('platform, 2026-12-04: evidence')) {
    fs.writeFileSync(P(r1), t1.replace(/\s*$/, '\n') + '- platform, 2026-12-04: evidence update. cp72 cyber builds its Range lab on engine 0.2 (tools/cyber-l3-tools/cascade.mjs names engine 0.2.0), so two of three lanes use 0.2; aigov uses kernel 0.1 only for the seeded generator and canonical form. The default above is amended: engine 0.2 is the shared Range engine; platform moves it to one shared location with one conformance test in the next platform checkpoint; kernel 0.1 stays as the capacity model. Answer here if you disagree.\n');
    ok('REQ-0001 evidence note added');
  }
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
console.log('cp73 platform patch done.');
