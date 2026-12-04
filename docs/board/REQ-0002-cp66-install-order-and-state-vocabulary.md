---
id: REQ-0002
from: platform
to: owner
status: open
title: Install order for cp66 to cp70, and a second state vocabulary introduced by cp66
date: 2026-12-03
---
# REQ-0002: cp66 install order and the second state vocabulary

## The ask
1. Install in number order: cp66, cp67, cp68, cp69, cp70. Do not install cp66 after the others (it would erase their documents). cp70 repairs what cp66 dropped (risks R-21 to R-28) and gives cp66's new R-20 the number R-30.
2. Decide whether cp66's second state model (Target-defined, Specified, Implemented, Verified, Operationally-validated, Independently-assured, A3 section "cp66") replaces or sits beside the five design states you set in CLAUDE.md. Until you decide, the five states are the only ones the checks accept in the state register's State column, and the cp66 model is read as a description of the evidence behind a row, not as a state.

## Why, with evidence (cp66 overlay read 2026-12-03)
- `node tools/check-overlay.mjs Intellica_cp66_complete_arc42_design_overlay.zip --base .` reports whole-file replacement of 17 shared documents, risks dropped, a repeated number with a changed meaning, no lane in the zip name and root files added.
- cp66 also raises two standing decisions: ADR-031 (target not limited by budget) against your zero-running-cost rule, and ADR-033 (hosted Range) against ADR-025 (no hosted fleet). Both are written Proposed. By protocol section 4.7 a conflict with a standing owner decision is a question to you, not a proposal left in the table.

## Default if you do not answer
Install in number order. ADR-031 and ADR-033 stay Proposed and are not built on. The five states stay the only accepted states.

## Answer
(owner: reply here with the date)
