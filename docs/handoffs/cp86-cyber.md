---
checkpoint: 86
lane: cyber
work: level5-red-teaming
date: 2026-12-11
base: cp85
docs-only: false
install: "unzip -o Intellica_cp86_cyber_level5-red-teaming_overlay.zip && node tools/patch-cyber-cp86.mjs && rm Intellica_cp86_cyber_level5-red-teaming_overlay.zip && node tools/test-cyber-l5.mjs && node tools/test-pay-api.mjs && node tools/test-cert-api.mjs && node tools/test-code.mjs && node tools/lint-quiz.mjs --strict && git add -A && git commit -m \"cp86 cyber: Level 5 course\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Cyber Level 5 cyber-assurance, Agentic Red Teaming and Assurance Professional (20 lessons, 92 questions, US$399 / TT$2,799, free lessons 1 and 8, engagement-file lab): Planned -> Built not live"
  - "Range lab 'The engagement audit' (investigation engine inv-0.1.0, 30 minutes, five objectives): Planned -> Built not live, registered as draft; no learner page until platform ships the investigation page"
  - "Cyber Level 4 status label no longer says 'in development'"
  - "Cyber Level 6: Planned (unchanged)"
  - "Two fixes found by the full browser run on clean main: the lab export file name of Levels 3, 4 and 5 now follows each level's own name (the engine wrote security-dossier.md for all), and the incident page no longer swallows the first click after a seed is typed"
touches-shared:
  - site/training/catalog.json (patch: cyber-assurance entry, academy list, price)
  - tools/cyber-level-course.mjs (patch: LEVELS[5]; export file name follows each level's copy.file)
  - tools/build-course.mjs (patch: Level 5 block)
  - worker/pay-api.js, worker/cert-api.js (patch: OFFERS, ISSUABLE)
  - tools/code.mjs, tools/test-code.mjs, tools/lint-quiz.mjs, package.json (patch: one entry each)
  - site/kit/shell.js (patch: one path in the course path list, as cp72 and cp79 did)
  - tools/build-training.mjs, tools/build-cyber-academy.mjs, tools/cyber-academy/levels.mjs (patch)
  - tools/browser-test.mjs, tools/test-pay-api.mjs, tools/test-cert-api.mjs (patch: Level 5 blocks)
  - docs/arc42/A3-design-state-register.md (patch: Level 5 and Level 6 rows)
needs:
  - "arch or platform: the investor deck still trips check-claims (4 phrases), which stops npm test on main"
  - "platform: the generic investigation page for cyber (cp81 plan), so agent-trail and engagement-audit can be played and promoted to gold"
  - "platform: REQ-0301 (incident engine to stable) still open"
  - "platform: the catalogue certificate text on every cyber level page says 'not accredited' (wording rule)"
requests-open: [REQ-0001, REQ-0301]
next: "cp87 cyber: Level 6 (governance capstone, 22 lessons, oral-defence rubric), then retire the 28-lesson course and the final launch zip"
---
# Checkpoint 86: Cyber Level 5 and the engagement audit (cyber, 2026-12-10)

## What changed
- **Level 5, Agentic Red Teaming and Assurance Professional.** 20 lessons: 4 reused from the live course (16, 21, 23, 24), 16 new. Authorised engagements first, then recon, web, API and cloud testing, agent attack paths, injection matrices, tool, metadata, delegation, memory and model testing, skills and sandboxes, and honest measurement, reporting and retest. Quayside Repairs running example, all figures Illustrative. Practice is on synthetic cases only.
- **One engagement file** built across 20 lab steps, with a health check (headings, started, real answers, numbers where numbers matter, an attack path of five steps, nothing that looks confidential).
- **The engagement audit** (`tools/range/investigation-scenarios/cyber-engagement-audit.mjs`, card in `tools/range/cards/`): the learner audits another team's test log against the signed rules of engagement. Five findings, each cited to a record. 300-seed tests: perfect solve passes, answers do not leak through background records, uncited answers are not proved.
- **Research** `docs/research/cyber-level5-frontier-and-competitors-2026-12-08.md`: OWASP agentic top ten names, CSA red teaming guide, MITRE secure AI updates, GIAC and SANS direction. No competitor is named in public text.
- **Quiz:** 80 new items, lint clean (correct answer clearly longest in 0%).
- **Two fixes to existing cyber work.** `tools/cyber-level-course.mjs` wrote every level's lab export as `security-dossier.md`, so the Level 3 and 4 browser tests failed on clean main; it now uses each level's own `copy.file`. `tools/cyber-l4-tools/lab.js`: typing a seed and clicking "Run to minute 60" straight away did nothing, because the seed change repainted the buttons between press and release; an unstarted run is no longer repainted.
- The public Level 5 page mentions no Range lab, because the lab has no page yet.

## Verified and not verified
- Verified in a clean copy of main (cp85) plus the overlay: the patch run twice (second run changes nothing); every test in `npm test` passes except the platform claims check, which already fails on clean main for the investor deck (four phrases: accreditation, accredited, a lab count and one more; arch's file), so the install line runs the cyber tests one by one; `npm run sync` and `npm run check` with a temporary key (0 errors); `node tools/lint-quiz.mjs --strict`.
- Browser suite: on clean main 16 checks already fail (performance budget, older Level 1 and 2 and training tests). With cp86 the failures are the same 16 minus the Level 3 and 4 dossier and incident-lab checks fixed above, plus an intermittent "ViewTransition aborted" console message in two bank-deposit checks that passed on other runs. All five Level 5 browser checks pass.
- Not verified: a real deploy, the engagement audit in a browser (no page), the 16 new lessons read by a person.

## Open questions
1. Price: US$399 / TT$2,799 follows the L3 299, L4 349 pattern. Amend freely.
2. Level 6 is next; the final cyber zip (academy pages, roadmap, exam mapping) follows.
