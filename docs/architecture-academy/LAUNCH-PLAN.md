# Architecture Academy: plan from cp83 to launch

Written 2026-12-09 (cp83, arch). Replaces section 3 (the zip roadmap) of `IMPLEMENTATION-PLAN.md`, which stays as the record of the cp64 plan and its decisions D1 to D17. Research behind it: `docs/research/arch-frontier-and-competitor-round-2026-12-09.md`. Read with `LAB-STANDARD.md` and `docs/platform/EVIDENCE-AND-CLAIMS.md`.

Owner direction, 2026-12-09: be on par with or ahead of the Cyber Academy, TryHackMe and Hack The Box on real hands-on labs after lessons, with prompting that lets a learner finish every lab without getting stuck; teach learners to produce architectures that agents and teams can use; build so that "best in the world" can be claimed honestly later, and not claimed before. Use the way we work as course content.

## 1. Where we stand (checked in the repo on 2026-12-09)

| Measure | Architecture | Cyber (registry only) | Source |
|---|---|---|---|
| Range labs | 4 after cp83: Levels 3, 4, 5 and 6 each have one; Levels 1 and 2 have none | 3 (one legacy, two draft) | `tools/range/labs/*.json` |
| Labs at gold quality | 3 after cp83 (the spike, the desk, the merger); the drift is draft until its engine is stable | 0 | registry |
| Lessons with a practice task after them | 0 of 109 (the Level 1 to 3 lessons end with recall questions) | not checked | repo |
| Quiz cue lint | Levels 3 to 6 clean after cp71; Level 1 lesson checks 97% flagged | not checked | `tools/lint-quiz.mjs`, cp64 plan |
| Per-learner seeded variants, receipts, server re-run | yes in every lab; server re-run switched off (D17) | agent-incident on its own engine | cp71, cp81 |
| Contingent hint ladder, reset, decision record with rubric, sample records | yes in every lab | not checked | cp78 |
| Save and resume, export and import of work | decision record and settings in this browser only | not checked | `lab.js` |
| Progress, mastery and badges across labs | none | not checked | platform owns accounts |
| Outcome data (learning gain, completion, time stuck) | none; the pilot kit H1 is queued | none known | claims register |

Reading: the strongest single-lab mechanics are in place; coverage is the gap. 4 labs for 109 lessons is not "a lab after each lesson". TryHackMe and Hack The Box attach a task to every section and give hint, cheat sheet and solution on demand (see the research note); we do not yet.

## 2. The practice model (what "a lab after each lesson" will mean)

Platform's card tiers are micro (10 to 20 minutes), standard (21 to 60) and flagship (61 to 120). Every lesson gets a task; every level gets flagship work.

| Layer | Count | Time | What it is |
|---|---|---|---|
| Do-it-now task | one per lesson, 109 | 5 to 15 min | A small task on the lesson's own idea with a deterministic checker and a specific message for each wrong answer: classify, build a quality scenario, write or repair a decision record, find the violated rule in a structure, estimate a capacity with a tolerance |
| Level lab | one per level, 6 | 45 to 60 min | The Range labs (seeded, receipt, changed condition, decision record). Built for Levels 3 to 6; Levels 1 and 2 to do |
| Studio | two or three across the course | 90 to 120 min | The learner produces an architecture pack: arc42 sections, decision records with status, constraints written as checks, and an agent hand-over file; then the pack is replayed (section 4) |

The micro task is a new engine and needs an engine request to platform when its design is ready (REQ-0204, filed with that step, not before).

## 3. The never-stuck contract (applies to every task and lab)

1. **Starter state.** Every task opens with something to change, never a blank page.
2. **Specific feedback.** A check says which part failed and why in plain words, not just "wrong".
3. **Hint ladder.** Question, targeted question, clue, partial answer, as in cp78. Unlocks follow attempts, not the clock alone.
4. **Worked solution after real attempts.** Unlocks after three failed checks or on request after the fourth hint. Using it is recorded in the receipt and lowers what the receipt can claim, but never blocks the next lesson. This copies the idea of HTB's Show Solution and keeps it honest.
5. **Cheat sheet.** One short reference card per task: the terms, the formula, the rule.
6. **Reset and resume.** Reset to the starter state; progress saved in the browser and exportable, so a closed tab never loses work.
7. **Skip with a reason, return later.** The learner can leave a task and come back; skipped tasks stay visible.
8. **We measure being stuck.** Hint use, failed checks and abandon points are logged locally and exported with the receipt, and the pilot reads them. A task where more than a third of learners reach the solution is rewritten.

## 4. Architectures that agents and teams can use (the differentiator)

Not a claim: a design bet to test in the pilot. The research note finds that the repository's written decisions decide what an agent does, and that no structure is established. The course will teach, and the Range will practise:

- **Agent pack.** Architecture written so a person or an agent can act on it: decision records with status (accepted is binding, proposed is context, superseded is history), constraints written as checks, a short hand-over file naming what must not change and who decides, diagrams as text.
- **Replay.** A deterministic stand-in for an agent follows a seeded list of tasks against the learner's pack. It breaks any constraint the pack does not state or states ambiguously, and the receipt shows which task broke which missing statement. It is a stand-in, not a language model, and the page says so. A later option, if the owner approves it: the learner runs the same tasks with their own model and key.
- **Conformance.** The drift lab (Level 5) is the first piece: decisions turned into checks.

## 5. Steps to launch

Numbers are the shared cp sequence: each step takes the next free number when shipped, after reading every other lane's newest cp. "Research focus" is the question each step's research round answers. Every step ships: its overlay, `docs/handoffs/cp<N>-arch.md`, a patch script when a shared file changes, and any requests in `docs/board/`.

| Step | Contents | Needs | Research focus |
|---|---|---|---|
| cp83 (this) | Research round, this plan, the drift installed (page, card, registry, server hook, tests), the two older labs promoted to gold | cp80 answers | competitors and frontier (done) |
| S2 (delivered in cp91) | Never-stuck layer v1 on all labs: save and resume, export and import, worked-solution gate, cheat sheet per lab, next-step checklist, keyboard and screen-reader pass; lesson, lab and question registry with a completeness gate (B1) | REQ-0203 answered for the shared progress shape | HTB and Skills Boost lab mechanics; WCAG for interactive tasks |
| S3 | Do-it-now engine design and the Level 1 set (14 tasks), Level 1 recall-check repair (70 items, A4), a Level 1 flagship lab | REQ-0204 (engine) | task checkers that give specific feedback; productive failure |
| S4 | Level 2 set (19 tasks), Level 2 source comparison (B2), Level 2 lab on arc42 traceability | owner confirms where the 19 lessons were authored | arc42 and 42010 correspondence checking |
| S5 | Level 3 set (20 tasks), Level 3 assignment mode (E1: task-led, not arc42-shaped, AI off in rehearsal, two-marker sheet) | S3 engine | iSAQB rules, assignment practice |
| S6 | Level 4 set, Agent replay engine and the lab "The hand-over" (agent pack) | engine request | spec-driven development, AGENTS.md and ADR practice, agent evaluation |
| S7 | Level 5 set, the lab "The board" built from our own process (section 6) | S6 | governance, Conway, fitness functions |
| S8 | Level 6 set, capstone studio on a complete agent-ready pack, Open CA dossier mode (E2) | S6, S7 | Open CA and board rehearsal |
| S9 | Calibration samples and peer-marker sheets for Levels 3 to 6, mixed-review mocks, recall to five per lesson (G1) | S2 to S8 | assessment reliability |
| S10 | Certificate trust correction (D3): completion kept apart from executed, verified and defended evidence; the claims audit of every public page | platform | assurance cases |
| S11 | Pilot kit (H1): consent text, pre and post test, delayed check, transfer task, hint log, report template | S9 | learning-gain design, sample size |
| S12 | Scale, quota, low-end device and accessibility checks (H2); fix list from the pilot | S11 results, platform | performance and WCAG |
| S13 | Launch audit: every lab re-run on a fresh tree, every claim at its evidence level, owner review pack, release candidate | all | none |

S2 and S3 go first because they change every lab the learner meets. S11 needs real learners and is the owner's call.

Launch means: a learner can start at Level 1 and finish a task after every lesson without being stuck for good; every Range lab is gold; Levels 3 to 6 each have a lab; the claims scan is clean; the pilot has reported. It does not mean accreditation, which waits until after launch.

## 6. Our own process as course content

The Academy is being built with the practices it teaches. Each of these is a real, dated episode in this repository and becomes a case, a task or a lab, with names and private details removed (owner approves before use).

| What we do | What it teaches | Where it goes |
|---|---|---|
| `owners.json`: each lane edits only its own paths | Conway's law, ownership, contracts between teams | Level 5 lab "The board" |
| Checkpoint numbers shared by five chats, collisions at cp63, cp69 and cp79 | Integration failure without a lock; what a shared sequence needs | Level 5 case "The collision" |
| `REQ-*` requests answered before touching protected files | Escalation, decision rights, cross-team dependencies | Level 5 and 6 tasks |
| ADR number ranges per lane, state words Planned, Built not live, Built live | Decision log governance; honest status | Level 2 and 5 tasks |
| Idempotent patch script with an exact-match anchor and a mark; a mark that did not match its inserted text re-applied the patch | Safe, repeatable change; testing by running twice | Level 4 task and lab step |
| Golden test freezing engine behaviour; conformance test failing when a lab has no registry row | Fitness functions and characterization tests | Level 3 and 5 tasks, the drift |
| Calibrating a lab with a passing reference and negative controls over many seeds | How to evidence an architecture claim | Level 3 task, Level 6 dossier |
| Evidence ladder E0 to E5 and the claims register | The claims you can honestly make about an architecture | Level 6 dossier |
| Copying files from a stale branch over newer work | Configuration management, branching, rollbacks | Level 4 postmortem task |
| Handoff files with fixed front matter | Hand-over documents that a person or agent can act on | Studio, agent pack |

## 7. Keeping the chats in step

- Every step's handoff states what changed, the state words, what is verified and not, what it needs and what is next. Shared files change only by patch.
- Requests: REQ-0203 (this checkpoint) asks platform for a shared progress and mastery shape and for the never-stuck contract to enter `LAB-STANDARD.md` so cyber, AI governance and AI for business can adopt it. REQ-0204 follows when the do-it-now engine is designed.
- Each step reads every other lane's newest handoff before numbering, and records a research round in `docs/research/arch-*.md`.

## 8. Decisions I need from the owner

1. Approve the practice model (section 2): one do-it-now task per lesson, a lab per level, a few studios. Default: yes.
2. Approve the agent-pack strand and the replay stand-in (section 4), with "own model and key" as a later option. Default: stand-in only.
3. Approve using our process as course content (section 6) with private details removed. Default: yes, after you read each case.
4. Whether streaks and leaderboards are tested in the pilot. Default: no streaks or leaderboards at launch.
5. The price ladder, the payment method, the hero wording and D16 are still open (see the handover).

**Numbering note (2026-12-12):** cp86 to cp90 were taken by other work while S2 was built, so S2 shipped as cp91. A number is taken only after the owner has uploaded the previous cp, never planned ahead; later steps are numbered when they ship.
