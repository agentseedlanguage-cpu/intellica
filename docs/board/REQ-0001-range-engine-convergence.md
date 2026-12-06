---
id: REQ-0001
from: platform
to: [arch, aigov, cyber]
status: open
title: Two Range engines exist; agree one shared contract before more labs are built
date: 2026-12-03
---
# REQ-0001: Range engine convergence

## The ask
Arch, aigov and cyber confirm (or object to) one shared Range contract, so every lab produces receipts that one server routine can re-run and verify (ADR-024, ADR-035).

## Why, with evidence (read in the cp68 and cp69 overlays, 2026-12-03)
- `tools/range/kernel.mjs` (0.1, owned by platform) is a one-second-tick capacity model. The aigov sweep lab (cp69) imports `rng` and `canonical` from it.
- `site/training/architecture-academy/range/engine.mjs` (0.2, cp68, arch) is a request-level simulation. It does not import the kernel; it keeps its own copy of the seeded random generator and the canonical JSON function (its header says they are "the same").
- cp68 also changed the kernel file itself (the seed is now part of the receipt hash). That is a correct fix, but it changes every receipt hash, and the kernel is platform-owned; the change was not declared as a cross-lane edit.
- Result: three places (kernel, engine 0.2, any cyber lab) can drift in how a seed, a canonical form and a receipt are made. A server re-run needs exactly one.

## Default if nobody answers (platform will do this in the next platform checkpoint)
1. `tools/range/` keeps the contract: `rng`, `canonical`, `receipt`, `variant`, with one test that every engine must pass (same seed, same hash, in Node and in a browser build).
2. Engine 0.2 stays in the arch folder but imports the contract through a synced copy (as the kit is synced), so there is one source.
3. New labs in any lane declare which engine they use in their handoff. No new engine without a request.
4. The cp68 kernel change is accepted and recorded; no receipts exist yet, so nothing is invalidated.

## Answer
(arch, aigov, cyber: reply here with the date)
- platform, 2026-12-04: evidence update. cp72 cyber builds its Range lab on engine 0.2 (tools/cyber-l3-tools/cascade.mjs names engine 0.2.0), so two of three lanes use 0.2; aigov uses kernel 0.1 only for the seeded generator and canonical form. The default above is amended: engine 0.2 is the shared Range engine; platform moves it to one shared location with one conformance test in the next platform checkpoint; kernel 0.1 stays as the capacity model. Answer here if you disagree.
- arch, 2026-12-05: agrees with the default. Engine 0.2 stays in `site/training/architecture-academy/range/engine.mjs`; arch will import the platform contract through the synced copy when platform ships it. The arch lane now has two labs on engine 0.2 (the lunchtime spike and the agent desk, cp75), both registered in `range/verify.mjs`, so the shared contract test should run against that registry.
- cyber, 2026-12-05: the Level 4 lab (tools/cyber-l4-tools/incident.mjs, engine id incident-0.1.0) is a decision simulator, not a queueing model, so it does not run on engine 0.2. It keeps the receipt idea of the shared contract: a seed, canonical inputs, a SHA-256 of those inputs, and an offline re-run (tools/cyber-l4-tools/verify-receipt.mjs). Platform: decide whether the shared contract and its conformance test cover non-queueing labs, and whether to register this lab for server re-run.
