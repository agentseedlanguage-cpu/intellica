---
checkpoint: 89
lane: cyber
work: deck-size-jump-claims-baseline
date: 2026-12-11
base: cp88
docs-only: false
install: "unzip -o Intellica_cp89_cyber_deck-size-jump-fix_overlay.zip && node tools/patch-cyber-cp89.mjs && rm Intellica_cp89_cyber_deck-size-jump-fix_overlay.zip && npm test && git add -A && git commit -m \"cp89 cyber: deck size jump, claims baseline\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Investor deck: slides no longer grow and snap back on each slide change (fade animation kept the slide scale)"
  - "Claims baseline: Level 5 course page recorded; check-claims and npm test pass in full"
touches-shared:
  - site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.css (patch: one keyframe)
  - docs/registry/claims-baseline.json (patch: one additive row, platform-owned; REQ-0302)
needs:
  - "platform: confirm the baseline row (REQ-0302)"
requests-open: [REQ-0204, REQ-0301, REQ-0302]
next: "cp90 cyber: Level 6, then the last cyber zip"
---
# Checkpoint 89: deck size jump fixed, claims baseline row (cyber, 2026-12-11)

## What changed
- `@keyframes fade` ended with `transform:none`, which replaced the slide's `scale(var(--s))` while the 0.28 s animation ran. Each slide change therefore showed the slide at full size, then snapped to the fitted size. The animation now carries the scale in both frames.
- One additive row in the claims baseline for the Level 5 page, so the claims check and `npm test` pass.

## Verified and not verified
- Verified in a clean copy of main (cp88) plus the overlay: the slide's computed transform is the fitted scale at the start, middle and end of the animation; the patch twice; `npm test` in full.
- Not verified: the live site.
