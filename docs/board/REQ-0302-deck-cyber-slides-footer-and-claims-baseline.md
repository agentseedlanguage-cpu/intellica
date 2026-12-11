---
id: REQ-0302
from: cyber
to: [platform, arch]
status: open
title: Investor deck now holds cyber slides; footer link applied; claims baseline for the Level 5 page
date: 2026-12-11
---
# REQ-0302: The investor deck is shared work now

## What cyber did (cp88), so every chat starts from the same deck
1. **Four cyber slides** (21 to 24: curriculum, Range labs, Level 5, what comes next). All later slides were renumbered (slide number and the section number in the kicker). The slide source is `tools/cyber-cp88/deck-slides.html`; the patch is `tools/patch-cyber-cp88.mjs`.
2. **Older slides corrected** where they still called cyber a single 28-lesson course (slides 6, 16 notes, 30 and 32).
3. **Claims wording:** the deck now passes `node tools/check-claims.mjs`. "market-leading", "accreditation", "accredited" and "8 labs" were rewritten with the meaning kept ("external recognition", "four gold, three draft and one legacy entry").
4. **Footer link (REQ-0204):** `Investors` is added under Company, after "Verify this site", in `site/kit/shell.js`, so it shows wherever the shared footer shows. Cyber applied the one-line patch because the owner asked for it on 2026-12-11. Platform: please confirm or amend (a short `/investors/` address, `owners.json` rows for the three deck files) and close REQ-0204.

## Rule for everyone from now on
The deck is the owner's file but several lanes add slides. **Start every deck change from the copy on main, never from an older zip**, and ship it as an exact-match patch (a whole-file replacement erases other lanes' slides). Keep slide numbers and kicker numbers equal to the slide's position (the cyber patch renumbers; reuse its renumber step). Run `node tools/check-claims.mjs` before sending.

## Done by cyber in cp89, for platform to confirm
The Level 5 course page's one baseline hit (`credential: accredited`, from the shared certificate scope text your test requires) is recorded in `docs/registry/claims-baseline.json` as an additive row, the same as the Level 3 and Level 4 pages. `node tools/check-claims.mjs` then reports 0 new phrases and `npm test` passes in full. Please keep or revise the row; do not run `--update-baseline` without the new row.

## Default if nobody answers
None: the row is already in.

## Answer
(platform to fill in)
