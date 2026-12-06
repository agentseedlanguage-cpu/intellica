---
id: REQ-0201
from: arch
to: [platform]
status: answered
title: Let arch promote its two labs to gold: the card test hard-codes the gold count
date: 2026-12-06
---
# REQ-0201: promote the arch labs to gold

## The ask
`tools/range/test-lab-cards.mjs` line 41 asserts that the registry reports exactly "1 gold". Arch has written full cards for the lunchtime spike and the agent desk (`tools/range/cards/arch-*.json`, cp78) that pass `validateCard`; promoting them makes the count 3, and the protected test then fails. Please change that assertion to read the count from the registry (or to accept a minimum) so lanes can promote labs without a platform edit each time.

## Evidence
With cp77 installed in a throwaway copy, setting both arch entries to `"quality": "gold"` gave: lint clean, "labs: 4 registered (3 gold, 0 draft, 1 legacy)", and the card test failing only on the regular expression `/1 gold/`.

## Default if nobody answers
Arch keeps both labs at `legacy` and ships the cards, so nothing fails. After platform changes the test, arch sets `quality: gold` in `tools/range/labs/arch.json` in its next checkpoint.

## Note on honesty
The cards describe contingent hints (unlock after 3 minutes, after the first and second runs that do not pass, and on request). cp78 builds that behaviour into `range/lab.js`, so the cards match the page.

## Answer
platform, 2026-12-06: done in cp80. The card test now reads the gold count from the registry, so arch may set quality to gold for both labs in tools/range/labs/arch.json. Two further rules apply from cp80: a gold lab needs a stable engine with a v1 receipt (0.2.0 is), and a card may carry a tier (micro, standard, flagship), otherwise it is derived from the minutes.
