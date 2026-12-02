# Architecture Range plan: surpassing Hack The Box, and applying the cyber learnings to every academy

Written 2026-12-01 (cp62) for the owner and every chat. Companion files: `RANGE-KERNEL-BRIEF.md` (what each chat does with this, and the kernel's data shapes), `COMPETITIVE-ANALYSIS.md` (gaps G0 to G9), `DIFFERENTIATION.md`, `docs/CP55-PEDAGOGY-AUDIT.md`, `docs/CP55-EXAM-AND-COMPETITOR-REGISTER.md`, `research/RESEARCH-LEDGER.md` section 18 (sources read for this plan). The cyber chat's report (`intellica-cyber-security-academy-complete-curriculum-v7.html`, 1 December 2026) was read in full outline and in its competitor, architecture and research annexes.

Status: a design with a working proof of the core idea (`tools/range/kernel.mjs`, tested). No lab, page or lesson was changed. Nothing here is for a public page; public wording rules in `POSITIONING.md` still apply.

Evidence labels: **read** = a primary page was opened on the date shown; **vendor** = a vendor's own words; **report** = the cyber report's reading, not re-verified here; **inference** = my reasoning, to be tested.

## 1. The verdict

Hack The Box (HTB) wins because a flag is objective proof of skill, earned on a live system. Architecture education has never had either. We beat HTB by making architecture verifiable: the learner builds a design as a runnable model, a Range tests it against load, failure and change, and the learner then defends it.

What HTB gets right (read): a practical exam with no multiple choice where flags and a report must both pass; a ladder from guided modules to unguided machines; one record of skill across all of it. Badges, streaks and ranks are decoration, not the engine.

Why architecture lacked it: design quality is a judgement, so courses fall back on diagrams and quizzes. Our own repo says so: the Level 3 health check "checks structure and effort, never correctness" (`tools/level-health.js`), and every lab ends in a self-scored rubric. CP55 found self-marking over-reports most on the hardest tasks.

The core idea is the **Architecture Range**, with three tiers of proof, each stronger than a quiz:

1. **Executed.** The design is written as a compact model and run in the browser by a seeded, deterministic simulator. Hidden client scenarios (a lunchtime spike, a lost database, a late requirement) pass or fail it. These are the architect's flags. The server re-runs the same model and seed to confirm the result, so scores are reproducible with no virtual-machine fleet.
2. **Evidenced.** What a simulator cannot judge (trade-off reasoning, documentation, decisions) is marked against a rubric with weak, partial and strong sample answers, so self-marking is calibrated.
3. **Defended.** Every capstone ends in a short viva drawn from the learner's own artefact, which is the shape of the external advanced exams.

Objective 1 (learn by doing the practitioner's work): the learner runs, breaks, repairs and defends a system. Objective 2 (exam preparation): the Range, the written assignments and the viva copy the real exams' formats (section 6).

What we can say: what the Range contains and how it is checked. What we cannot say: that it beats anyone. No learner has been measured (CP55 finding 8), and `POSITIONING.md` forbids the claim until outcome data exist.

## 2. Hack The Box teardown: what to take, where to go further

| HTB mechanic | What the source says | Arc Academy equivalent | How we go further |
|---|---|---|---|
| Practical certification, no multiple choice | CPTS: 10 days in a dedicated, resettable lab, flags plus a "commercial-grade" report. An instructor checks points, then report quality; both must pass (read 2026-12-01, hackthebox.com/blog/certified-penetration-testing-specialist-cpts) | Range scenarios plus a written design assignment, both required | Add a defended viva; every executed result re-runnable by the server |
| Report required even on a fail | A report is needed to qualify for a second attempt (read, help.hackthebox.com article 12741732) | Every failed Range run produces a short incident review | The review becomes the next study plan |
| Exam after the whole path | 100% of the role path must be done before the voucher is used (read) | Level gates exist; add a readiness check per exam | Readiness radar by syllabus topic (section 6) |
| Guided to unguided ladder | Starting Point: 28 Very Easy machines with walkthroughs; Guided Mode on retired Easy and Medium machines leads with questions (read, hackthebox.com/blog/when-easy-isnt-easy) | Named hint ladder, then blind transfer labs | Guidance fades per learner as mastery rises |
| Several kinds of practice | Machines, Challenges, Sherlocks (defensive investigations), Pro Labs (multi-host networks) (report; vendor) | Seven lab families (section 4) | One shared enterprise universe across all of them |
| One record of skill | Skill reporting mapped to NIST NICE and MITRE ATT&CK (report; vendor) | Skill map per external syllabus | Evidence chips tied to reproducible runs |
| Live target on demand | Browser Pwnbox or VPN (read) | A browser Range, no virtual machines | Deterministic, so runs replay, share and verify on the free tier |

HTB's scale figures (25+ paths, 355+ modules, 1,775+ labs) are vendor-stated, via the cyber report.

Where HTB is structurally weak (inference, to test):
- **Slow credential feedback.** Review takes up to 20 business days (read). Our executed tier scores instantly; only the human tier waits.
- **Flags prove outcome, not reasoning.** The report is the only reasoning evidence and is marked by hand. A viva from the learner's own work tests reasoning directly.
- **Walkthroughs are allowed.** HTB says write-ups are fine for building skills (read). Good for learning, weak for assessment. Our assessed scenarios take per-learner seeds (different traffic, costs, latencies), so the method transfers and the answer cannot be copied (`variant()` in the kernel).
- **It does not teach this field.** Neither HTB nor the other leaders in `COMPETITIVE-ANALYSIS.md` offer a graded architecture programme (absence in search, not proof).
- **AI is banned in the exam** (read). Our Level 4 teaches agent architecture, so we can run the Range with AI allowed and test judgement in an AI-free viva. Owner decision D5.

## 3. Where the Architecture Academy stands (from the repo zip of cp61)

The content spine is strong; the verification layer is the gap. All six levels exist (109 lessons by the cp54 count).

| Area | In the repo today | Gap |
|---|---|---|
| Lab verification | Health checks test structure and effort, never correctness; labs end in a self-scored rubric | No executable check of a design; no objective flag |
| Practice tools | Calculators and a scenario linter (`tools/level-tools`: downtime, error budget, Little's law, latency budget, scenario testability) | They do not simulate a system, inject failure or take a learner's model |
| Calibration | CP55: self-marking over-reports on the hardest tasks | No weak, partial, strong samples; no peer marking; no viva |
| Retrieval | Level 1: 206 items and 5 mocks. Level 3: 5 per lesson. Levels 4 to 6: 3 per lesson, correct option longest in over 90% | No mixed-review mocks above Level 1; no cross-level interleaving |
| Case variety | Mostly Doubles-to-Go and ClinicBook | Little transfer across embedded, regulated, data-heavy, public-sector |
| Exam practice | cp55: three written assignments, nine-row rubric, 30 defence questions, two gradient-scored scenario papers | Not integrated into the levels; no staged rehearsal |
| Player mechanics | Next-step panel, hint ladder, reset, streak rule, skill map specified (G1 to G7), not built | Engine work waits on the platform chat |
| Credential | Assessed tier (named assessor, live defence, signed Open Badges 3.0) built; key not yet made | Not the headline; no run evidence attached |
| Evidence of effect | None; no learner measured (G11 to G13) | Cannot claim "more effective" |

Keep: the finished-product rule, source dating, honesty rules, encrypted course files, "AI reads the draft against the rubric and never holds the answer key".

**One conflict to resolve (decision D7).** `COMPETITIVE-ANALYSIS.md` section 6 says we do not build a cloud virtual-machine fleet. The cyber report's target architecture assumes containers, Kubernetes and five environment tiers. The kernel in this plan gives Tiers 0 and 1 and many Tier 2 tasks in the browser; the report itself says to use protocol-faithful mocks where real infrastructure is costly or unsafe. Decide whether live targets for Cyber Levels 4 and 5 are funded later; until then, the browser kernel serves every academy.

## 4. The Architecture Range

One browser-based kernel runs a learner's design under stress and returns objective verdicts.

**How one run works**
1. The learner writes the design as an Executable Architecture Model (EAM): components, links, capacities, replicas, timeouts, retries, costs, and their own quality scenarios with numbers. Level 3 already insists on numbers; the model makes them testable.
2. A scenario pack applies seeded injects: load spike, lost node, slow dependency, retry storm, cost cap, data growth, late requirement.
3. The simulator returns p95 latency, error rate, cost per hour and recovery time. Same model and seed always give the same result.
4. Validators return verdicts on three sets: the learner's own scenarios, hidden client scenarios and known anti-patterns. Each lab has a positive control and at least three negative tests (rule from the cyber report).
5. A run receipt records model hash, kernel version, seed and verdicts. The server re-runs it to confirm. It becomes evidence in the dossier (M2).
6. A debrief links each failure to the decision behind it, shows hint levels used, and names what to study.

Proof of concept: `tools/range/kernel.mjs` (about 120 lines) and `tools/range/test-kernel.mjs`. Tested: byte-identical output for the same seed; a weak design (2 API replicas, no cache) fails a threefold spike with 78% errors while a stronger one passes (p95 236 ms, 0% errors); losing the only database causes errors; the model hash is stable and sensitive; per-learner variants are deterministic and differ; malformed and cyclic models are refused. It is an abstraction (fluid queues, one-second ticks, no packets), its numbers are illustrative, and it has not been checked against a real system. Every lab must say what it simulates and cannot prove, and one Level 5 lesson teaches the model-versus-reality gap.

Honesty rules: hidden scenarios and keys never reach the browser or any AI helper in assessed mode (the server holds them and re-runs); scores come only from checked results; a model that passes the simulator is not shown as proof that a real system would.

Why a deterministic simulator rather than virtual machines: it runs on a low-end Chromebook, fits the free tier, replays and verifies cheaply, and extends the calculators we ship. Hobby browser simulators exist (read: a dev.to write-up of a tick-based one with placeable load balancers, caches and queues and live latency, error and cost metrics) but I found none tied to graded scenarios, credentials or a curriculum (absence in search).

**Seven lab families**

| Family | Analogue | Length | What the learner does | Machine-checked | Human or calibrated |
|---|---|---|---|---|---|
| Kata | HTB Challenges; PortSwigger variants | 5 to 25 min | Choose or tune one tactic to meet one numeric scenario; many seeded variants | Scenario flag | none |
| Workbench | Academy interactive sections | 20 to 60 min | Guided small build, acceptance checks, hint ladder | Flags plus health | short debrief |
| Incident forensics | HTB Sherlocks | 1 to 3 h | Read traces, metrics, deploy log, decision records; find the root-cause decision; write the corrective decision record | Right evidence picked, timeline order | reasoning rubric |
| Legacy archaeology | HTB machines | 1 to 3 h | Recover the as-built architecture from seeded code and config; find drift; write fitness rules | Rules run on the seeded repo: must catch planted violations, not flag clean code | documentation rubric |
| Mystery lab | PortSwigger mystery lab; unguided labs | 30 to 90 min | Unlabelled symptoms: classify the quality problem, pick the tactic, prove it in the Range | Classification and run | short justification |
| Enterprise range | HTB Pro Labs; OffSec | half a day and up | Several systems and stakeholders whose scenarios conflict; integrate or modernise within a cost cap | Verdicts on every stakeholder's scenarios | decision records and defence |
| Architecture wargame | NetWars; RangeForce drills | 2 to 4 h, cohort | Designer versus reviewer; the reviewer injects scenarios and runs an ATAM-style review; roles swap | Run verdicts | peer review calibrated to the rubric |

**Agent range (Level 4).** The learner designs tool contracts, autonomy levels, budgets and approval points; the Range runs seeded workloads with tool timeouts, bad outputs and runaway loops and checks that budgets, approvals and tracing hold. This is the practical form of the iSAQB AGENTA topics (rules inside agent loops, guardrails, context and harness engineering).

**By level**

| Level | Range work | First win inside ten minutes |
|---|---|---|
| 1 Foundations | Katas on views and quality scenarios; workbench on one small system | Run a three-box design and see one scenario fail |
| 2 arc42 | Legacy archaeology: recover the as-built documentation of a seeded system | Spot one drift between document and code |
| 3 Quality and decisions | Executable scenarios, option comparison by simulation, incident forensics | Meet a latency scenario by changing one tactic |
| 4 Agentic AI | Agent range with budgets, approvals, failure modes | Stop a runaway tool loop with a budget |
| 5 Governance and evolution | Drift detection, fitness functions, three-year change and debt simulation | Write one rule that catches a seeded violation |
| 6 Lead architect | Enterprise range, wargame, portfolio and viva | Resolve two stakeholders whose scenarios conflict |

## 5. Beyond HTB: learning-science upgrades

| Upgrade | Evidence and limits | Design |
|---|---|---|
| Defend to pass: viva on every capstone | 203 programming students, 11,093 tasks checked by short viva; 98.1% demonstrated; over-claims (1.9%) clustered in the hardest tasks, 17.6% on the last nine (Sharma and colleagues, arXiv 2609.38951, via CP55). One course, one-sided design | 3 to 5 probing questions generated from the learner's artefact, answered in the browser; assessed tier adds a human examiner |
| Calibrated marking | Same study; Level 6 is our hardest | Weak, partial, strong samples for every Level 3 to 6 lab; peer-marking sheet (CP55 backlog 2) |
| Attempt first, then teach | Meta-analysis, 33 articles, 118 comparisons: scaffolded versus unscaffolded problem-first g = -0.08 (not significant); problem-first versus other preparation g = 0.22 (not significant); bias-adjusted 0.55 and 0.64 (read, research-collection.ethz.ch/handle/20.500.11850/492056). Mixed | Learner toggle on Range katas, measured; not the default until our data agree |
| Hints that fade | Randomised trial of a redesigned cyber range, N = 144: embedded hints and immediate feedback improved experience and completion or time, equal knowledge outcomes (report) | Six-level ladder (orient, concept, method, scaffold, interpret, model solution), never auto-opened, use shown in the debrief; fewer offered as mastery rises |
| AI for first exposure | Harvard randomised crossover, 194 students, one physics course: AI tutor beat in-class active learning, effect about 0.63 (cautious estimate), median 49 versus 60 minutes; tutor worked stepwise from supplied reference solutions; content was understand, apply, analyse level, so synthesis is untested (read, Ponti and colleagues, Scientific Reports 2025, PMC12179260) | Tutor holds lesson text, not the answer key; coach reads the draft against the rubric; humans for argument quality and high-stakes calls |
| Retrieval, spacing, interleaving | Rowland 2014: retrieval beat restudy in 81% of comparisons, g = 0.50 (CP55). Report cites a 2026 meta-analysis of 53 studies: retrieval 0.37, spacing 0.20, interleaving 0.40 | Mixed-review mocks above Level 1; a daily five from the learner's weak items across levels; closed-book by default |
| Brief, run, debrief | Simulation-based education: aligned objectives, structured briefing and debriefing, mastery pacing (report) | One-screen brief, a run, a debrief naming the decision behind each failure |
| Variants and rotation | HTB retires machines and publishes walkthroughs; BTLO keeps achievements when content retires (report) | Per-learner seeds for assessed runs; permanent mastery separate from any seasonal board |

How we would know: pilot about ten learners with pre-test, post-test, a four-week delayed retention check, one blind transfer lab, hint use and time on task; randomise the attempt-first toggle inside the pilot; publish the result whatever it shows.

## 6. Objective 2: accreditation and exam alignment

Status note, 2026-12-02 (cp64): the owner has set accreditation and credit points aside until after launch (a partner application later). Treat the iSAQB credit-point table below as background only. The build driver for objective 2 is skill coverage: the practice formats and the core skills each external exam tests, as set out in `docs/architecture-academy/IMPLEMENTATION-PLAN.md` and the master report.

Build Practitioner (after Level 3) and Master (after Level 6) backwards from the exams graduates will sit, and copy each exam's format in practice. One dependency is outside our control: the iSAQB advanced exam needs 70 credit points with at least 10 in each of three competence areas, and only iSAQB-accredited providers may offer and conduct advanced-level training (read 2026-12-01, isaqb.org FAQ). Our courses are independent self-study and award none. Everything below is topic overlap and rehearsal, never equivalence, credit or a pass guarantee. Wording rules in `CLAUDE.md` stand.

| External exam | Format (read 2026-11-29 to 2026-12-01) | Instrument | State |
|---|---|---|---|
| iSAQB CPSA-F | about 40 multiple-choice questions, about 75 minutes, 60% | Five timed mocks from the 206-item bank | Built; check mock shape against 40 questions and 75 minutes |
| iSAQB CPSA-A part 1 | Written assignment, about 40 working hours, up to 3 months, 40 pages plus 10; 5 to 10 subtasks | Staged rehearsal: six timed sittings on one case, with weak, partial, strong samples | Three assignments and a nine-row rubric built; staging and samples to build |
| iSAQB CPSA-A part 2 | Oral defence by call, 30 to 60 minutes, two examiners; both parts must pass | Viva engine: 30 fixed questions plus questions generated from the learner's assignment | 30 built; generated questions to build |
| TOGAF Part 2 (OGEA-102) | 8 scenarios, gradient-scored (5, 3, 1, 0), 90 minutes, 60% | Gradient-scored scenario papers | Two built; more cases needed |
| Open CA (Open Professions) | No exam: experience, written evidence, references, peer-review board interview | Level 6 dossier and a board-interview simulation | Dossier specified; guide and simulation to build |
| SEI Software Architecture Professional Certificate | Four SEI courses within two years, the last titled Examination of Software Architecture; exam format not on the page (read, sei.cmu.edu credentials page) | Topic overlap with Levels 1 to 3 | Map once syllabi are read |
| AWS Solutions Architect Professional (SAP-C02) | 65 scored questions, pass 750 of 1,000, domains 26, 29, 25, 20% | Design-principle domains only | Not a target; no vendor labs |

Not verified: IASA CITA (its pages returned no content); SEI ATAM Evaluator certificate (seen only in search titles); Azure AZ-305 and Google Professional Cloud Architect (never read).

**The iSAQB lever.** The advanced level has 22 modules (read 2026-12-01, isaqb.org level overview). Five overlap Levels 2 to 4, and two are new for AI: AGENTA (introduced 4 August 2026; 10 technological, 20 methodical points; at least three days) and SWARC4AI (20 technological, 10 methodical; its curriculum was German-only when read, English to follow).

| Intellica level | Closest iSAQB advanced module (overlap to verify against each curriculum) | Points: technological / methodical / communicative |
|---|---|---|
| 2 Mastering arc42 | ADOC Architecture Documentation | 0 / 20 / 0 |
| 3 Quality and decisions | ARCEVAL Architecture Evaluation | 0 / 20 / 0 |
| 3 Quality and decisions | REQ4ARC Requirements for Software Architects | 0 / 20 / 10 |
| 4 Agentic AI | AGENTA Architecture for Agentic Software Engineering Contexts | 10 / 20 / 0 |
| 4 Agentic AI | SWARC4AI Software Architecture for AI Systems | 20 / 10 / 0 |
| 5 Governance and evolution | IMPROVE Evolution and Improvement of Software Architectures | 10 / 20 / 0 |
| 5 Governance and evolution | GREEN Green Software | 10 / 10 / 0 |
| 6 Lead architect | SOFT Soft Skills for Architects | 0 / 0 / 30 |

ADOC, ARCEVAL, REQ4ARC and AGENTA together carry 10 / 80 / 10 = 100 points, clearing the 70-point rule with each area at 10 or more. That is arithmetic on the published table, not a claim that any course of ours qualifies.

Proposed meaning (wording stays "independent self-study"):
- **Practitioner, after Level 3.** Completed the executed Range tasks and the staged written-assignment rehearsal for Levels 1 to 3; prepared in format and content to sit CPSA-F and to start the advanced written assignment, subject to the awarding body's eligibility rules.
- **Master, after Level 6.** Holds a dossier of reproducible Range receipts and decision records, has passed a defended viva, and has an evidence set shaped for an Open CA style board.

Decision D3: read iSAQB's provider and trainer accreditation process (the page opened did not list requirements or fees) and decide whether to seek accreditation for one module first. Until then, no page implies credit or accreditation.

## 7. One system across all academies

The cyber chat's work gives us patterns worth reusing everywhere. The common thread: one kernel, one evidence ledger, one universe.

**Patterns to adopt from the cyber report in every academy**
- Every lab is a bounded work order: brief, scope, success criteria, stop conditions, reset (report section 5).
- Label each mock with what it simulates and what it cannot prove.
- Paired metrics: pass the scenarios and keep utility (cost, latency); separate what the model said, what the policy decided and what actually changed (report, SafeClawBench item).
- Positive control, at least three negative tests, benign utility test, remediation and retest.
- Hint ladder, never auto-opened; "never imply a lab is saved when only progress is".
- Permanent mastery record separate from seasonal competition points.
- Alert-queue style case records rather than true/false quizzes (LetsDefend pattern), applied as incident review in Arc and as audit finding in Governance.
- Prime, drill, map, upskill, re-drill (RangeForce cycle) for cohort capstones.
- Source and currency governance: pinned versions, review dates, evidence class for every case.

**The Range kernel serves four ranges**

| Academy | Range | What the learner runs | Machine-checked flags |
|---|---|---|---|
| Architecture | Architecture Range | A design under load, failure and change | Scenario verdicts, fitness rules on a seeded repo |
| Cyber | Cyber range, browser tier first | Protocol-faithful mocks: log investigations, detection rules against seeded telemetry, an agent tool gateway under injection, tabletop timelines | Detection catches planted events and not benign ones; policy blocks the side effect (not only the model refusal) |
| AI for Business | Operations range | A fictional small business running an AI-agent workflow for 90 simulated days | Cost, error rate, escalation load and payback against targets |
| AI Governance | Inspection range | A regulator or auditor asks for evidence; notification clocks run after an incident | Control-to-evidence traceability, clock compliance, no unsupported claim |

**One universe.** The cyber report proposes the fictional Asterion Group across its six courses; Architecture uses Doubles-to-Go and ClinicBook; `DIFFERENTIATION.md` section 3 proposes one reference agent system across academies. Proposal: one fictional group with several business units (Doubles-to-Go becomes one), so the architect designs it, the security student attacks and assures it, the governance student audits it and the business student deploys it. This also fixes the single-domain case gap (CP55 finding 6). All figures stay labelled Illustrative. Decision D2.

**One evidence ledger.** Run receipts (model hash, kernel version, seed, verdicts) feed the dossier (M2), the assessed tier and the transcript. Option for the owner (D8): anchor each receipt's hash with VeriChain, so an employer can verify a learner's run independently. It ties the academy to your own stack, but I have not checked the VeriChain interface for this use.

**One engine.** G1 to G7 (next-step panel, hint ladder, reset, streak rule, skill map) are built once by the platform chat. The Range panel is a new engine component and joins that list.

## 8. Build order by dependency and gate (no calendar)

Decisions first (owner):

| ID | Decision | Default if no answer |
|---|---|---|
| D1 | Kernel lives as plain JavaScript modules usable in the browser and in a Cloudflare Worker (no build step) | Yes |
| D2 | One universe across academies, and its name | Group with units; name Asterion from the cyber report |
| D3 | Ask iSAQB about provider accreditation for one module | Read the process first |
| D4 | Pilot with about ten learners and publish the result | Yes, before any outside claim |
| D5 | AI allowed during Range runs, forbidden in the viva | Yes for Levels 4 to 6 only |
| D6 | Verified server re-run needs a new route in `worker/cert-api.js` (shared file) | Platform chat adds it |
| D7 | Fund live targets for Cyber later, or stay browser-only | Browser-only until decided |
| D8 | Anchor receipts with VeriChain | Not yet |

Stages, each gated:
1. **Kernel spec and v0.** Done in cp62 as `tools/range/`. Gate: tests pass in Node and in a browser (SubtleCrypto for the hash), and one more person reproduces a receipt.
2. **First vertical slice**: one Level 3 lab ("the lunchtime spike" for an invented food-ordering system), end to end: model editor, run, verdicts, debrief, receipt, hint ladder. Gate: three outside learners finish the first win in ten minutes; hidden scenarios never appear in the page source.
3. **Calibration layer**: weak, partial, strong samples for Level 3 to 6 labs, viva generator, recall to 5 per lesson with mixed-review mocks (CP55 backlog 1 to 3). Gate: lint clean; a second marker agrees with the samples.
4. **Lab families by level**: katas, forensics, archaeology, mystery, enterprise range, wargame, agent range, in the order of the level table. Gate per family: positive control and three negative tests.
5. **Exam rehearsal**: staged CPSA-A assignment, board-interview simulation, more gradient scenarios. Gate: someone who has taken the external exam reviews it (G11 to G13).
6. **Assessed headline and dossier** with receipts; **pilot published**. Needs accounts for sync (deferred by the owner).
7. **Other academies adopt the kernel** after the stage 2 gate; each writes its own scenario packs.

## 9. What was and was not verified

Read (opened, 2026-11-29 to 2026-12-01): HTB certifications help article; HTB CPTS blog; HTB "when easy isn't easy" blog; iSAQB advanced module overview, AGENTA and SWARC4AI announcements, FAQ on who may offer advanced training, provider page; SEI Software Architecture Professional Certificate page; the problem-first meta-analysis record (ETH Research Collection); the Harvard AI tutor trial (PMC12179260); one browser simulator write-up (dev.to). The repo zip (cp61) and the cyber report v7.

Not verified: everything the cyber report states about competitors and 2026 studies (T1GER, the retrieval, spacing and interleaving meta-analysis, the AI feedback meta-analyses); HTB counts; IASA CITA; SEI ATAM Evaluator; iSAQB provider requirements and fees; learner demand for any of this; whether a simulator's verdicts transfer to real design skill (the pilot answers that); the kernel's behaviour in a real browser.

Honest limits of the kernel: a fluid abstraction, simplified end-to-end maths (worst child chain), per-node retry model only, no data-consistency or security modelling yet. It proves the determinism and verification idea, not simulation fidelity.
