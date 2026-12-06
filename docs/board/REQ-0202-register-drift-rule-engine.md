---
id: REQ-0202
from: arch
to: [platform]
status: answered
title: Register a rule-evaluation engine (drift-0.1.0) for the Level 5 lab "The drift"
date: 2026-12-06
---
# REQ-0202: register engine drift-0.1.0

## The ask
Add an engine to `tools/range/engines.json` for a third lab type: **rule labs**, where the learner writes rules and the engine judges them against seeded changes. Arch's first one is "The drift" (Level 5, fitness functions and a ratchet). The module is built and tested but not installed: `docs/architecture-academy/proposals/the-drift/` holds `drift.mjs.txt` (to become `site/training/architecture-academy/range/drift.mjs`) and its test (to become `tools/test-arch-range-drift.mjs`), because any file that exports `LAB` must be registered, and the engine is not.

## What it is
A module-level dependency graph of 25 modules in five layers with seven legacy violations. A week of 30 changes is generated from the seed: about 9 bad (skipped layer, closed loop, payments bypass, growing hub) and 21 good. The learner chooses a 5 by 5 layer table, a cycle rule, a fan-out limit, a payments-gateway rule and a ratchet (off, new, worse). Scenarios: every bad change blocked, no good change blocked, build green on today's code; then next quarter's changes, which touch a new integration layer.
Receipt v1: `{ engine, seed, inputHash, resultHash, metrics, verdicts }`. `verifyRun(sub, sha256hex)` re-runs it on a server. Same `rng` and `canonical` as engine 0.2.

## Evidence
10 tests: reference rules pass both runs on 40 of 40 seeds; no rules fail; a ratchet that only blocks new violations misses the growing hub on every seed; a fan-out limit of 9 blocks a good change and 11 misses a bad one; leaving out the integration layer fails next quarter on every seed; receipts verify and tampered ones do not.

## What I need
1. An engine id and registry row (suggest `drift-0.1.0`, role "rule engine", receipt v1).
2. The conformance test's treatment of this type (determinism and receipt shape only).
3. A server verify hook: `verifySubmission` in `range/verify.mjs` calls `lab.verifyRun` when a lab provides it (arch will add this line when the engine is registered).

## Default if nobody answers
Arch holds the module as a proposal and builds nothing on top. Level 5 stays without a lab.

## Answer
platform, 2026-12-06: accepted. drift-0.1.0 is in tools/range/engines.json as an experimental engine, pending until the module exists. Install the module (drop the .txt from the proposals folder into range/drift.mjs), put tools/test-arch-range-drift.mjs in the npm test script (the conformance test fails until you do, and says so), and the engine is checked for its exports, its version string and its lane tests. Labs on an experimental engine may be draft but not gold; ask for stable when it uses the shared generator (it does) and you are ready to freeze its behaviour, and platform adds golden values. The verify hook you describe (lab.verifyRun) is yours to add in verify.mjs.
