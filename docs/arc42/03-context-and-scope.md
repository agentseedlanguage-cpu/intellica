# 3. Context and scope

## 3.1 Ecosystem

Intellica connects learners, instructors, assessors, challenge authors, mentors, employers, enterprise administrators, payment and identity providers, cloud/infrastructure providers, standards frameworks and independent assurance parties.

```mermaid
flowchart TB
 L[Learners] <--> I[Intellica]
 T[Instructors and assessors] <--> I
 A[Authors and mentors] <--> I
 E[Employers and enterprise admins] <--> I
 P[Payment and identity providers] <--> I
 X[Cloud, lab and AI providers] <--> I
 S[Standards, research and assurance] <--> I
 C[Community and partners] <--> I
```

## 3.2 Actors

| Actor | Principal interaction |
|---|---|
| Visitor | Discover academies, inspect curricula, access previews and public community material. |
| Learner | Diagnose, enrol, study, practise, collaborate, submit artefacts, request assessment, manage credentials and export records. |
| Instructor | Author/review content, manage cohorts, assign learning and provide feedback. |
| Assessor | Mark against rubrics, record evidence, moderate and handle reassessment. |
| Challenge author | Build, validate, version and publish challenges/environments. |
| Mentor/community member | Participate, review, advise, host sessions and contribute. |
| Enterprise administrator | Configure tenant, identity, groups, pathways, private ranges, reporting and retention. |
| Certification authority | Govern schemes, assessor authorisation, examination integrity, appeals and renewal. |
| Operator/security team | Operate services, investigate incidents and enforce controls. |
| AI agent | Assist within scoped permissions; cannot self-authorise privileged or consequential actions. |

## 3.3 External interfaces

Replaceable adapters for OIDC/OAuth, SAML, WebAuthn/passkeys, SCIM; payment provider/merchant of record; LTI 1.3/Advantage, xAPI, Open Badges 3.0, CLR 2.0 and W3C Verifiable Credentials 2.0; NICE, ATT&CK and curriculum frameworks; cloud, artifact/image registries, KMS/HSM, secrets managers and observability; DOI and standards/research metadata sources. Vendor choice is not a domain dependency. Every integration has contract tests, failure handling and an exit plan.

## 3.4 Scope boundaries

Intellica owns learner experience, curriculum, challenge specifications, orchestration policy, assessment design, evidence semantics, credential claims, community rules and platform governance. Providers may supply identity, payment settlement, compute, model inference, email, telemetry or delivery; their output does not replace Intellica validation/accountability. Intellica does not claim to replace universities, regulators, legal counsel, accredited certification bodies or production security testing.

## 3.5 Trust boundaries

Public internet/edge; anonymous/authenticated; tenant/tenant; control plane/untrusted execution; guest/host/other guest/egress; AI model/agent/tool/memory/data; authoring/published artifacts; practice/summative assessment; assessor/confidential submission; issuer/holder/verifier; production/build supply chain. Every boundary has threat model, identity model, data classification, permitted flows, logging and negative tests.
