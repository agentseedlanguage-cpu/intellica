# Intellica training and Cybersecurity Academy checkpoints

This log records updates to the public training experience and the Cybersecurity Academy. Shared training files are listed explicitly in each checkpoint manifest; architecture lesson source and the encrypted course-player payload are not changed unless stated.

## Applying a checkpoint

These are overlay patches, not full repository archives. Apply them at the repository root on the stated baseline and preserve all files not listed in the manifest.

1. Confirm the repository includes Architecture Academy checkpoint 36 and Cybersecurity checkpoint CYB-2. If a newer architecture checkpoint has been applied, rebase this patch before uploading.
2. Upload the checkpoint zip to the Codespaces repository root and extract it while preserving its folder paths.
3. Run `npm run training` to rebuild the Training home page, catalogue/course landing pages and all 14 Cybersecurity Academy pages.
4. Run `npm test` and `npm run check`.
5. Before deployment, ensure the existing production course encryption key is available in the authorised Codespaces environment. Then use the normal deployment workflow.

The zip intentionally excludes `.course-key`, `.env`, private course source, encrypted lesson payloads, learner data, `node_modules` and `dist/`. Never generate a replacement course key to make a build pass; preserve the production key and existing lesson identifiers. The public course landing page and academy pages can be rebuilt with `npm run training` without rebuilding the encrypted player.

The build pipeline now includes the Cybersecurity Academy:
- `npm run training` runs `build-training.mjs`, `build-catalog.mjs` and `build-cyber-academy.mjs`.
- `npm run sync` also regenerates the Cybersecurity Academy pages before assembling the site.
- `npm test` includes `test-cyber-academy.mjs`.
- `npm run check` includes `check-cyber-academy.mjs`.

## CYB-5 / cp53 (29 November 2026): OWASP LLM Top 10 2026 in lesson 3, corrected exam mapping, research ledger

**Baseline:** the full chain cp41 to cp48, cyber cp49 (with its patch step), then cp50 to cp52, built in that order. `npm test` passes in full on that stack. `npm run check` reports 6 errors about missing Level 4 course engine files (`board.css`, `course.css`, `course.js`), which appear identically without any cyber file and are produced by `sync`.

### Why
A search of the 2026 edition status found that OWASP published the Top 10 for LLM Applications 2026 on 4 August 2026, replacing the 2025 list. The course mentioned neither. Re-checking my own SecAI+ ratings also showed two errors in cp49: the EU AI Act timetable is in the lesson 18 update (my first search did not read updates), and lessons 1 to 20 do cite sources on every slide.

### Changes
- `tools/patch-cyber-cp53.mjs` (exact-match edits to files other chats also touch; safe to run twice): adds a 2026 update to lesson 3 in `training-private/frontier.mjs`; corrects the SecAI+ notes for 2.1, 4.2 and 4.3 in `tools/cyber-academy/meta.mjs`; adds source S53 (OWASP LLM Top 10 2026, carried) to `tools/cyber-academy/sources.mjs`; appends a cyber section to `docs/platform/research/RESEARCH-LEDGER.md` under the next free number.
- `training-private/cybersecurity-claims.json`: lesson 3 review date and the Checkpoint 53 changelog entry.
- `docs/cyber-academy/CYB-4-RESEARCH.md`: corrected the two wrong statements above.
- Regenerated academy pages.

### Apply
`unzip -o Intellica_cp53_cyber_overlay.zip && node tools/patch-cyber-cp53.mjs && rm Intellica_cp53_cyber_overlay.zip && git add -A && git commit -m "cp53" && git push && npm run deploy -- home`

### Next
Write P14; add ISO/IEC 42001 and OECD content to lesson 18; the MIT AI Risk Repository and ML Security Top 10 in lesson 3; P1 and P2 (need `catalog.json` and `worker/cert-api.js` patches from the owner); a person-marked practical for the cyber labs now that the assessed tier exists.

## CYB-4 / cp49 (29 November 2026): fair check questions, exam mapping with SecAI+, verified GIAC facts

**Baseline:** Intellica repository after checkpoints 41 to 43 and 48. Overlays cp45 to cp47b were not available to this chat, so the full `npm test` could not be run (it needs `tools/test-governance.mjs` from cp47); the cyber, certificate, payment and deploy tests were run one by one. Cyber work was first built as "cp42" and then "cp44", but architecture used those numbers, so this overlay is cp49 (the owner can renumber). This checkpoint changes cyber-owned files only. It does not replace `catalog.json`, `package.json`, `site-manifest.json`, `CHECKPOINTS.md`, `worker/*`, the shared player in `site/training/arc42/course/`, or anything under `tools/arch-academy/`.

### Why
In edition 1 of the course check questions, the correct option was the longest of four in 83 of 84 questions and sat in position B in 74 of 84. A learner could reach the certificate's 70% mark without reading. The 48 placement questions had the same length pattern (47 of 48).

### Changes
- `training-private/cyber-quiz-v2.mjs` (new): all 84 check questions rewritten, three per lesson. Lesson facts and `why` explanations are unchanged. Options have similar lengths and plausible wrong answers.
- `tools/cyber-course.mjs` (a shared file, so it is changed by the exact-match patch `tools/patch-cyber-cp49.mjs`, not replaced): applies edition 2 at build time and places the correct answer so that each position A to D is used exactly 21 times across the 84 questions, repeatably. The cyber copy of the player now says "Three questions on this lesson" (the shared player file is not touched).
- `tools/check-cyber-claims.mjs`: new rules fail the build if the correct option is the longest in more than 30% of questions, is 8 or more characters longer than every other option in more than 5, or if answers cluster in any position (15% to 35% each).
- `tools/cyber-academy/questions.mjs` and `tools/check-cyber-academy.mjs`: the 48 placement questions rewritten, with a matching length rule (limit 40% longest, at most 3 clearly longer).
- `tools/cyber-academy/sources.mjs`: S47 CompTIA SecAI+ (verified against the official page), and S48 to S52 as carried sources (ISACA AAISM, CSA TAISE, ISC2 AI security certification in development, Hack The Box, OffSec). S2 note extended with the secondary-source GAIPT purchase date, flagged for confirmation.
- `training-private/cybersecurity-claims.json`: Checkpoint 42 changelog entry.
- Regenerated: all 14 pages in `site/training/cybersecurity/academy/` (the navigation label changed, and the lesson map and level pages list the new planned lesson).
- **Exam mapping page** (`academy/gaips/`, URL unchanged so the sitemap needs no change): now titled "External exam alignment". The GAIPS facts follow SANS and GIAC's own pages (54 questions, 2 hours, 65%; multiple-choice plus CyberLive hands-on questions; open book; subject to change). The unsupported "four-hour practical" claim from a secondary guide is recorded as unsupported in S1.
- **CompTIA SecAI+ crosswalk** (`SECAI` in `tools/cyber-academy/meta.mjs`): all 15 objectives of CY0-001 V1 (objectives document version 4.0), each rated from a search of the lesson text. Result: 2 covered, 9 covered in part, 4 not taught (1.1 AI and machine learning fundamentals, 3.1 and 3.3 using AI for security work, 3.2 AI-enabled attacks). The course is not SecAI+ preparation, and the page says so.
- **New planned lesson P14** (Level 4) and gap G14, "AI in security operations: using agents safely and defending against AI-enabled attacks", for SecAI+ domain 3 (24% of the exam) and the GIAC GASAE benchmark.
- `tools/check-cyber-academy.mjs`: new rule 2c checks the crosswalk (15 rows, weights add to 100, lessons exist, a gap names a planned lesson, a covered row names a lesson).
- Sources: S1 and S2 re-read on GIAC and SANS pages; S47 now cites the objectives document.

### Unchanged on purpose
Lesson count (28), question count (84, so the certificate rule in `worker/cert-api.js` still holds), price, certificate wording, slides, labs, and every architecture file.

### Learners
Mastery is stored by lesson and question number. Answers recorded against the old wording stay recorded, so a review that falls due may show a changed question. The changelog says so.

### Apply
`unzip -o Intellica_cp49_cyber_overlay.zip && node tools/patch-cyber-cp49.mjs && rm Intellica_cp49_cyber_overlay.zip && git add -A && git commit -m "cp49" && git push && npm run deploy -- home`. Lesson data is re-encrypted by the normal `npm run deploy -- home` (it runs `sync` with your key). `npm run training` alone does not rebuild the encrypted lessons.

### Next slice (not in this checkpoint)
P1 and P2 lessons (model pipelines, fine-tuning and alignment) to close GAIPS gaps, which needs small exact-match patches to `catalog.json` and `worker/cert-api.js`; a scenario-question pool; writing P14; a crosswalk of lesson 3 to the OWASP LLM Top 10, ML Security Top 10 and MIT AI Risk Repository; EU AI Act and ISO AI standards content in lesson 18.

## CYB-3 (25 November 2026): unified academy positioning, research refresh and professional training pages

**Baseline:** current Intellica repository containing Architecture Academy checkpoint 36 and Cybersecurity checkpoint CYB-2.

### Public experience
- Repositioned the main Training page around the two professional academies: Software Architecture and Cybersecurity for Agentic Environments.
- Added a custom agentic-security hero illustration and direct navigation to the Cybersecurity Academy.
- Rewrote internal/process language on the Cybersecurity Academy pages into professional programme, curriculum and delivery-status language.
- Added the original 28-lesson Cybersecurity for the Agentic Era course to the Academy hub and course page as the live technical core, aligned most directly to Level 2 (Agentic Application Security) and Level 3 (Agentic Security Architecture). The course's other lessons support Levels 1, 4, 5 and 6.
- Made course completion, future academy assessments and external credentials distinct. The live course certificate remains self-reported and unproctored.
- Distinguished live course pages from planned level outlines: planned levels no longer display course certificates or self-paced delivery claims.
- Updated the Architecture Academy page language and added iSAQB CPSA-A AGENTA as an external benchmark for planned Level 4 Agentic AI Architecture. Added the iSAQB CPSA-F 2027.1 release-candidate review note and ISO/IEC/IEEE 42010:2022 context for arc42.

### Research and curriculum
- Added 19 academic domains and selected 2024–2026 research literature, including AgentDojo, InjecAgent, ASB, AgentHarm, SEC-bench, AgentDyn, runtime-enforcement reviews, MCP vulnerability research and request-bound authorization work.
- Added eight recent incident/disclosure case studies with explicit evidence labels: confirmed incidents, disclosed vulnerabilities, research demonstrations and attempted campaigns are not conflated.
- Expanded the source register to 46 dated references covering OWASP AISVS 1.0, OWASP Agentic Top 10 2026, MITRE ATLAS, NIST AI RMF/Cyber AI Profile/COSIS/agent identity work, GIAC AI credentials, ISC2's AI Security pilot, ISO/IEC 17024:2026 and adjacent professional benchmarks.
- Added a preliminary GAIPS objective alignment with explicit GIAC non-affiliation and version-specific exam facts.
- Added research-backed learning-design guidance and a separate evidence review covering retrieval, spacing, interleaving, worked examples, active learning, feedback and deliberate practice.
- Added competitor/accreditation research for iSAQB CPSA-F/CPSA-A AGENTA, TOGAF, SEI and ISO/IEC/IEEE 42010.

### Engineering and quality
- Updated the build pipeline so the Cybersecurity Academy is generated by the standard training and sync commands.
- Added the Cybersecurity Academy placement test to `npm test` and the academy checker to `npm run check`.
- Updated the shared course templates so planned levels show proposed scope and do not imply live certificates or available labs.
- No encrypted course-player source, production key, lesson IDs, access-code logic or learner progress was changed.

### Validation performed
- `npm run training` — passed.
- `npm run assemble` — passed.
- `npm run check` — passed; 188 pages checked, zero errors and zero warnings; Cybersecurity claims verified (28 lessons, 304 slides, 84 questions, 28 lab steps, 5 health checks); Cybersecurity Academy check passed (6 levels, 28 lessons mapped, 13 planned lessons, 14 pages).
- `npm test` — passed, including Cybersecurity policy/lab tests and the Academy placement test.
- OPA was not installed in this environment; the existing test reports this as a skip and performs structural Rego/JavaScript parity checks. Browser tests were not run because Playwright is not installed in the provided environment.

### Files
See `CYB-3-MANIFEST.txt` for the complete overlay list and SHA-256 checksums.

## CYB-2 (25 November 2026): academy navigation, placement check and NIST research

Based on Architecture Academy checkpoint 36. This checkpoint connected the existing Cybersecurity course to the Academy hub, added the placement check and expanded the research/source register. Its file list is retained in `CYB-2-MANIFEST.txt`.

## CYB-1 (24 November 2026): Cybersecurity Academy foundation

Created the initial Academy hub, six level pages, pathways, lesson map, GAIPS mapping, standards and sources, certification policy, roadmap and gap register. The original 20-lesson course was preserved; later releases extended the live course to 28 lessons.
