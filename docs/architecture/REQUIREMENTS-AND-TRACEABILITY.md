# Requirements and traceability model

## Requirement classes

Business objective `OBJ-*`; stakeholder `STK-*`; system `SYS-*`; functional `FR-*`; quality `QR-*`; security `SEC-*`; privacy `PRV-*`; education `EDU-*`; assessment `ASM-*`; Range/safety `RNG-*`; interoperability `INT-*`; operations `OPS-*`; constraint `CON-*`.

## Traceability chain

Every high-value requirement traces stakeholder concern → objective → requirement → architecture/ADR → interface/schema → implementation → test/verification → evidence → release. If not testable, state why and identify human review.

## Example record

```yaml
id: SEC-RNG-001
statement: "A learner execution environment MUST NOT reach another learner environment or the platform control plane."
rationale: "Prevent cross-tenant compromise and control-plane exposure."
source: { type: risk-derived, references: [ADR-033, ADR-034, R-35] }
owner: range-security
priority: critical
verification: [network-policy-test, adversarial-isolation-test, independent-penetration-test]
acceptance:
  - "Cross-tenant connection attempts are denied and logged."
  - "Control-plane and metadata endpoints are unreachable from guest networks."
state: target-defined
```

## Rules

No requirement is satisfied by document citation alone. Standard mapping includes exact edition/requirement ID where licensed/available. Competency mapping includes rationale/confidence. A test verifies only what it measures. Ownerless, untestable, acceptance-free requirements are incomplete. Changes trigger curriculum, architecture, code, test, risk and public-claim impact analysis.

## Dashboards

Generate actual-state views for requirement coverage, critical gaps, standards mapping, academy outcomes, lab safety, assessment, security, accessibility, operational readiness and research currency. Never infer completion from filenames/page counts.
