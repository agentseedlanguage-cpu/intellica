# 1. Introduction and goals

**Baseline:** cp66, 2026-12-03. **Status:** complete-system target design, not an implementation or accreditation claim.

This edition defines the complete intended Intellica system. It does not reduce the target to current hosting budgets, staffing, technology or a near-term MVP. Those affect delivery sequencing and operating plans, not the definition of the finished system. Historical ADRs remain part of the decision record; new ADRs explicitly supersede conflicting constraints.

## 1.1 System purpose

Intellica is a global, AI-native professional learning, cyber-range, competency assessment and talent-development ecosystem. It integrates four academies—Software Architecture, Cybersecurity, AI Governance and AI for Business—with realistic practical environments, independently verifiable evidence, professional credentials, a worldwide practitioner community and enterprise workforce-development capabilities.

It is not merely a course catalogue, LMS, CTF site, cyber range or credential issuer. A learner discovers a capability gap, follows a research-grounded pathway, practises in realistic and safe environments, produces professional artefacts, demonstrates performance, defends decisions, receives calibrated assessment, maintains a portable competency record, collaborates with peers and applies capability in a workplace context.

## 1.2 Complete-system objectives

| ID | Objective | Success evidence |
|---|---|---|
| O1 | Surpass leading platforms across every relevant dimension | Dated competitor capability matrix; measurable superiority criteria and comparative evidence across learning, labs, assessment, community, enterprise, AI, accessibility, operations and outcomes. No permanent carve-outs. |
| O2 | World-class four-academy ecosystem | Complete independently reviewed curricula, shared competency ontology, deep pathways, cross-academy capstones and measured outcomes. |
| O3 | Demonstrable professional competence | Valid, reliable, fair assessment; practical performance; authentic artefacts; transfer tasks; defence; calibrated judgement; verifiable credentials. |
| O4 | Best-in-class practical environments | Browser, local, hosted and hybrid execution; realistic multi-host, cloud, identity, application, AI-agent and enterprise scenarios; safe isolation and repeatability. |
| O5 | Global community | Teams, cohorts, guilds, mentors, events, challenge authoring, peer review, seasons, reputation, moderation and accessible participation. |
| O6 | Enterprise workforce development | Multi-tenant organisations, SSO, SCIM, role pathways, private ranges, integrations, reporting and governance. |
| O7 | AI-native and human-accountable | Contextual tutors and agents with provenance, bounded tools, policy enforcement, evaluation, privacy controls and human authority over consequential actions. |
| O8 | International engineering excellence | Traceable requirements, secure lifecycle, architecture governance, quality engineering, supply-chain assurance, resilience, observability and accessibility. |
| O9 | Research currency | Material claims and curriculum requirements have source, evidence class, date, limitations, owner and review trigger. |
| O10 | Evolution and trust | Modular boundaries, versioned contracts, portable records, privacy, safety, credential integrity and truthful claims. |

## 1.3 Stakeholders

Learners and practitioners; instructors and assessors; challenge/lab authors; mentors and community members; employers and enterprise administrators; certification governance; platform operators and security staff; academic standards council; regulators, auditors and independent reviewers; partners and standards bodies; owner and architecture governance.

## 1.4 Scope

The complete system includes: public/company/product sites; four academies and role/specialist pathways; learner experience and adaptive learning; practical Range; assessment and credential governance; community and competitions; enterprise workforce platform; AI tutor/agent platform; commerce and entitlements; global operations, support, analytics, security, privacy and research governance.

## 1.5 Quality priorities

Mandatory safety, security, privacy, accessibility, integrity and legal constraints cannot be traded away for growth or engagement. Other quality attributes are optimised as a portfolio and measured through scenarios in section 10.

## 1.6 State vocabulary

Implementation state in A3 remains authoritative for what exists. Target capability has a separate state: `Target-defined`, `Specified`, `Implemented`, `Verified`, `Operationally-validated`, `Independently-assured`. A page is not proof of a working capability; a signed credential is not proof of accreditation; a standard mapping is not conformity.

Evidence level (cp80) is a separate scale from the design states: E0 Claimed, E1 Demonstrated, E2 Tested, E3 Reviewed with people, E4 Operationally validated, E5 Independently assured. Design state says where a thing is; evidence level says how well it is proven. cp66's Target-defined, Specified and Implemented duplicate the design states and are not used; its Verified, Operationally-validated and Independently-assured are E2, E4 and E5. Public claims are gated by evidence level (`docs/platform/EVIDENCE-AND-CLAIMS.md`).

## 1.7 Truth hierarchy

Implementation facts: source and tests, then deployment evidence, A3 and plans. Intended design: accepted ADRs and this architecture. External claims: primary standards bodies, peer-reviewed research and vendor primary sources with dates and limitations. If implementation and target differ, record the gap rather than implying delivery.
