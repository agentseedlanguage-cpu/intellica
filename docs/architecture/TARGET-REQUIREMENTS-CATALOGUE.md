# Target system requirements catalogue — cp66

These are high-level normative target requirements. Detailed subsystem requirements derive from these and use the traceability schema in `REQUIREMENTS-AND-TRACEABILITY.md`. `MUST` is normative for the target; implementation state is tracked separately.

## Product and academy

- `SYS-001` The platform MUST provide four integrated academies with independently owned disciplinary competency models and shared platform contracts.
- `EDU-001` Every published course MUST declare measurable outcomes, prerequisites, competency mappings, sources, assessment methods and review owner.
- `EDU-002` Every professional pathway MUST include authentic practice and transfer evidence appropriate to its target competence.
- `EDU-003` Learners MUST be able to inspect the rationale for pathway recommendations and override non-mandatory recommendations.
- `EDU-004` Curriculum claims MUST distinguish standards guidance, legal obligations, vendor practices, research findings and Intellica interpretation.
- `EDU-005` Academy releases MUST undergo subject-matter, assessment, accessibility and source-currency review.

## Learning and accessibility

- `FR-LEARN-001` The platform MUST support diagnostics, progress, retrieval, review scheduling, feedback, portfolio and learner export.
- `FR-LEARN-002` Practice assistance MUST be separable from unaided/summative assessment according to published rules.
- `QR-ACCESS-001` Learner-facing workflows MUST meet WCAG 2.2 AA with automated and manual verification.
- `QR-ACCESS-002` Core learning MUST provide low-bandwidth and accessible alternatives where the activity permits.

## Range and safety

- `RNG-001` The platform MUST support browser, local, hosted and cohort execution modes under a shared challenge/evidence contract.
- `RNG-002` Hosted untrusted execution MUST be isolated from other learners, host management, control plane and production.
- `RNG-003` Egress MUST be deny-by-default and permitted destinations controlled and logged.
- `RNG-004` Every lab MUST declare scope, fidelity, data provenance, resource limits, reset/teardown and what it cannot prove.
- `RNG-005` Every execution session MUST have expiry, resource quotas, emergency termination and orphan cleanup.
- `RNG-006` Assessed evidence MUST bind challenge/version, identity/session, seed, environment, runtime, policy, inputs/outputs and verifier.

## Assessment and credentials

- `ASM-001` Every summative assessment MUST have a versioned blueprint mapped to competencies/outcomes.
- `ASM-002` High-stakes performance assessment MUST use calibrated rubrics, assessor competence controls, moderation and appeals.
- `ASM-003` Critical safety/security criteria MAY be non-compensable and MUST be disclosed before assessment.
- `ASM-004` Automated marks MUST be validated against human anchors and monitored for drift/error disparity.
- `INT-CRED-001` Learners MUST be able to export supported portable credentials and verify status independently.
- `SEC-CRED-001` Credential signing keys MUST be isolated, rotated, audited and recoverable under dual control.

## Commerce and identity

- `FR-COM-001` Payment confirmation MUST be separate from entitlement issuance.
- `SEC-COM-001` AI receipt analysis MUST NOT independently confirm settlement or release paid access.
- `SEC-COM-002` Review/pending/disputed/rejected/refunded states MUST NOT grant new paid entitlement.
- `SEC-ID-001` Tenant membership and permissions MUST be checked server-side for every protected resource.
- `SEC-ID-002` Privileged access MUST use strong authentication, least privilege, JIT elevation and audit.

## AI and community

- `AI-001` AI features MUST have owner, intended use, risk assessment, model/version, evaluation, data provenance and fallback.
- `AI-002` Agent tool calls MUST pass independent policy checks and use scoped short-lived credentials.
- `AI-003` Consequential actions MUST require explicit human approval by authorised roles.
- `COM-001` Community MUST provide reporting, moderation, appeals and anti-abuse mechanisms.
- `COM-002` Social reputation MUST remain distinct from assessed competence and credentials.

## Engineering and operations

- `SEC-SDLC-001` Production releases MUST have source traceability, SBOM, signed provenance and dependency/security checks.
- `OPS-001` Critical learner journeys MUST have SLIs/SLOs, dashboards, runbooks and incident ownership.
- `OPS-002` Critical data MUST have encrypted backups and tested restoration.
- `OPS-003` The platform MUST support regional resilience and tenant-specific data policies.
- `OPS-004` API/event contracts MUST be versioned and compatibility-tested.
- `GOV-001` Every target requirement MUST trace to architecture, implementation, verification and evidence before it is marked verified.
