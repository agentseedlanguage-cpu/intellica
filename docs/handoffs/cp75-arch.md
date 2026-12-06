---
checkpoint: 75
lane: arch
work: l4-lab-home-spec
date: 2026-12-05
base: cp74
docs-only: false
install: "unzip -o Intellica_cp75_arch_l4-lab-home-spec_overlay.zip && node tools/patch-arch-cp75.mjs && rm Intellica_cp75_arch_l4-lab-home-spec_overlay.zip && npm test && npm run training && git add -A && git commit -m \"cp75 arch: Level 4 Range lab, Range labs hub, exam section, home redesign spec\" && git push && npm run deploy -- home"
state-changes:
  - "Level 4 Range lab 'The agent desk' at /training/architecture-academy/range/agent-desk/: Planned -> Built, live after deploy"
  - "Range labs hub page /training/architecture-academy/range/ and academy navigation entry: Planned -> Built, live after deploy"
  - "Architecture academy overview: exam-preparation section, 'Try a lab free' action, even stats grid: Built live -> Built live (changed)"
  - "Lab standard (docs/architecture-academy/LAB-STANDARD.md): Specified -> Built (document)"
  - "Training home and academy pages audit with build-ready redesign spec: Planned -> Built (document); the redesign itself: Planned (REQ-0005)"
touches-shared:
  - tools/build-arch-academy.mjs (patch: navigation entry, hero action, exams section, Level 4 lab section)
  - package.json (patch: test line)
  - site/training/architecture-academy/academy.css (patch: stats grid rule appended)
  - docs/board/REQ-0001-range-engine-convergence.md (patch: arch answer appended)
  - docs/DOCS-MANIFEST.json (platform-owned; patch: two rows for this lane's new documents)
needs:
  - "platform: REQ-0005 (home redesign; owner decisions on price ladder, payment method and hero voice are in section 5 of the spec)"
  - "platform and owner: REQ-0001 default applies; server re-run of the agent desk works now through the shared verifier and is off until RANGE_VERIFY=1"
requests-open: [REQ-0001, REQ-0005]
next: "cp76 arch: Level 5 lab 'The drift' (guardrails and fitness functions) and the Level 1 lesson checks; then Level 6 lab"
---
# Checkpoint 75: Level 4 Range lab, Range labs hub, home redesign spec (arch, 2026-12-05)

## What changed
- **The agent desk (Level 4).** A customer-chat agent with a model provider and human reviewers. A Monday surge, then a slow provider. The 5% human-review floor is enforced in `clampControls`. The default fails, money alone fails, 30% to humans fails, no fallback fails the slow run, retries without a breaker make it worse; the reference design (cache 60%, 6 model units, 5 reviewers, 4 s wait, breaker, template fallback, cost 5.35) passed 100 of 100 random seeds in both runs. Engine 0.2, no engine change.
- **One lab script for every lab.** `lab.js` reads `data-lab` and the lab file's exports; `range/verify.mjs` registers both labs, so the server route and the offline checker already re-run the agent desk. `tools/build-arch-range.mjs` builds both pages and the hub from `SPECS`; the Level 3 page is byte-identical apart from `data-lab`.
- **Academy overview.** New "Prepare for the exams that matter" section (iSAQB CPSA-F, written assignments, CPSA-A AGENTA and IMPROVE, Open CA), "Try a lab free" button, Range labs entry in the navigation, an even stats grid.
- **Documents.** `LAB-STANDARD.md`; `HOME-REDESIGN-SPEC.md` (13 findings, finished copy, structure, visual direction, price ladder options, 9 acceptance tests); REQ-0005; guide updated with a labs table.

## Verified and not verified
- Verified in a throwaway tree with cp62 to cp74 applied (cyber cp72 patch partly skipped there because that tree lacks cp67): patch twice, `node tools/test-arch-range.mjs` (14), `test-arch-range-api.mjs` (10), `test-arch-range-l4.mjs` (10), `npm run training`, `node tools/check-arch-academy.mjs`; the agent desk in a real browser (all controls, both runs, receipts, no console errors apart from the status route 404 on a static server).
- Not verified: the live deployment; the new lab by the owner; the exam section's wording against iSAQB pages today (facts come from the academy's own level data read in this tree); contrast ratios (not measured); the home spec's price ladder (a proposal).

## Open questions
Owner: price ladder, payment method, hero voice (spec section 5). REQ-0001 and REQ-0005 are open.
