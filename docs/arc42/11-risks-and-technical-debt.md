# 11. Risks and technical debt

| ID | Risk or debt | Impact | Likelihood | Action |
|---|---|---|---|---|
| R-01 | **Shared registries and one catalogue.** Courses are registered by hand in about nine shared files; overlay zips replace whole files. Parallel chats can erase each other's entries. | High | High | ADR-019 now; ADR-018, ADR-015 next. Interim rules in `CLAUDE.md` section 6. |
| R-02 | **Infrastructure not in code.** D1 schema, bindings, domain attachment and token only in the dashboard/owner machine. | High | Medium | ADR-017; export schema and document rebuild. |
| R-03 | **Secret swap at deploy.** Interruption can leave real values in tracked files; `git add -A` would commit them. | High | Low | Short term: pre-commit check that `SECRETS = null` and `PROOF = ''`; long term ADR-016. |
| R-04 | **Single point of release.** One machine, one key, one maintainer. | High | Medium | Back up the master key offline; document recovery; consider a second authorised deployer. |
| R-05 | **Stale checkout or stale overlay.** Publishing old files over new. | High | Medium | Mitigated for deploy (ADR-014); overlay staleness needs ADR-019. |
| R-06 | Bank details and offer prices in public client-visible code. | Low | Certain | Accept as payee details; confirm with owner; derive prices from catalogue (ADR-018). |
| R-07 | **Text-patched engines.** `replaceAll` over engine source breaks silently if the shared source changes. | Medium | Medium | Replace with parameters (engine takes a COPY object) and a test that every patch matched at least once. |
| R-08 | Generated files in git cause noisy diffs and two-commit deploys. | Low | Certain | Keep (ADR-013) but add CI check that regenerated output equals committed output (needs key-free path for non-encrypted parts). |
| R-09 | Monolith files: `build-course.mjs` (about 890 lines), `browser-test.mjs` (about 1,260), `build-training.mjs` (about 670). | Medium | Certain | Split by course/concern while keeping output identical. |
| R-10 | Sync order is an undocumented-in-code dependency chain in one npm script. | Medium | Medium | Move the chain into `tools/pipeline.mjs` with named steps and declared inputs/outputs. |
| R-11 | CI runs sync with a temporary key, so it cannot prove the real ciphertext is current. | Medium | Medium | Document; verify ciphertext decrypts with the real key during deploy gate. |
| R-12 | Level 4 is a first edition with no outside review and no learner trial (academy gap G11). Level 1 bank incomplete until 82 questions arrive. | Medium | Certain | Reviewer; learner pilot; supply files. |
| R-13 | Handover documents drift from the repo (this happened: the old arc42 described a different system). | Medium | High | `CLAUDE.md` and arc42 updated in every checkpoint; a check that `CLAUDE.md` lists every course in `code.mjs`. |
| R-14 | Receipt reading by an AI model could be fooled or wrong. | Medium | Low | Already advisory with human approval; keep it so. |
| R-15 | Level 5 is a first edition with no outside review and no learner trial (academy gap G12). | Medium | Certain | Reviewer; learner pilot. |
| R-16 | Level 6 is a first edition with no outside review and no learner trial (academy gap G13); several classic sources were not re-read. | Medium | Certain | Reviewer; learner pilot; re-read marked sources. |

## Standards alignment (what "international standard" means here)
Documented with arc42 and ADRs; viewpoints per ISO/IEC/IEEE 42010; quality model per ISO/IEC 25010; delivery practice per continuous-delivery principles (single build, verified release, fast rollback) and the twelve-factor idea of config in the environment (ADR-016). Gaps against that bar are R-01, R-02, R-03, R-08, R-10. No claim of formal certification is made.

## Risks added 2026-12-02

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

## Risks added by cp66 (renumbered at cp73; they had reused the numbers R-01 to R-20)

| ID | Risk | Treatment |
|---|---|---|
| R-30 | Shared registry/engine coupling | Manifest-driven registries, bounded contexts, contracts and ownership checks. |
| R-31 | AI payment auto-confirmation and review-key release | Implement ADR-038; review existing orders/access; regression tests. |
| R-32 | Secrets in source/generated files | Runtime bindings, KMS, secret scanning, interrupted-deploy tests and rotation. |
| R-33 | Browser-controlled evidence spoofing | Server verification, attestations and layered human assessment. |
| R-34 | Range input bounds/seed binding gaps | Strict schemas, bounds, version binding, property/fuzz tests. |
| R-35 | Hosted lab isolation failure | MicroVM isolation, deny-by-default egress, independent red-team tests. |
| R-36 | Agent injection/tool misuse | Agent gateway, scoped identity, policy, human approval and red-team. |
| R-37 | Invalid/unreliable assessment | Blueprint, pilot, item analysis, assessor calibration, moderation and appeals. |
| R-38 | Stale curriculum/framework mapping | Source register, review triggers, change impact and versioned releases. |
| R-39 | Community abuse/harassment/manipulation | Safety policy, reporting, moderation, appeals and anti-abuse. |
| R-40 | Tenant/data residency breach | Boundary tests, data maps, regional policy and external assurance. |
| R-41 | Provider outage/lock-in | Abstraction at critical seams, backup/export, exit and failover exercises. |
| R-42 | AI dependence or hallucination | Source-grounded tutor, uncertainty, unaided checks, evaluation and fallback. |
| R-43 | Accessibility/device exclusion | WCAG 2.2 AA, assistive tests, low-bandwidth alternatives and accommodations. |
| R-44 | Credential overclaim/conflict | Separate training/certification governance and independent scheme review. |
| R-45 | Stale/incomparable competitor metrics | Dated evidence register and independent verification. |
| R-46 | Malicious or unlicensed lab assets | Provenance, licence review, scanning, sandbox validation and takedown. |
| R-47 | Untested scale assumptions | Capacity model, load tests, autoscaling, quotas and graceful degradation. |
| R-48 | Single-maintainer fragility | Defined roles, succession, runbooks, external reviewers and dual control. |
| R-49 | Research misapplied across populations | Evidence grading, population limits, local evaluation and replication. |

## Risks added 2026-12-06 (cp80)

| ID | Risk | Treatment |
|---|---|---|
| R-130 | Public claims outrun evidence (counts, comparisons, rankings, outcomes, credentials) | Evidence ladder, claims register with minimum evidence by type, build-time scan of public pages, launch gate review of older phrases |
