---
checkpoint: 107
lane: cyber
work: level2-sandbox-supply-gate-labs
date: 2026-12-17
base: cp106
docs-only: false
install: "unzip -o Intellica_cp107_cyber_level2-sandbox-supply-gate-labs_overlay.zip && node tools/patch-cyber-cp107.mjs && rm Intellica_cp107_cyber_level2-sandbox-supply-gate-labs_overlay.zip && npm test && git add -A && git commit -m \"cp107 cyber: Level 2 sandbox, supply-chain and release-gate labs\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 2 gains three runnable labs: sandbox policy simulator, supply-chain verifier, release gate (eight practice tools in all) Built not live"
touches-shared:
  - tools/cyber-level-course.mjs (Level 2 tool list, three entries; patched)
  - site/training/catalog.json (Level 2 wording, five to eight practice tools; patched)
needs: []
requests-open: [REQ-0301, REQ-0302]
next: "cp108 cyber: Level 3 upgrade to the spec (labs and lesson gaps); then Levels 4 and 5; final launch zip"
---
# Checkpoint 107: Level 2 sandbox, supply-chain and release-gate labs (cyber, 2026-12-17)

## What changed
- Three labs added to `tools/cyber-l2-tools/` on the same seeded engine as cp102: sandbox policy simulator (spec L2-R5), supply-chain verifier (L2-R6) and release gate (L2-R8). Each has nine or fewer cases, a result code for the dossier (not signed), and one deliberately over-broad control that breaks legitimate work.
- Research and sources: `docs/research/cyber-level2-sandbox-supply-gate-2026-12-17.md`.
- Tests: `tools/test-cyber-l2.mjs` runs every lab over four seeds (nothing on, the full precise set, the blunt control, each control removed in turn).

## Honest limits
- All three are models of design decisions on made-up data. The sandbox is a deterministic mock and proves nothing about a real container boundary; the pages say so.
- The lesson text and quizzes do not yet point at the three labs.
- Spec lab L2-R7 (privacy lifecycle) is partly covered by the log redaction workbench and the RAG bench; a dedicated lab is not built.
