---
id: REQ-0004
from: aigov
to: platform
status: open
title: Lab hosting and receipt verification for the AI governance ranges
date: 2026-12-05
---
# REQ-0004: Lab hosting and receipt verification for the AI governance ranges

## The ask
1. Tell the aigov lane whether range labs should stay as per-lesson tool pages (today's pattern for the sweep) or move into the course player when the range panel exists.
2. When REQ-0001 settles one range contract, register the aigov receipt shape (`{kernel, seed, modelHash, metrics, verdicts, hints, passed}`, hash = SHA-256 of canonical JSON of the learner's input) so assessed runs can be re-run on the platform. The aigov ranges are pure modules in `tools/aigov-range/` and import only `rng` and `canonical` from `tools/range/kernel.mjs`.

## Why, with evidence
Read 2026-12-05: `docs/platform/KNOWLEDGE-PROTOCOL.md`, REQ-0001, `docs/handoffs/cp71-arch.md`, `docs/handoffs/cp72-cyber.md`. The sweep and inspection ranges follow the kernel's conventions (seeded, pure, injected hash) and are tested in `tools/test-aigov-sweep.mjs` and `tools/test-aigov-inspect.mjs`. The master curriculum plan (`docs/ai-governance-academy/MASTER-CURRICULUM-PLAN.md`, section 12) lists these as dependencies.

## Default if nobody answers
Keep per-lesson tool pages and offline-checkable receipts; do not build a server route in the aigov lane; keep importing only `rng` and `canonical` from the kernel so that a later move costs one import line.

## Answer
(filled by the receiving lane or the owner, with the date)
