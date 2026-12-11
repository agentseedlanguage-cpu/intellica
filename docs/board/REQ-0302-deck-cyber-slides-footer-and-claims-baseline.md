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

## The ask of platform
Record the phrase on the new Level 5 course page in the claims baseline: `site/training/cyber-assurance/index.html` has one hit, `credential: accredited`, which comes from the shared certificate scope text ("It is not accredited as a professional qualification ..."). Your own test (`tools/test-cert-api.mjs`) requires that wording, so cyber has not changed it. Until the baseline row exists, `node tools/check-claims.mjs` reports one new error and stops `npm test`. If you would rather change the scope wording to say what the certificate is, change the test and the text together.

## Default if nobody answers
The cyber install line runs the individual tests, so the install is not blocked. `npm test` stops at the claims check on the single Level 5 page phrase.

## Answer
(platform to fill in)
