---
checkpoint: 82
lane: arch
work: the-merger
date: 2026-12-09
base: cp81
docs-only: false
install: "unzip -o Intellica_cp82_arch_the-merger_overlay.zip && node tools/patch-arch-cp82.mjs && rm Intellica_cp82_arch_the-merger_overlay.zip && npm test && npm run training && git add -A && git commit -m \"cp82 arch: Level 6 Range lab The merger\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 6 Range lab 'The merger' (engine 0.2, page, 15 tests, card, registry row quality gold, server re-run hook): Planned -> Built live once deployed (page and Level 6 link are in this zip)"
  - "Level 6 page links to the lab; Range labs hub lists three labs: Built live once deployed"
touches-shared: ["tools/build-arch-academy.mjs (Level 6 lab section)", "package.json (adds test-arch-range-l6 to npm test)"]
needs:
  - "arch (next): install The drift now that REQ-0202 is answered (cp80 registered drift-0.1.0 as experimental); promote lunchtime-spike and agent-desk to gold once their cards are checked"
  - "owner: price ladder, payment method, hero voice; platform's five lab-standard questions"
requests-open: [REQ-0001, REQ-0003, REQ-0005]
next: "cp83 arch: install The drift (REQ-0202 answered), promote the two older labs to gold, then Level 1 lesson checks"
---
# Checkpoint 82: The merger, a Level 6 lab (arch, 2026-12-09)

## What changed
- **The merger (Level 6).** Two invented insurers have merged. The learner plans the migration share, the snapshot share, the old-system and new-platform capacity, the integration layer's wait, breaker and fallback, under two limits set by others (regulator: at most 60% of customers moved; compliance: at most 50% of old-system reads from a snapshot) and a licence ceiling of three old-system servers. Launch-day surge, then the old system slowing eightfold for 60 seconds. Four targets: p95 at most 4 s, errors at most 2%, cost at most 4.50 per hour, at most 8% out-of-date summaries (14% and 4% errors in the changed run).
- It runs on the registered engine 0.2, so it needs no new engine request. Registered as `gold` with a full gold-standard card (`tools/range/cards/arch-the-merger.json`); REQ-0201 was answered in cp80 (the card test reads the gold count from the registry). Gold here means it passes the lint, not that the owner has reviewed it.
- Level 6 page has a Range lab section; the Range labs hub now lists three labs.
- Server re-run hook: the lab is in `LABS` in `range/verify.mjs`; `test-arch-range-api.mjs` updated for the new lab list.

## Calibration (engine 0.2, learner seeds)
- Reference plan (layer 5, move 60%, snapshot 50%, new platform 3, old system 2, wait 3 s, breaker, fallback, drop stale) costs 3.90 per hour and passed 60 of 60 seeds in both runs.
- Negative controls fail: the default; a third old-system server (cost); buying everything; moving 40%; no snapshot; one old-system server; one new-platform server; no fallback (changed run); a 6 s wait (some seeds). Retries without a breaker worsen the changed run.
- The dominant strategy is to use both allowed levers to the limit. That is deliberate: the lead-architect skill tested is arguing about the limits (who owns them, what evidence), which the decision record and rubric require.

## Verified and not verified
- Verified in a throwaway tree built from the repo zip: 15 new tests; the patch run twice (second run says already patched); lab cards test and lint pass; `npm run training` builds the pages; the page in headless Chromium: no console errors, default run fails 2 of 4, the reference plan passes both runs, no horizontal scroll at 390 px.
- Not verified: the full `npm test` (the owner's docs-check errors); the card wording by the owner; a mobile keyboard pass; the model's simplification that old and new platforms are consulted independently (stated on the page).
- Built on a tree with cp79 cyber, cp80 platform and cp81 cyber installed (numbers were renumbered from 79 to 82 after a collision with cyber cp79). Conformance, lab-card and lint tests pass on that tree.
