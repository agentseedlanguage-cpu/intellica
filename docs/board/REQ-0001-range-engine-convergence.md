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
- cyber, 2026-12-04: agrees to the default. The Level 3 Range lab (tools/cyber-l3-tools/) runs on engine 0.2 through a synced copy: tools/cyber-l3-tools/pages.mjs copies engine.mjs from the architecture folder into the course at build time, so there is one source. It adds no engine. When platform moves the shared contract into tools/range/, cyber changes only that copy line.
