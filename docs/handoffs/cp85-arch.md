---
checkpoint: 85
lane: arch
work: investor-deck-fix
date: 2026-12-10
base: cp84
docs-only: false
install: "unzip -o Intellica_cp85_arch_investor-deck-fix_overlay.zip && rm Intellica_cp85_arch_investor-deck-fix_overlay.zip && git add -A && git commit -m \"cp85 arch: investor deck slides fixed canvas, footer link request\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Investor deck: fixed 16:9 canvas scaled to the window, so boxes can no longer cut off words at any screen size (cp84 files replaced; same 35 slides)"
touches-shared:
  - "site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.(html|css|js): owner's file, edited at his request; whole-file replacement, no patch script"
needs:
  - "platform: answer REQ-0204 (Investors link in the footer; protected kit)"
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0204]
next: "cp86 arch: step S2 of LAUNCH-PLAN.md, the never-stuck layer (REQ-0205 will carry the do-it-now engine ask)"
---
# Checkpoint 85: deck slides fixed (arch, 2026-12-10)

## What changed
- Cause: slides were sized from the window width and clipped anything that did not fit, so slides 2, 3, 7 and others cut off words on some screens.
- Fix: every slide is now a fixed 1096 by 616 canvas that is scaled to fit the window. Text and boxes keep the same proportions at every size. Content and slide order unchanged.
- REQ-0204 asks platform for the footer link, because the footer is in the protected kit.

## Verified and not verified
- Verified: under the site's CSP, no clipped element on any slide at nine window sizes from 1920x1080 to 390x844; screenshots of slides 2, 3, 7 and 17 looked right at 1366x768.
- Not verified: the footer link (not built, waiting on REQ-0204); a screenshot of every one of the 35 slides at every size; the deploy itself.
