---
checkpoint: 83
lane: arch
work: drift-and-launch-plan
date: 2026-12-09
base: cp82
docs-only: false
install: "unzip -o Intellica_cp83_arch_drift-launch-plan_overlay.zip && node tools/patch-arch-cp83.mjs && rm Intellica_cp83_arch_drift-launch-plan_overlay.zip && npm test && npm run training && git add -A && git commit -m \"cp83 arch: the drift lab, launch plan, research round\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 5 Range lab 'The drift' (engine drift-0.1.0: page, card, registry row draft, server re-run hook, 10 tests): Built not live -> Built live once deployed"
  - "Labs lunchtime-spike and agent-desk quality legacy -> gold (cards already passed the gold lint; REQ-0201 answered in cp80): Built live, gold"
  - "Launch plan cp83 to launch (LAUNCH-PLAN.md) and a frontier and competitor research round: Planned -> Built, documents only (E0, a record)"
touches-shared:
  - "tools/build-arch-academy.mjs (Level 5 lab section, by patch)"
  - "package.json (adds test-arch-range-drift to npm test, by patch)"
needs:
  - "owner: the five decisions in LAUNCH-PLAN.md section 8 (practice model, agent-pack strand, our process as content, streaks, price and payment)"
  - "platform: REQ-0203 (shared progress shape; never-stuck contract in LAB-STANDARD and the lab lint). Platform's cp81 next step (the investigation lab page) is untouched"
  - "platform (later): move drift-0.1.0 from experimental to stable so the drift can be gold; REQ-0204 for the do-it-now engine when designed"
  - "cyber/platform: npm test stops at the claims scan on site/training/cyber-operations/index.html ('accredited', a new risky phrase) after npm run training. Not arch."
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203]
next: "cp84 arch: step S2 of the launch plan, the never-stuck layer on all labs (save and resume, worked-solution gate, cheat sheet, checklist) and the lesson, lab and question registry"
---
# Checkpoint 83: The drift, the launch plan and a research round (arch, 2026-12-09)

## What changed
- **The drift (Level 5).** The proposal parked in cp78 is now installed: `range/drift.mjs`, the page script `range/drift-lab.js` (layer table, rule switches, fan-out limit, ratchet, seeded week, change-by-change table, receipts, optional server check, contingent hints), the card, the registry row (`draft`: the engine is experimental), the test in `npm test`, and the Level 5 page link. `verify.mjs` now calls a lab's own `verifyRun` when it has one, as REQ-0202 asked.
- **Two older labs to gold.** lunchtime-spike and agent-desk, whose cards already passed the gold lint, are `gold`. The claims scan counts gold labs by computation; no public page states a number.
- **Research round and launch plan.** `docs/research/arch-frontier-and-competitor-round-2026-12-09.md` (what was read and what was only seen in search results) and `docs/architecture-academy/LAUNCH-PLAN.md`: where we stand against cyber and the competitors, the practice model, the never-stuck contract, the agent-pack strand, thirteen steps to launch, our own process as course content, five owner decisions. REQ-0203 asks platform for a shared progress shape.

## Verified and not verified
- Verified in a throwaway tree with cp79 (cyber), cp80 (platform), cp81 (cyber) and cp82 (arch) installed: the patch run twice; the 10 drift tests, 15 merger tests and the API test; lab lint, card test, conformance (27 checks) and golden; the overlay check; the drift page in headless Chromium (default rules fail one of three targets, the reference rules pass both runs, no console errors, no horizontal scroll at 390 px).
- `npm test` passes in that tree except for one error that is not arch's: the claims scan flags 'accredited' on the generated cyber-operations page.
- Not verified: the competitors' mechanics beyond the pages named in the research note (several were only title-only search results); the cyber lessons (only its lab registry was read); any learner outcome; the plan's step sizes, which are estimates.

## Open questions
The five decisions in LAUNCH-PLAN.md section 8, for the owner. REQ-0203, for platform.
