---
checkpoint: 79
lane: cyber
work: level4-incident-lab
date: 2026-12-06
base: cp78
docs-only: false
install: "unzip -o Intellica_cp79_cyber_level4-incident-lab_overlay.zip && node tools/patch-cyber-cp79.mjs && rm Intellica_cp79_cyber_level4-incident-lab_overlay.zip && npm test && git add -A && git commit -m \"cp79 cyber: Level 4 course and incident lab\" && git push && npm run deploy -- home"
state-changes:
  - "Cyber Level 4 cyber-operations (18 lessons, 107 slides, 84 questions, US$349 / TT$2,449, free lessons 1 and 4): Planned -> Built not live"
  - "Range lab 'The agent incident' (seeded 60-minute incident, three causes, offline-verifiable receipt) at /training/cyber-operations/course/lab/incident/: Planned -> Built not live, quality draft (card written to the gold standard, not registered until REQ-0300 is answered)"
  - "Cyber Levels 5 and 6: Planned (unchanged)"
touches-shared:
  - site/training/catalog.json (patch: cyber-operations entry, academy list, price)
  - tools/cyber-level-course.mjs (patch: LEVELS[4], import)
  - tools/build-course.mjs (patch: Level 4 block)
  - worker/pay-api.js, worker/cert-api.js (patch: OFFERS, ISSUABLE)
  - tools/code.mjs, tools/test-code.mjs (patch)
  - tools/lint-quiz.mjs (patch: Level 4 line)
  - package.json (patch: test line)
  - site/kit/shell.js (patch: course path list)
  - tools/build-training.mjs, tools/build-cyber-academy.mjs, tools/cyber-academy/levels.mjs (patch)
  - tools/browser-test.mjs, tools/test-pay-api.mjs, tools/test-cert-api.mjs (patch: Level 4 blocks)
  - docs/arc42/A3-design-state-register.md (patch: cyber rows)
  - docs/board/REQ-0001-range-engine-convergence.md (patch: one answer line)
needs:
  - "platform: REQ-0300, add engine incident-0.1.0 to tools/range/engines.json so cyber can register the lab (draft) and, when ready, promote it to gold"
  - "platform: the docs check error list from cp77 (INSTALL.md listed but missing; .pay.json at the root) still stops npm test; not touched by cp79"
requests-open: [REQ-0001, REQ-0300]
next: "cp80 cyber: Level 5 (governance and assurance of agent security), or the gold promotion of the incident lab when REQ-0300 is answered"
---
# Checkpoint 79: Cyber Level 4 and the incident lab (cyber, 2026-12-06)

## What changed
- **Level 4, Agentic Security Operations Professional.** 18 lessons: 3 reused from the live course (15, 25, 17), 15 new, with the Quayside Repairs running example (all figures Illustrative). Telemetry, detection engineering, detection quality on a replay corpus, triage, securing the SOC's own agents, hunting, forensics and chain of custody, reconstruction, graduated containment, eradication, reporting duties, exercises, review, and the operations defence. Source: `training-private/cyber-level-4/`.
- **The agent incident lab.** A seeded decision simulator: the seed picks the cause (changed tool description, poisoned memory entry or stolen credential), the start minute and the leak rate. Six scenarios, a changed condition (a dormant entry revives the leak if service is restored early), a receipt with an input hash, and `tools/cyber-l4-tools/verify-receipt.mjs` to re-run a receipt offline. Tested over 60 seeds in both runs: the reasoned response passes everything; doing nothing, a freeze-and-restart, containment that does not fit the cause, a wrong diagnosis, no snapshot, late notification, and restoring early each fail for the stated reason.
- **Lab card** `tools/cyber-l4-tools/card.json` (held outside `tools/range/cards/` because lint-labs fails on a card without a registry row), written to the workshop standard (outcomes, four-step hint ladder, walkthrough, facilitator guide, misconceptions, time boxes). The lab is not registered (see REQ-0300) because the engine is not a queueing model and the engines registry is platform-owned.
- **Research** `docs/research/cyber-level4-frontier-and-competitors-2026-12-04.md`: ATLAS agent techniques (assigned versus proposed identifiers kept apart), AI incident response guidance, and what other providers teach. Public lessons name no competitor.
- **Not done differently from before:** the cp72 handoff stays correct; Level 3 support in `tools/cyber-level-course.mjs` was lost once by a branch copy and restored on main, and this patch only adds to it.

## Verified and not verified
- Verified in a throwaway copy of main (cp78): the patch run twice (second run changes nothing), `node tools/test-cyber-l4.mjs`, `node tools/lint-quiz.mjs --strict`.
- Known, not from cp79: `node tools/range/test-conformance.mjs` already fails on main for the committed Level 3 site copy `site/training/cyber-architect/course/lab/tools/cascade.mjs` (unregistered path); `npm test` also stops on the INSTALL.md docs error. Cyber will fix the first when told how the platform wants site copies registered.
- Not verified here: a browser run of Level 4 and the lab page, `npm run sync` and `npm run check` with a temporary key, a deploy. The owner has not read the 15 new lessons.

## Open questions
1. REQ-0300: register the incident engine so the lab can be counted.
2. Price: US$349 / TT$2,449 follows the Level 3 pattern (about 7 times the US$ price). The platform's price ladder decision may change it; cyber will follow.
