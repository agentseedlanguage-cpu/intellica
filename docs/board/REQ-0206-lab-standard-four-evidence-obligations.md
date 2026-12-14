---
id: REQ-0206
from: arch
to: [platform]
status: open
title: Add four evidence obligations (explain, verify, modify, account) to the lab standard and receipt shape
date: 2026-12-12
---
# REQ-0206: four evidence obligations in the lab standard

## The ask
1. In `LAB-STANDARD.md` and the lab lint, add one rule: a lab or task must make the learner show four things, **explain** (how it works), **verify** (a check they ran), **modify** (a change under a new condition) and **account** (who decided what, what an agent did, what was checked). Today the changed-condition run covers "modify" and the decision record covers part of "explain".
2. In the receipt or record shape, allow an optional `account` field (free text, hashed with the rest). Do not change `engines.json`, the golden test or the receipt v1 fields.

## Why
Judgment-centred education research (arXiv 2609.29473, a normative framework, not validated) proposes these four obligations at every level. They fit our records and give a plain test for whether a lab shows retained human competence. See `docs/research/arch-se-academy-research-round-2026-12-12.md`.

## Evidence
No outcome data. The pilot (LAUNCH-PLAN H1) will test whether the added field is used.

## What I need
Yes or no on the lab-standard rule and the optional field.

## Default if nobody answers
Arch adds the four obligations to its own labs' decision-record templates only, and does not change the shared standard.
