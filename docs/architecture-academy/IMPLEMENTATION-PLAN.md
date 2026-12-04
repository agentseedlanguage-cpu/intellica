# Architecture Academy: implementation plan, zip by zip

Written 2026-12-01 (cp64). For the owner and every chat. Source: `docs/architecture-academy/MASTER-REPORT-V7.html` (the owner's external report, versions 1 to 7, research cut-off 2 December 2026, stored in this folder unchanged). Read with `docs/platform/ARCHITECTURE-RANGE-PLAN.md` (cp62) and `docs/platform/RANGE-KERNEL-BRIEF.md`.

Owner direction, 2026-12-01: be the best at (1) actually helping learners learn by doing the practitioner's work, and (2) helping them pass external exams through real knowledge of the core skills. Accreditation and credit points are a post-launch partner application, not a build driver. Every message should end with a numbered checkpoint zip.

How to use this file: the status column in section 3 is updated in every checkpoint. Install zips in number order. Numbers below are proposals: take the next number the owner has reported (`CLAUDE.md` section 2).

## 1. What the report says and what is true in the repo

| Report statement | Checked against the cp61 repo and the report text | Consequence |
|---|---|---|
| Quiz answer cues are severe: Level 4 correct option clearly longest in 92% of items, correct position B in 46 of 48; Level 5 92%; Level 6 94%; Level 1 lesson checks 97% (68 of 70) | `node tools/lint-quiz.mjs` on cp61 confirms Level 4 (48 items, 92%, positions 0/46/2/0), Level 5 (48, 92%), Level 6 (72, 94%); Level 3 is fine (100 items, 21%, positions 25/25/25/25). Level 1's 97% is the report's count and is not re-run here (the lint covers Levels 3 to 6) | Highest-value fix, needs no other code: rewrite items (zips A1 to A4) |
| V6 added a build-time answer-position balancer, which fixes position but not length or weak distractors | Code is not in any zip I hold (`tools/quiz-balance.mjs` and a change to `tools/build-course.mjs`) | The editorial rewrite is still required, and a balancer must not hide a length cue |
| V6 and V7 built a request-level queue simulator, a multi-stage service-network simulator, two Level 3 lab pages, a quiz balancer, tests, and edits to `package.json`, `tools/build-course.mjs`, `training-private/quality-decisions/part1.mjs` and `site/site-manifest.json` | None of those files are in the repo I was given. The report's author built them on top of cp62 in another working copy | Do not rebuild them. They need to arrive as their own numbered overlay (section 4). Shared-file merge rules apply |
| Level 2: "no plaintext authoring source for 19 lesson payloads" | Partly true. The repo holds plaintext for the Level 2 workshop deck (`site/training/arc42/deck-8676864831f2/slides.js`, 112 KB), the 8-question quiz (`training-private/arc42-quiz.json`) and `lab.json`. Whether these equal the 19 encrypted lesson payloads is not established | Zip B2 adds a comparison tool; the owner confirms where the 19 lessons were authored. No production key is ever handled by a chat |
| The Academy is "free to every learner" with $0 recurring infrastructure (sections 27 to 36, decision D15) | The repo today has Polar card checkout, price metadata and an access-code route (`worker/pay-api.js`). Your positioning rule is the Rolls-Royce standard, not cheapest | Decision D16: is "free" a pricing decision or only a rule that the infrastructure must stay on free tiers? Until you answer, nothing changes in checkout, and the plan treats it as a free-tier infrastructure rule |
| Official iSAQB 2026 rules reject an arc42 or similar template structure for the CPSA-A assignment (report section 41, from the examination rules dated 2 September 2026) | Not re-read by me; it is the report's reading of the primary source | If correct, my cp62 "staged rehearsal" must be task-led, not arc42-shaped. Zip C3 builds a separate task-led pack, with AI off in exam rehearsal mode |
| Level 6 is an Open CA evidence dossier plus a TOGAF bridge, and not an iSAQB Expert target | Matches the cp62 plan | Adopted |
| Range kernel is not yet a production learner feature | True | Zips D1 to D3 |

Corrections to my own cp62 plan: section 6 gives credit-point tables for the iSAQB modules. Per your direction that is now background only, and the exam work is skill coverage. The note is added at the top of that section in this checkpoint.

## 2. Ground rules for every zip (from the repo and the report)

- One overlay zip, changed files only, no keys, no `dist/`, no `site-manifest.json`, no ciphertext (`CLAUDE.md` section 5). Install command in the owner's format in the zip's `CHECKPOINTS.md` entry and in the message.
- Shared files are edited minimally and by one chat at a time: `package.json`, `tools/build-course.mjs`, `site/training/catalog.json`, `worker/*`, `CHECKPOINTS.md`, `CLAUDE.md`. Each zip lists the shared files it touches.
- Lesson text lives in `training-private/<course>/*.mjs` and is encrypted at deploy by the owner's key. A zip that changes lesson source needs `npm test` to pass and ends with the deploy step doing the encryption. Course IDs, lesson IDs and certificate IDs never change.
- Public wording: finished-product rule, no accreditation or credit claims, invented cases labelled Illustrative, no claim of beating competitors without outcome data.
- Every lab: unique scenario, a positive case, at least three negative cases, a changed-condition variant, progressive hints that can be turned off, reset, a calibrated sample set, an exportable artefact, an accessibility alternative, and a stated fidelity limit (report section 44.4).
- Every question: stable ID, objective, a rationale for the right answer and for why each wrong answer fails, no length or position cue, a reviewer and date (report section 44.3).
- Every zip ends with a tested state: the tests it adds pass, and `npm test` was run in a throwaway copy when the toolchain allows it. State plainly what was not run.

## 3. Zip roadmap (dependency order; status updated each checkpoint)

Each zip is sized to one working window. "Needs" means a dependency outside the zip.

| Zip | Contents | Needs | Gate it closes | Status |
|---|---|---|---|---|
| cp62 | Range plan, kernel v0, brief, ledger section 18 | none | Range proof of concept | Installed |
| cp63 | AI Governance Academy (another chat): Level 1 course, inspection range on the kernel, master spec | cp62 | n/a here | Installed |
| cp64 | This plan, the report archived, claim check against the repo, decisions; shared docs changed by a patch script | cp62, cp63 | Plan | This checkpoint |
| A1 | Level 4 question repair: all 48 items rewritten (no length or position cue, distractors that target named misconceptions, rationales); lint rules extended (report 44.3) | none | G1 for Level 4 | Built (arch, 2026-12-02); install pending |
| A2 | Level 5 question repair, 48 items | A1's lint | G1 for Level 5 | Next |
| A3 | Level 6 question repair, 72 items | A1's lint | G1 for Level 6 | Queued |
| A4 | Level 1 lesson-check repair (70 items) and the Level 1 bank audit | A1's lint | G1 for Level 1 | Queued |
| B1 | Stable lesson, lab and question registry for all 109 lessons, with a build-time completeness check (generated JSON plus `tools/check-registry.mjs`) | A1 | G0 | Queued |
| B2 | Level 2 source comparison tool and report: deck and `lab.json` against the encrypted lesson list | owner confirms authoring source | G0 for Level 2 | Queued |
| D0 | Integration of the V6/V7 simulators and Level 3 lab pages (the report author's package) into the repo, with the shared module path and a Node, browser and Worker parity test | none: built here, not integrated from a package | G3 start | Built (cp68): engine 0.2 and the Level 3 lab |
| C1 | Lesson and lab standard in code: work-order schema, evidence types, hint ladder data, rubric schema, validator (`tools/check-lab-pack.mjs`); one reviewed example per level | B1 | G2 | Queued |
| C2 | Level 3 "lunchtime spike" scenario pack: brief, model, visible and hidden scenarios, hints, positive and negative tests, rubric, weak/partial/strong samples, debrief | C1, D0 | G2, G3 | First lab built (cp68); C1 standard still to do |
| D1 | Browser Web Worker runner and local-first save (IndexedDB) with export and import | none | G3 | Worker runner built (cp71); local-first save in IndexedDB still to do |
| D2 | Server challenge and verify route (`functions/api/range/`), signed challenge token, bounded receipts, hidden scenarios server-only, tamper tests | owner approved the route (2026-12-04) | G3 | Built (cp71): stateless re-run, off until RANGE_VERIFY=1 (D17); signed token and hidden scenarios wait for accounts |
| D3 | Certificate trust correction: separate completion from executed, verified and defended evidence | D2 | G3 | Queued |
| E1 | Level 3 assignment mode, task-led and not arc42-shaped, AI off in rehearsal, two-marker sheet | C1 | G4 | Queued |
| E2 | Level 6 Open CA dossier mode and board rehearsal; TOGAF bridge objective registry (document first) | C1 | G5 | Queued |
| F1 to F4 | Lab packs for Levels 1, 2, 4, 5, 6 using the same standard, one level per zip | C2 proven | G2 per level | Queued |
| G1 | Calibration samples and peer-marker sheets for Levels 3 to 6; mixed-review mocks above Level 1; recall to 5 per lesson | A1 to A4 | G1, G2 | Queued |
| H1 | Pilot kit: consent text, pre and post tests, delayed check, transfer task, hint log, report template | C2 | G6 | Queued |
| H2 | Scale tests, quota counters, degradation ladder, accessibility and low-end device checks | D1, D2 | G7 | Queued |

Sequencing notes: A1 to A4 and B1 to B2 need nothing from anyone and fix the largest measurable defects, so they come first. D0 starts the moment the report author's package arrives; until then C1 can proceed because it does not touch the simulators.

## 4. What I need from the owner to avoid collisions

1. The report author's source package (the zip, or the overlay it was meant to ship as), and the checkpoint number it will use. It touches shared files (`package.json`, `tools/build-course.mjs`, `training-private/quality-decisions/part1.mjs`), so I need the current copies before I deliver anything that edits them. Until then my zips do not edit those three files.
2. Each message, the number to use for the next zip (or I take the highest you have reported plus one and put the lane name in the file name, for example `Intellica_cp65_arch_overlay.zip`, so two chats can never ship the same file name). My zips change shared docs only through an exact-match patch script, as the AI governance chat does, so they never replace another chat's lines.
3. Answers to the open decisions below.

## 5. Decisions

From the report (D9 to D15) and my cp62 plan (D1 to D8), with my recommended defaults:

| ID | Decision | Default |
|---|---|---|
| D9 | Repair question cues editorially before any release | Yes (zips A1 to A4) |
| D10 | Level 2 source audit: owner confirms where the 19 lessons were authored; no production key handling by a chat | Owner confirms |
| D11 | Level 1 to 3 positioned as independent study and assignment rehearsal | Yes; no credit claims |
| D12 | TOGAF bridge separately named, objective map first | Yes |
| D13 | Open CA is an evidence dossier and board rehearsal, not a mock exam | Yes |
| D14 | One Level 3 slice validated before generalising | Yes |
| D15 | Static-first, browser-first, final verification on the server, no hosted AI or virtual machines | Yes |
| D16 | Is "free to every learner" a pricing decision, or only a free-tier infrastructure rule? | Treat as infrastructure rule until you say |
| D2, D5, D6, D8 (cp62) | One enterprise universe; AI rules by mode; server route for re-run; VeriChain anchoring | D2 yes; D5 per report section 46.3 (Learn and Practice allow declared AI, Exam rehearsal and Assessed do not); D6 via zip D2; D8 not yet |

## 6. Risks specific to this plan

- **Two working copies diverging.** The report's code and this repo have already split. Mitigation: section 4, and no zip edits a shared file without the current copy.
- **Fixing position without fixing length.** A balancer hides one cue and leaves the other; the lint threshold is length cue at or below 35% per course (report 44.4).
- **Simulator mistaken for proof.** Every lab states its fidelity limit; no real-world accuracy claim until reference cases are checked (report sections 47 and 50).
- **Content volume.** 109 lessons each need a unique lab; the report says use a small set of engines, but mission scripts, artefacts, causal models and rubrics are lesson-specific. One level per zip.
- **No learner evidence.** Nothing is claimed as more effective until the pilot reports.
