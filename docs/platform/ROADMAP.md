# Platform ROADMAP

Sequenced by dependency and gates, not calendar. Full vision kept; nothing cut.

| Step | Depends on | State |
|---|---|---|
| Card checkout (Polar) | Polar account, products, secrets | Built cp45, not live |
| Assessed tier + signed credential | `node tools/vc-keygen.mjs`, deploy | Built cp46, key not made |
| My pathway page + browser transcript | none | Built cp48 |
| Pathway pages for Cyber and AI for Business | Courses added to `ISSUABLE` | Built cp52 (pages exist now; levels count when their courses exist) |
| Hall of Achievement (opt-in, verified certificates) and owner removal routes | none | Built cp52 |
| All six level courses | Owner (other chats); Level 6 uploaded | In progress |
| Accounts, D1 tables, email and Google sign-in | Lessons finished; owner decisions (ACCOUNTS-AND-ADMIN-PLAN.md section 5) | Planned, deferred by owner |
| Progress sync, claim old certificates | Accounts | Planned |
| Practitioner and Master as signed credentials, signed CLR transcript | Accounts, Level 6 | Planned |
| Admin page and usage counters | Accounts | Planned |
| Invite testers and buyers | All of the above | Gate |
| Find your path (two-question route, skip and later lists) | none | Built cp57 |
| Launch gate for unfinished wording | none | Built cp57 (`npm run launch-gate`) |
| Next-step panel, hint ladder, reset, streak rule, skill map in the player | Engine change request to platform chat | Specified in COMPETITIVE-ANALYSIS.md G1 to G7 |
| Test-out per level, dossier, assessed headline, claims register, cross-academy standing | Academy chats and accounts | Specified in COMPETITIVE-ANALYSIS.md section 8 |
| Hint gating behind a saved attempt | Engine change request | Offered |
| Leagues on the weekly points board (tiers from existing columns) | none | Next, platform |
| Verified-score leaderboard, seasons, team boards, artefact gallery, handles and profiles | Accounts, admin | Idea (viability round) |
| Waitlist for planned courses | Accounts or an email list | Offered |
| Range kernel v0 (seeded simulator, judge, receipt, variants) | none | Built cp62 (`tools/range/`), not in `npm test` yet |
| Range first vertical slice (one Level 3 lab end to end) | Kernel v0, platform engine panel, scenario pack | Next (ARCHITECTURE-RANGE-PLAN.md section 8, stage 2) |
| Server re-run of a learner run and receipt in dossier | Kernel, `worker/cert-api.js` route (decision D6), accounts for sync | Specified |
| Calibration layer (weak, partial, strong samples; viva generator; recall to 5 above Level 3) | Academy chats | Specified (CP55 backlog 1 to 3) |
| iSAQB provider accreditation inquiry (one module first) | Owner decision D3 | Offered |
| Pilot of about ten learners, published | Slice built, owner decision D4 | Specified |
| Other academies adopt the kernel | Stage 2 gate | Specified (RANGE-KERNEL-BRIEF.md) |
| Architecture Academy zips A1 to A4 (question repair, Levels 4, 5, 6, 1) | none | Next (docs/architecture-academy/IMPLEMENTATION-PLAN.md) |
| Registry and completeness check; Level 2 source comparison (B1, B2) | A1 lint; owner confirms Level 2 authoring source | Specified |
| Integrate report author's simulators and Level 3 lab pages (D0) | The package and its checkpoint number from the owner | Waiting |
| Lab standard, lunchtime-spike pack, server verification, other levels (C1 onward, D1 to D3, E1 to E2, F1 to F4) | D0, owner decision D16 | Specified |
| Architecture Academy question repair Level 4 done (arch, 2026-12-02); next Level 5 | none | Level 4 built; Level 5 next |
| Subscriptions per academy (accounts, entitlement Worker releases course key, prepaid terms for Trinidad and Tobago) | Accounts, ADR-021/022, ADR-030 terms | Specified (arc42 5.7, 6.8) |
| Browser machine lab prototype gate (v86, one chunked image, seed injection, challenge token): an engineering check, built first | Kernel v0 | Next (CYBER-RANGE-PLAN.md section 6, ADR-030(e)) |
| Cyber Range: lab families by level, machine catalogue, tiers T0 to T4 | Kernel v0, prototype gate | Specified (CYBER-RANGE-PLAN.md) |
| AI Governance range labs: a work order and range per Level 1 lesson (sweep built cp69; inspector built cp63) | Kernel 0.1, `docs/ai-governance-academy/ROUND-PLAN.md` | Lesson 1 built cp69; lessons 2 to 12 in R2 to R4 |
| Hosted cohort live-fire (tier T5) | Revenue trigger in ADR-030(c) | Planned, revenue-gated |
| Universe bible (Asterion Group, Doubles-to-Go, ClinicBook) in `docs/platform/UNIVERSE.md` | none | Specified (ADR-026), document to write |
| Design-state register and process docs (arc42 A3, A4; CLAUDE.md constitution) | none | Built (platform, 2026-12-02) |

## cp66 complete-system target and sequencing


**Amended:** cp66, 2026-12-03. Roadmap sequences implementation; it does not reduce target scope. Complete target is in `docs/arc42/`, `docs/architecture/TARGET-ARCHITECTURE.md` and `COMPLETE-SYSTEM-CAPABILITY-CATALOGUE.md`.

## Design baseline

cp66 establishes target architecture, academy standard, assessment/credential standard, Range specification, security/privacy/trust, competitive benchmark, requirements traceability, operations/resilience and research/standards registers. These are design artifacts, not implemented capabilities.

## Dependency-led implementation sequence

1. Correct payment approval/access, runtime secrets, Range evidence binding, strict assessment gates and kernel CI coverage.
2. Establish requirements, schemas, academy/course/lab manifests, bounded-context contracts and ownership.
3. Establish identity/tenancy, entitlements, event/data model, audit, IaC, CI/CD provenance, observability and restore.
4. Build Range control plane and hybrid execution fabric: browser/WASM, local runner, hosted microVM, network fabric, evidence/verifier and authoring.
5. Complete all academy curricula/labs to common standard, with cross-academy capstones and research traceability.
6. Build governed assessment, psychometric evaluation, assessor workflow, appeals and portable credentials.
7. Build full community: teams, forums, guilds, mentorship, events, seasons, tournaments, author ecosystem and moderation.
8. Build enterprise workforce: SSO/SCIM, tenant isolation, private pathways/ranges, integrations and analytics.
9. Build AI tutor/coach, author/assessor copilots and secure agent workbench.
10. Validate global scale, accessibility, reliability, privacy, security, learner outcomes and comparative superiority.

A capability is complete only when requirement-specific acceptance and evidence exist. Implemented ≠ Verified ≠ Operationally-validated ≠ Independently-assured. Public copy uses actual state.
| Architecture Range lunchtime-spike lab built (cp68); next a second lab, server re-run and Worker runner | engine 0.2 | Built |
