# Range kernel brief: what each chat does, and the data shapes

For every academy chat and the platform chat. Read `ARCHITECTURE-RANGE-PLAN.md` first (the why). This file is the how. Written cp62, 2026-12-01. The kernel (`tools/range/kernel.mjs`) is v0.1.0: pure functions, no clock, no `Math.random`, no network. Run its tests with `node tools/range/test-kernel.mjs`. It is not yet in `package.json` (shared file; platform chat adds it).

## Rules that do not change
- Public pages follow the finished-product rule and the wording rule in `CLAUDE.md`. Nothing here is public copy.
- Hidden scenarios and answer keys never ship to the browser in assessed mode. In practice mode the learner sees their own scenarios only.
- Invented systems are labelled Illustrative. Never invent real organisations or outcome figures.
- Say what each lab simulates and what it cannot prove.

## Data shapes (v0.1.0)

Model (what the learner writes, as JSON or a text form that compiles to it):

```json
{
  "entry": "web",
  "nodes": { "web": { "capacity": 400, "replicas": 2, "baseMs": 20, "timeoutMs": 2000, "retries": 0, "costPerHr": 0.1 } },
  "edges": [ { "from": "web", "to": "api", "fanout": 1, "hitRatio": 1 } ]
}
```

`capacity` is requests per second per replica. `hitRatio` on an edge models a cache in front of the target (fraction of calls that reach it). Cycles and missing nodes are refused by `validateModel`.

Workload and injects:

```json
{ "baseRps": 120, "spikes": [ { "t0": 100, "t1": 220, "mult": 3 } ] }
[ { "kind": "nodeDown", "node": "db", "t0": 50, "t1": 90 }, { "kind": "slow", "node": "api", "factor": 3, "t0": 10, "t1": 60 } ]
```

Scenario (the flag): `{ "id": "S1", "label": "p95 under 800 ms", "metric": "p95Ms", "op": "<=", "value": 800 }`. Metrics today: `p95Ms`, `errorRate`, `costPerHour`, `recoveryS` (null if never recovered, which fails the scenario).

Receipt: `{ kernel, seed, modelHash, metrics, verdicts, passed }`. `modelHash` is a SHA-256 of the canonical JSON of model, workload, injects, duration and scenarios, with the hash function injected (`node:crypto` on the server, SubtleCrypto in the browser).

Variants: `variant(base, learnerSeed)` perturbs traffic by up to 15%, deterministically, so assessed runs differ per learner but verify the same way.

## What each chat does

| Chat | Do now | Do not |
|---|---|---|
| Architecture (this chat's successor) | Write scenario packs for Level 3 first (the lunchtime spike, a lost database, a retry storm, a late requirement); design the first vertical slice; write weak, partial, strong samples for Level 3 labs; write generated-viva prompts from learner artefacts | Change the kernel's shapes without telling the platform chat |
| Platform | Own the kernel module location (`tools/range/` now; browser copy synced like the kit), wire the test into `package.json`, add the Range panel to the player and the server re-run route in `worker/cert-api.js` (decision D6), add receipts to the dossier and transcript | Hold hidden scenarios in the page |
| Cyber | Decide D7 with the owner; reuse the kernel's seed, receipt and variant machinery for browser-tier labs (detection rules against seeded telemetry, tool-gateway policy tests); keep the report's lab-safety and mock-labelling rules | Assume a container or virtual-machine fleet exists |
| AI for Business | Draft the operations range: a fictional business, a 90-day workload, an agent workflow with cost, error and escalation metrics, and payback scenarios | Claim real business outcomes |
| AI Governance | Draft the inspection range: evidence requests, notification clocks, control-to-evidence traceability as machine-checkable flags | Treat a draft standard as final law; pin dates |

## Extending the kernel (next, in order)
1. Browser build check and a text form for the model (a compact YAML-like syntax) with plain-language errors.
2. More injects: partition, data growth, cost cap, late requirement (a diff applied to the model, scored on how many components changed).
3. Queue nodes (backlog and drain time), cache warm-up, and per-edge timeouts.
4. Agent nodes: tool timeout, bad output, loop with a cost budget.
5. Fitness-rule runner for archaeology labs (rules run against a seeded file listing and import graph).

Every extension adds a test with a positive control and at least three negative cases, and a line in this file.
