---
checkpoint: 72
lane: cyber
work: level3-range
date: 2026-12-04
base: cp71
docs-only: false
install: "unzip -o Intellica_cp72_cyber_level3-range_overlay.zip && node tools/patch-cyber-cp72.mjs && rm Intellica_cp72_cyber_level3-range_overlay.zip && git add -A && git commit -m \"cp72 cyber: Level 3 course and Range lab\" && git push && npm run deploy -- home"
state-changes:
  - "Cyber Level 3 cyber-architect (16 lessons, 114 slides, 68 questions, US$299 / TT$2,099, free lessons 1 and 3): Planned -> Built, live after deploy"
  - "Cyber Range lab 'The agent platform under load' (agent-cascade) at /training/cyber-architect/course/lab/cascade/: Planned -> Built, live after deploy"
  - "Cyber Level 2 (cyber-application) wiring and tagline gaps left by cp67 (levels.mjs skipped edit, storage prefixes iwf and iwa collided with architecture courses; now iwx and iwy): fixed, live after deploy"
  - "Cyber levels 4 to 6 and the academy exam mapping: Planned (unchanged)"
touches-shared:
  - site/training/catalog.json (patch: cyber-architect entry and price)
  - tools/build-course.mjs (patch: Level 3 block)
  - worker/pay-api.js (patch: OFFERS)
  - worker/cert-api.js (patch: ISSUABLE)
  - tools/code.mjs (patch: COURSES)
  - tools/test-code.mjs (patch)
  - tools/lint-quiz.mjs (patch: Level 3 line)
  - package.json (patch: test line)
  - site/kit/shell.js (patch: course path list)
  - tools/build-training.mjs (patch: Level 3 tile)
  - tools/build-cyber-academy.mjs (patch: Level 3 button)
  - tools/cyber-academy/levels.mjs (patch: Level 2 and 3 status)
  - tools/browser-test.mjs (patch: Level 2 and 3 blocks)
  - tools/test-pay-api.mjs, tools/test-cert-api.mjs (patch)
  - docs/arc42/A3-design-state-register.md (patch: cyber rows)
  - docs/board/REQ-0001 (patch: cyber answer, agrees with one shared range contract)
needs:
  - "platform: register the agent-cascade lab so cyber receipts can be server-verified (until then they are offline-checkable only)"
  - "platform: tools/check-docs.mjs fails on main before cp72 (10 errors: manifest lists deleted root files; KNOWLEDGE-PROTOCOL.md names README-CP66.md and UPLOAD-INSTRUCTIONS.md)"
requests-open: [REQ-0001]
next: "cp73 cyber: Level 4 (detection and response) course, then the Range prototype"
---
# Checkpoint 72: Cyber Level 3 and Range lab (cyber, 2026-12-04)

## What changed
- Level 3 "Agentic Security Architect": 16 lessons (6 reused from the 28-lesson course, 10 new), Quayside Repairs running example (Illustrative), dossier lab with six-check health, 68 questions.
- Range lab: tiers gateway, agent, tool under a ×3 spike, then a tool slowdown. Default settings fail; a reasoned design passes all 10 test seeds; adding money alone fails. The lab forks the older arch lab.js and copies the shared engine byte for byte.
- Folds in the content of the abandoned cyber "cp70 hardening" zip (do not install it: it collides with platform cp70).
- Quiz items for the 10 new lessons written with similar-length options (correct longest in 12%, positions 13/12/12/13).

## Verified and not verified
- Verified: `node tools/test-cyber-l3.mjs`, `node tools/lint-quiz.mjs --strict`, patch idempotent on second run, `npm test` apart from check-docs (pre-existing).
- Not verified: live deploy; server verification of cyber receipts; the owner has not read the new lessons.

## Open questions
REQ-0001 (shared range contract): cyber agrees; migration of the cyber lab is deferred to after platform registers it.
