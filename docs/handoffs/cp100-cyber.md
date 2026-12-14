---
checkpoint: 100
lane: cyber
work: level1-current-threats
date: 2026-12-14
base: cp99
docs-only: false
install: "unzip -o Intellica_cp100_cyber_level1-current-threats_overlay.zip && node tools/patch-cyber-cp100.mjs && rm Intellica_cp100_cyber_level1-current-threats_overlay.zip && npm test && git add -A && git commit -m \"cp100 cyber: Level 1 current-threat lessons\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Cyber Level 1 cyber-foundations grows from 12 to 15 lessons (52 to 67 questions): three new lessons on impersonation, stolen sessions and untrusted content for agents Built not live"
touches-shared:
  - site/training/catalog.json (the cyber-foundations entry only), worker/cert-api.js (ISSUABLE row for cyber-foundations), tools/cyber-level-course.mjs (LEVELS[1].sections), docs/arc42/A3-design-state-register.md (own row) - all by tools/patch-cyber-cp100.mjs
needs: []
requests-open: [REQ-0301, REQ-0302]
next: "cp101 cyber: Level 2 upgrade to the spec (then Levels 3 to 5, then the final cyber launch zip)"
---
# Checkpoint 100: Level 1 current-threat lessons (cyber, 2026-12-14)

## What changed
- Three new lessons at 11 to 13 (social engineering and verification; sessions, tokens and multi-factor tricks; agents and untrusted content), each with five slides, field guide, case, lab with model solution, rubric and five questions. The old lessons 11 and 12 are now 14 and 15.
- The dossier is 15 sections; the health check reads the evidence register in section 14 and requires numbers in sections 8, 12, 14 and 15.
- Certificate counts for Level 1 are 15 lessons, 15 sections, 67 questions.

## Note on the old purchases
Anyone who already holds a Level 1 access code keeps it; the lessons they see are the new set. Certificates are checked against the new counts.

## Not done
The spec's fixture-based labs (network trace, host baseline, asset exposure, identity and secret hygiene, evidence timeline) are covered by the existing three tools and guided labs; runnable fixtures for the rest are a later step. Levels 2 to 5 are not yet upgraded.
