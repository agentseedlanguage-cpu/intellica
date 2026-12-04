# Security, privacy and trust specification

## Security objectives

Confidentiality, integrity, availability, authenticity, accountability, safety and resilience apply to platform, content, learner records, assessment, credentials, payments, community and Range.

## Threat modelling

Maintain data-flow diagrams and trust boundaries. Apply STRIDE, LINDDUN/privacy threat modelling, abuse cases, ATT&CK for cyber education and OWASP ASVS/AISVS. Revisit on architecture, dependency, data flow, model, agent-tool or lab-runtime changes.

## Identity and access

Phishing-resistant authentication for privileged users; MFA/passkeys; secure recovery; session rotation; device management; role/attribute policy; service/workload identities; JIT privilege; least privilege; separation of duties; tenant isolation; access review; emergency access with post-use review.

## Payment and entitlement

AI receipt extraction is advisory. Bank approval requires human confirmation against authoritative bank evidence. Card payments require authenticated provider webhook, signature/timestamp verification, idempotency and reconciliation. Entitlement derives from confirmed payment, active subscription, scholarship or enterprise assignment. Pending/review/disputed/refunded/reversed states never silently grant or preserve access. Key delivery is separate; every state transition records actor/reason.

## Secrets and keys

No secrets in git, build output, static bundles, logs or fixtures. Use managed secret storage and KMS/HSM for production keys. Separate signing, encryption, payment, session and integration keys. Envelope encryption, rotation, revocation, backup/recovery, dual control and audited access. Test recovery and compromise response.

## Secure development and supply chain

Map lifecycle to NIST SSDF 1.1 and ISO/IEC/IEEE 12207:2026. Code review, threat modelling, SAST, dependency/secret scanning, DAST, fuzzing, property tests, SBOM, signed provenance/artifacts, pinned dependencies, vulnerability disclosure and patch SLAs. Map ASVS 5.0 and AISVS 1.0 to tests/evidence. Draft/bleeding-edge releases are not stable baselines.

## AI/agent controls

Model gateway; model inventory; versioned prompts; RAG provenance; sensitive-data filters; tool allowlists; schema validation; scoped short-lived tokens; independent policy; human approval; budgets; memory provenance/retention; agent identity/delegation; inter-agent auth; sandboxed code; kill switch and audit. Red-team goal hijack, tool misuse, privilege abuse, supply chain, RCE, memory poisoning, insecure inter-agent communication, cascading failures, human-agent trust exploitation and rogue agents.

## Privacy governance

Data inventory/classification, purpose/legal basis, minimisation, retention, deletion/export/correction, access control, processor register, transfer review, breach process, privacy impact assessment, safeguarding where relevant and research ethics. Do not infer/expose sensitive learner attributes. No learner-data model training by default.

## Community trust

Conduct rules; report/block/mute; trained moderators; evidence preservation; transparent sanctions; independent appeals; anti-harassment/doxxing; spam/brigading/cheating controls; challenge-upload safety; transparency reporting; moderator wellbeing and escalation. Reputation is not competence.

## Incident management

Security, privacy breach, payment fraud, Range escape/abuse, AI incident, credential compromise and community safety playbooks. Exercise tabletop/technical scenarios; preserve evidence while respecting privacy; notify where legally required.
