# Benchmark: lab and workshop teaching leaders against the Software Engineering Academy (arch, 2026-12-12)

Purpose: the owner asked that every level match or go beyond Hack The Box, TryHackMe and other leaders in hands-on lab teaching. This note compares what the leaders publish with what we have, level by level, and lists the gaps with the step that closes each. It follows `docs/research/arch-frontier-and-competitor-round-2026-12-09.md` and `arch-se-academy-research-round-2026-12-12.md`.

Labels: **read** = page fetched and read this round (stored copy, date shown by the tool); **title-only** = seen in a search result, not opened. Vendor pages are marketing: counts are the vendor's own and say nothing about learner outcomes. Where a page gives no outcome data, that is stated.

## What the leaders do

| Leader | Label | Practices (from their own pages) | Outcome data on the page |
|---|---|---|---|
| Hack The Box (blog 2026-06-23) | read | SOC Range (250+ alerts to triage) and Threat Range; **Crisis Control**, crisis simulations that combine technical investigation with executive decision-making; HTB Coach (AI help with real-time guidance); enterprise curriculum management with progress and readiness tracked across teams; role-based paths; a certification approved under a US defence workforce framework. | Counts of courses, labs and community size (vendor figures). **No learner or customer results.** |
| Hack The Box changelog | read | Preparation tracks of lab machines for each certification (a track for the CJCA and a track for the CAPE) that reinforce the job-role paths. | None |
| TryHackMe (blog, "2026 updates") | read | Every room in the rebuilt Jr Pentester path has a live vulnerable target in the browser; three capstone challenges; certifications as long hands-on exams (24 hours, 72 hours with 12 multi-stage scenarios, 48 hours), no multiple choice in the 24-hour exam, technical and non-technical skills graded equally in the 72-hour one; **Capability Score** (1 to 100) from consistency, relevance, versatility and depth, which can go down; an AI security path and certification; recent-threat labs built around current vulnerabilities; persistent lab machine. | 640+ organisations (a customer count). **No pass rates or job outcomes.** |
| Instruqt (features page) | read | Guided hands-on labs and challenges; automated checks; analytics dashboards for usage and completion; "user happiness" thumbs. No hints or scoring described. | None |
| CodeCrafters (philosophy page) | read | Learners rebuild real tools (Git, Redis, SQLite) in their own editor and terminal; minimal guidance, "just enough structure"; being stuck is treated as part of learning; AI may speed work but learners direct it. Feedback method not described. | None |
| KodeKloud, Google Skills, Pluralsight Labs, boot.dev, Exercism (search results) | title-only | Hands-on lab products; not opened. | Not checked |

## Where we stand today (honest)

| Mechanic | Leaders | Us today | Gap | Closed by |
|---|---|---|---|---|
| A hands-on task after every lesson | Yes (rooms, modules) | Quizzes and mock exams in every level. Range labs in Levels 3 to 6 only; none in Levels 1 and 2. | Large | Do-it-now task for every lesson (all levels) |
| A realistic target | Live vulnerable machines, SOC alerts | Simulated systems with a deterministic judge and seeded variants (repeatable and verifiable) | Different, not smaller: architecture has no machine to hack; our "target" is a system under load or change | Labs for every level |
| Practical exam | 24 to 72 hour scenario exams | Mock exams; Range labs scored per run | Medium | Practical assessment per level (multi-stage scenario) |
| Capstone | Yes | Level 6 capstone (defence of a strategy); other levels none | Medium | A capstone per level in the rework |
| Skill measure | Capability Score (consistency, relevance, versatility, depth) | Verifiable receipts and decision records; no combined profile | Medium | Evidence profile by competency and SWEBOK area (not a rank) |
| Help when stuck | Coach, Echo (AI), hints, solutions | Cheat sheet, reading of failed targets, worked solution, hints on a time fallback, saved progress (never-stuck layer v1) | Small on mechanics; we do not use a language model | Layer v2 (partly worked steps inside labs) |
| Decision-making under pressure | Crisis Control | Level 5 and 6 labs and the planned The board | Small once The board exists | The board |
| Currency | Recent-threat labs | Research rounds each checkpoint; no refresh process for learners | Medium | A quarterly refresh process and a "what changed" page |
| Real tools | Own IDE and terminal (CodeCrafters), live targets | Browser simulations only | **Large** for construction and verification skills | Local challenge kits: a downloadable repository with tests the learner runs with their own editor and coding agent, and a receipt they keep |
| Team and enterprise tracking | Workforce dashboards | None | Large, but platform-owned and after the pilot | Request to platform after the pilot |
| Proof an employer can check | Certifications; defence workforce approval | Verifiable receipts and certificate verification | Different: ours are checkable in the browser; no external recognition yet | Certificate trust step; accreditation after launch (owner decision) |
| Scale | 230+ courses, 4.3M users (vendor figures) | 109 lessons, four live labs | **Large and stays large** | Not a goal for launch |

## What we can honestly claim, now and later
- **Now: nothing comparative.** We have not run learners through either platform or ours, and the leaders publish no outcome data. We build so that we could show an outcome later.
- **Where we are structurally different** (to be built and shown, not asserted): labs for software architecture and agent-era engineering decisions (the leaders' labs are mostly security or operations); deterministic, repeatable judging with receipts a third party can re-run in the browser; a graded decision record in every lab; verified claims discipline.
- **Where we will not match:** breadth, live infrastructure, community and employer recognition. The plan does not try to.

## Gaps added to the plan by this round
1. Local challenge kits (real tools, learner's own coding agent).
2. Practical assessment per level, multi-stage, scored by the engine.
3. A capstone per level.
4. Evidence profile by competency (no ranking, no streaks unless the owner decides otherwise).
5. A refresh process (quarterly "what changed" page, recent-case labs).

## Not done this round
KodeKloud, Google Skills, Pluralsight, boot.dev and Exercism were not opened; software-engineering course competitors (Coursera, DeepLearning.AI and others) are title-only in the previous round. Read them next round before anything is quoted in a lesson or a deck.
