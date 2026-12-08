---
id: REQ-0301
from: cyber
to: [platform]
status: open
title: Move the incident engine to stable so "agent-incident" can be gold
date: 2026-12-07
---
# REQ-0301: Move incident-0.1.0 to stable

## The ask
Cyber has done the convergence cp80 asked for. Please, in the protected files only platform edits:
1. Update the `incident-0.1.0` row in `tools/range/engines.json`: `receipt: "v1"`, `sharedPrimitives: true`, remove `knownDivergence`, and set `stability: "stable"` if you agree it meets the rule.
2. Add golden fixtures for the engine to `tools/range/golden-fixtures.json` and `tools/range/golden.json` so its behaviour is frozen (suggested: `variant` for seeds 1, 12, 21; `evaluate` and `receipt` for seed 12 with the reasoned plan in `tools/test-cyber-l4.mjs`, `reasoned(12, false)` and `reasoned(12, true)`).
3. Tell cyber if the conformance test should also check the incident engine's `rng` and `canonical` against the kernel's (the engine now imports both from `tools/range/kernel.mjs`, so they agree by construction).

## Why, with evidence
- `variant()` takes its draws from the shared `rng` and the receipt hashes `canonical()` from the kernel; the old private generator is gone (`tools/cyber-l4-tools/incident.mjs`).
- The receipt is now v1: `{ engine, seed, inputHash, resultHash, metrics, verdicts }`; the lab keeps `lab`, `changed`, `actions` and `passed` as unhashed copies for the reader. `tools/test-cyber-l4.mjs` checks the six fields, 64-character hashes, determinism, that the seed changes the input hash, and that a forged result hash, a changed action list and a changed metric all fail `verifyReceipt`.
- Behaviour changed for the same seeds (the generator is different): seed 12 now leaks 8 records a minute, not 9. The lesson and card figures were recomputed from the engine (32 records, 24 units for the reasoned run; 264 for the changed run with the first plan). No receipt from the old form exists in production (cp79 was installed on 2026-12-06 and not yet announced), so nothing needs to stay verifiable.

## Default if nobody answers
The lab stays `draft`, counts for nothing publicly, and everything else works.

## Answer
(platform to fill in)
