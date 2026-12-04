# AI Governance Academy: master specification (cp63, 2026-12-02)

The AI governance counterpart of the Architecture Academy master report (v7) and the cyber report: same section order, applied to AI governance. Internal working paper; nothing here is public copy. Rules in `docs/platform/POSITIONING.md` and `CLAUDE.md` apply: finished-state wording, no negative self-description, invented cases labelled Illustrative, no outcome claims without data. Status words: **built** (in the repo and tested), **specified** (decided here, not built).

## 1. Executive direction
Objective (owner, 2026-11-30): the best AI governance programme in the world, built so that the claim can be made honestly when the work is complete. A public claim is a later marketing task. Audience: business owners and managers and anyone who must govern business processes while AI use grows. The course is functional: a learner leaves with tools, protocols and compliance processes running in their own organisation. Scope: the whole organisation, all industries, compliance-heavy sectors first (finance and insurance, energy and utilities, health, public sector).

Proposition: AI governance is a discipline of evidence, not a policy document. Learners build one governance pack for their organisation, and the academy lets them prove that pack holds (traceability, evidence, clocks) before anyone external asks.

## 2. Baseline after cp63
Built: academy hub (12 pages); Level 1 course `ai-governance-foundations` (12 lessons, 60 questions, 12-section pack, six-check health, two checkers); inspection range v0.1 (`tools/aigov-range/inspect.mjs`, seeded, deterministic, receipts); crosswalk to AIGP v2.1, ISO/IEC 42001, COBIT 7, AAIG, NIST AI RMF; dated source register; integration patch. Specified: Levels 2 to 6 courses; sector overlay tools; range panel in the player; AI Governance Dossier; module missions; exam banks; outside review.

## 3. Differentiation and design principles
- **Thesis.** Credentials test what you know (AIGP, AAIG, EXIN, EC-Council); universities teach law, ethics and leadership; vendors sell control libraries. Nobody in the register gives a learner a tested kit that is run against their own organisation and then inspected. See `COMPETITOR-REGISTER.md`.
- **Principles.** (1) Artefact first: every lesson ends in something kept. (2) One reference organisation (Doubles-to-Go, Illustrative) across levels, then the learner's own. (3) Rules move, so every dated fact carries its check date (currency register). (4) Evidence chips: any claim a learner makes in a pack links to a record. (5) Time-respect: short paths for low risk, full process for High. (6) Hidden checks never ship to the browser in assessed mode. (7) Nothing is uploaded; packs live on the learner's device.

## 4. Capability model
C1 See (inventory, discovery). C2 Judge (tiering, impact assessment). C3 Decide (charter, decision rights, appetite). C4 Comply (obligations, standards, crosswalk, rule clocks). C5 Procure (suppliers, contracts, dependencies). C6 Control (controls, oversight, evidence). C7 Assure (audit, testing, incidents, regulator contact). C8 Lead (strategy, board reporting, sector practice). Progressive independence: Level 1 to 2 guided with model solutions; 3 to 4 work orders with hints on request; 5 to 6 open briefs, hidden scenarios and defence.

## 5. Six-level curriculum architecture (curricula final in `tools/aigov-academy/levels.mjs`)
| Level | Modules | Lessons | Lab artefact | Module mission (proposed) | Exit gate (proposed) |
|---|---|---|---|---|---|
| 1 Foundations (built) | See your AI; Decide who decides; Rules, data and suppliers; Control, monitor and report | 12 | Governance pack, 12 sections | Walk your organisation and find the AI nobody approved | Pack passes the health check; 70 percent of recall questions |
| 2 Laws and standards | Legal landscape; Standards and frameworks; Jurisdictions and crosswalk | 14 | Applicability memo, crosswalk | Which of five invented rule changes touch your pack? | Memo reviewed against a rubric with a counsel-review note |
| 3 Assess and approve | Impact assessment; Data and documentation; Procurement; Approval | 16 | Assessment and procurement pack | Go or no-go on an invented High use | Defended decision against challenge questions |
| 4 Management system | Design; Operate; Check and improve; Integrate | 18 | AI management system pack | Run a mock internal audit of your own pack | Pack passes structure check; audit findings closed |
| 5 Assurance and incidents | Foundations; Testing; Incidents; External assurance | 16 | Audit file | Inspection day on the range | Range receipt plus recorded incident exercise |
| 6 Board and executive | Strategy; Sector practice; Leading; Whole organisation | 14 | Board pack and sector overlay | Board challenge on the pack | Recorded defence |
Curriculum expansion rule: a lesson is added only with its lab, rubric, five questions with reasons, sources with dates and a line in the coverage matrix; a lesson that cannot be tested is cut.

## 6. Lesson-to-lab teaching system
Standard anatomy (adopted from the architecture report 7.1): (1) mission and context; (2) concept; (3) worked professional example; (4) guided lab; (5) verify (positive control, three or more negative cases where a checker exists); (6) debrief; (7) retrieval and transfer (changed scenario); (8) dossier update. Level 1 has stages 1 to 5, the recall questions and a model solution built; debrief prompts, transfer variants and the dossier update are specified for Level 2 onward and retrofitted to Level 1.
Work-order schema (architecture report 19.4, applied): ID and version; role and context; mission and deliverable; starting evidence; tools and interactions; acceptance tests; hints; evidence captured; **fidelity boundary**; rubric and calibration; transfer and remediation.
Hint ladder (7.4): orient, concept, method, scaffold, interpret, model solution; learner-requested only, recorded for reflection, never a penalty. The Level 1 lab player already offers hints, common mistakes and a model solution.

## 7. Inspection Range (built v0.1; extensions specified)
Concept: the learner's pack is a model; the range runs deterministic inspections against it and returns flags and a receipt. Shapes (see `tools/aigov-range/inspect.mjs`): pack (uses, obligations with clocks, controls, evidence, approvals); request (controls, deadline in minutes, staff); incident (detection time, notices); scenario `{id,label,metric,op,value}`; variant (up to 15 percent perturbation by seed); receipt `{kernel,seed,modelHash,metrics,verdicts,passed}`. Metrics today: traceability, obligations uncovered, evidence missing, High uses unapproved or without control, orphan controls, overdue reviews, controls without owner, request minutes and overrun, late and missing notices.
**Fidelity boundary (state in every range lab):** the range checks whether a pack's own records line up and whether a stated clock was met. It cannot show that a control works, that the law says what the pack says, or that a regulator would accept the evidence. Clocks are the learner's inputs, never legal dates.
Next extensions, in order: (1) text form of the pack (the Level 1 registers compile to it) with plain-language errors; (2) evidence quality (age, owner, sampling) and sample-based testing; (3) drift readout scenarios (a seeded monitoring series with a threshold); (4) agent permission checks for Level 4 (tool scope, approval gates, budget); (5) inspector role-play prompts generated from the learner's own pack; (6) regulator-question banks per sector.

## 8. Lab families
Register build (inventory, obligations, controls); Rule clock (obligations with dated check); Impact assessment; Vendor challenge (questionnaire scoring against a supplier file); Control design with human oversight (measure reviewer change rate); Incident drill (clocks and notices); Inspection day (range); Board challenge (question defence). Each family has a rubric, three weak/partial/strong exemplars and a fidelity boundary.

## 9. Assessment, credentials and evidence
Four evidence classes (architecture 22.1): product (the pack), process (versions, range receipts), performance (defence), practice (repeated transfer on new cases). Three proof tiers (22.3): **Executed** (receipt, limited to the scenario and its fidelity), **Evidenced** (rubric-marked artefact with calibrated examples), **Defended** (learner explains their own pack and handles unseen counterfactuals). The completion certificate and the assessed tier already exist in the platform; the independence policy governs wording (mapping, never equivalence).
Question bank (proposed minimums): five recall questions per lesson (built for Level 1), twenty-question module check, sixty-question level exam from a larger bank, application items by default, reasons on every item. Lint rules apply (`tools/lint-quiz.mjs`): positions balanced, no length cue (correct option clearly longest in at most 25 percent of items), no all-of-the-above, no duplicates, a reason on every item.
AI Governance Dossier (proposed): one local record per learner with pack version history, range receipts, rubric scores, reflections and AI-use provenance; exportable; no account required.

## 10. Platform, quality, safety, integrity
Static-first and local-first (as the platform plan): browser tools, IndexedDB-ready records, no AI service as a required runtime dependency, small trusted server surface for assessed re-runs. Safety: no real incident data, no real organisation, no personal data in cases; packs never uploaded; the academy is method and not legal advice. Integrity: hidden scenarios stay server-side in assessed mode; practice-mode variants per learner; AI may coach in practice and must not impersonate the learner.

## 11. Currency and sources
`BUILD-PLAN.md` holds the currency register and re-check triggers. Rule: no lesson states a date, clause or figure that is not either read on its own page (dated) or marked as carried and rechecked before release.

## 12. Release gates, build sequence, risks, decisions
Gates per course: coverage matrix row complete; sources dated; tools tested with positive control and three negatives; health check with failure cases; quiz lint passes; finished-wording gate clean; outside reviewer sign-off for sector content before any claim.
Sequence: Level 2 with the rule-clock and crosswalk tools; Level 3 with impact and supplier tools; range extensions 1 and 2; Level 4 with agent permission checks; Level 5 built around inspection day; Level 6 with sector overlays; dossier and exams across all.
Risks: rules move faster than editions (currency register, update policy); outside reviewers hard to find per sector; overlap with Architecture Level 5 and cyber Level 6 (reference, do not repeat); a range that over-claims (fidelity boundary line in every lab).
Decisions for the owner: price ladder for Levels 2 to 6; sectors in order after the first four; whether Level 1 retrofits stages 6 to 8 before Level 2 ships; reviewer recruitment per sector.

## 13. Amendment 2026-12-02 (round R1): range labs
The Hack The Box type format is now the default for every lesson in this academy: each lab is a work order run against a seeded range that returns a receipt (see `ROUND-PLAN.md` sections 1 and 2). Built: the inspection range v0.1 and the AI sweep range (`tools/aigov-range/sweep.mjs`), which Lesson 1's mission uses. The lesson anatomy in section 6 stands; stages 5 (verify) and 6 (debrief) are now part of every work order from Lesson 1 onward, and Level 1 lessons 2 to 12 are converted in rounds R2 to R4.
