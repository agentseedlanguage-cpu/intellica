---
checkpoint: 104
lane: arch
work: level1-se-lessons-and-overview
date: 2026-12-16
base: cp99 (arch) and cyber cp103
docs-only: false
install: "unzip -o Intellica_cp104_arch_se-lessons-level1_overlay.zip && node tools/patch-arch-cp104.mjs && rm Intellica_cp104_arch_se-lessons-level1_overlay.zip && npm run training && node tools/test-foundations.mjs && node tools/test-arch-curriculum-map.mjs && node tools/test-arch-practice.mjs && node tools/test-arch-scenarios.mjs && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp104 arch: seven new Level 1 lessons, long overview page, training home and CLAUDE.md\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Academy overview page now long-form: eight new sections (how a lesson works, inside Level 1 with all 21 lessons by module, specify-delegate-verify, one change from brief to merge, topics map, who it is for, common questions); status words removed from the scenario cards: Built not live"
  - "Training home and catalogue say Software Engineering; CLAUDE.md has the working-together rules and the new-chat start commands: Built not live"
  - "Level 1 grows from 14 to 21 lessons: lessons 15 to 21 (lifecycle and process; requirements engineering; testing and verification; secure software basics; version control, configuration and change; maintenance, debt and evolution; working with AI agents). Each has 8 slides, field guide, case, lab with model solution, rubric and 5 quiz questions: Built not live until deployed"
  - "Level 1 certificate rule now needs 21 lessons, 21 lab sections and 105 questions (was 14, 14, 70): Built not live until deployed"
  - "Lessons 15 to 21 are marked beyond the exam syllabus (no iSAQB learning goals); the mock exams and question bank are unchanged"
touches-shared:
  - "tools/catalog-html.mjs and tools/build-training.mjs (display text: Software Architecture becomes Software Engineering on the training home and catalogue cards), CLAUDE.md (new sections 0f and 0g, one stale line): same script, exact match, safe twice"
  - "site/training/catalog.json (Level 1 module, lab steps, counts in text), site/training/my-pathway/levels.json (capstone sentence), worker/cert-api.js (the one Level 1 line: 14/14/70 becomes 21/21/105): by tools/patch-arch-cp104.mjs, exact match / data edit, safe twice. Done on the owner's instruction of 2026-12-14 to stop waiting for other chats."
needs:
  - "platform: please read the cert-api change above and adjust if you want the counts held somewhere else. Anyone who already finished the old 14-lesson course would not meet the new rule; no sales have opened, so nobody is affected today."
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0209]
next: "cp105: the other seven Level 1 lessons (22 to 28) and do-it-now tasks for 15 to 28; then Level 2 (3 lessons), Level 3 (6) and so on, per the launch plan"
---
# Checkpoint 104: seven new Level 1 lessons, long overview page, CLAUDE.md (arch, 2026-12-16)

Numbering: first built as cp100; cyber took cp100 to 103 while arch was paused, so this is cp104. No file clashes with cyber cp100 to 103; the shared catalog.json and worker/cert-api.js are edited by exact match or data edit, so either order works.

## In this checkpoint
- `training-private/foundations/lessons-07.mjs`, `-08.mjs`, `-09.mjs`: lessons 15 to 21, written to the Level 1 standard and checked by `node tools/validate-foundations.mjs lessons` (21 found, 0 problems). Cases are marked Illustrative; numbers in examples are invented for teaching; every research figure is attributed and labelled as an abstract-level reading.
- `curriculum-map.json` extended (titles 15 to 21 and extension X-SE). `tools/foundations-course.mjs` now reads the lesson count from the map, so adding lessons no longer needs hand-edited 14s there; `tools/foundations-health.js` (the learner's file check) says 21 sections; `tools/test-foundations.mjs` and `tools/check-arch-academy.mjs` follow the count.
- Curriculum map: lessons 1.15 to 1.21 tagged live; seven overlapping planned lessons removed (116 live, 39 planned). Configuration management is no longer a gap area.
- `tools/patch-arch-cp104.mjs`: the shared edits listed above.
- Research note `docs/research/arch-se-lessons-round-2026-12-15.md`.

## Checked here
Lesson validator 0 problems; in a scratch copy with a throwaway course key the course built 21 lessons, `test-foundations` ok (21 lessons, 168 slides, 105 quiz questions), curriculum-map 6 tests, practice 10, scenarios 6, cert-api test ok, arch check ok (116 live lessons), docs check 0 errors, claims check: only the cyber "accredited" error that is not mine.

## Not checked
Full `npm test`; the lessons read on a phone; light theme; a real learner doing the new labs; whether the lessons' facts hold up to an outside expert (sources named are ones I am sure exist, and the 2026 studies were read at abstract level only). The deploy builds the encrypted course pages with the owner's real key; I tested with a throwaway key.

## Known gaps, on purpose
- New lessons have no do-it-now task yet (cp101). Lessons 13 and 14 still sit before 15 to 21 in the order; the exam strategy lesson is not the end of the course any more, and learners can do 15 to 21 at any point. A reorder is possible later but changes lesson numbers and slugs.
