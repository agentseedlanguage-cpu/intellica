---
checkpoint: 90
lane: cyber
work: deck-cyber-diagrams
date: 2026-12-12
base: cp89
docs-only: false
install: "unzip -o Intellica_cp90_cyber_deck-cyber-diagrams_overlay.zip && node tools/patch-cyber-cp90.mjs && rm Intellica_cp90_cyber_deck-cyber-diagrams_overlay.zip && npm test && git add -A && git commit -m \"cp90 cyber: investor deck diagrams and differentiation\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Investor deck: six more cyber slides built (ladder, how it runs, lesson-to-work loop, Level 5 engagement diagram, Level 5 syllabus, how it is different); cyber now has slides 21 to 30; deck has 45 slides"
touches-shared:
  - site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html (patch; all later slides renumbered)
  - site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.css (patch: diagram and grid classes)
needs: []
requests-open: [REQ-0204, REQ-0301, REQ-0302]
next: "cp91 cyber: Level 6 (governance capstone)"
---
# Checkpoint 90: cyber diagrams and differentiation in the investor deck (cyber, 2026-12-12)

## What changed
- **Slide 22, the capability ladder:** six steps, Understand to Assure, with the document kept at each level; Level 6 drawn dashed (specified).
- **Slide 23, how the academy runs:** diagram of the browser, the static site and the small Workers; why no lab machines are hosted.
- **Slide 24, the lesson-to-work loop:** six stages from lesson to Range lab and the four things the learner keeps; evidence labels.
- **Slide 27, a Level 5 engagement end to end:** seven stages mapped to lesson numbers, four gates.
- **Slide 28, the Level 5 syllabus:** six modules, twenty lessons, free lessons named.
- **Slide 29, how it is different:** six design choices, each with the limit stated beside it. No competitor is named and no ranking, outcome or credential is claimed.
- All inline diagrams use SVG presentation attributes only (the CSP forbids inline styles). Presenter notes and a source footnote on each.

## Verified and not verified
- Verified in a clean copy of main (cp89) plus the overlay: patch run twice; slide and kicker numbers equal each slide's position for all 45 slides; `node tools/check-claims.mjs` 0 new; `npm test` passes in full; the new slides rendered and checked at 1366x768, with no text outside its box.
- Not verified: the live site.
