# Appendix D. How we work

The process layer. Rules live in `CLAUDE.md`; naming and delivery are in `docs/platform/WORKING-AGREEMENT.md`; this file is the walk-through and the templates. Naming: zip `Intellica_cpNN_<lane>_<work>_overlay.zip`, patch `tools/patch-<lane>-cpNN.mjs`, commit `cpNN <lane>: <work>`, checkpoint `# Checkpoint NN: <work> (<lane>, date)`. If this file and the working agreement disagree on naming or delivery, this file (the later amendment) wins.

## D.1 The people and chats

- **Owner:** one maintainer. Commits, deploys, decides. States the next checkpoint number (cpNN) at the start of a message; the owner tracks chats by it. If none is given, take the highest number in `CHECKPOINTS.md` plus one and say so.
- **Chats:** contributors with no memory between sessions. They cannot push. They work in a scratch copy of the repository and ship one usable zip per message.
- **Lanes:** `platform` (engine, accounts, commerce, kernel, docs), `arch`, `cyber`, `aibiz`, `aigov`. A chat stays in its lane and asks the platform lane for engine changes (an engine change request in its checkpoint entry).

## D.2 Session protocol

Start (about ten minutes):
1. Read `CLAUDE.md`, then the lane plan, then the A3 rows for the work, then the newest `CHECKPOINTS.md` entries and the top of `DEVLOG.md`.
2. Check the repository's newest commit against the base you were given. If the owner says the repository has moved, fetch it and re-base before writing anything.
3. Say in one sentence what you will do and which state changes it should cause.

During:
4. Work in a scratch copy. Study the existing pattern before inventing one.
5. Sequential work; no parallel fan-outs of agents inside the repository.
6. Verify facts that appear in lessons or public pages against a primary source, and label them (section D.5).
7. Run the lane tests and, where possible, `npm test`, `npm run sync` and `npm run check` in a throwaway copy with a throwaway course key.

End:
8. Ship one zip (D.3). Update the A3 rows, the ROADMAP row and the DEVLOG line in the same zip.
9. Reply with: what changed state, what was and was not tested, the install line, the next step, and any owner decisions you need (D.6).

## D.3 What a zip contains

- Changed files only, paths from the repository root; no keys, no `dist/`, no `site/site-manifest.json`, no ciphertext.
- A patch script `tools/patch-<lane>-cpNN.mjs` for any shared file: exact-match, idempotent, all-or-nothing per file, tolerant of another zip's text (skip with a warning, do not fail).
- A `CHECKPOINTS.md` entry titled `# Checkpoint NN: <work> (<lane>, YYYY-MM-DD)` with: install line, what it needs, next step and open questions at the top, then what changed, the state changes, what was verified and what was not.
- Docs-only zips say so, because the deploy republishes the same site.

## D.4 Owner install line

```
unzip -o <zip> && node tools/patch-<lane>-cpNN.mjs && rm <zip> && git add -A && git commit -m "cpNN <lane>: <work>" && git push && npm run deploy -- home
```
When the deploy creates generated files for a new course, a second commit and push follows. The owner's key is used only by the owner's deploy; chats build with a throwaway key.

## D.5 Evidence and honesty

Every fact in a lesson, report or public page is one of: read on a stated date (page opened), vendor (their words), report (source report's reading), inference (with the test), not re-read (stable reference from memory). Invented cases are labelled Illustrative. Nothing public claims a credential, accreditation or capability that does not exist. Public pages never say planned or in design; the launch gate checks this.

## D.6 Communicating design state

- **Current state:** the A3 register, in the state vocabulary of arc42 section 1.5.
- **Future state:** ADRs (decided), `docs/platform/ROADMAP.md` (sequenced), lane plans (detailed). Nothing is "future" unless it has a row in A3 and a dependency or gate in the roadmap.
- **Decisions:** an owner answer becomes an ADR in the same zip, with the date, and removes the matching "decision needed" row from A2 and A3.
- **Each reply to the owner** names state changes in the vocabulary ("Level 1 course: Built, live once deployed"), not in prose like "mostly done".

## D.7 Quality gates

Quiz items follow the working agreement section 7 and `tools/lint-quiz.mjs`. A lab ships only with a model solution and a rubric (or, for Range labs, a positive control, three negative tests, a utility test and a statement of what it cannot prove). A lesson cites sources. A level course passes `npm test` and `npm run check`.

## D.8 Where things are

| Need | Look in |
|---|---|
| Rules, owner decisions in force | `CLAUDE.md` |
| Why the system is shaped this way | `docs/arc42/` |
| State of any element | `docs/arc42/A3-design-state-register.md` |
| What comes next | `docs/platform/ROADMAP.md`, the lane plan |
| What a past zip did | `CHECKPOINTS.md`, `DEVLOG.md` |
| Competitor and Range reasoning | `docs/platform/COMPETITIVE-ANALYSIS.md`, `ARCHITECTURE-RANGE-PLAN.md`, `CYBER-RANGE-PLAN.md`, `RANGE-KERNEL-BRIEF.md` |

## cp66 — Research, academic and complete-system governance addendum

## D.1 Design-first process

Define the complete target before delivery is constrained by staffing, cost or tools. Sequence implementation by dependency and risk. Every work package states objective, inspected sources, requirements, scope, ADRs, risks, tests, acceptance evidence, A3 changes, checkpoint and rollback.

## D.2 Research method

1. State the decision/curriculum question.
2. Search primary standards bodies, official frameworks, peer-reviewed work, systematic reviews and vendor primary sources.
3. Record publication/version/date, access date, evidence class and population/context.
4. Prefer original sources; record disagreement and limitations.
5. Separate normative requirement, research finding, vendor claim, inference and Intellica decision.
6. Translate evidence into requirement, outcome, test or watch item.
7. Set review triggers for fast-moving domains.

Do not cite a standard beyond its scope or reproduce copyrighted text. Do not transfer findings across populations without limitations.

## D.3 Academic governance

Establish an Academic Standards Council with academy leads, external SMEs, assessment/psychometric expertise, accessibility representation, learner voice and employer/practitioner input. Each academy has curriculum owner, source steward, assessment lead, lab safety reviewer and external review panel. Material outcome, pass-rule, credential or assessment changes require review.

## D.4 Software engineering

Requirements have IDs and trace to architecture, implementation, tests and evidence. ADRs precede irreversible cross-domain changes. Contracts are schema-validated and compatibility-tested. Sensitive security/credential changes receive independent review. CI includes unit, integration, contract, browser, accessibility, security, dependency, content, assessment, Range isolation and reproducibility tests. Releases are signed, staged, observable and reversible. Incidents receive blameless postmortems.

## D.5 Course/lab release

Course requires competency map, measurable outcomes, prerequisites, instructional design, original content, worked examples, practice, sources, assessment blueprint, item/rubric review, labs, positive/negative tests, safety/accessibility review, fidelity statements, external SME review, immutable manifest and sign-off.

Lab additionally requires scope, threat model, signed artifact/image manifest, licence provenance, malware scanning, resource bounds, network policy, reset/teardown, verifiable evidence and explicit limits.

## D.6 Assessment governance

Blueprint → author → independent review → pilot → psychometric/performance analysis → standard setting → assessor calibration → secure release → administration → marking → moderation → results → appeals → credentials → surveillance/renewal if required. High-stakes assessment separates authoring, administration, marking and appeals sufficiently to manage conflicts. Automated marking is validated against human anchors and monitored for drift/error differences.

## D.7 Community governance

Published standards, accessible reporting, risk triage, trained moderation, evidence-preserving decisions, proportional action, notice, independent appeal, repeat-abuse controls, transparency reporting, attribution and conflict resolution. Moderators cannot alter grades or credentials.

## D.8 ZIP/checkpoint process

Owner supplies checkpoint number. ZIPs preserve repository paths and include manifest, source baseline, test results, limitations, ADRs, A3 changes and installation instructions. Shared-file patches are idempotent. No deployment/live mutation is implied by a ZIP.

## D.9 Definition of done

Acceptance criteria met; automated tests pass; manual review recorded; security/privacy/accessibility assessed; docs/A3 updated; generated artifacts current; rollback known; public claims do not exceed evidence. `Specified`, `Implemented`, `Verified`, `Operationally-validated` and `Independently-assured` remain distinct.
