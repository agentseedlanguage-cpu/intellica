# Software Engineering Academy: rework plan (arch, 2026-12-12)

Owner request (2026-12-12): rename the Architecture Academy as the **Software Engineering Academy**; make it a complete software-engineering-principles academy for agentic environments and agent-augmented coding; base it on current research and on Intellica's own process (human in the orchestration layer, rigorous documentation, no prototypes or MVPs: full production architecture first, built toward in increments that go live as they are ready); cover requirements engineering, lifecycle and process, security and the rest of the discipline. Research: `docs/research/arch-se-academy-research-round-2026-12-12.md`. This plan sits beside `LAUNCH-PLAN.md`, which it amends (the do-it-now tasks and labs become agent-era practice; see section 5).

State: **Planned.** Nothing in the live academy has changed. Status words are Planned, Built not live, Built live.

## 1. Decisions taken and assumptions

| # | Decision | Source |
|---|---|---|
| 1 | Keep the six levels, certificates (Practitioner after 3, Master after 6) and exam preparation. Add agent-era practice to every level and fill the software-engineering gaps inside the levels, with new modules. | Owner, 2026-12-12 ("yes to your recommendations... easiest route") |
| 2 | The academy must fit a full software-engineering curriculum: requirements engineering, lifecycle and process, security, construction, testing, operations, configuration management and the rest (section 2). | Owner, 2026-12-12 |
| 3 | **Assumed, owner did not answer:** rename everywhere, with the new address `/training/software-engineering-academy/` and the old address kept as a redirect. Nothing is sold yet, so this is the cheap moment. The switch happens once, at the end of the content work, not page by page (a half-renamed site is worse than either name). Shared pages need platform (REQ-0205). | Arch, default |
| 4 | **Assumed, owner did not answer:** Intellica's own process is taught as a named, documented practice, each claim carrying its evidence label (our own use, no controlled study), next to the published research. No claim of being ahead of the literature until evidence exists. | Arch, default; fits `EVIDENCE-AND-CLAIMS.md` |

| 5 | **Confirmed 2026-12-12:** Level 1 grows to 28 lessons and Level 5 to 27; no split (more lessons are welcome). Level 1's new lessons (including the 14 planned) are marked "beyond the exam syllabus", exam readiness stays a separate module. | Owner |
| 6 | **Method, in the owner's words:** not "no prototypes". Design the whole production system and **sign the design off before any coding starts**; then build in stages. The first stages act as prototypes or MVPs but are small, working parts of the signed-off whole, and go live as they are ready. The curriculum calls this **signed-off design, staged build** and aligns with the academic findings (approval-gated specification stages, delegation with verification) as closely as the evidence allows. The counter-case lesson becomes "when a signed-off design turns out to be wrong": change control, revisiting the design, and when a throwaway spike is the right tool. | Owner |
| 7 | Level names move toward software engineering vocabulary where it fits; most names stay (section 9). | Owner |

Tell me which of 3 or 4 you want changed.

## 2. Coverage against SWEBOK V4 (the checklist)

Assessed from level and module titles, not lesson by lesson. The lesson-by-lesson audit is step 1 below. S = strong, P = partial, G = gap.

| SWEBOK V4 area | Today | Where it lands |
|---|---|---|
| Software requirements | P (L1: 2 lessons) | L1 new module "Requirements engineering": elicitation, specification, validation, acceptance criteria, specs an agent can act on |
| Software architecture | S | L1 to L6 as now |
| Software design | P | L1/L3: detailed design, patterns, APIs, domain modelling, design for agents |
| Software construction | G | L4 new module "Building with agents": the delegate-and-verify loop, code review of generated code, refactoring, comprehension debt |
| Software testing | P (L4 evaluation) | L3 new module "Verification": test strategy, property and contract tests, evaluating agent output, seeded-defect exercises |
| Engineering operations | P | L5 new module "Delivery and operations": CI/CD, incremental release, feature flags, observability, incidents |
| Software maintenance | P (L5 evolving systems) | L5 as now plus legacy and brownfield with agents |
| Configuration management | G | L4/L5: version control, branching, releases, change control, checkpoints and ownership lanes (our process) |
| Engineering management | P | L6: adoption, team structure, measuring agent impact (METR lesson) |
| Software engineering process | G | L1 primer (lifecycle models, agile, spec-driven) and L5 "The orchestrated build" |
| Models and methods | P (arc42, C4) | L2/L3: modelling for humans and agents |
| Software quality | S | L3 as now |
| Software security | G here (Cyber Academy has the depth) | Secure-by-design, threat modelling and least privilege for agents in L1/L3/L4; link to the Cyber Academy for depth; no duplication |
| Professional practice | P (L6) | L1 (ethics, declared AI use), L6 as now |
| Engineering economics | P (L6 business case) | L6 plus cost of agents (tokens, review time) |
| Computing, mathematical, engineering foundations | G | L1 short primer, linked self-checks |

## 3. The spine: five competencies, four evidence obligations

From the research (ACCEL pillars, AASEE obligations; both are proposals, not validated):
- **Competencies** in every level: specify intent; orchestrate and delegate; verify and evaluate; govern and be accountable; keep learning.
- **Evidence obligations** in every lab and task: **explain** (say how it works), **verify** (test it), **modify** (change it under a new condition), **account** (record who decided, what the agent did, what you checked). The changed-condition run and the decision record already do three of these; "account" becomes a labelled field in the record and in the receipts.
- **Delegation must not outrun verification:** early tasks restrict generation; autonomy grows as the learner shows they can verify. This is the rule behind the order of the levels.
- **Assessment:** the judgment record (briefs, reasons, checks, reflection) is graded, not the code; some mocks stay AI-free.

## 4. New material (counts are targets, set by the audit)

| Level | Adds | About |
|---|---|---|
| 1 Foundations | Engineering foundations and lifecycle (7, including construction basics, testing fundamentals and version control); Requirements engineering (4); Working safely with AI tools (3) | 14 |
| 2 arc42 | Handover documents, agent instruction files, decision records and briefs as living documents (extends the existing "AI and agents" module) | 3 |
| 3 Quality and decisions | Verification and testing (5); secure design basics (1) | 6 |
| 4 Agentic AI | Building with agents (specify, delegate, verify, review, integrate; change control for agent work); the "hand-over" lab; Agent replay | 8 |
| 5 Governance and evolution | Delivery and operations (5); process and lifecycle; **The orchestrated build** (signed-off design, staged build that goes live in increments, human in the orchestration layer); brownfield with agents | 11 |
| 6 Lead Architect | Adoption and measurement; team roles; cost of agents; accountability when agents act; how juniors learn when agents write the code | 5 |

46 new lessons on top of today's 109 (155 in all), each with a do-it-now task, and a lab in every level. Seven of the 46 overlap the topic of a live lesson and are scoped against it in `CURRICULUM-MAP.md`. Level 1 grows from 14 to 28 lessons. New labs: The brief (L1), Cold start (L2), Test the tests (L3), The hand-over (L4), The board (L5).

**The orchestrated build** is a Level 5 course module with a lab. Content: why sign off the whole production design before coding; how a stage is chosen so that it is a small, working, live part of that design; how a stage is gated; the handover document, numbered checkpoint, ownership lane, request-between-teams and evidence-label practices; what the published gated-workflow and delegation studies found and where they differ; **the honest counter-case: when a signed-off design turns out to be wrong** (the risks of designing ahead, change control and re-approval, when a throwaway spike is the right tool); how to audit your own process. Labelled **our own practice, not independently evaluated**.

## 5. Effect on the launch plan

- S3 (do-it-now engine) tasks become the delegation-verification loop: write the brief, run it (a deterministic stand-in agent, not a language model), review the result against the brief, record the resolution.
- The Agent replay strand moves earlier (Level 4) and the "board" lab (our own decision process) becomes part of The orchestrated build.
- Lab standard gains the four obligations (request to platform, REQ-0206).
- Cyber Academy owns security depth; arch links to it and checks overlap with the cyber lane before any security lesson is written (note on REQ-0205).

## 6. Rename mechanics (assumption 3)

Blast radius found 2026-12-12: "Architecture Academy" or the address appears in about 32 files under `site/` and 79 under `tools/`, `worker/`, `functions/` and `docs/`. Arch changes only its own paths (the academy pages, `tools/arch-academy/`, levels, labs, certificates text). Platform changes the catalogue, home, overview pages, nav, certificate worker text and routes. Order: (1) agree names and address (REQ-0205); (2) build everything under the new name behind the old address; (3) one switch checkpoint: new address live, old address redirects, catalogue and certificates updated together; (4) claims scan and link check. Level names keep "Architecture" where the content is architecture (the Lead Architect level, for example).

## 7. Steps (numbers are taken only when the owner uploads the previous cp)

1. **Curriculum audit and map (done in this checkpoint: `CURRICULUM-MAP.md`, `curriculum-map.json`, `tools/test-arch-curriculum-map.mjs`).** Tag every lesson, lab and question with a SWEBOK area, a competency and the evidence obligations; a generated register and gap list. Feeds the lesson/lab/question registry already planned (B1).
2. **Requirements and lifecycle (Level 1) new modules**, tasks and a Level 1 lab.
3. **Verification and secure design (Level 3)** modules, tasks, lab changes.
4. **Building with agents (Level 4)**, change control, the hand-over lab, Agent replay.
5. **Delivery, operations and The orchestrated build (Level 5)**, with the process lab.
6. **Level 6 additions** and the capstone.
7. **Rename switch** with platform, then the calibration, certificate trust and pilot steps from `LAUNCH-PLAN.md`.

Each step starts with a research round (this note and `arch-se-academy-research-round-2026-12-12.md` are round one) and ends with the usual verified and not-verified list.

## 8. Not claimed

No claim that the curriculum is complete, current, or ahead of the literature. The research sources are mostly proposals and small observational studies; our process has an internal audit trail, no control group. A coverage claim ("covers every SWEBOK area") needs the audit, then an owner-approved wording.

## 9. Open for the owner

1. Assumptions 3 and 4 above: confirm or change.
2. Level names (proposed, display names only; internal ids and certificate records stay): L1 Software Engineering Foundations; L2 Documenting Software Architecture with arc42; L3 Software Quality, Verification and Decisions; L4 Engineering with Agents (Agentic AI Architecture stays as a module); L5 Delivery, Governance and Evolution; L6 Lead Architect Practice (unchanged). Confirm or change.
3. Price changes: none proposed; the owner's price ladder (L1 US$149 to L6 US$399, pass US$999) stays until he says otherwise.

## 10. What the audit found (2026-12-12)

From the first-pass tags in `CURRICULUM-MAP.md` (a working map, not a coverage claim):
- **No live lesson** covers software construction, configuration management, or the computing, mathematical and engineering foundations. Engineering process has one (5.2). These are the gaps the 46 planned lessons close first.
- **Already strong:** architecture, management, professional practice, quality, economics.
- **Agents:** 28 of the 109 live lessons already deal with agents (all 16 of Level 4); Levels 1, 3 and 5 have two or fewer.
- Several proposed ideas turned out to overlap live lessons (for example failure modes in 4.13, research on AI-assisted engineering in 6.13, teams across humans and agents in 6.6). Those are widened, not duplicated.
- The steps and order are in `SE-ACADEMY-LAUNCH-PLAN.md`.
