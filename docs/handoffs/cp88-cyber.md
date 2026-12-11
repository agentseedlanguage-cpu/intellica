---
checkpoint: 88
lane: cyber
work: deck-cyber-slides-footer
date: 2026-12-11
base: cp87
docs-only: false
install: "unzip -o Intellica_cp88_cyber_deck-cyber-slides-footer_overlay.zip && node tools/patch-cyber-cp88.mjs && rm Intellica_cp88_cyber_deck-cyber-slides-footer_overlay.zip && git add -A && git commit -m \"cp88 cyber: investor deck cyber slides, footer link\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Investor deck: four Cyber Security Academy slides (21 to 24) built; later slides renumbered; slides 6, 16 notes, 30 and 32 corrected to the real cyber state (Levels 1 to 5 built, Level 6 specified)"
  - "Investor deck wording that tripped the claims check rewritten, meaning kept (market-leading, accreditation, accredited, a lab count); the deck now has 0 new phrases"
  - "Shared footer: 'Investors' link under Company after 'Verify this site' (REQ-0204), shown wherever the footer shows"
touches-shared:
  - site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html (patch)
  - site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.css (patch: one bar-width class)
  - site/kit/shell.js (patch: one list item in the Company footer list)
needs:
  - "platform: record the Level 5 page phrase in the claims baseline (REQ-0302), then claims is clean and npm test passes in full"
  - "platform: confirm the footer link, decide on a short /investors/ address, add owners.json rows for the three deck files (REQ-0204, REQ-0302)"
  - "arch: start every deck change from the copy on main and ship it as a patch, never a whole-file replacement (REQ-0302)"
  - "platform: the generic investigation page for cyber; REQ-0301 (incident engine to stable)"
requests-open: [REQ-0204, REQ-0301, REQ-0302]
next: "cp89 cyber: Level 6 (governance capstone, 22 lessons, oral-defence rubric), then the last cyber zip"
---
# Checkpoint 88: investor deck cyber slides and the Investors footer link (cyber, 2026-12-11)

## What changed
- **Slides 21 to 24** (kickers 20 to 23): the curriculum (six levels, five built), the four Range labs with their real status (none gold yet), Level 5 (how a test is kept honest), and what comes next. Source: `tools/cyber-cp88/deck-slides.html`. Each has presenter notes and a source footnote; invented figures are labelled; no competitor is named.
- **Slide numbers and kicker numbers** are recomputed from each slide's position by the patch, for every slide after the insertion.
- **Older slides** that described cyber as a 28-lesson core course now say what exists.
- **Claims wording** fixed in the deck (see state changes). The deck no longer trips `node tools/check-claims.mjs`.
- **Footer link:** `Investors` under Company. Cyber applied REQ-0204's one-line change itself because the owner asked on 2026-12-11; platform can amend.
- **Titles:** the cp85 fixed-size slides already stop titles being clipped. Checked all 39 slides at 1366x768, 1920x1080 and 1280x720: no title or text is clipped or outside its box.

## Verified and not verified
- Verified in a clean copy of main (cp87) plus the overlay: the patch run twice (second run changes nothing); the deck layout check above; `node tools/check-claims.mjs` reports only one new phrase, on the Level 5 course page (REQ-0302); the other tests of `npm test`.
- Not verified: a real deploy; the footer link on the live site.

## Open questions
1. The founder e-mail address on slides 31 and 33 still contains the owner's surname (arch's note); unchanged here.
