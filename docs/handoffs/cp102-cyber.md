---
checkpoint: 102
lane: cyber
work: level2-replay-labs
date: 2026-12-14
base: cp100
docs-only: false
install: "unzip -o Intellica_cp102_cyber_level2-replay-labs_overlay.zip && node tools/patch-cyber-cp102.mjs && rm Intellica_cp102_cyber_level2-replay-labs_overlay.zip && npm test && git add -A && git commit -m \"cp102 cyber: Level 2 replay labs\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Cyber Level 2 gains three runnable replay labs (injection replay, MCP trust inspector, RAG and memory poisoning bench), listed on the course lab page Built not live"
touches-shared:
  - tools/cyber-level-course.mjs (Level 2 tool list), site/training/catalog.json (cyber-application wording only) - by tools/patch-cyber-cp102.mjs, exact match, safe twice
needs: []
requests-open: [REQ-0301, REQ-0302]
next: "cp103 cyber: Level 2 sandbox, supply-chain and release-gate labs; then Levels 3 to 5 runnable labs; then the final cyber launch zip"
---
# Checkpoint 102: Level 2 replay labs (cyber, 2026-12-14)

## What changed
Three deterministic replay labs in the cyber lane (no engine or Range change; they live in `tools/cyber-l2-tools/` and run in the learner's browser): injection replay, MCP trust inspector, RAG and memory poisoning bench. Each has defences to switch on, a seeded case set, a pass rule (every attack stopped, every legitimate case working) and a result code for the dossier. Tests run every lab over four seeds with no defences, every defence and the partial sets that teach defence in depth.

## Note on the 28-lesson course (owner decision, 2026-12-14)
It stays as a seventh, non-level course. It is not retired. It currently carries `supersededBy: cyber-application` and `level: 2` in the catalogue, which labels it "Complete course" and keeps it out of pathway counts; reclassifying it as a named non-level course is a later cyber change.

## Not done
Sandbox simulator, supply-chain verifier and release-gate labs (spec L2-R5, R6, R8), and the runnable labs for Levels 1, 3, 4 and 5.
