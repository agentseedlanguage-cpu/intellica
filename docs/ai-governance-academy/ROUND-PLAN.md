# AI Governance Academy: round plan in the range-lab format (2026-12-02)

Written after the owner's direction that the cyber and architecture academies follow the Hack The Box type format (learn by doing the practitioner's work; see `docs/platform/ARCHITECTURE-RANGE-PLAN.md`, `RANGE-KERNEL-BRIEF.md`, `MASTER-SPEC.md` section 6 here). This lane follows `docs/platform/CLAUDE.md.next` (cp65): one zip per message named `Intellica_cpNN_aigov_<work>_overlay.zip`, patch script `tools/patch-aigov-cpNN.mjs`, a `CHECKPOINTS.md` entry, an A3 register row, a ROADMAP row and a DEVLOG line, shared files patched not replaced, `RANGE-LAB-GUIDE.md` rules for every lab, and `docs/architecture/ACADEMY-AND-CURRICULUM-STANDARD.md` (section 8 lists the AI Governance coverage). The number is the highest in `CHECKPOINTS.md` plus one unless the owner states one.

## 1. The format, as applied to every lesson in this academy
Each lesson ends in a **work order** (Ticket, Scope, Baseline, Hypothesis, Action, Acceptance, Evidence, Stop and reset, Fidelity, Debrief) run against a **range**: a seeded, deterministic, pure module (no clock, no `Math.random`, imports `rng` and `canonical` from `tools/range/kernel.mjs`) that scores the learner's work with named metrics and returns a **receipt** `{kernel, seed, modelHash, metrics, verdicts, passed}`. Practice mode: the case is generated in the browser from a per-learner seed, answers are shown after checking, nothing is uploaded. Assessed mode (later, platform lane D6): the same module re-runs server-side on the submitted answers with hidden variants. The receipt line is pasted into the learner's pack so that the pack carries process evidence, not only product.
Release rule for every range lab (from the architecture report 44.4, applied): a pure module and a test with a positive control and at least three negative cases; seeded variants that keep the structure; a receipt; a fidelity statement shown on the page (what it models, what it cannot prove); a browser smoke test; no truth fields in the public case; invented organisations labelled Illustrative; clocks and thresholds are the learner's inputs, never legal dates.

## 2. Level 1 lessons and their range labs
| Lesson | Range lab (module) | What the learner does | Metrics (scenario thresholds are proposals) |
|---|---|---|---|
| 1 What AI governance is | **AI sweep** (`sweep.mjs`, built R1) | Find AI uses hidden in an invented company's cards, sign-ins, supplier letters, survey, projects; classify route and data | recall >= 75%, false alarms <= 1, route accuracy >= 75% |
| 2 AI inventory | **Inventory build** (reuses the sweep case and `data.mjs`) | Turn found uses into inventory lines with owner, purpose, data, tier | lines finished, duplicates, unowned uses; traceability from evidence line to inventory line |
| 3 Risk tiers | **Tier challenge** | Tier ten seeded uses with the learner's own screening rule typed as conditions; compare with an answer key and explain disagreements | agreement with key, High uses missed, rule reproducibility (same inputs, same tier) |
| 4 Charter and policy | **Rule tester** | Eight rules typed as testable conditions are run against seeded staff scenarios (paste, send, decide) | scenarios blocked correctly, rules that never fire, rules with no check |
| 5 Roles and decision rights | **RACI linter** | Find decisions with zero or two accountable people and self-approval | conflicts found, conflicts fixed |
| 6 Appetite and approval paths | **Approval queue** | A seeded stream of requests is routed through the learner's paths; measure time to decision and bypass | median days per tier, requests bypassing, SLA met |
| 7 Obligations register | **Rule clock** | Seeded rule changes arrive; update the register lines and check dates | lines updated, stale lines, owners notified |
| 8 Data, privacy, records | **Data-flow trace** | Trace seeded prompts through tools and classes; find the leaks and the missing records | leaks found, over-retention found |
| 9 Suppliers | **Supplier file hunt** | Read a seeded supplier file against the ten questions; find the red flags and the missing evidence | red flags found, questions answered from the file only |
| 10 Controls and oversight | **Oversight simulation** | Set a reviewer's sample rate and time per item against a seeded error stream with automation bias; see missed errors | errors caught, review minutes, change rate |
| 11 Monitoring and incidents | **Incident drill** (uses `inspect.mjs` clocks) | Run a seeded incident through the playbook; notices against the learner's own clocks | notices late or missing, time to contain |
| 12 Report and pack | **Inspection day** (uses `inspect.mjs`) | The learner's pack is inspected for traceability, evidence, approvals, overdue reviews and an evidence request | flags raised, traceability, request overrun |
Capstone gate (proposed): pack passes the health check, the three structured registers inspect clean on inspection day, 70% of recall questions, and a recorded debrief per lab.

## 3. Rounds (one zip each; `Intellica_cpNN_aigov_<work>_overlay.zip`, NN the next free number when written)
| Round | Zip | Content | Status |
|---|---|---|---|
| R1 | `Intellica_cp69_aigov_l1-range-lab_overlay.zip` | Lesson 1 as a work order; AI sweep range lab (module, test, page, browser smoke test); this plan; patch `patch-aigov-cp69.mjs` | this zip |
| R2 | `..._aigov_l1-lessons-2-4_overlay.zip` | Lessons 2 to 4 as work orders with inventory build, tier challenge, rule tester | next |
| R3 | `..._aigov_l1-lessons-5-8_overlay.zip` | RACI linter, approval queue, rule clock, data-flow trace | |
| R4 | `..._aigov_l1-lessons-9-12_overlay.zip` | Supplier file hunt, oversight simulation, incident drill, inspection day and the capstone gate | |
| R5 | `..._aigov_l1-closeout_overlay.zip` | Debrief and transfer variants, module missions, level exam bank (60 from a larger bank), quiz lint at the repo's 35% rule, dossier hook, outside-review notes | |
| R6 to R8 | `Intellica_aigov_l2-*` | Level 2 (14 lessons): rule map, standards map, jurisdictions; ranges: rule clock v2, crosswalk builder, applicability memo check | |
| R9 to R12 | `Intellica_aigov_l3-*` | Level 3 (16): impact assessment, data and documentation, procurement, approval; ranges: impact scoring, supplier file v2, go or no-go | |
| R13 to R17 | `Intellica_aigov_l4-*` | Level 4 (18): management system, control library, agent permission checks, internal audit sampler | |
| R18 to R21 | `Intellica_aigov_l5-*` | Level 5 (16): audit programme, assurance case, incident and regulator clocks, certification readiness; built around inspection day | |
| R22 to R24 | `Intellica_aigov_l6-*` | Level 6 (14): board challenge, sector overlays, defence | |
Each round fits a usage window, ships only this lane's owned files plus an exact-match patch, and records what was run and what was not. Sector overlays (finance, energy and utilities, health, public sector) ride inside Levels 3, 5 and 6 as seeded case families rather than a separate track.

## 4. Check against the academy standard (section 8, AI Governance coverage)
Inventory and context L1.2; impact assessment L3.1 to L3.5; risk L1.3, L1.6, L4.5; management systems L4; data and model governance L1.8, L3.6 to L3.9; procurement and supply chain L1.9, L3.10 to L3.13, L4.7; transparency L3.4, L1.4; human oversight L1.10, L4; monitoring L1.11, L4.9, L5.9; incidents L1.11, L5.10 to L5.13; audit L4.12, L5; regulatory mapping L1.7, L2; sector governance L6.5 to L6.9 and the sector overlays; board oversight L6.1 to L6.4; agent governance L4.6; assurance L5. Every named topic has a lesson. Lab standard (section 6) gaps to close in rounds R2 onward: safety and accessibility review per lab, source and licence manifest, test evidence listed per lab, instructor notes, accessibility metadata.

## 5. Open items this plan depends on
Read `CLAUDE.md` once cp65 is installed and the cyber `BUILD-PLAN-V7.md`; platform decision D6 (server re-run route) for assessed mode; whether the range panel will live in the course player (platform) or stay as per-lesson tool pages (this lane's current pattern); the owner's reply on the Level 1 price and quiz review.
