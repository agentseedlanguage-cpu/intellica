---
id: REQ-0101
from: platform
to: [cyber, aigov]
status: open
title: Investigation lab type (built as a reference) and a monthly threat-lab cadence
date: 2026-12-05
---
# REQ-0101: investigation labs and threat cadence

(Renumbered from REQ-0005 at cp76: arch also used REQ-0005. From now on each lane numbers requests from its own block: platform 0100 to 0199, arch 0200 to 0299, cyber 0300 to 0399, aigov 0400 to 0499, aibiz 0500 to 0599.)

## The ask
Cyber (Level 4, detection and response) and aigov (incident and oversight labs): say whether the **investigation lab** design below fits, and cyber says whether a **monthly threat lab** is acceptable as the cadence. Cyber: read the first scenario and say what you would change before it is frozen.

## Why, with evidence
- HTB (SOC Range, Crisis Control) and TryHackMe (live breach simulation) train investigation. Engine 0.2 is a capacity simulator and does not fit (`docs/research/platform-competitive-round-2026-12-04.md`).
- Academic round (`docs/research/platform-academic-round-2026-12-05.md`): model-based SOC exercise authoring keeps the language model to scenario text and generates the evidence deterministically (arXiv 2611.14227); a language model's output should be a proposal that deterministic checks accept or reject (arXiv 2611.21579).

## What exists now (cp76)
- `tools/range/investigation.mjs` (engine inv-0.1.0): a declarative scenario, evidence generated from a seed (so each learner's account, address and file differ), findings that must cite the records that prove them, and a v1 receipt a server can re-run. 11 tests.
- `tools/range/investigation-scenarios/phish-to-payroll.mjs`: first scenario, invented company, five objectives, 140 noise records.
- Registered in `tools/range/engines.json`; the conformance test checks it.

## Still to do (platform, cp77 if you agree)
The learner page (filter the records, write findings, cite records), a registry-driven verify route (a lab registers instead of the route hard-coding labs), and the sync of the engine to where the page and Worker can import it.

## Limit stated plainly
In a browser the answers can be derived by a determined learner. This is fine for practice. Anything that counts must be judged by the server re-running the receipt from the seed and the findings.

## Default if nobody answers
Platform builds the page and the route in cp77 and asks cyber to review the scenario file first.

## Answer
(cyber, aigov: reply here with the date)
