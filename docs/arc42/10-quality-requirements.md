# 10. Quality requirements

## 10.1 Quality model

Use ISO/IEC 25010:2023's nine product-quality characteristics and ISO/IEC 25019:2023 quality-in-use model. The nine product characteristics are functional suitability, performance efficiency, compatibility, interaction capability, reliability, security, maintainability, flexibility and safety. Do not reuse the 2011 taxonomy as current. Add explicit safety, privacy, educational validity and operational resilience requirements.

## 10.2 Scenario format

Each scenario has ID, stakeholder, stimulus, environment, response, measurable criterion, verification, owner and evidence. The targets below are design objectives, not current production SLO claims or contractual commitments.

## 10.3 Target scenarios

| ID | Attribute | Design objective |
|---|---|---|
| Q-AV-01 | Availability | Critical identity, enrolment, course access and evidence services target 99.95% monthly availability. |
| Q-AV-02 | Recovery | Regional failure recovery target RTO ≤60 minutes and RPO ≤5 minutes for critical transactions, subject to validation. |
| Q-PERF-01 | Performance | At target load, p95 ordinary read API ≤250 ms and write ≤500 ms, excluding external/long-running operations. |
| Q-PERF-02 | Experience | Core learner pages meet agreed Core Web Vitals targets on representative mid-range mobile/desktop; budgets tested in CI and RUM. |
| Q-PERF-03 | Range | Hosted lab usable state p95 ≤60 seconds warm and ≤180 seconds cold for defined classes; publish task-specific targets. |
| Q-SCALE-01 | Capacity | Initial envelope: 1M registered, 100k monthly active, 10k concurrent interactive sessions and 2k concurrent hosted labs; load-test and model costs. |
| Q-SEC-01 | Security | Critical exploitable findings block release; high findings require documented authorised risk acceptance. |
| Q-SEC-02 | Isolation | Lab cannot reach other learners, control plane, host management, credential vault or prohibited egress; negative tests per substrate. |
| Q-SEC-03 | Identity | Privileged access uses phishing-resistant MFA where supported, JIT elevation, least privilege and tamper-evident audit. |
| Q-SEC-04 | Supply chain | Every production release has SBOM, signed artifact/provenance, dependency result and source revision. |
| Q-PRIV-01 | Privacy | Learners can inspect/export core data and request deletion where lawful; exceptions documented/audited. |
| Q-PRIV-02 | Privacy | AI/analytics are purpose-limited and minimised; learner submissions not used to train third-party models by default. |
| Q-ACCESS-01 | Accessibility | All learner flows conform to WCAG 2.2 AA via automated and manual assistive-tech tests. |
| Q-INT-01 | Interoperability | Achievements export in supported Open Badges/CLR/VC formats and verify independently. |
| Q-LEARN-01 | Learning | Each academy measures pre/post competency, delayed retention and transfer; completion alone is insufficient. |
| Q-ASSESS-01 | Validity | Every summative assessment has blueprint, validity argument, fairness review and evidence it measures intended competence. |
| Q-ASSESS-02 | Reliability | High-stakes performance uses calibrated rubrics, anchor responses, assessor training and inter-rater monitoring. |
| Q-RANGE-01 | Integrity | Assessed results are server-verifiable or independently human-assessed; browser claims do not prove server execution. |
| Q-RANGE-02 | Safety | Every lab tests scope, egress, resource limits, emergency stop, reset and teardown. |
| Q-MAINT-01 | Maintainability | Add course/academy through manifests/contracts without hand-editing unrelated registries; fitness tests enforce it. |
| Q-MAINT-02 | Changeability | API/event/content migrations have compatibility tests and deprecation windows. |
| Q-OBS-01 | Observability | Critical learner journeys have traces, SLIs, SLOs, dashboards and runbooks. |
| Q-COMM-01 | Community safety | Reports, moderation, appeals, abuse response and repeat-offender controls have measurable targets and audit. |
| Q-FAIR-01 | Fairness | Assessments reviewed for differential performance/access barriers where sample sizes permit; disparity triggers investigation. |

## 10.4 Educational outcomes

Measure competency attainment; pre/post performance with equivalent non-identical tasks; 30/60/90-day retention where feasible; unseen transfer; artefact quality; practical success/remediation/safety; item difficulty/discrimination and DIF when assumptions permit; accessibility/device/bandwidth effects; learner experience; and workplace/mentor validation. Do not claim causal employment impact without suitable design.

## 10.5 Competitive outcomes

Quarterly dated competitor matrix records capability, plan/tier, region, user type, source, caveat and verification date. Claim superiority only with repeatable benchmarks, user studies, independent review or feature verification. Compare catalogue depth, fidelity, session latency, concurrency, assessment integrity, credential portability, community safety, enterprise integration, accessibility, learner outcomes and support.
