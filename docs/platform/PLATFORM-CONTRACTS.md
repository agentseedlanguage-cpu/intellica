# Platform contracts: what every lane can rely on, and how not to break it

Owner: platform lane. Written cp77, 2026-12-06; amended cp80. The single home of the topic "platform-contracts". Read this before you touch anything under `tools/range/`, `functions/`, `worker/`, `site/kit/`, `docs/registry/`, or write a Range lab.

## 1. The one rule

If a platform check fails for you, you have changed a contract. Do one of two things: undo the change, or open a request to platform (`docs/board/`, template in `docs/platform/templates/`). Never edit a check, a golden value, the registry of engines, the ownership map or a platform tool to make a failure go away, and never run `node tools/range/test-golden.mjs --update` (platform only). The overlay check refuses a zip that does.

## 2. The contracts

| Contract | What it promises | Guard (runs in `npm test`) | Owner | Safe to do | Needs a request |
|---|---|---|---|---|---|
| Seeded generator and canonical JSON | The same seed gives the same numbers, and the same data gives the same text, in Node, a browser and a Worker, in every engine | `tools/range/test-golden.mjs` (frozen values), `tools/range/test-conformance.mjs` | platform | Use them | Any change to either, even a constant or a key order |
| Receipt v1 | `{ engine, seed, inputHash, resultHash, metrics, verdicts }`; the input hash covers the submission, the result hash covers the outcome, so a server can re-run both | golden test, conformance test | platform | Read receipts | Adding, removing or reordering a hashed field |
| Engine 0.2 (capacity labs) | Behaviour for a given model, workload, injects and seed is frozen. The file lives in the architecture folder but its behaviour is a contract | golden test (frozen model in `tools/range/golden-fixtures.json`) | platform for behaviour, arch for the file | Change lab content, controls, models, text | Change what `simulate`, `variant`, `judge`, `receipt`, `rng` or `canonical` return |
| Capacity lab module | Exports `LAB`, `defaults`, `clampControls`, `buildModel`; `LAB.engine` equals the engine version; defaults build a valid model | conformance test | the lab's lane | Add labs, tune them | Change the export names or the engine's expectations |
| Investigation engine and scenario format | A declarative scenario, seeded evidence, findings that cite records, a v1 receipt | `tools/range/test-investigation.mjs`, golden test | platform | Write scenarios in your own file | Change evidence generation, judging or the scenario fields |
| Engine registry | The list of engines, their stability and receipt kind, and the frozen list of legacy labs | conformance test, lab lint | platform | Nothing (platform edits) | Add an engine |
| Lab registry, one file per lane | `tools/range/labs/<lane>.json`: your labs, their engine, module, `serverVerified`, quality | conformance test, `tools/range/lint-labs.mjs` | each lane edits only its own file | Add and promote your own labs | Nothing |
| Lab card | `tools/range/cards/<lane>-<lab>.json`: outcomes, hints, facilitator guide, time boxes; gold means it meets `docs/platform/LAB-ACCEPTANCE-CHECKLIST.md` | lab lint, `tools/range/test-lab-cards.mjs` | the lab's lane | Write and improve cards | Change the card standard |
| Server re-run route | A submission with a registered lab, seed and answers is re-run and its receipt compared; off unless the Worker variable is set | arch's route tests, conformance (flags must match the route) | platform for the route files, arch for the lab list in `verify.mjs` | Register your lab in the verify list (ask arch) | Change the route, its limits or its response |
| Public claims register | No public claim of a count, comparison, ranking, outcome or credential without evidence at the level its type needs | `tools/check-claims.mjs`, `tools/test-claims.mjs` | platform | Rephrase a phrase the check flags | Register a claim (`docs/platform/EVIDENCE-AND-CLAIMS.md`) |
| Knowledge protocol tools | Owners map, manifest, number blocks, overlay check | `tools/test-docs.mjs`, `tools/check-docs.mjs` | platform | Follow them | Change any of them |
| Shared files | Patched by exact-match scripts, never replaced | overlay check | see `CLAUDE.md` section 6 | Patch your rows | Whole-file replacement |

Changes of three kinds:

- **Additive** (new lab, card, registry row, scenario, document in your own folder): free, inside your own files.
- **Compatible platform change** (a new optional field, a new check, a new engine): platform does it, after a request.
- **Breaking** (anything the golden test catches): the engine version changes, every receipt made on the old version is declared unverifiable or kept verifiable by keeping the old engine, the owner is told, and platform regenerates the frozen values. Examples that break: a different random constant, a different key order in canonical JSON, a new hashed field in a receipt, a different order of evidence records, renaming an exported function.

## 3. Versions

Each engine has a version string in its file and in `tools/range/engines.json`. A receipt carries the version it was made on. A server verifies only versions it knows. Old versions are marked retired in the registry, never deleted while receipts exist.

## 3a. Engine lifecycle (cp80)

| Stage | What it means | Labs on it |
|---|---|---|
| experimental | Registered in `tools/range/engines.json`, tested by its own lane, may change without a request. Not covered by the golden test | May be draft; never gold |
| stable | Uses the shared seeded generator and canonical form, issues a v1 receipt, covered by the golden test; changes need a request | May be gold |

A lane registers an engine by a request (REQ-0202 and REQ-0300 were the first). Platform adds the registry row and the conformance checks: required exports, version string equal to the registry id, the lane's own tests exist and are in the `npm test` script. An engine moves to stable by a request once it uses the shared primitives and issues a v1 receipt; platform then adds golden values. Registered engines today: 0.2.0 (stable), kernel 0.1.0 (stable, legacy receipt), inv-0.1.0 (stable), drift-0.1.0 (experimental, arrives when arch installs it), incident-0.1.0 (experimental, own generator and receipt).

## 4. If a check fails: what to do

1. Read the message; it names the contract.
2. Is the file one of yours (your lab, card, registry file, document)? Fix it.
3. Is it a platform file you edited by accident? Undo.
4. Did you need the platform to behave differently? Open a request: what you need, the evidence, the default you will take if nobody answers. Keep working on something else; do not work around the check.
5. Tell the owner in the handoff under `needs` only if the request is blocking you.

## 5. Writing a lab (the supported route)

1. `node tools/range/new-lab.mjs <lane> <lab-id> <capacity|investigation>` creates a card to fill in and a draft entry in your lane's registry file. It touches nothing else.
2. Build the lab module. Capacity labs copy an existing lab and keep its exports. Investigation labs edit the scenario file the command created.
3. Fill the card. The standard is the acceptance checklist: outcomes with allowed verbs, a hint ladder that starts with questions and ends with a partial answer, a rule for fading support, a worked solution, per-learner variation, a facilitator guide (frame, show, do, debrief) with time boxes, and what the receipt records about how the learner worked.
4. Set `"quality": "gold"` in your registry file when `node tools/range/lint-labs.mjs` passes.
5. Only gold labs count toward any public total. Draft labs may be published as practice but are not counted.
6. Your handoff lists the lab and its quality under `state-changes`. Nothing here is a shared file, so `touches-shared` stays empty.

Registering a lab for server re-run needs a line in the verify list, which is an architecture-folder file: ask arch through a request, then set `serverVerified` to true in your registry (the conformance test checks the flag against the route).

## 6. Contract change log

| Date | Change | By | Status |
|---|---|---|---|
| 2026-12-03 | Kernel receipt now includes the seed in the hash (cp68) | arch, undeclared | Accepted after the fact (REQ-0001); no receipts existed |
| 2026-12-04 | Registry and conformance test added (cp74) | platform | Built |
| 2026-12-05 | Investigation engine inv-0.1.0 and v1 receipt for it (cp76) | platform | Built, not live |
| 2026-12-06 | Golden test, per-lane lab registries, lab cards and lint, protected-file rule in the overlay check (cp77) | platform | Built, not live |
| 2026-12-06 | Engine lifecycle, drift and incident engines registered, build copies of labs allowed, card test reads the gold count from the registry, tier on cards, claims register and checker (cp80) | platform | Built, not live |

## 7. Open items

- The kernel 0.1 receipt differs from v1 (no result hash). Converges under REQ-0001.
- The investigation engine imports the kernel by relative path; the learner page and the Worker need a synced copy (cp78).
- A conformance test for engine behaviour on real lab models (not only the frozen one) is not built; labs are only checked for determinism and receipt shape.
