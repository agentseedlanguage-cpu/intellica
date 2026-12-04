# Range and lab platform specification

## 1. Objective

Unified, safe, realistic and scalable practical learning across all academies. Support instant low-cost simulations and high-fidelity hosted environments without forcing every exercise into one simulator.

## 2. Execution modes

| Mode | Use | Evidence/trust |
|---|---|---|
| Deterministic simulator | Architecture, policy, governance and business models | Server re-run of versioned deterministic inputs; declare abstraction. |
| Browser WASM | Tools, small machines, protocols, offline practice | Client is untrusted; evidence may need server challenge or defence. |
| Signed local runner | Local containers/VMs/network/toolchains | Signed client, scoped token, sandbox policy, signed result bundle. |
| Hosted ephemeral microVM | Real OS, exploit/defence, forensics, cloud and agent tasks | Server-controlled isolation, attestation, event capture and teardown. |
| Hosted multi-host | Enterprise identity, directory, cloud, Kubernetes, CI/CD and multi-tier | Isolated network, deny-by-default egress, signed environment manifest. |
| Cohort/live-fire | Team red/blue, instructor-led events, tournaments | Scheduled isolation, facilitator controls, role assignment, emergency stop, after-action report. |
| Enterprise private | Customer-specific workforce scenarios | Tenant policy, private assets/data, regional placement and contractual controls. |

## 3. Lifecycle

`defined → reviewed → published → assigned → authorised → provisioning → ready → active → submitted → verifying → completed`; terminal/error states: cancelled, expired, failed, terminated, quarantined. Transitions are authorised, idempotent and audited. Leases expire; reconciler cleans orphan sessions.

## 4. Evidence envelope

Minimum: schemaVersion, evidenceId, attemptId, learnerSubject, tenantId, sessionId; challengeId/version, scenarioId/version, seed; executionMode, region, runtime/kernel version, imageDigest, artifactManifestDigest; policyVersion, token ID (never secret token), start/end/expiry; input/output/event digests, artifact references; verifier ID/version/method, verdicts, limitations, fidelity; signature/proof and issuer key ID. Seed is cryptographically bound. Hash alone does not prove execution; attestation/verifier trust is separately stated. Browser evidence cannot become server evidence merely by signing a client claim.

## 5. Isolation and safety

Separate control and guest networks; hardened microVM/equivalent; ephemeral credentials/writable overlay and immutable base; no host metadata/orchestration/other tenant/production/credential access; deny-by-default egress via broker; CPU/memory/disk/process/packet/time/bandwidth quotas; image scanning/SBOM/signature/licence/provenance; reset/secure teardown/orphan cleanup; session/tenant/pool/global emergency stop; synthetic data; abuse monitoring, rate limits and identity checks.

## 6. Authoring gate

Challenge package includes brief, outcomes, scope, setup, environment, solution, acceptance checks, positive control, three negative/adversarial tests where applicable, benign control, hints, rubric, model solution, source/licence, safety review, accessibility alternative, resource estimate, reset/teardown tests, version history and fidelity statement. Technical and independent review required.

## 7. Range families

Architecture performance/resilience; distributed systems; cloud/platform; application/network/identity/endpoint security; detection, incident response, forensics, threat hunting, red/blue/purple; software supply chain; AI/agent security; AI governance/control inspection; business automation/analytics; operational resilience; enterprise tabletop/board exercises.

## 8. Competitive target

Support multi-step missions, realistic networks, multiple OS/architectures, enterprise identity/cloud, defensive investigations, teams, adaptive difficulty, guided/unguided modes, personal progress, practical certification, skill mapping, author ecosystem, seasons, competitions and private enterprise ranges. Compare against dated competitor evidence and measured outcomes.
