---
checkpoint: 98
lane: arch
work: do-it-now-level3
date: 2026-12-14
base: cp97
docs-only: false
install: "unzip -o Intellica_cp98_arch_do-it-now-level3_overlay.zip && rm Intellica_cp98_arch_do-it-now-level3_overlay.zip && node tools/build-arch-academy.mjs && node tools/test-arch-practice.mjs && node tools/test-arch-scenarios.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp98 arch: do-it-now tasks for Level 3\" && git push origin main && npm run deploy -- home"
state-changes:
  - "20 do-it-now tasks for Level 3 at /training/architecture-academy/practice/3-N/: Built not live until deployed"
  - "Level 3 page: Do it now section; academy scenario 3 card links to the tasks: Built not live until deployed"
touches-shared: []
needs: []
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207, REQ-0208]
next: "Step 7 of SE-ACADEMY-LAUNCH-PLAN.md: Level 4 do-it-now tasks (number taken after cp98 is uploaded)"
---
# Checkpoint 98: Level 3 do-it-now tasks (arch, 2026-12-14)

20 short auto-checked tasks, one per lesson of Quality, Decisions and Evaluation, in the ClinicBook case, two rounds each. No shared file is patched.

## In this checkpoint
- `site/training/architecture-academy/practice/tasks-l3.mjs`; `practice.js`, `tools/build-arch-practice.mjs` and `tools/test-arch-practice.mjs` now cover three levels (10 tests, 200 seeds per round); scenario 3 card updated; research note `docs/research/arch-level3-round-2026-12-14.md` (two abstracts read, the rest title-only, labelled).

## Verified and not verified
- Verified (cp97 state plus this overlay): all practice tests pass (every round builds for 200 seeds, worked answer passes, wrong answer fails, one unique best option on each choose variant); pages current; headless browser at 390 px on Level 3 task pages: no sideways scroll, no console errors.
- Not verified: keyboard and screen-reader use; wording by a real learner; the writing tasks accept only answers meeting fixed rules and may reject good ones; the numbers in the trade-off tasks are teaching numbers, not measurements; the deployed site.
