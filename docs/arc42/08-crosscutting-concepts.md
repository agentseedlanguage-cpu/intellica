# 8. Crosscutting concepts

## 8.1 Contracts and domain model

Cross-context communication uses versioned contracts with explicit ownership, schemas, compatibility rules, error semantics, idempotency and observability. Prefer events for durable facts and synchronous APIs for immediate commands/queries. Events are immutable facts; consumers tolerate duplication, delay and reordering. Use transactional outbox/inbox where a database update and event publication must remain consistent.

## 8.2 Identity, access and tenancy

Support passkeys/WebAuthn, MFA, recovery, OIDC/SAML federation, SCIM and service identities. Use RBAC for coarse roles and ABAC for tenant, resource, risk, context and action. Enforce tenant boundaries at API, query, object storage, cache, search, event and lab layers. Never trust a client-supplied tenant ID without server-side membership checks. Privileged access is just-in-time, least privilege, strongly authenticated and audited.

## 8.3 Security engineering

Threat modelling is continuous: STRIDE for system threats, LINDDUN or equivalent for privacy, abuse cases for community/commerce, ATT&CK for cyber curriculum and OWASP ASVS/AISVS for web/AI controls. Maintain secure coding, review, dependency scanning, SAST, DAST, fuzzing, property tests, secret scanning, image scanning, SBOM, signed provenance, vulnerability disclosure, incident response and penetration testing. Use ASVS 5.0 and AISVS 1.0 with risk-selected levels. OWASP Agentic Applications Top 10 (2026) is a threat taxonomy, not a complete control standard. NIST SSDF 1.1 is the published baseline at this research cut-off; monitor drafts without calling them final.

## 8.4 Supply chain and build integrity

Every production artifact traces to source revision, builder, configuration, dependency set and tests. Generate SBOM (CycloneDX or SPDX), sign artifacts/provenance, pin dependencies, verify at deployment, maintain update policy and immutable release records. Apply SLSA/in-toto concepts where useful. Course ciphertext and lab images have reproducible manifests and digests. Secrets are injected at runtime, never written into source or public assets.

## 8.5 Cryptography and key management

Use reviewed libraries/protocols. Separate keys by purpose, environment, tenant and data class. Use envelope encryption with KMS/HSM where appropriate, versioned IDs, rotation, revocation and recovery. Avoid a single catastrophic master key. Credential signing keys are separate from content encryption, session and payment secrets. Production signing keys are access-controlled, audited and preferably HSM-backed. Define algorithm agility and compromise response.

## 8.6 Privacy and data governance

Maintain data inventory, classification, purpose/legal basis, retention, deletion, export, correction, access logging, processor register and transfer controls. Conduct privacy impact assessments for high-risk processing. Analytics are minimised/pseudonymised. Research datasets are lawfully governed and de-identified. Learner submissions are not used to train third-party models by default. Separate telemetry, assessment evidence and marketing analytics.

## 8.7 AI and agent governance

AI features have system/model cards, intended-use boundary, data provenance, evaluation suite, risk assessment, human oversight, fallback, version tracking and monitoring. Gateway enforces provider abstraction, content policy, privacy filters, budgets, rate limits and provenance. RAG returns source IDs/versions. Tools use allowlists, scoped short-lived credentials, egress controls, schema validation and independent policy. Agent memory has purpose limitation, provenance, user controls, retention and poisoning defenses. Red-team goal hijack, indirect injection, tool misuse, privilege escalation, exfiltration, memory poisoning, inter-agent abuse, cascading failure and rogue-agent cases. AI may assist; accountable humans retain authority over payment approval, high-stakes marks, credentials, appeals and sanctions.

## 8.8 Learning science and competency

Competency ontology represents knowledge, skill, task, context, autonomy, complexity, evidence and proficiency. Framework mappings are versioned many-to-many with rationale and confidence. Instruction combines diagnostics, explicit outcomes, worked examples, guided practice, fading scaffolds, deliberate practice, retrieval, spacing, interleaving where useful, feedback, reflection, transfer and authentic capstones. Effect sizes from school/lab research are not assumed to transfer to adult professional learners.

## 8.9 Assessment science and integrity

Every summative assessment has blueprint mapping competencies/outcomes, cognitive/performance demand, method, weight, criticality, accommodations and evidence. Item metadata includes author, source, version, exposure, difficulty, discrimination, distractor function, fairness review and retirement state. Use CTT and IRT only when assumptions/sample sizes support them; avoid overfitting small cohorts. Calibrate assessors with anchor responses; moderate/double-mark high-stakes work; track inter-rater agreement; publish appeals/reassessment. Critical safety/security failure may be non-compensable. Practice and secure summative banks are separate. Proctoring is proportionate and is not a substitute for task validity.

## 8.10 Range safety and fidelity

Every lab declares purpose, scope, execution mode, fidelity, permitted network, data provenance, effects, reset/teardown, controls, resource limits, evidence, omissions and what it cannot prove. Synthetic data by default; no uncontrolled egress; no persistence beyond session. Emergency stop terminates sessions and blocks provisioning. Images/templates require scanning, licence review, reproducible build and safety sign-off.

## 8.11 Accessibility and internationalisation

Target WCAG 2.2 AA for all learner-facing flows; evaluate AAA enhancements for high-value interactions. Include keyboard/screen-reader operation, captions/transcripts, reduced motion, contrast, cognitive accessibility, error prevention, accessible authentication, accommodations and alternative assessment. Localise UI/content/date/time/currency/numbers/language and RTL. Translation is not academically equivalent without review.

## 8.12 Observability and operations

Structured logs, metrics, traces, correlation IDs, privacy-aware audit and OpenTelemetry-compatible instrumentation. Monitor user journeys and SLOs. Maintain runbooks, incident roles, severity, postmortems, capacity plans, cost allocation and dependency maps. Security audit logs are tamper-evident and access-controlled.

## 8.13 Research and licensing

Material facts have source, version/date, access date, evidence type, limitation and review trigger. Prefer primary standards, official frameworks, peer-reviewed papers, systematic reviews and original datasets. Do not reproduce copyrighted standard text; preserve licence/attribution for code, images, datasets, media, challenge writeups and user contributions.
