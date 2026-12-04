# 11. Risks and technical debt

Each risk has owner, likelihood, impact, exposure, treatment, due trigger and residual-risk acceptance.

| ID | Risk | Treatment |
|---|---|---|
| R-01 | Shared registry/engine coupling | Manifest-driven registries, bounded contexts, contracts and ownership checks. |
| R-02 | AI payment auto-confirmation and review-key release | Implement ADR-038; review existing orders/access; regression tests. |
| R-03 | Secrets in source/generated files | Runtime bindings, KMS, secret scanning, interrupted-deploy tests and rotation. |
| R-04 | Browser-controlled evidence spoofing | Server verification, attestations and layered human assessment. |
| R-05 | Range input bounds/seed binding gaps | Strict schemas, bounds, version binding, property/fuzz tests. |
| R-06 | Hosted lab isolation failure | MicroVM isolation, deny-by-default egress, independent red-team tests. |
| R-07 | Agent injection/tool misuse | Agent gateway, scoped identity, policy, human approval and red-team. |
| R-08 | Invalid/unreliable assessment | Blueprint, pilot, item analysis, assessor calibration, moderation and appeals. |
| R-09 | Stale curriculum/framework mapping | Source register, review triggers, change impact and versioned releases. |
| R-10 | Community abuse/harassment/manipulation | Safety policy, reporting, moderation, appeals and anti-abuse. |
| R-11 | Tenant/data residency breach | Boundary tests, data maps, regional policy and external assurance. |
| R-12 | Provider outage/lock-in | Abstraction at critical seams, backup/export, exit and failover exercises. |
| R-13 | AI dependence or hallucination | Source-grounded tutor, uncertainty, unaided checks, evaluation and fallback. |
| R-14 | Accessibility/device exclusion | WCAG 2.2 AA, assistive tests, low-bandwidth alternatives and accommodations. |
| R-15 | Credential overclaim/conflict | Separate training/certification governance and independent scheme review. |
| R-16 | Stale/incomparable competitor metrics | Dated evidence register and independent verification. |
| R-17 | Malicious or unlicensed lab assets | Provenance, licence review, scanning, sandbox validation and takedown. |
| R-18 | Untested scale assumptions | Capacity model, load tests, autoscaling, quotas and graceful degradation. |
| R-19 | Single-maintainer fragility | Defined roles, succession, runbooks, external reviewers and dual control. |
| R-30 | Research misapplied across populations | Evidence grading, population limits, local evaluation and replication. |

## 11.1 Verified implementation discrepancies in the supplied snapshot

1. `worker/pay-api.js`: positive AI receipt judgement sets `paid`; `claim()` returns a course key for `review` and `paid`. Conflicts with documented human approval.
2. `tools/range/kernel.mjs`: receipt hash binds model, workload, injects, duration and scenarios; seed is returned separately and not included in canonical hashed input.
3. `npm test` invokes `tools/lint-quiz.mjs` without `--strict`; strict assessment failures may not fail main tests.
4. `tools/range/test-kernel.mjs` exists but is not included in main test script.
5. Deployment history describes temporarily writing secrets into tracked worker files; replace with runtime secret bindings and test interruption paths.
6. Course engine modules use source text replacement to customise shared engine code; replace with typed configuration/extension contracts.
7. Academy completeness differs materially; A3 tracks actual state. Target design does not imply all academies are complete.

## 11.2 Risk acceptance

Only designated owners accept residual risk within authority. Critical learner safety, payment, key custody, isolation, credential and privacy risks require independent review and owner/executive approval. Acceptance expires and must be revisited.

## Risks added 2026-12-02 (restored at cp70; the cp66 overlay had dropped them)

| ID | Risk or debt | Impact | Likelihood | Action |
|---|---|---|---|---|
| R-20 | In-browser machines are slow, memory-hungry and 32-bit only | Medium | High | Prototype gate; kernel-only alternative for every machine lab; labs say what they cannot show |
| R-21 | A machine on the learner's device can be read or altered by the learner | Medium | High | Layered assessment; never claim a flag alone proves skill |
| R-22 | Subscriptions cannot work with non-revocable access codes | High | Certain | ADR-022 design; accounts first |
| R-23 | Card revenue is not live; subscription timing depends on accounts, provider choice and owner decisions | High | Medium | Keep bank deposit for one-offs; sequence accounts early |
| R-24 | Image size and the 20,000-file Pages limit | Medium | Medium | Chunking, shared base images, R2 |
| R-25 | Catalogue by generation produces shallow variants | Medium | Medium | Quality gate per template; pilot with real learners; calibration samples |
| R-26 | Chats drift from the design because documents disagree | High | Medium | Layers and precedence (section 1.6), A3 register, session protocol |
| R-27 | Cyber Level 1 labs are still self-marked | Medium | Certain today | Seed and receipt the three tools; calibration samples; viva |
| R-28 | Fixed costs creep in (licences, hosted events) against the zero-cost rule | Medium | Medium | Revenue gate; owner decision for each |
