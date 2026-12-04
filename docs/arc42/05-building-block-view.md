# 5. Building block view

## 5.1 Level 1

```mermaid
flowchart TB
 subgraph UX[Experience]
  L[Learner portal]; I[Instructor and assessor]; E[Enterprise console]; C[Community and author studio]; P[Public sites]
 end
 subgraph D[Domain platform]
  ID[Identity and tenancy]; CUR[Academy and curriculum]; LEARN[Learning and mastery]; RNG[Range orchestration]; ASM[Assessment]; EV[Evidence and credentials]; COM[Commerce]; COMU[Community]; AI[AI gateway and agents]; ANA[Analytics and research]
 end
 subgraph P[Platform planes]
  CONTENT[Immutable content/artifact registry]; EXEC[Isolated execution fabric]; DATA[Data and event platform]; OPS[Security, observability and operations]
 end
 UX --> D --> P
```

## 5.2 Bounded contexts

| Context | Owns |
|---|---|
| Identity & Access | Accounts, authenticators, sessions, MFA, federation, roles, attributes and service identities. |
| Organisation & Tenancy | Organisations, groups, memberships, tenant policies, data boundaries and provisioning. |
| Academy & Curriculum | Academies, programmes, pathways, competencies, course/lesson versions and framework mappings. |
| Learning Experience | Progress events, study plans, mastery estimates, hints, retrieval schedules and accessibility preferences. |
| Content & Knowledge | Authoring, source registry, media, localisation, immutable release packages and licences. |
| Challenge & Range | Challenge/scenario definitions, environments, orchestration, execution policy and session lifecycle. |
| Assessment | Blueprints, item banks, rubrics, attempts, marking, moderation, accommodations and appeals. |
| Evidence & Credentials | Evidence envelopes, provenance, dossiers, achievements, issuance, status, verification and revocation. |
| Commerce & Entitlements | Offers, orders, payment states, refunds, disputes, subscriptions and grants. |
| Community & Contribution | Profiles, teams, forums, guilds, events, reputation, user content and moderation. |
| Enterprise Workforce | Workforce maps, assignments, cohorts, reporting, HR/LMS integrations and private programmes. |
| AI & Agent Services | Model routing, RAG, agent runtime, tool registry, memory policy, evaluation and human approvals. |
| Analytics & Research | Event schemas, dashboards, learning evaluation, item analysis and research governance. |
| Platform Operations | Deployment, configuration, SRE, security operations, incidents, backups, key custody and audit. |

## 5.3 Academy model

Each academy owns disciplinary taxonomy, competency graph, pathways, curriculum versions, sources, scenarios, rubrics, assessment blueprints, safety boundaries and expert review. It consumes shared identity, learning, Range, assessment, evidence, credential, community and analytics services. Cross-academy paths combine competencies without flattening disciplinary differences.

## 5.4 Core learning entities

Academy, Programme, Pathway, Competency/Version, FrameworkMapping, Course/Release, Module, Lesson, LearningOutcome, Prerequisite, Activity, Resource, Lab, AssessmentBlueprint, Item, Rubric/Criterion, Capstone, Source, Review and Localisation. Outcomes are observable and mapped to competencies. Labs include environment, artefact, acceptance criteria, safety, rubric and fidelity boundary.

## 5.5 Range components

Challenge registry; scenario registry; signed image/artifact registry; resource-aware scheduler; execution controller; microVM/hardened isolation runtime; isolated network fabric; challenge broker; evidence collector; server verifier and assessor integration. Execution modes: deterministic simulator, browser WASM, signed local runner, hosted single-learner workspace, hosted multi-host, cohort/live-fire and private enterprise range.

## 5.6 Assessment and credentials

Support diagnostic, formative, summative, practical, oral/defence, portfolio, peer, workplace and team assessment. High-stakes decisions require blueprint, identity controls, accommodations, item exposure controls, assessor authorisation, moderation, appeals and audit. Credentials distinguish completion, execution, rubric-assessed competence, defended competence and external certification.

## 5.7 Community and enterprise

Community: discussion spaces, teams, cohorts, mentorship, office hours, events, competitions, seasonal ladders, challenge publishing, peer review, reporting, appeals, reputation and contribution recognition. Enterprise: multi-tenant isolation, SSO, SCIM, group sync, role pathways, private labs, custom assessment, cohort analytics, dashboards, APIs, exports and retention controls.

## 5.8 Current mapping

Current `site/`, `site/kit/`, `tools/`, `training-private/`, `worker/`, `functions/`, `products/` and Cloudflare deployment are implementation adapters, not final domain boundaries. See `docs/architecture/IMPLEMENTATION-MAPPING.md`.
