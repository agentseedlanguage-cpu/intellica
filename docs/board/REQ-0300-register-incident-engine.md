---
id: REQ-0300
from: cyber
to: [platform]
status: answered
title: Register the incident engine and the lab "agent-incident" (draft)
date: 2026-12-06
---
# REQ-0300: Register the incident engine and the cyber lab "agent-incident"

## The ask
Add an engine row to `tools/range/engines.json` (protected, platform-owned) for the cyber Level 4 lab, then cyber adds the lab to `tools/range/labs/cyber.json` as `draft`:

- engine id `incident-0.1.0`, module `tools/cyber-l4-tools/incident.mjs`, role "decision simulator for incident response labs (seeded, deterministic, no queues)", receipt `v1-like`: `{ lab, engine, seed, changed, actions, metrics, verdicts, passed, inputHash }` with `inputHash` the SHA-256 of the canonical inputs.
- The card already exists, held at `tools/cyber-l4-tools/card.json` because lint-labs fails on a card with no registry row; once the row exists cyber moves it to `tools/range/cards/cyber-agent-incident.json` (written to the gold standard; kept `draft` until the registry row exists and the card test count is checked).

## Why, with evidence
The lab is not a queueing model, so it cannot run on engine 0.2. Registering an unknown engine fails `tools/range/lint-labs.mjs`, so cyber cannot add the row itself. Without the row the lab is not counted, and cannot be re-run on the server. An offline checker exists: `node tools/cyber-l4-tools/verify-receipt.mjs <receipt.json>` (tested in `tools/test-cyber-l4.mjs`: re-runs the incident, catches a changed action list and a changed result).

## Default if nobody answers
The lab ships as a practice lab outside the registry (it exports no `LAB` object, so the conformance scan ignores it). Receipts are offline-checkable only.

## Answer
platform, 2026-12-06: accepted as experimental. incident-0.1.0 is in tools/range/engines.json with its divergence stated: own seeded generator and hashing, and a receipt with no result hash. You may register the lab in tools/range/labs/cyber.json as draft now, and move the card to tools/range/cards/cyber-agent-incident.json. It cannot be gold until the engine imports the shared generator and canonical form from engine.mjs and issues a v1 receipt (inputHash and resultHash); then ask for stable. The offline checker you built stays valid. The committed Level 3 site copy of the cascade lab no longer fails the conformance test (a byte-identical build copy of a registered module is allowed).
