# Data and event architecture

**Status:** target specification, cp66. Data design is a first-class architecture concern because learner identity, assessment evidence, payments, community and cyber-range telemetry have different sensitivity, integrity and retention requirements.

## 1. Data ownership and bounded domains

| Domain | Authoritative records | Primary owner |
|---|---|---|
| Identity | Subject, authenticators, sessions, recovery, federation links | Identity & Access |
| Tenancy | Organisation, membership, group, policy, tenant config | Organisation & Tenancy |
| Curriculum | Academy, competency, pathway, course release, lesson, source mapping | Academy & Curriculum |
| Learning | Enrolment view, progress events, mastery estimates, review schedule | Learning Experience |
| Commerce | Offer snapshot, order, payment event, refund/dispute, entitlement | Commerce |
| Range | Challenge, scenario, session, resource lease, execution metadata | Challenge & Range |
| Assessment | Blueprint, item, attempt, rubric, marks, moderation, appeal | Assessment |
| Evidence | Artifact references, signed envelopes, provenance, verification | Evidence & Credentials |
| Credentials | Achievement definition, assertion, status, revocation | Credential service |
| Community | Profile, post, team, event, moderation case, reputation event | Community |
| Enterprise | Workforce mapping, assignments, cohort, tenant report | Enterprise Workforce |
| AI | Model inventory, prompt version, retrieval source, tool call, eval result | AI & Agent Services |
| Operations | Deployments, security events, SLOs, incidents, audit | Platform Operations |

A context owns its authoritative write model. Other contexts receive projections through versioned APIs/events. No context directly edits another context's database tables.

## 2. Canonical identifiers

Use globally unique opaque identifiers (UUIDv7 or equivalent sortable random identifiers) for people, tenants, courses, releases, competencies, challenges, attempts, sessions, evidence and credentials. Public slugs are presentation identifiers, not primary keys. Never encode email, phone, legal name or other personal data into IDs. Subject identifiers used in credentials are stable and privacy-reviewed; support pairwise/pseudonymous identifiers when interoperability allows.

## 3. Data classification

- **Public:** published course descriptions, public challenges and public research summaries.
- **Internal:** operational configuration and non-public authoring metadata.
- **Confidential:** learner progress, profile preferences, private cohort material, business data and support records.
- **Restricted:** identity verification, assessment submissions/marks, payment evidence, private enterprise content and security investigations.
- **Highly restricted:** credentials/signing keys, authentication secrets, payment secrets, privileged audit records and sensitive security telemetry.

Classification determines encryption, access, logging, export, residency, retention and incident response. Avoid storing raw payment card data; use provider tokenisation.

## 4. Event envelope

Every domain event includes `eventId`, `eventType`, `schemaVersion`, `occurredAt`, `recordedAt`, `producer`, `aggregateId`, `aggregateVersion`, `tenantId` when relevant, `actorType`, `actorId` or pseudonymous subject, `correlationId`, `causationId`, `traceId`, and payload. Payloads contain the minimum fact required, not entire mutable objects. Personal data is excluded unless necessary and explicitly classified.

Events are immutable facts. Consumers are idempotent, handle duplicates/reordering, validate schema, and record offsets/checkpoints. Commands are not events. Use outbox/inbox patterns for reliable publication/consumption. Dead-letter events require replay tooling and operator audit.

## 5. Event families

Identity: SubjectRegistered, AuthenticatorAdded/Removed, SessionRevoked, MembershipChanged. Curriculum: ReleasePublished, CompetencyVersioned, PathwayUpdated. Learning: EnrolmentGranted, ActivityCompleted, RetrievalAttempted, MasteryEvidenceRecorded. Commerce: OrderCreated, PaymentEvidenceReceived, PaymentConfirmed, PaymentRejected, RefundIssued, EntitlementGranted/Revoked/Expired. Range: ChallengeAssigned, SessionProvisioned, SessionStarted, EvidenceCaptured, AttemptSubmitted, AttemptVerified, SessionTerminated. Assessment: AssessmentStarted, SubmissionReceived, MarkRecorded, ModerationCompleted, AppealResolved. Credentials: CredentialIssued, CredentialSuspended, CredentialRevoked, CredentialExpired. Community: ContentPublished, ReportOpened, ModerationActioned, AppealResolved. Operations: ReleaseDeployed, IncidentOpened/Resolved, SLOBreached.

## 6. Consistency and temporal rules

Use strong consistency for payment state, entitlement decisions, credential status, assessment finalisation and identity policy. Eventual consistency is acceptable for search, dashboards, public leaderboards and analytics projections when UI freshness is disclosed. Store UTC instants and retain original timezone where a local civil-time commitment matters. Use monotonic version numbers for aggregate updates; never use client clocks as authoritative ordering.

## 7. Retention, deletion and export

Each data class has purpose, legal basis, retention duration/trigger, deletion method, backup expiry behaviour and legal-hold exception. A deletion request propagates to primary stores and derived projections; immutable audit/evidence may require restricted retention for fraud, certification or legal defence, with access minimised and the exception explained. Learner export includes machine-readable curriculum, achievements, evidence metadata and credentials where permitted. Search/vector indexes are rebuildable projections and are deleted/rebuilt when source data is removed or access changes.

## 8. Analytics and research

Operational analytics and research datasets are separate. Use pseudonymisation, aggregation, minimum cohort sizes and access review. Research use requires appropriate consent/legal basis and ethics review. No sensitive inference or opaque profiling for high-stakes decisions. Publish metric definitions and data-quality limitations.
