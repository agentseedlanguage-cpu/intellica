# Range lab guide: how to build a lab on the engine

For every chat that writes a Range lab (arch, cyber browser tier, aibiz, aigov). Written for cp68, 2026-12-03; updated cp71, 2026-12-04. The first lab, "The lunchtime spike" (Level 3), is the worked example: read `site/training/architecture-academy/range/lunchtime-spike.mjs`, `range/lab.js` and `tools/test-arch-range.mjs` side by side with this file.

## What exists

| Piece | File | Role |
|---|---|---|
| Engine 0.2 | `site/training/architecture-academy/range/engine.mjs` | Seeded request-level simulation of a service network: Poisson arrivals with spikes, request slots per tier, waiting lines, time-outs, retries with growing delay, circuit breaker, dropping abandoned requests, stale-data fallback, shed requests. Also `judge`, `variant`, `receipt`, `validateModel`. Pure: no clock, no `Math.random`, no network. Runs in the browser, in Node and on a server. |
| Kernel 0.1 | `tools/range/kernel.mjs` | The older one-second-tick capacity model, kept for the AI Governance inspector and other fluid-model uses. Same `rng` and `canonical`. cp68 puts the seed into its receipt hash (it was missing). |
| Lab definition | `range/lunchtime-spike.mjs` | Data only: workload, changed condition, scenarios, the controls a learner may change, and `buildModel(controls)`. |
| Page | `tools/build-arch-range.mjs` | Generates the lab page; `lab.js` builds the controls, runs the engine and paints results; `record.js` keeps the decision record in the browser. |
| Web Worker runner | `range/runner.worker.js` | Runs each simulation off the page's main thread; `lab.js` falls back to running the engine on the page if a Worker cannot start. |
| Verifier | `range/verify.mjs` | Pure: re-runs a submission from its control settings and seed (the lab file, not the learner, supplies model structure, workload, changed condition and scenarios) and compares the hashes. Used by the server route, the offline checker and the tests. |
| Server route | `worker/range-api.js`, `functions/api/range/[[route]].js` | `GET /api/range/status`, `POST /api/range/verify`. Stateless; no database, no secrets. Off unless `RANGE_VERIFY=1` (see Server re-run). |
| Offline reviewer check | `tools/arch-academy/verify-range-receipts.mjs` | `node tools/arch-academy/verify-range-receipts.mjs <downloaded receipts file>`: exit 0 only if every run re-runs to the same hashes. Works today on any machine. |
| Tests | `tools/test-arch-range.mjs`, `tools/test-arch-range-api.mjs`, `tools/test-arch-range-l4.mjs` | In `npm test`. |

## Adding a lab on this engine (about a day of work)

1. Write `<lab-id>.mjs` beside `lunchtime-spike.mjs`: `workload`, one or more changed conditions (`injects`: `nodeDown` or `slow`), `scenarios` (metrics today: `p95Ms`, `errorRate`, `costPerHour`, `wastedWorkPct`, `degradedPct`, `peakQueue`), `controls` with ranges, and `buildModel`. Every slider state must give a valid model (the tests clamp and validate).
2. Calibrate by running it: the default design must fail, the obvious fix must fail a second way (a cost limit or a changed condition), and a design with the right reasoning must pass on at least ten seeds with margin. Record these as tests: one positive control and at least three negative cases.
3. Add a `SPECS` entry in `build-arch-range.mjs` (level, lead, brief, record prompt, rubric, samples, limits text; the page, the hub and the verify registry in `range/verify.mjs` pick it up) and add the page to the academy nav.
4. Write the brief as Illustrative, the decision-record prompts, the four-criterion rubric and weak, partial and strong samples. Say what the lab cannot prove.
5. Export `RUN`, `BASE_TITLE`, `HINTS`, `fmt` and `show` from the lab file (`lab.js` reads them), register it in `range/verify.mjs`, write a test file like `tools/test-arch-range-l4.mjs`, fill the handoff front matter, and ship one zip. Standard: `LAB-STANDARD.md`.

## Extending the engine (platform lane)

Order of value: (1) a text form of the model with plain-language errors; (2) queue and batch nodes (backlog and drain time); (3) a data-partition inject and a late-requirement inject scored as a diff; (4) agent nodes (tool time-out, bad output, loop with a cost budget) for Level 4; (5) fitness-rule runner for archaeology labs. Every extension adds a positive control, three negative cases and a line here. Changing a result changes `ENGINE_VERSION`, because receipts record it.

## Server re-run (built, switched off by default)

A receipt holds `inputHash` (model, workload, injects, seed, scenarios, engine version) and `resultHash` (metrics and per-tier numbers). The server route rebuilds the model from the learner's control settings and seed, re-runs `engine.mjs` and compares both hashes. A browser run (in the Worker) and a Node re-run were checked to give identical hashes.

**Decision D17 (owner approved the route on 2026-12-04; the switch is an operations choice):** one lab run costs about a third of a second of processor time (346 ms measured in Node). The free Cloudflare Workers and Pages Functions plan allows about 10 ms per request, so on the free plan the route would be killed by the platform. It therefore answers 503 "not switched on" until the environment variable `RANGE_VERIFY` is set to `1` on a plan whose per-request processor limit allows a run (the paid Workers plan allows much more). The lab page shows its "Check my results on the server" button only when `GET /api/range/status` says it is on. Until then, the offline checker is the way to verify a receipt. Options if the free plan must be kept: make a lab cheaper (shorter run, fewer requests) and recalibrate, or run verification in a scheduled job rather than a request.

Not built: a signed verification token, hidden scenarios held only on the server, and storing verified receipts against an account. Those wait for accounts (deferred by the owner) and for the certificate trust correction (zip D3).

## Rules that do not change

Public wording follows the finished-product rule: no "planned" or "coming" text. Invented systems are Illustrative. A pass is evidence of reasoning in a model, never proof about a production system. Hidden scenarios must stay server-side once there is a server; today every scenario is visible and the per-learner seed variant is what stops copying.

## Labs built (cp75)

| Lab | Level | Data | Core decisions | Calibration facts |
|---|---|---|---|---|
| The lunchtime spike | 3 | `range/lunchtime-spike.mjs` | Capacity, cache, time-outs, retries, breaker, stale-data fallback | Default fails; more servers alone fail; reasoned design passes both runs |
| The agent desk | 4 | `range/agent-desk.mjs` | Human-review share (policy floor 5%), reviewers, model capacity, answer cache, agent wait, retries, breaker, template fallback | Default fails (reviewers saturated); 30% to humans fails; money alone fails (cost 6.00 limit); no fallback fails the slow provider; retries without a breaker make it worse; reference design passes 100 of 100 random seeds in both runs at cost 5.35 |

The agent desk's wait control (`modelTimeoutMs`) applies to every call the agent makes, so a short wait also times out slow reviewers. That is deliberate: it is the interaction between a model time-out and a human queue that the lab teaches.
