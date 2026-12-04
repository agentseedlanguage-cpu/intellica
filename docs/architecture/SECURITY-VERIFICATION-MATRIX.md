# Security verification matrix

**Purpose:** map security domains to controls, verification and evidence. This is an original control plan informed by ASVS 5.0, AISVS 1.0, NIST SSDF 1.1, ISO/IEC 27001/27002 and risk-based threat modelling. It is not a reproduction of copyrighted standard requirements or a claim of conformity.

| Domain | Required controls | Verification evidence |
|---|---|---|
| Identity/authentication | Passkeys/MFA, secure recovery, session controls, privileged MFA | Auth tests, recovery abuse tests, session revocation evidence |
| Authorisation | RBAC/ABAC, least privilege, tenant checks, JIT access | Policy tests, cross-tenant negative tests, access reviews |
| Input/output | Schema validation, output encoding, injection prevention | SAST/DAST, fuzzing, negative test corpus |
| API/webhooks | Auth, signatures, replay protection, rate limits, idempotency | Contract tests, replay tests, abuse tests |
| Data protection | Classification, encryption, minimisation, retention, export/deletion | Data-flow review, crypto/config audit, deletion tests |
| Secrets/keys | KMS/HSM, rotation, separation, recovery, no source secrets | Secret scans, key lifecycle drills, access audit |
| Payments | Provider confirmation, human bank verification, entitlement separation | Webhook tests, reconciliation, review-state denial tests |
| Supply chain | SBOM, pinned deps, signed provenance, artifact verification | CI attestations, dependency scans, signature verification |
| Range isolation | MicroVM boundary, network policy, resource limits, cleanup, emergency stop | Escape tests, cross-tenant network tests, teardown tests, independent pen test |
| AI/agents | Model inventory, RAG provenance, tool gateway, memory controls, human approval | AISVS mapping, agent red-team, leakage and injection evals |
| Assessment/credentials | Hidden bank protection, identity, signing key custody, revocation | Tamper tests, key rotation, verifier tests, moderation audit |
| Community | Abuse reporting, moderation, appeals, upload scanning | Abuse simulations, moderation audits, appeal sampling |
| Privacy | Purpose, consent/legal basis, retention, processor and transfer review | DPIA/PIA records, access/deletion tests, audit |
| Operations | Logging, monitoring, incident response, backup/restore | Tabletop, restore drills, alert tests, postmortems |

## Verification levels

Select ASVS/AISVS verification level based on system risk and data/consequence. Customer-facing systems processing personal data or consequential outcomes should generally target at least the standard level; high-assurance execution, credential and agent components may require advanced controls. Record rationale for every level choice. A level is a verification target, not a blanket certification.

## Release blockers

Critical vulnerabilities, secrets in artifacts, cross-tenant access, Range escape, payment bypass, credential signing compromise, hidden assessment leakage and unauthorised agent actions block release. Exceptions require explicit authorised risk acceptance, compensating controls and expiry; no exception can waive legal or safety obligations.
