# 13. Amendment log

## 2026-12-02 (platform): design state and commercial model
Owner answers on the Architecture Range plan recorded as ADR-021 to ADR-029: all courses paid with a subscription per academy; D7 resolved with learner-side machines; one universe; range-first sequencing with nothing cut; parity with Hack The Box except community; a single way to communicate design state. Added objectives (1.4), state vocabulary (1.5), layers (1.6), academies table (5.5), Range and entitlement blocks (5.6, 5.7), scenarios (6.6 to 6.9), the free-tier envelope (7.5), crosscutting rules, quality scenarios, risks R-20 to R-28, glossary terms, and appendices A3 (state register) and A4 (how we work). Companion: `docs/platform/CYBER-RANGE-PLAN.md`.

## cp65 (2026-12-02, platform): defaults recorded, cpNN naming restored
The owner asked that open items not block the build. ADR-030 records working defaults (subscription prices from the Hack The Box and TryHackMe pages, Polar for all countries, T5 trigger, Google sign-in later, prototype as an engineering gate). Naming returns to `cpNN` plus lane and work, with the owner supplying the number (this one is 65; 64 was already taken by the Architecture Academy implementation plan). Supersedes the by-work-only rule in the working agreement.

## cp43 (2026-11-27): architecture review and rewrite
Why: the arc42 set was written early and still described subdomain-per-product, no backend, no build step and manual payment. The system grew by functional need into one static build, three D1-backed APIs and four course engines. The documents were replaced, not patched.

Method: read the repository (tools, worker, functions, deploy, manifest, headers, CI, kit, old arc42), reconstructed ADR-001 to 013 from the code, added ADR-014 to 019, wrote the risk register and quality scenarios. Not verified from outside the repo: Cloudflare dashboard settings (bindings, domain attachment, D1 schema); these are stated as unverified in R-02.

Changed in code (tested): `tools/deploy.mjs` now refuses preview branches and other projects unless explicitly overridden, refuses a checkout behind `origin/main`, and verifies the live site by manifest root hash; pure helpers in `tools/deploy-lib.mjs` with `tools/test-deploy-lib.mjs` (added to `npm test`).

Added: `CLAUDE.md` (state transfer for any chat), this log, sections 1 to 12 rewritten.

Not done (proposed, in order): ADR-019 ownership guard; ADR-018 split catalogue; ADR-015 course manifests; ADR-016 secrets via bindings; ADR-017 infrastructure as code; R-07, R-09, R-10 refactors.

Rule for future amendments: every checkpoint that changes structure appends an entry here, updates the affected section and `CLAUDE.md`, and marks ADR status.

## cp47 (2026-11-28): Level 5 and uniqueness audit
Added Level 5 course (engine, health check, tools, tests, wiring). Courses now registered in the shared files listed in `CLAUDE.md` section 6, which confirms R-01. Added R-15 (Level 5 first edition, no outside review). ADR-019, ADR-018 and ADR-015 still not started. Audit in `docs/CP47-UNIQUENESS-AUDIT.md`.

## cp48 (2026-11-28): pathway without accounts; accounts deferred
Added `/training/my-pathway/` (six levels, Practitioner at 3, Master at 6, printable transcript) built from certificate IDs in the browser and the public certificate lookup. Added ADR-020 (accounts on D1, deferred) and `docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md`. Practitioner and Master are working titles and are not issued as signed credentials until accounts exist.

## cp50 (2026-11-29): academy counts and wording
Architecture Academy statistics are computed from live levels (no hard-coded level range); negative status wording replaced in both academies. Cross-chat finding: cp48 (platform) and cp49 (cyber) were checked together on top of cp47 and cause no file conflicts; cp49 needs a patch step on the shared `tools/cyber-course.mjs`, which makes R-01 and R-07 concrete.

## cp51 (2026-11-29): finished-state wording
Public pages no longer carry progress or readiness language; the build roadmap and gap register are internal. Training home course cards now generated for Levels 1 to 5 and cyber Level 2.

## cp52 (2026-11-29): Hall of Achievement; pathway generator
Added `/training/hall/` (opt-in public list of verified certificates; `record.listed` in the certificate record, routes `list` and `hall` in `worker/cert-api.js`) and generalised the pathway page to every academy with at least 3 available courses. Practitioner and Master remain working titles; accounts (ADR-020) remain deferred.

(cp52 addition) Owner privacy routes `admin/unlist` and `admin/redact`, claim-form privacy line, research ledger section 13. The earlier "pathway only with 3 courses" idea was dropped by the owner: pathway pages exist for every academy.

## cp54 (2026-11-29): Level 6 built; Level 5 grown
Added the `lead-architect` course (24 lessons, own engine, health check and two practice tools), grew Level 5 to 16 lessons, wired `OFFERS`, `ISSUABLE`, `COURSES` and the catalogue, and merged with the platform cp52 and cyber cp53 overlays. No ADR changed. The ownership of shared files is unchanged (see section 6 of CLAUDE.md).

## cp55 (2026-11-29): exam practice
Added the exam practice section to the Architecture Academy generator, a scenario mock script, and two research documents. No shared file other than `CLAUDE.md` and `CHECKPOINTS.md` changed.

## cp56 (2026-11-30): Level 3 quiz rewrite
Why: the cp55 pedagogy audit found recall questions too shallow and guessable (correct answer longest in about 90% of items). Research read: item-writing guidance (plausible distractors, similar option length, no "all of the above"; CMU summary of Haladyna and Downing). Changed: Level 3 quizzes (100 items), `worker/cert-api.js` Level 3 `questions` 60 to 100, `tools/test-cert-api.mjs`, new `tools/lint-quiz.mjs`, `package.json`. Levels 4 to 6 pending.

## cp57 (2026-11-30): academy overview redesign
Why: the overview led with counts rather than a reason to act. Changed the landing page in `tools/build-arch-academy.mjs` and `academy.css`; removed the numbers section. No shared files touched.

## cp58 (2026-11-30): consulting blueprint page and menu
Added `/consulting/open-payments-reform-lab/` (static page, own stylesheet, no scripts) and a Consulting dropdown in the shared kit (0.6.3). Shared file touched: `site/kit/shell.js` and its product copies.

## cp66 amendment — 2026-12-03

| 2026-12-03 | cp66 | 1–12, A2–A4 and supporting specs | Reframed arc42 as complete finished-system target, not constrained MVP. Added complete academy, learning science, assessment, hybrid Range, community, enterprise, AI-agent governance, global deployment, security, privacy, accessibility, credentials, SRE and research architecture. Added measurable quality targets and documented payment/Range/security discrepancies. Supersedes earlier target exclusions for community and hosted labs. |
| 2026-12-02 and earlier | prior checkpoints | Historical | Retained in repository history. |

Future changes append date, checkpoint, sections, reason, ADRs, evidence and implementation-state impact. Never erase history; supersede with a new ADR.
