---
checkpoint: 94
lane: arch
work: do-it-now-level1
date: 2026-12-13
base: cp92
docs-only: false
install: "unzip -o Intellica_cp94_arch_do-it-now-level1_overlay.zip && node tools/patch-arch-cp94.mjs && rm Intellica_cp94_arch_do-it-now-level1_overlay.zip && node tools/build-arch-academy.mjs && node tools/test-arch-practice.mjs && node tools/test-arch-curriculum-map.mjs && node tools/test-arch-range-stuck.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp94 arch: do-it-now tasks for Level 1\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Do-it-now engine (practice-0.1.0) and 14 Level 1 tasks at /training/architecture-academy/practice/: Built not live until deployed"
  - "Level pages: Do it now section on Level 1: Built not live until deployed"
touches-shared:
  - "package.json: one test added by tools/patch-arch-cp94.mjs (exact match, skipped if present)"
  - "tools/build-arch-academy.mjs: an import and one section call, by the same patch (arch-owned file)"
needs: []
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206]
next: "Second half of step 3: the lab The brief (engine registration request to platform), after cp94 is uploaded"
---
# Checkpoint 94: do-it-now tasks for Level 1 (arch, 2026-12-13)

One short auto-checked task for each of the 14 Level 1 lessons, set in the ClinicBook case, each with two rounds (the task, then the same skill under a changed condition).

## In this checkpoint
- `site/training/architecture-academy/practice/`: `engine.mjs` (practice-0.1.0, five task kinds: spot, match, lint, order, choose; seeded; receipts that re-check), `tasks-l1.mjs` (14 tasks), `practice.js`, `practice.css`.
- `tools/build-arch-practice.mjs` writes the hub and 14 task pages; `tools/test-arch-practice.mjs` (8 tests, 200 seeds per round).
- Two cp92 research notes renamed to `arch-se-academy-*` (patch removes the old names); new note `docs/research/arch-practice-round-2026-12-13.md`.

## Verified and not verified
- Verified (throwaway tree: cp83 state plus cp91, cp92 and this overlay): 8 tests pass; every round builds for 200 seeds, the worked answer passes, a wrong answer fails; headless browser at 390 px: no sideways scroll on five task pages, no console errors, a full two-round run, worked-answer path, receipt download and reload persistence on task 1-2.
- Not verified: keyboard and screen-reader use; the drag-free order buttons on a real phone; task wording by a real learner; the lint tasks accept only one style of rewrite and may reject good ones (the model answers pass, others are untested); deployed site; `npm test` as a whole.
