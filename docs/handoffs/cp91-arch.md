---
checkpoint: 91
lane: arch
work: never-stuck-layer
date: 2026-12-12
base: cp90
docs-only: false
install: "unzip -o Intellica_cp91_arch_never-stuck-layer_overlay.zip && node tools/patch-arch-cp91.mjs && rm Intellica_cp91_arch_never-stuck-layer_overlay.zip && node tools/test-arch-range-stuck.mjs && node tools/test-arch-range-drift.mjs && node tools/test-arch-range-l6.mjs && node tools/test-arch-range-l4.mjs && node tools/test-arch-range.mjs && node tools/test-arch-range-api.mjs && node tools/range/test-golden.mjs && node tools/range/test-lab-cards.mjs && node tools/range/lint-labs.mjs && git add -A && git commit -m \"cp91 arch: never-stuck layer on all Range labs\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Never-stuck layer v1 on the four Range labs (spike, desk, merger, drift): checklist, cheat sheet, reading of failed targets, worked solution, saved progress, hints with time fallback: Planned -> Built not live, live after the deploy"
touches-shared:
  - "package.json: one test added to the test script by tools/patch-arch-cp91.mjs (exact match, skipped if present)"
needs: []
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203]
next: "S3 (number taken only after cp91 is uploaded): the do-it-now engine and Level 1 tasks plus a Level 1 lab (REQ-0205 for the engine ask)"
---
# Checkpoint 88: never-stuck layer (arch, 2026-12-12)

cp86 to cp90 were taken by the cyber lane (Level 5, and the investor deck work) and the arch deck fix (cp87), so this is the next number, cp91; the plan's S2 is delivered here. Nothing here touches the deck, the footer or any file the cyber overlays patch.

## What changed
- New `range/stuck-logic.mjs` (pure rules), `range/stuck.js` (page panel and saved progress), `range/help.mjs` (cheat sheet, reading of each failed target, worked solution and next steps for all four labs).
- `lab.js` and `drift-lab.js`: hints, failed runs and working time are saved in this browser; hints seen stay visible after a reload; receipts now carry a `help` summary (minutes, hints, failed runs, whether the worked solution was opened). The engines, `verify.mjs` and the receipt format are unchanged.
- `tools/build-arch-range.mjs` adds the support section to every lab page; `range.css` styles it.
- Research note `docs/research/arch-never-stuck-round-2026-12-12.md`. LAUNCH-PLAN renumbering note added.

## Verified and not verified
- Verified (throwaway tree, cp83 state plus this overlay): new test file 15 tests; drift 10, merger 15, desk 10, spike 14, API 10; golden (7 frozen behaviours), lab cards (12), lab lint (8 labs, 4 gold). Every worked solution passes both runs on 40 seeds. In Chromium at 390 px on all four labs: no console errors from the labs, no horizontal scroll, support panel renders, a failed run lists its failed targets, the solution needs a second click before enough tries, loads into the design, both runs then pass, checklist ticks, progress survives a reload.
- Not verified: `npm test` as a whole (an existing claims error on `site/training/cyber-operations/index.html`, "accredited", belongs to cyber/platform, not this overlay); keyboard-only and screen-reader use; the deployed site; a tree with the real cp88 to cp90 (cyber) installed: tried on a scratch tree with cp86, cp87, cp88, cp90 patches and this overlay on top, the package.json anchor was still unique and the patch applied twice safely.
- Built, not measured: no evidence yet that this reduces time stuck. The receipts now record what the pilot needs.
