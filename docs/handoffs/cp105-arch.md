---
checkpoint: 105
lane: arch
work: level1-se-lessons-part2
date: 2026-12-17
base: cp104
docs-only: false
install: "unzip -o Intellica_cp105_arch_se-lessons-level1-part2_overlay.zip && node tools/patch-arch-cp105.mjs && rm Intellica_cp105_arch_se-lessons-level1-part2_overlay.zip && npm run training && node tools/test-foundations.mjs && node tools/test-arch-curriculum-map.mjs && node tools/test-arch-practice.mjs && node tools/test-arch-scenarios.mjs && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp105 arch: seven more software engineering lessons in Level 1\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 1 grows from 21 to 28 lessons: 22 code review and quality; 23 delivery pipelines, environments and safe releases; 24 estimation, planning and teamwork; 25 observability, incidents and learning from failure; 26 interfaces, data and contracts that last; 27 professional practice, ethics, privacy and communication; 28 capstone, plan a staged build from a signed-off design. Each has 8 slides, field guide, case, lab with model answer, rubric and 5 questions: Built not live until deployed"
  - "Level 1 certificate rule now needs 28 lessons, 28 lab sections and 140 questions (was 21, 21, 105): Built not live until deployed"
  - "Overview page lists all 28 lessons in two engineering modules and the worked example gains a review step: Built not live"
touches-shared:
  - "site/training/catalog.json (second engineering module, lab steps, counts in text) and worker/cert-api.js (the one Level 1 line, 21/21/105 becomes 28/28/140): by tools/patch-arch-cp105.mjs, same method and same owner instruction as cp104 (2026-12-14: do not wait for other chats, leave notes)"
needs:
  - "platform: same note as REQ-0209. The certificate line now reads 28/28/140."
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0209]
next: "cp106: do-it-now tasks for lessons 15 to 28, then Level 2 (3 new lessons); address switch and brief-engine registration after that"
---
# Checkpoint 105: seven more Level 1 software engineering lessons (arch, 2026-12-17)

## In this checkpoint
- `training-private/foundations/lessons-10.mjs`, `-11.mjs`, `-12.mjs`: lessons 22 to 28 at the same standard as 15 to 21 (validator: 28 found, 0 problems). Invented cases are marked Illustrative; every research figure is attributed.
- Curriculum map: 1.22 to 1.28 tagged live, five overlapping planned lessons removed (123 live, 34 planned; construction basics and computing foundations remain the two open areas). Level 1 now has 8 modules in the catalogue.
- `tools/foundations-health.js` says 28 sections. The course builder, test-foundations and the academy check already follow the count from the curriculum map.
- Research note `docs/research/arch-se-lessons-part2-round-2026-12-17.md`.

## Checked here
Validator 0 problems; scratch copy with a throwaway course key: course built, `test-foundations` ok (28 lessons, 224 slides, 140 questions), curriculum-map 6 tests, practice 10, scenarios 6, cert-api test ok, academy check ok (123 live lessons), docs check 0 errors, claims check only the cyber "accredited" error (not mine). Patch run twice, second run changes nothing.

## Not checked
Full `npm test`; reading on a phone; a real learner; an expert read of the lesson facts (sources are well-known references plus 2026 preprints read at abstract or findings level); the real-key deploy build.

## Known gaps, on purpose
- Lessons 15 to 28 have no do-it-now task yet (cp106). Construction basics and computing foundations are not yet lessons.
- Lessons 13 and 14 still sit before 15 to 28 in the order.
