# Appendix C. Design state register

The single list of every element of the system, its state and what moves it on. Vocabulary: arc42 section 1.5. Updated in every zip that changes an element; each zip's `CHECKPOINTS.md` entry names the rows it changed. Nothing is ever deleted from this register; an element that is dropped by the owner is marked "Dropped (owner, date)".

First written 2026-12-02 from `CLAUDE.md`, `docs/platform/ROADMAP.md`, `site/training/catalog.json`, the Architecture master report v7 and the cyber v7 report. Where a row says "report", it comes from a report and has not been re-verified. "Built, live" means built, tested and on the main branch as of the repository state above; whether the owner has deployed it is the owner's to confirm.

## C.1 Platform and commerce (lane: platform)

| Element | State | Where | Next or gate |
|---|---|---|---|
| Static site build, fingerprint, `/verify-site/` | Built, live | `tools/build-*.mjs`, `site/` | none |
| One deploy path to the main domain | Built, live | `npm run deploy -- home` | none |
| Encrypted course engine, per-course keys | Built, live | `tools/build-course.mjs`, `*-course.mjs` | Registry and completeness check (specified) |
| Access codes (perpetual, not recallable) | Built, live | `tools/code.mjs`, `worker/pay-api.js` | Stay for one-off purchases (ADR-022) |
| Bank-deposit purchase, receipt reading and owner review UI | Built, but implementation diverges from documented approval policy | `worker/pay-api.js` | AI positive result currently marks paid; `claim()` releases key for review. Correct under ADR-038. |
| Card checkout (Polar); built for buyers outside Trinidad and Tobago, extended to all countries by ADR-030(b) | Built, not live | `worker/intl-pay.js` | Polar account, products, secrets |
| Certificates, leaderboard, Hall of Achievement | Built, live | `worker/cert-api.js`, `board-api.js` | none |
| Assessed tier and signed credential | Built, not live | `worker/vc.js`, `tools/vc-keygen.mjs` | Run key generation, deploy |
| My pathway page and transcript (browser) | Built, live | `site/training/my-pathway/` | Signed transcript after accounts |
| Find your path, launch gate | Built, live | `site/training/start/`, `npm run launch-gate` | none |
| Accounts, sign-in, enrolments, progress sync | Specified | `docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md` | Owner decisions A2 item 4; lessons finished |
| Admin page and usage counters | Specified | same | Accounts |
| Subscriptions per academy and revocable entitlement | Specified | ADR-021, ADR-022 | Accounts; owner decision A2 item 1 |
| Ownership guard (`OWNERS.json`) | Specified | ADR-019 | Platform |
| Registry-driven catalogue (one source for prices and offers) | Specified | ADR-018 | Platform |
| Player upgrades: next step, hint ladder, reset, streak rule, skill map | Specified | `COMPETITIVE-ANALYSIS.md` G1 to G7 | Engine change request |
| Leagues on the weekly board | Planned | ROADMAP | Platform |
| Team and cohort features | Specified | COMPETITIVE-ANALYSIS G8 | Accounts |
| Team boards, handles, profiles, seasons (community) | Planned, after launch | ROADMAP | Launch |
| Waitlist for planned courses | Decision needed | ROADMAP | Accounts or an email list |

## C.2 Range (lanes: platform owns kernel and panel; academies own scenario packs)

| Element | State | Where | Next or gate |
|---|---|---|---|
| Range kernel v0 (seed, judge, receipt, variants) | Built, live as a tool, in `npm test` (cp68; receipt hash now includes the seed) | `tools/range/` | Add to tests; browser build check; text model form |
| Engine Range panel in the player | Specified | RANGE-KERNEL-BRIEF | Engine change request |
| Server re-run of receipts | Built, not live (cp71): `worker/range-api.js` is switched off until `RANGE_VERIFY=1` (D17); the offline checker works now | `worker/range-api.js`, `tools/arch-academy/verify-range-receipts.mjs` | Plan with enough processor time; accounts for sync; signed token (D3) |
| Calibration samples and viva generator | Specified | ROADMAP | Academy chats |
| Architecture Level 3 vertical slice (cp68): engine 0.2 and the lunchtime-spike lab | Built, live once deployed | `site/training/architecture-academy/range/`, `tools/build-arch-range.mjs`, RANGE-LAB-GUIDE | Server re-run; Worker runner; pilot |
| Pilot of about ten learners | Specified | ROADMAP | Slice; owner decision D4 |
| Browser machine lab prototype (gate) | Specified | CYBER-RANGE-PLAN section 6 | none (engineering gate, ADR-030(e)) |
| Cyber katas, workbenches, machine templates, enterprise mocks | Specified | CYBER-RANGE-PLAN | Gate; kernel extensions |
| Own-machine lab kit (T4) | Built (earlier lab kit) | `tools/cyber-tools/lab-kit.mjs` | Upgrade with challenge tokens |
| Hosted cohort live-fire (T5) | Planned, revenue-gated | CYBER-RANGE-PLAN section 4 | Revenue trigger in ADR-030(c) |
| Fictional universe bible | Planned | ADR-026 | `docs/platform/UNIVERSE.md` |

## C.3 Architecture Academy (lane: arch)

| Element | State | Next |
|---|---|---|
| Six level courses (L1 to L6) and the arc42 course | Built, live | Quiz repair: Level 4 done, Level 5 next (zips A1 to A4) |
| Academy pages, pathways, exam practice, consulting blueprint | Built, live | none |
| Range slice, lab standard, server verification | Specified | After the kernel is in tests |
| iSAQB provider inquiry | Decision needed (D3) | Owner |

## C.4 Cyber Security Academy (lane: cyber)

| Element | State | Where | Next |
|---|---|---|---|
| Level 1 course `cyber-foundations` (15 lessons, 67 questions, dossier lab, three practice tools; lessons 11 to 13 cover impersonation, stolen sessions and untrusted content) | Built, live once deployed | `tools/cyber-level-course.mjs`, `training-private/cyber-level-1/` | Seed and receipt the tools |
| Level 2 course `cyber-application` (14 lessons, 54 questions, dossier lab, two practice tools) | Built not live | `tools/cyber-level-course.mjs`, `training-private/cyber-level-2/` | Deploy; seed and receipt the tools |
| Complete 28-lesson course `cybersecurity` | Built, live | `training-private/cybersecurity-source.json` | Retire when Levels 4 to 6 exist (marked `supersededBy`) |
| Level 3 course `cyber-architect` (16 lessons, 68 questions, dossier lab, Range lab on engine 0.2) | Built not live | `training-private/cyber-level-3/`, `tools/cyber-l3-tools/` | Deploy; browser run of the Range lab |
| Level 4 course `cyber-operations` (18 lessons, 84 questions, dossier lab, Range lab "The agent incident" on its own incident engine) | Built not live | `training-private/cyber-level-4/`, `tools/cyber-l4-tools/` | Deploy; browser run of the lab; REQ-0001 note |
| Level 5 course `cyber-assurance` (20 lessons, 92 questions, engagement-file lab; Range lab "The engagement audit" on the investigation engine, draft) | Built not live | `training-private/cyber-level-5/`, `tools/range/investigation-scenarios/cyber-engagement-audit.mjs` | Deploy; the investigation lab page (platform); then add the Range lab to the course copy |
| Level 6 course `cyber-governance` (22 lessons, 104 questions, governance-file lab); learner scenarios and overview content on the academy pages | Built not live | `training-private/cyber-level-6/`, `tools/cyber-academy/scenarios.mjs`, `site/training/cybersecurity/academy/scenarios.css` | Deploy; upgrade Levels 1 to 5 to the upgrade specification (cp94 onward); final academy zip |
| Academy pages (levels, pathways, standards, roadmap) | Built, live, with earlier wording | `site/training/cybersecurity/academy/` | Rewrite in finished wording in the last cyber zip |
| Practice tools (packet, matrix, hash, trace, policy and others) | Built, live | `tools/cyber-tools/`, `tools/cyber-l1-tools/` | Seeded katas |
| Exam mapping and launch gate for cyber | Planned | | Last cyber zip |
| Cyber Range (T0 to T4) | Specified | CYBER-RANGE-PLAN | Prototype gate |

## C.5 AI Governance Academy (lane: aigov)

| Element | State | Next |
|---|---|---|
| Level 1 course `ai-governance-foundations` (12 lessons; lesson 1 is a range-lab work order) | Built, live | Lessons 2 to 12 as value labs (aigov ROUND-PLAN R2 to R4) |
| AI sweep range and page (`tools/aigov-range/sweep.mjs`) | Built, live | Hints and decision record in R2 |
| Governance ranges: inspect, inventory, tier, rules (pure modules, tested, no pages) | Built, not live | Pages and live runs in R2 to R4 |
| Levels 2 to 6 (78 lessons; curriculum, a lab and a work product per lesson in `tools/aigov-academy/labs.mjs`) | Specified | ROUND-PLAN R6 to R24 |
| Academy hub (13 pages including How labs work and the lab columns) | Built, live | Regenerated by the academy build |
| Operating Organisation simulation, sector overlay tools, value ledger and dossier | Specified | MASTER-CURRICULUM-PLAN sections 7 and 9 |

## C.6 AI for Business Academy (lane: aibiz)

| Element | State | Next |
|---|---|---|
| Academy and six course pages | Built, live | none |
| Course engines for the six courses | Planned | aibiz lane |

## C.7 Documentation and process

| Element | State |
|---|---|
| `CLAUDE.md`, working agreement, arc42, this register, A4 | Built (2026-12-02) |
| `CHECKPOINTS.md`, `DEVLOG.md`, `ROADMAP.md` | Built, in use |
| Source and research ledgers | Built, in use |

## cp66 — Target capability state model

Implementation state remains as above. Target states are `Target-defined`, `Specified`, `Implemented`, `Verified`, `Operationally-validated`, `Independently-assured`; they must never be inferred from implementation filenames.

## C.2 Complete target capability register

All entries are target-defined, not implementation claims.

| Capability | Owner | Acceptance evidence |
|---|---|---|
| Four complete academies and competency ontology | Academy/Curriculum | Published maps, reviewed curricula, outcome evidence. |
| Adaptive diagnostic/pathway planner | Learning | Validated placement, explainable plans, learner override and transfer. |
| Research/source currency engine | Content/Knowledge | Dated primary sources, review triggers and traceability. |
| Authoring/release workflow | Content/Knowledge | Schema validation, review, immutable releases and rollback. |
| Browser/WASM/local/hosted/cohort Range | Challenge/Range | Isolation, fidelity, performance and evidence tests per mode. |
| Multi-host enterprise/cloud/identity labs | Challenge/Range | Reproducible scenarios, isolated network, reset/teardown. |
| AI-agent practical environments | Range/AI | AISVS/agent threat coverage and safe test evidence. |
| Signed evidence protocol | Evidence/Credentials | Independent verifier accepts valid evidence and rejects tampering/replay. |
| Psychometric assessment governance | Assessment | Blueprint, pilot, item analysis, calibration, fairness and appeals. |
| Open Badges/CLR/VC interoperability | Credentials | Conformance and external verifier tests. |
| Certification scheme governance | Certification | Impartiality, assessor competence, scheme rules and external assurance. |
| Global community/contribution economy | Community | Safety, moderation, appeals, abuse controls and outcome measures. |
| Enterprise workforce platform | Enterprise | SSO/SCIM, isolation, reporting, integrations and private labs. |
| AI tutor and governed agents | AI | Grounded evaluations, red-team, policy and approval tests. |
| Multi-region reliability/residency | Operations | Failover, restore, residency and operational exercises. |
| Accessibility/localisation | Experience | WCAG 2.2 AA, assistive tech, language and RTL tests. |
| Secure supply chain | Operations | SBOM, signed provenance, vulnerability gates and reproducible release. |

## C.3 State-change rule

Design-only overlays update target state, never implementation state. Any implementation state change names exact tests/deployment/assurance evidence. Nothing is silently deleted; owner-dropped items remain in history.
