---
checkpoint: 97
lane: arch
work: do-it-now-level2
date: 2026-12-14
base: cp96
docs-only: false
install: "unzip -o Intellica_cp97_arch_do-it-now-level2_overlay.zip && rm Intellica_cp97_arch_do-it-now-level2_overlay.zip && node tools/build-arch-academy.mjs && node tools/test-arch-practice.mjs && node tools/test-arch-scenarios.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp97 arch: do-it-now tasks for Level 2\" && git push origin main && npm run deploy -- home"
state-changes:
  - "13 do-it-now tasks for Level 2 (arc42 sections) at /training/architecture-academy/practice/2-N/: Built not live until deployed"
  - "Level 2 page: Do it now section; academy scenario 2 card links to the tasks: Built not live until deployed"
  - "Three new Level 2 lessons: Planned (REQ-0208, waits on the arc42 course owner)"
touches-shared: []
needs:
  - "platform: answer REQ-0208 (who owns the arc42 course; can three lessons be added)"
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0208]
next: "Step 6 of SE-ACADEMY-LAUNCH-PLAN.md: Level 3 do-it-now tasks (number taken after cp97 is uploaded)"
---
# Checkpoint 97: Level 2 do-it-now tasks (arch, 2026-12-14)

13 short auto-checked tasks, one per arc42 section lesson (goals, constraints, context, strategy, building blocks, runtime, deployment, cross-cutting concepts, decisions, quality, risks and glossary, checking an AI-drafted section, agent instruction files), in the ClinicBook case, two rounds each. No shared file is patched: the level page builder already lists tasks for any level that has them.

## In this checkpoint
- `site/training/architecture-academy/practice/tasks-l2.mjs`; `practice.js` and `tools/build-arch-practice.mjs` now handle both levels (hub, task pages, prev/next within a level); `tools/test-arch-practice.mjs` covers both (9 tests, 200 seeds per round); scenario 2 card updated.
- REQ-0208 to platform for three new lessons; research note `docs/research/arch-level2-round-2026-12-14.md` (two abstracts read, the rest title-only, labelled).

## Verified and not verified
- Verified (cp96 state plus this overlay): 9 practice tests and 4 scenario tests pass; every round builds for 200 seeds, the worked answer passes and a wrong answer fails; 28 practice pages written; headless browser at 390 px: no sideways scroll on five Level 2 task pages, no console errors, the writing-task worked-answer path reaches round 2, the Level 2 page lists the 13 tasks.
- Not verified: keyboard and screen-reader use; wording by a real learner; the writing tasks accept only answers that meet their fixed rules and may reject good ones; the deployed site.
