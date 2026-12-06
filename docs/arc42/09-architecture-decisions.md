# 9. Architecture decisions

Format: context, decision, consequences, status. ADR-001 to ADR-013 record decisions already in force (reconstructed at cp43 from the code; the reasons given are the evident ones, not recollections). ADR-014 to ADR-019 are new and proposed unless marked Accepted.

| ID | Decision | Status |
|---|---|---|
| ADR-001 | One domain, one site, products under paths (not subdomains). Replaces the early subdomain-per-product design. | Accepted |
| ADR-002 | Static build to `dist/` by plain Node scripts; no framework, no runtime dependencies. | Accepted |
| ADR-003 | Shared shell as a versioned kit copied into each product (`sync-kit`). | Accepted |
| ADR-004 | Deploy by Wrangler direct upload of `dist/` to one Pages project, branch main, bypassing the GitHub integration. Consequence: CI does not deploy; the owner's machine is the release authority. | Accepted |
| ADR-005 | Three small APIs as Pages Functions over D1 and Workers AI, thin wrappers over testable `worker/*-api.js`. | Accepted |
| ADR-006 | Purchase by bank deposit, AI-read receipt, human approval, access code. Consequence: bank details sit in public `pay-api.js`; acceptable as they are payee details, but review (R-06). | Accepted |
| ADR-007 | Paid lessons encrypted with AES-256-GCM, per-course keys derived from one master key; ciphertext committed. Consequence: losing the master key loses the courses; leaking it exposes all. | Accepted |
| ADR-008 | Course engine pattern with per-course modules and health checks; engines adapted by text patching. Consequence: fast to add courses, brittle coupling (R-07). | Accepted |
| ADR-009 | Certificates are self-reported and checked against issuable rules; no Intellica credential is issued. | Accepted |
| ADR-010 | Leaderboard gated by a proof derived from the key, injected at deploy. | Accepted |
| ADR-011 | Strict CSP, no third-party loads. | Accepted |
| ADR-012 | Self-verification by manifest and `/verify-site/`. | Accepted |
| ADR-013 | Generated artifacts committed to git; `dist/` ignored. Consequence: noisy diffs, stale-generated risk, two-commit deploys. | Accepted |
| ADR-014 | Deploy guard rails: main branch and configured project only; refuse stale checkout; verify by manifest root hash, not kit version. Implemented in `deploy.mjs`/`deploy-lib.mjs` with tests (cp43). | Accepted (cp43) |
| ADR-015 | Course manifest and generated registry: each course declares price, certificate rules, paths, catalogue fragment and owner in `courses/<id>/course.json`; `build-course`, `pay-api` OFFERS, `cert-api` ISSUABLE, `code.mjs`, kit nav and academy data read the generated registry. Removes the shared-file edits listed in 5.4. | Proposed |
| ADR-016 | Secrets only through Pages environment bindings; stop rewriting `worker/secrets.js` and `proof.js` at deploy. | Proposed |
| ADR-017 | Infrastructure as code: `wrangler.toml` with bindings and `migrations/` for D1; a documented rebuild from zero. | Proposed |
| ADR-018 | Split `catalog.json` into per-course fragments merged at build; derive `OFFERS` prices from it (single source of truth). | Proposed |
| ADR-019 | Ownership guard: `OWNERS.json` maps path globs to academies; a tool compares an overlay zip with it and fails when a chat's zip touches another academy's files or a shared file without declaring it. Plus CI check that generated files are current. | Proposed |
| ADR-020 | Learner accounts on Cloudflare D1 (not Supabase) with email code and Google sign-in, offline-first progress sync, signed pathway awards; deferred until the lessons are finished and before testers are invited. Full design: `docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md`. Interim: `/training/my-pathway/` works from certificate IDs held in the browser. | Proposed (owner decided 2026-11-28) |
| ADR-021 | Commercial model. Every course is paid. Each academy also has a subscription that opens all of that academy's courses. "Free" means free to operate until launch, not free to learners. Settles D16 and supersedes the "free to every learner" premise in the Architecture master report. Decided by the owner 2026-12-02. Prices and trial terms are open. | Accepted |
| ADR-022 | Entitlement and subscriptions. Today's access codes are decryption keys and cannot be recalled, so they cannot express a subscription. Design: accounts (ADR-020) record entitlements; a Worker releases a course key to a signed-in learner with an active entitlement; lesson ciphertext stays static; one-off purchases keep the perpetual access-code route; cards and subscriptions go through a merchant of record (Polar documents Trinidad and Tobago payouts, read 2026-12-02) with bank deposit kept for one-offs. Today's card checkout (`worker/intl-pay.js`) serves buyers outside Trinidad and Tobago only (extended to all countries by ADR-030(b)); a bank deposit cannot renew itself, so Trinidad and Tobago subscribers use prepaid terms (a deposit buys a fixed period, for example twelve months, that ends unless renewed) unless the owner extends card checkout to them. A subscriber can copy what they have seen; that residual risk is accepted. Needs accounts first. | Accepted in principle; blocked on accounts and owner choices (provider, prices, trial, cancellation, grace) |
| ADR-023 | Layers of proof and separate credential levels: completion, executed practical result, assessed credential, external certification. Each labelled for what it proves. From the Architecture Range plan (D1, D4, D5). | Accepted |
| ADR-024 | One shared Range kernel for all academies: deterministic, seeded, runs in the browser and on the server; receipts re-run on the server for assessed attempts; the platform lane owns the kernel and engine panel, academies own scenario packs (D1, D6). | Accepted |
| ADR-025 | D7 resolved: no hosted lab fleet. Real machines run on the learner's device in a WebAssembly x86 emulator (v86 first: BSD-2-Clause, 32-bit; CheerpX rejected because hosting needs a commercial licence), images served as static chunks, per-learner seeds, Worker-issued challenge tokens, report and viva for assessment. Optional own-machine labs (T4). Hosted cohort live-fire (T5) only when subscription revenue funds it. Refines D15 ("no hosted virtual machines") without contradicting it. Prototype gate in CYBER-RANGE-PLAN section 6. | Accepted in principle; prototype gate pending |
| ADR-026 | One fictional universe: Asterion Group as holding company, Doubles-to-Go and ClinicBook as business units. Existing lessons keep their cases. A universe bible lives in `docs/platform/UNIVERSE.md` (to write). | Accepted |
| ADR-027 | Parity target: match and surpass Hack The Box on everything except community during the build phase (live machines, challenges, investigations, multi-host labs, practical certification, skill reporting, catalogue scale, team features); surpass community after launch. | Accepted |
| ADR-028 | Range-first sequencing: each level ships its content with a Range slice. All work remains in scope; the A3 register lists every element and nothing is removed from it. | Accepted |
| ADR-029 | Communicating design state: layered documents (section 1.6), one state vocabulary (section 1.5), the A3 state register, the A4 process document and a session protocol; every zip states state changes. | Accepted |
| ADR-030 | Decisions taken to keep the build moving (owner, 2026-12-02; amend later, none blocks work). (a) Subscription terms of record: per academy US$29 a month or US$249 a year, plus the existing one-off course prices and the Architecture bundle; no free trial beyond the free lessons; cancel any time, access to the end of the paid period; seven-day refund on a first payment if no certificate has been issued. Basis: Hack The Box Academy Silver US$30 a month and US$550 a year and TryHackMe Premium US$14 a month (vendor pages, read 2026-12-02); we sit between them with more levels per academy. (b) Card checkout through Polar for every country: Polar lists Trinidad and Tobago as a payout country and restricts customers only in sanctioned countries; fees 4% plus 40 cents on the Early Member plan, plus 1.5% on non-US cards, plus Stripe payout fees (read 2026-12-02). Bank deposit stays for one-off courses and prepaid terms, and the arrangement is amended to whatever is available when we launch. (c) Hosted live-fire (T5) starts only when subscription revenue has stayed at or above US$2,000 a month for three months running (inference; amend). (d) Google sign-in comes later; email sign-in first. (e) The browser-machine prototype is an engineering gate that the build runs first, not an owner approval. Consequence: the prices, trigger and fee figures are placeholders of record so that design and code can proceed; changing them changes configuration, not architecture. |

## Sequencing of the proposals
1. ADR-019 (ownership guard) first: small, protects immediately. 2. ADR-018 then ADR-015: do one course (Level 4) as the pilot, then migrate others one per checkpoint, each with unchanged built output (compare manifest root before and after). 3. ADR-016 and ADR-017 need the owner at the Cloudflare dashboard.

## cp66 target decisions — ADR-031 through ADR-051


Historical ADR-001 to ADR-030 remain in the record. The following target decisions explicitly supersede conflicting historical constraints. A target decision does not mean implemented.

| ID | Decision | Status |
|---|---|---|
| ADR-031 | Complete-system ambition: parity/superiority across every material dimension of cyber training, learning, assessment, community and enterprise. Community, hosted labs, enterprise and catalogue scale are first-class target capabilities. | Accepted as owner direction, cp66 |
| ADR-032 | Domain-modular architecture with bounded contexts and versioned contracts; deployment splits only for measured quality/security/scale/ownership needs. | Proposed target |
| ADR-033 | Hybrid Range: browser simulation/WASM, local runner, hosted ephemeral isolation, multi-host enterprise labs and cohort/live-fire. Supersedes ADR-025's no-hosted-VM target constraint. | Proposed target |
| ADR-034 | Separate control, execution, content and evidence planes; execution is untrusted; evidence independently verifiable. | Proposed target |
| ADR-035 | Assessed attempts bind challenge/version, learner/session, seed, environment/image digest, kernel/runtime, scenario, policy, input/artifact digests, event sequence and verifier version in a signed evidence envelope. | Proposed target |
| ADR-036 | Manifest-driven registries and schema-validated contracts; remove source-text patching as an extension mechanism. | Proposed; advances ADR-015/018 |
| ADR-037 | Runtime-managed, purpose-separated, versioned and rotated production secrets/keys; never write to tracked source or public artifacts. | Proposed; advances ADR-016 |
| ADR-038 | Payment confirmation and entitlement are separate. AI receipt extraction is advisory. Bank deposits require human confirmation; card payments require authenticated provider confirmation/reconciliation. Review state never grants paid access. | Required corrective decision; code diverges |
| ADR-039 | Shared competency ontology and evidence schema across four academies; domain-specific competence/rubrics remain academy-owned. | Proposed target |
| ADR-040 | Mastery- and transfer-oriented learning; completion/activity alone is not competence. | Proposed target |
| ADR-041 | High-stakes assessment requires validity, reliability/calibration, fairness, accommodations, exposure control, moderation and appeals. | Proposed target |
| ADR-042 | Portable credentials using Open Badges 3.0, CLR 2.0 and W3C VC 2.0 as appropriate, with precise claim, issuer, criteria, evidence, status and verification. | Proposed target |
| ADR-043 | Certification governance separate from course delivery; ISO/IEC 17024:2026 informs design, but no accreditation claim without external accreditation. | Proposed target |
| ADR-044 | Community is a first-class domain with moderation, safety, appeals, anti-abuse and transparent reputation. | Proposed target |
| ADR-045 | Enterprise workforce development is first-class: multi-tenancy, SSO, SCIM, role pathways, private ranges, cohorts, reporting and integrations. | Proposed target |
| ADR-046 | AI uses model gateway and governed agent runtime with scoped identities, tool policy, provenance, evaluation, memory controls and human approval. | Proposed target |
| ADR-047 | Security verification maps OWASP ASVS 5.0, AISVS 1.0, NIST SSDF and threat models to tests/evidence. | Proposed target |
| ADR-048 | Quality requirements trace to ISO/IEC 25010:2023 and 25019:2023. | Proposed target |
| ADR-049 | Global architecture supports regional residency, multi-region resilience, internationalisation, accessibility and tenant retention policies. | Proposed target |
| ADR-050 | Research, standards and competitor capability maintained as dated evidence registers with confidence, limitations and review triggers. | Proposed target |
| ADR-051 | Architecture evolution governed by fitness functions, architecture/contract tests, threat-model updates, SLOs and evidence-backed ADR review. | Proposed target |
| ADR-052 | Two scales: the owner's five design states say where a thing is; evidence levels E0 to E5 say how well it is proven. cp66's Verified, Operationally-validated and Independently-assured become E2, E4 and E5; its other words duplicate the design states and are dropped. | Accepted (platform, under owner delegation, 2026-12-06) |
| ADR-053 | Public claims need evidence at the level their type requires, held in a claims register; a scan stops new risky phrases on public pages and a launch gate lists every older one for review. No claims are made before launch (owner, 2026-12-06). | Accepted |
| ADR-054 | Range engines have a lifecycle: experimental (lane-tested, may change, labs may be draft) and stable (shared generator, v1 receipt, golden-tested, labs may be gold). | Accepted |

## ADR-031 — Complete-system ambition

Earlier language excluded community from parity during build and treated hosted execution as a cost-gated exception. The owner clarified that this design exercise defines the complete finished system. Decision: design all community, hosted lab, enterprise, assessment, content-scale, AI and global operating capabilities. Delivery may be staged, but target scope is not reduced. Competitor matrix covers every dimension; cost/staffing are operating-model concerns.

## ADR-033 — Hybrid Range

Browser-only execution cannot support every realistic cyber/cloud/identity/AI/multi-host task; hosted-only excludes low-bandwidth/offline/local learning. Decision: multiple execution modes under one challenge contract. Select mode by learning objective, fidelity, threat, device, network and assessment strength. Requires scheduler, artifact supply chain, isolation runtime, network fabric, cleanup, regional capacity, quotas, abuse controls and fidelity statements. ADR-030(c) remains historical commercial sequencing, not a reason to exclude hosted live-fire or hosted labs from the finished-system target; funding, rollout and packaging are delivery/operating-model decisions.

## ADR-038 — Payment integrity

Current `worker/pay-api.js` marks a positive AI receipt judgement `paid`; `claim()` returns a key for both `paid` and `review`. This contradicts documented owner approval and permits provisional access. Decision: AI is advisory. Only authenticated provider confirmation or human-verified bank settlement confirms payment. Entitlement is a separate transition. Review never releases a paid key. Update state machine, tests, UI, audit, notifications, idempotency, reconciliation, refunds/disputes and review existing access records.

## Decision governance

Every ADR records context, alternatives, decision, consequences, status, owner, evidence, reversibility, security/privacy impact and revisit trigger. Historical decisions are superseded, not erased.
