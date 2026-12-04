# 6. Runtime view

## 6.1 Learner discovery and pathway

```mermaid
sequenceDiagram
 actor Learner
 participant Portal
 participant Identity
 participant Curriculum
 participant Diagnostic
 participant Planner
 Learner->>Portal: Choose role goal
 Portal->>Identity: Authenticate or browse public
 Portal->>Curriculum: Fetch outcomes and pathways
 Learner->>Diagnostic: Complete diagnostic tasks
 Diagnostic->>Planner: Evidence, confidence and recency
 Planner->>Curriculum: Resolve prerequisites and alternatives
 Planner-->>Portal: Explainable personalised plan
 Portal-->>Learner: Gaps, activities, workload and outcomes
```

The plan explains recommendations, distinguishes measured evidence from inference, permits learner override and avoids opaque high-stakes profiling. Prior learning requires reviewed evidence, not self-assertion alone.

## 6.2 Study and retention

The learner loads a versioned package; progress events are recorded; formative retrieval gives feedback; a scheduler selects later review based on performance, importance, recency and preference. Related scenarios are interleaved where useful. Measure delayed retention and transfer, not only completion. AI assistance is labelled and can be disabled for unaided practice.

## 6.3 Range session

```mermaid
sequenceDiagram
 actor Learner
 participant Portal
 participant API as Range API
 participant Policy
 participant Scheduler
 participant Runtime
 participant Evidence
 participant Verifier
 Learner->>Portal: Start challenge version
 Portal->>API: Request session
 API->>Policy: Check identity, scope, risk, entitlement and quota
 Policy-->>API: Signed execution policy
 API->>Scheduler: Select region and substrate
 Scheduler->>Runtime: Provision isolated environment
 Runtime-->>API: Session attestation
 API-->>Portal: Short-lived session token
 Learner->>Runtime: Perform task
 Runtime->>Evidence: Signed events and artifact digests
 Learner->>API: Submit
 API->>Verifier: Verify manifest, events, seed and outputs
 Verifier-->>Evidence: Signed result and limitations
 Evidence-->>Portal: Dossier reference
 API->>Runtime: Terminate and erase ephemeral state
```

The browser is not trusted to attest server execution. Tokens are short-lived and bound to learner, session, challenge, version, expiry and policy. Cleanup is verified; orphaned resources are reconciled.

## 6.4 Payment and entitlement

Buyer selects an authoritative offer; order stores immutable amount/currency/product snapshot and idempotency key. Card payments require authenticated provider webhook and reconciliation. Bank deposits require human confirmation against authoritative bank evidence. AI extracts fields and flags discrepancies only. State transitions include created, pending, evidence submitted, review required, confirmed, rejected, refunded, disputed, expired and reversed, with actor/time/reason. Entitlement is derived separately from confirmed payment, subscription, scholarship or enterprise grant. Review state never releases paid access. Previously decrypted content cannot be recalled and is a documented residual risk.

## 6.5 Assessment and credential

Published blueprint selects versioned tasks; identity and accommodations are verified; attempt binds versions and evidence; machine checks return bounded facts; human assessors judge professional reasoning. High-stakes work is moderated/double-marked as required. Appeals are available. Credential issuance requires rules, prerequisites, identity, evidence, assessor authority and quality gates. Status and revocation are verifiable; learner exports portable records.

## 6.6 Community moderation

Posts, challenges and events pass policy triage. Automated classification can assist but policy-governed moderators decide sanctions. Challenge publication requires technical, licence, safety and accessibility review. Appeals are independent from original moderation. Reputation never substitutes for assessed competence.

## 6.7 AI tutor/agent

Retrieve approved versioned sources; generate response with citations; evaluate safety; mediate tools through gateway checking identity, scope, tenant, data class, budget and policy. High-impact actions require human confirmation. Memory is purpose-bound, inspectable and retention-controlled. Assessment mode follows published AI-use rules.

## 6.8 Release and rollback

Reviewed source → scans → immutable artifacts/SBOM/provenance → tests/security gates → signatures → staged deployment → health/synthetic checks → progressive rollout/SLO monitoring → rollback to known artifact and compatible data state. Database migrations are forward/backward planned and restore-tested.
