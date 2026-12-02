# Cyber Security Academy: build plan from the v7 curriculum report

Written 2 December 2026 (cyber lane). Source: the v7 complete curriculum report (attached by the owner), the cp58 overlay from the earlier cyber chat (assessed and mined, not installed as is), and the live 28-lesson course.

## Decisions (owner)

1. **Re-home by level.** The live 28-lesson course is split across the six level courses by `LESSON_LEVEL` in `tools/cyber-academy/levels.mjs`. Nobody has paid yet, so no buyer is disturbed.
2. **Mine the overlay into the report's Level 1.** The report's structure wins where the two clash. Overlay ideas that survived: the three practice tools (packet trace detective, permission matrix tester, evidence hasher), the dossier as the lab record, and the model-solution style.
3. **Deterministic labs, not a platform.** The report's V6/V7 labs assume a hosted lab platform. We build in-browser labs on synthetic data instead, as the architecture levels do.
4. **Honesty labels.** "Illustrative" for invented cases. "Not re-read" for stable references cited from memory. A dated "read" line for facts checked on a page.

## Level map

| Level | Report lessons | Already live | New to write | Course id |
|---|---|---|---|---|
| 1 Foundations | 12 | 1, 2, 3, 4 | 8 | `cyber-foundations` (built, see the Level 1 course entry in CHECKPOINTS.md) |
| 2 Application | 14 | 5, 6, 7, 8, 10, 11, 26, 27 | 6 | `cybersecurity` (28 lessons until the Level 2 checkpoint) |
| 3 Architecture | 16 | 9, 12, 13, 14, 22, 28 | 10 | to build |
| 4 Operations | 18 | 15, 17, 25 | 15 | to build |
| 5 Assurance | 20 | 16, 21, 23, 24 | 16 | to build |
| 6 Governance | 22 | 18, 19, 20 | 19 | to build |

## Interim state (until the Level 2 checkpoint)

`cybersecurity` keeps all 28 lessons, so nothing that already works breaks. Level 1 reuses live lessons 1 to 4 by reference (they appear at positions 1, 2, 9 and 10 of the Level 1 course). At the Level 2 checkpoint the 28-lesson course is trimmed to the Level 2 set and the other lessons move to their level courses.

## How a level course is built

`tools/cyber-level-course.mjs` is generic: add an entry to `LEVELS` (course id, `training-private/cyber-level-<n>/`, storage prefix, health check file, section count, `reuse` map), a catalogue entry with `academy: 'cybersecurity'` and `level: n`, a health check, practice tools and the wiring in `tools/patch-cyber-level1-course.mjs` as the pattern (builder, `OFFERS`, `ISSUABLE`, `COURSES`, lint, tests, nav).

## Remaining zips, one level each

Zips are named by work, not number (docs/platform/WORKING-AGREEMENT.md). In order:

- Level 2 course (14 lessons: 8 live, 6 new). Trim `cybersecurity`.
- Level 3 (16), Level 4 (18), Level 5 (20), Level 6 (22).
- Final checkpoint: rewrite the academy pages in finished-state wording (the Level 1 page, planned lessons P9 and P11, and the roadmap still carry cp1 to cp58 wording), add the exam mapping and run the launch gate.

## Known weaknesses of the report (so later chats do not trust it blindly)

- The 74 new lesson packs are templated specifications, not lessons. Each needs real teaching content, cases and a model solution.
- Hours per level are inconsistent between sections.
- Level 1 as built has 12 lessons; its eight new lessons were written fresh and the facts in them were read on 2026-12-01 (see each lesson's Sources).
