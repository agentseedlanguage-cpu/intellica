# Intellica complete target architecture

**Status:** normative target-design companion to arc42 cp66. **Cut-off:** 2026-12-03.

## 1. Architectural thesis

Intellica is a global, multi-tenant, AI-native professional capability ecosystem integrating learning, practice, Range execution, evidence, assessment, credentials, community and enterprise workforce development. Delivery sequence does not narrow target scope.

## 2. Architecture planes

- **Experience:** learner portal, academy catalogue, player, diagnostics/planner, lab console, portfolio, credential wallet, instructor/assessor workspace, author studio, community, enterprise console, developer portal and accessible/mobile experiences.
- **Control:** identity/tenancy, enrolment/entitlement, course/challenge registry, policy, scheduler, orchestration, quotas, assessment administration, credential workflow, moderation, agent gateway, admin/audit.
- **Execution:** browser simulator, WASM, signed local runner, hosted ephemeral microVM, multi-host networks, cloud/identity simulations, cohort/live-fire and private enterprise pools.
- **Evidence:** event capture, artifact manifest, signed envelope, deterministic re-run, independent verifier, rubric/assessor record, moderation, transcript, credential status/revocation.
- **Content:** versioned curriculum, sources, media/localisation, assessment banks, lab templates, images, synthetic datasets, rubrics, model solutions, framework mappings and provenance.
- **Data:** identity, tenant config, curriculum, learning events, commerce, assessment, evidence vault, community, analytics, search/vector indexes and audit. Each domain has owner, classification, retention and residency policy.

## 3. Deployment units

Start with modular application where suitable. Split deployment units when bounded contexts require independent scale, availability, release, isolation, residency or team ownership. Hosted execution is separated from learner web application. Credential signing/key management is separated from ordinary application secrets. AI model calls pass through a gateway. No blanket microservices mandate.

## 4. Global capabilities

Multi-region edge and regional data processing; regional identity/policy with global subject identity; tenant-specific residency/retention/execution pools; regional Range scheduler; global immutable content registry; cross-region evidence verification/export; regional failover, recovery and incident command.

## 5. Core service responsibilities

| Service | Required capability |
|---|---|
| Identity | Passkeys, MFA, recovery, federation, sessions/devices, service identities. |
| Tenancy | Organisations, groups, roles/attributes, isolation and provisioning. |
| Curriculum | Academies, courses, pathways, competencies, sources and framework mappings. |
| Learning | Player, progress, diagnostics, mastery, retrieval, feedback, accessibility and offline sync. |
| Range | Challenge registry, scheduler, policy, environments, networking, session lifecycle and resource accounting. |
| Assessment | Blueprint, item bank, rubrics, administration, marking, calibration, moderation, accommodations, appeals. |
| Evidence | Event capture, artifact provenance, signing, validation, dossiers, transcript and audit. |
| Credentials | Achievement, issuance, status, revocation, renewal, interoperability and verification. |
| Commerce | Offer registry, checkout, payment confirmation, refund, dispute, subscription and entitlements. |
| Community | Forums, teams, cohorts, mentors, events, tournaments, UGC, reputation and moderation. |
| Enterprise | SSO/SCIM, workforce mapping, private pathways/ranges, reporting, integrations and policy. |
| AI | Tutor, RAG, model routing, agent runtime, tool gateway, memory, evaluation and human approval. |
| Research/analytics | Event taxonomy, dashboards, learner evaluation, item analysis and governance. |
| Operations | CI/CD, IaC, secrets, KMS, observability, SRE, security, backups and incident response. |

## 6. API/event contracts

Use OpenAPI for HTTP and AsyncAPI or equivalent for events. Version schemas; test compatibility. Commands are idempotent where retries occur. Events carry stable ID, aggregate/version, timestamp, actor/service identity, tenant, correlation/causation IDs and schema version. Avoid unnecessary personal data. Use transactional outbox/inbox when state change and event publication must be consistent.

## 7. Data architecture

Separate operational stores from analytics. Domain ownership, encryption, tenant partitioning, minimisation, retention and auditable access apply. Evidence is logically append-only; corrections supersede rather than mutate assessment history. Search/vector indexes are derived/rebuildable, never authoritative. Backups encrypted and restore-tested.

## 8. Initial scale envelope

Design envelope: 1M registered accounts, 100k monthly active learners, 10k concurrent interactive sessions, 2k simultaneous hosted lab sessions and global content delivery. These are capacity-design targets, not present capacity or SLA claims. Validate through load tests and cost models; support expansion beyond them.
