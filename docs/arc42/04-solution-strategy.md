# 4. Solution strategy

## 4.1 Architecture strategy

The complete system is a domain-modular, evidence-centred, AI-native learning and cyber-range platform. It separates control, execution, content, evidence and experience concerns, supports multiple execution substrates and regional deployments, and preserves common identity, competency, challenge and evidence contracts. The logical target is complete even when delivery is staged.

## 4.2 Strategies

| Concern | Strategy |
|---|---|
| Domain structure | Bounded contexts, explicit ownership and versioned contracts. |
| Deployment | Modular monolith where appropriate; extract services for measured security, scale, availability or ownership needs. |
| Range | Browser, WASM, signed local runner, hosted ephemeral, multi-host and cohort execution. |
| Untrusted execution | Hardened microVM/sandbox, dedicated worker pools, deny-by-default network and short-lived credentials. |
| Evidence | Immutable, versioned, cryptographically bound, independently verifiable evidence envelope. |
| Learning | Competency graph, diagnostic placement, mastery estimates, retrieval, spacing, interleaving and transfer. |
| Assessment | Multi-method blueprint, validated machine checks and calibrated human judgement. |
| Credentials | Open Badges/CLR and W3C VC-compatible portable records with precise claim semantics. |
| AI | Model gateway, RAG provenance, tool policy, agent identity, evaluation and human approval. |
| Community | First-class product domain with safety, governance, moderation and contributor incentives. |
| Enterprise | Multi-tenant identity, data boundaries, private pathways/ranges and integrations. |
| Security | Continuous threat modelling, secure contracts, supply-chain provenance and incident response. |
| Data | Classification, regional policy, retention, export, deletion and minimisation. |
| Research | Evidence register and curriculum-to-requirements traceability. |

## 4.3 Architecture planes

- **Control:** identity, tenancy, enrolment, entitlements, scheduling, policies, orchestration, audit and administration.
- **Execution:** browser simulators, WASM machines, local runner, hosted microVMs, multi-host networks, cloud/identity mocks and live-fire ranges.
- **Evidence:** attempt events, artifact manifests, attestations, logs, hashes, assessor decisions, moderation, credentials and verification.
- **Content:** immutable courses, challenges, machine images, datasets, rubrics, questions and sources with versions, signatures and licences.
- **Experience:** learner, instructor, assessor, author, employer, enterprise, community and public experiences.

Execution is untrusted even when Intellica provisions it. Browser assertions cannot prove server execution.

## 4.4 Quality-driven design

Every material choice has a quality scenario stating stimulus, environment, response and measurable criterion. Section 10 defines targets. ADRs record alternatives, consequences, evidence, reversibility and review triggers.

## 4.5 Technology selection

Select against security isolation, interoperability, operability, accessibility, scale cost, performance, portability, licensing, support and exit strategy. New technologies require a proof of concept, threat model, operating model, licence review, exit plan and acceptance tests. No fashionable pattern is mandatory without evidence.
