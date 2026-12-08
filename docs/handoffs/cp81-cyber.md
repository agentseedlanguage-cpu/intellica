---
checkpoint: 81
lane: cyber
work: incident-engine-converged-and-trail-lab
date: 2026-12-07
base: cp80
docs-only: false
install: "unzip -o Intellica_cp81_cyber_incident-converged-trail-lab_overlay.zip && rm -f tools/cyber-l4-tools/card.json && rm Intellica_cp81_cyber_incident-converged-trail-lab_overlay.zip && npm test && git add -A && git commit -m \"cp81 cyber: incident engine converged, trail lab\" && git push origin main"
state-changes:
  - "Range lab 'agent-incident' registered as draft on engine incident-0.1.0 (answer to REQ-0300): Built not live -> Built not live, now in the registry; engine converged to the shared generator and a v1 receipt"
  - "Range lab 'agent-trail' (investigation lab on inv-0.1.0: changed tool description to outside upload, five findings that each need a cited record, 300 seeds checked) registered as draft; its card passes the gold lint: Planned -> Built not live (no learner page yet)"
touches-shared: []
needs:
  - "platform: REQ-0301, move incident-0.1.0 to stable with golden fixtures so 'agent-incident' can be gold"
  - "platform: the investigation lab page (your cp80 next step) will play 'agent-trail'; cyber does not build a second page. Until it exists the lab stays draft"
requests-open: [REQ-0001, REQ-0301]
next: "cp82 cyber: Level 5 (governance and assurance of agent security); promote agent-incident and agent-trail to gold when REQ-0301 and the platform page exist"
---
# Checkpoint 81: incident engine converged and the agent trail lab (cyber, 2026-12-07)

## What changed
- **Used platform's cp80 answers instead of waiting.** REQ-0300 was answered (engine registered as experimental), and the cascade copy failure is fixed by platform, so cyber's workaround ideas were dropped. `agent-incident` is registered as draft in `tools/range/labs/cyber.json` and its card moved to `tools/range/cards/cyber-agent-incident.json`.
- **Engine converged** (`tools/cyber-l4-tools/incident.mjs`): imports `rng` and `canonical` from `tools/range/kernel.mjs`, issues a v1 receipt with a result hash, and `verify-receipt.mjs` checks both hashes. The learner page copy rewrites the import to a sibling `kernel.mjs`. The same seed now gives different numbers (seed 12: 8 records a minute, not 9), so lessons 13 and 17 and the card were recomputed from the engine (32 records, 24 units; 264 and 256 for the two failing runs).
- **New lab "The agent trail"** (`tools/range/investigation-scenarios/cyber-agent-trail.mjs`, card `cyber-agent-trail.json`): Quayside Repairs, a refund agent follows an unapproved tool-description edit and sends 214 customer rows to an outside host. Five findings (tool, publisher, session, dataset, host), each needs a citing record. Approved edits, sessions with an unchanged hash and ordinary connector reads are the distractors. Tests over 300 seeds: a perfect solve passes; no answer leaks through the background; no findings, uncited answers, an unrelated citation or a session that only ended normally all fail.
- **No second investigation page.** Platform plans one for cyber (cp80 `next`); building another would duplicate it.

## Verified and not verified
- Verified in a throwaway copy of main (cp80): this overlay unpacked over it, `node tools/test-cyber-l4.mjs`, lab lint and card tests, conformance, golden, `npm test` (see the reply for the result), `npm run sync` and `npm run check` with a temporary key, and a headless browser run of the incident page.
- Not verified: the trail lab in a browser (no page), a deploy, and the lessons by a human reader.

## Open questions
1. REQ-0301 (platform): stable status and golden fixtures for the incident engine.
