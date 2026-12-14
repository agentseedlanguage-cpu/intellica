# Software Engineering Academy: steps to launch (arch, 2026-12-12)

Supersedes the step order in `LAUNCH-PLAN.md` (its practice model, never-stuck contract and owner decisions still stand). Content scope: `SE-ACADEMY-REWORK-PLAN.md` and the generated `CURRICULUM-MAP.md`. Benchmark: `docs/research/arch-se-academy-lab-benchmark-2026-12-12.md`.

State: **Planned.** Checkpoint numbers are not planned here: a number is taken only after the owner has uploaded the previous cp. Each step is one or two checkpoints; the estimate below is for planning, and depends on the usage window and on other lanes.

Every step starts with a short frontier and competitor research round and ends with the verified-and-not-verified list.

## Steps

| Step | What it delivers | Depends on | Checkpoints |
|---|---|---|---|
| **1. Plan and audit** (this checkpoint) | Rework plan, benchmark, launch plan, curriculum map with test, REQ-0205 and REQ-0206 | owner | 1 |
| **2. Never-stuck layer v1** | Delivered earlier (the cp91 overlay) | | done |
| **3. Do-it-now engine, Level 1 tasks and The brief** | Engine for a task after each lesson (specify, delegate to the stand-in agent, review, record); tasks for Level 1's 14 lessons; lab The brief; REQ for registering the new rule engine | REQ-0203 (progress shape) | 2 |
| **4. Level 1 new modules** | 14 new lessons: foundations and lifecycle, requirements engineering, working safely with AI tools; tasks; quizzes | 3 | 2 |
| **5. Level 2** | Tasks for 19 lessons, 3 new lessons, lab Cold start | 3 | 1 |
| **6. Level 3** | Tasks for 20 lessons, 6 new lessons (verification, secure design), lab Test the tests; cyber links | 3; cyber for security links | 2 |
| **7. Level 4** | Tasks for 16 lessons, 8 new lessons (building with agents), lab The hand-over, Agent replay strand, assignment mode | 3 | 2 |
| **8. Level 5** | Tasks for 16 lessons, 11 new lessons (delivery and operations, The orchestrated build), lab The board; The drift to gold if platform has made its engine stable | 3; platform for the drift engine | 2 |
| **9. Level 6** | Tasks for 24 lessons, 4 new lessons, capstone and the Open CA dossier | 3 | 2 |
| **10. Practical assessments and calibration** | One multi-stage scenario assessment per level scored by the engine, calibrated over many seeds with controls; mock exams aligned to the external exam styles | 4 to 9 | 2 |
| **11. Evidence profile and certificate trust** | Profile by competency and SWEBOK area from receipts (no ranking), transcript, certificate verification, claims audit | platform for certificates | 1 |
| **12. Local challenge kits** | Downloadable repository, tests and receipt for construction and verification lessons; the learner uses their own editor and coding agent | 4 to 7 | 1 to 2 |
| **13. Rename switch** | Software Engineering Academy name and address in one move, redirects, catalogue, certificates | REQ-0205 answered; content ready | 1 |
| **14. Pilot kit** | Instructions, consent wording, measures (time stuck, completion, hints, solutions opened); owner runs it | 13 | 1 |
| **15. Scale, accessibility, currency** | Keyboard and screen-reader pass, phone layout, speed, quarterly refresh process and "what changed" page; fixes from the pilot | 14 | 1 to 2 |
| **16. Launch audit** | Checklist against `LAB-ACCEPTANCE-CHECKLIST.md`, claims scan, link check, what is and is not claimed | all | 1 |

About 22 to 25 checkpoints from now. The content steps (4 to 9) are the long part: 46 new lessons, 109 tasks, five new labs, new quizzes.

## Rules for every step
- Edit only arch paths; shared files through an exact-match patch script; requests to other lanes in `docs/board`.
- No lab export without a registry row; new rule engines are registered by platform first (as with REQ-0202 for the drift).
- The agent in every lab is a deterministic stand-in, not a language model; say so on the page.
- Nothing comparative is claimed until there is outcome data. State words: Planned, Built not live, Built live.

## Decisions the owner still holds
1. Price ladder and payment method (unchanged from `LAUNCH-PLAN.md`).
2. Streaks and leaderboards: default none; the evidence profile replaces ranking.
3. Whether a language-model tutor is wanted at all (needs a data-handling decision first).
4. Accreditation after launch (partner route).


## Status after cp94
Step 3, first half done (cp94): the do-it-now engine and the 14 Level 1 tasks are built (Built not live until installed and deployed). The lab "The brief" is the second half of step 3 and needs the platform to register its engine first (a new REQ, written in that checkpoint). Checkpoint numbers are taken only after the owner uploads the previous one.

## Status after cp95
Step 3 second half: the lab "The brief" engine (brief-0.1.0, scripted client) is built and tested and shipped as a proposal under `docs/architecture-academy/proposals/the-brief/`, with REQ-0207 asking platform to register the engine. Nothing is built on top until platform answers, as with drift. Next work that does not wait on platform: step 5 (Level 2 do-it-now tasks and three new lessons).

## Status after cp97
Step 5 first part done: 13 do-it-now tasks for the arc42 section lessons (Level 2) are built on the same engine as Level 1. The three new lessons need the arc42 course owner (REQ-0208). The lab "Cold start" waits on an engine registration like The brief. Next without waiting: step 6 (Level 3 tasks), after cp97 is uploaded.

## Status after cp98
Step 6 first part done: 20 do-it-now tasks for the Level 3 lessons are built. Six new Level 3 lessons and the lab "Test the tests" are still to do (the lessons need the course owner, as for Level 2; the lab needs an engine registration). Next without waiting: step 7 (Level 4 tasks), after cp98 is uploaded.

## Status after cp99 (owner instruction 2026-12-14)
- The owner asked for the rename now and corrected the plan: all lessons in all six levels are arch's responsibility, including the arc42 course (listed under the arch lane in `docs/registry/owners.json`). REQ-0208 is withdrawn.
- Done in cp99: the display rename (name, headings, overview text, level names, credential working titles) on every arch page, and in the shared builders and catalogue data by an exact-match patch. Address, certificate worker text and footer still wait for platform (REQ-0205, now reduced to those items).
- **Re-sequenced:** from cp100 the new lessons are written first, level by level, ahead of the remaining do-it-now tasks and labs, because the owner wants the software-engineering content visible: Level 1 modules (14 lessons beyond the exam syllabus), then Level 2 (3), Level 3 (6), Level 4 (8), Level 5 (11), Level 6 (4). Each cp writes a small batch to full lesson standard (8 slides, guide, case, lab with model answer, rubric, 5-question quiz, sources), validates it and registers it. Numbers are taken only after each upload.
