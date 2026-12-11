---
checkpoint: 87
lane: arch
work: deck-name-removed
date: 2026-12-11
base: cp85
docs-only: false
install: "unzip -o Intellica_cp87_arch_deck-name-removed_overlay.zip && rm Intellica_cp87_arch_deck-name-removed_overlay.zip && git add -A && git commit -m \"cp87 arch: investor deck founder name removed\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Investor deck slide 31: founder name and DR monogram removed at the owner's request; role, company and contact lines unchanged"
touches-shared:
  - "site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html: owner's file, whole-file replacement of the cp85 version, one block removed"
needs:
  - "owner: slides 31 and 33 still show dpramsajan@meeting-mind.com, which contains the surname; keep or replace with a generic address"
requests-open: []
next: "Training pages and academy overview pages rebrand, once the current main is available to the author"
---
# Checkpoint 87: investor deck name removed (arch, 2026-12-11)

## What changed
- Slide 31 no longer shows the founder's name or monogram. Nothing else in the deck changed; the cp85 fixed canvas, CSS and JS are untouched.

## Verified and not verified
- Verified: a scratch copy of the repo with cp85 and this file; slides 2, 3, 7 and 31 rendered at 1366x768 in a browser, titles fully visible, no name on slide 31.
- Not verified: `npm test` on current main (the author's base is cp69 plus cp85 and cp86 as files only); the four check-claims phrases cp86 reports in the deck were not reproduced, so they are not fixed here.

## Open questions
- The email address on slides 31 and 33 contains the owner's surname.
