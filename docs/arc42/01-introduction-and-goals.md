# 1. Introduction and goals

Amended 2026-12-02 (platform lane: objectives, design-state vocabulary, commercial model). Earlier amendment at cp43 (2026-11-27). Method: arc42 template; decisions as ADRs (section 9); quality model ISO/IEC 25010; documentation viewpoints aligned with ISO/IEC/IEEE 42010. The previous edition described a subdomain-per-product site with no backend. It was written early and no longer matches the system. See `13-amendment-log.md`.

## 1.1 Requirements overview

Intellica publishes one website at meeting-mind.com that does four jobs:
1. Company home and product sites (verichain, vericrypt, sovereign-erp, omc, agentseed) under one domain.
2. Training: free lessons and paid, encrypted online courses, with practice tools, self-reported certificates and a leaderboard.
3. Academies (architecture, cyber security, AI governance, AI for business) that organise the courses into levels with honest status, evidence and gaps.
4. Selling: price list, bank-deposit purchase, receipt reading, owner approval, access codes. Every course is paid; a subscription per academy that opens all of that academy's courses is decided and specified, not built (ADR-021, ADR-022).
5. Proving skill: the Range, where labs run, are scored and leave receipts; for cyber this includes real machines that run in the learner's own browser (ADR-023 to ADR-025). Specified, with a first prototype gate; not built.

Everything a visitor sees must be checkable: the site publishes a fingerprint of every file (`site-manifest.json`, `/verify-site/`), loads nothing from third parties, and states honestly what is live, planned or unreviewed.

## 1.2 Quality goals (top five, in order)

| # | Goal | Meaning here |
|---|---|---|
| 1 | Trustworthiness | No false claims: statuses, credentials, prices and counts are derived from data and checked by tests. |
| 2 | Integrity of delivery | What is deployed to meeting-mind.com is exactly what was built and verified; no preview or stray sites. |
| 3 | Confidentiality of paid content and keys | Lessons are encrypted at rest in git; keys and bank-flow secrets never enter the repository. |
| 4 | Changeability by independent workstreams | One academy can be built in one chat or by one person without breaking another. (Currently weak: see sections 5 and 11.) |
| 5 | Simplicity and low running cost | Static files, one hosting project, three small APIs, no framework, no runtime dependencies. |

## 1.3 Stakeholders

| Role | Interest |
|---|---|
| Owner (single maintainer) | Builds, commits and deploys; wants fast, safe checkpoints. |
| Learners and buyers | Accurate content, working access codes, fair prices. |
| Reviewers and partners | Verifiable claims; honest status. |
| AI assistants (chat sessions) | Need a short, current state document and clear boundaries (`CLAUDE.md`). They are treated as contributors with no memory between chats. |

## 1.4 Objectives in force (owner, as of 2026-12-02)

| # | Objective | Measure of done |
|---|---|---|
| O1 | Everything public is true, finished and checkable | Statuses, counts and prices derive from data; tests fail on drift; no public text says "planned" or "in design" |
| O2 | Four academies of paid courses, with a subscription per academy | Architecture, Cyber Security and AI Governance have six levels each; AI for Business has its own set; every course is on the price list; subscriptions work once accounts exist |
| O3 | Prove skill, not attendance | Executed practical results with receipts, defended work (viva) and an assessed tier, kept separate from completion |
| O4 | Match and surpass Hack The Box on everything except community during the build phase; surpass community after launch | Parity matrix in `docs/platform/CYBER-RANGE-PLAN.md` section 3, every row at Built |
| O5 | Zero recurring cost until launch | Free-tier envelope (section 7.5) respected; anything that costs money is gated on subscription revenue |
| O6 | Aligned to standards and exams without false claims | Source registers, objective maps, no credit or accreditation claims |
| O7 | One shared design that independent chats can extend without collisions | One kernel, one engine pattern, ownership rules, working agreement |
| O8 | The Rolls-Royce standard, not the cheapest | Quality gates on lessons, labs and quizzes before release |
| O9 | All of it gets built | Nothing is cut; sequencing is by dependency; the state register (A3) lists every element |

## 1.5 Design state vocabulary

Every element of the system is in exactly one state. Docs, the roadmap, checkpoints and chat replies use these words and no others.

| State | Meaning |
|---|---|
| Built, live | In the repository, tested, deployed |
| Built, not live | In the repository and tested; waiting on an owner action (secrets, account, deploy) |
| Specified | A design exists in the repository (a plan, ADR or brief); no code |
| Planned | Named and sequenced behind a dependency; no design yet |
| Decision needed | Blocked on an owner decision, with the options stated |

Evidence labels used inside documents: **read** (a primary page opened on a stated date), **vendor** (a vendor's own words), **report** (a source report's reading, not re-verified), **inference** (reasoning, with the test that would check it), **not re-read** (a stable reference cited from memory).

## 1.6 Where the truth is (layers)

| Layer | File | Changes |
|---|---|---|
| Rules and how to work | `CLAUDE.md`, `docs/platform/WORKING-AGREEMENT.md` | Rarely; by patch |
| Design, current and target | `docs/arc42/` (this document) | When a decision is made or a structure changes |
| State of every element | `docs/arc42/A3-design-state-register.md` | In every zip that changes an element's state |
| How we work, processes and templates | `docs/arc42/A4-how-we-work.md` | When a process changes |
| Sequencing and blockers | `docs/platform/ROADMAP.md` | In every zip |
| Per-lane plans | `docs/<lane>/` | By the owning lane |
| History | `CHECKPOINTS.md`, `docs/platform/DEVLOG.md`, `13-amendment-log.md` | Append only |

When two layers disagree, the code and tests win, then A3, then arc42, then the roadmap; fix the layer that is wrong in the same zip.
