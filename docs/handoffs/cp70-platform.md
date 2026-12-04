---
checkpoint: 70
lane: platform
work: knowledge-protocol
date: 2026-12-03
base: cp69
docs-only: true
install: "unzip -o Intellica_cp70_platform_knowledge-protocol_overlay.zip && node tools/patch-platform-cp70.mjs && rm Intellica_cp70_platform_knowledge-protocol_overlay.zip && npm test && git add -A && git commit -m \"cp70 platform: knowledge protocol\" && git push"
state-changes:
  - "Document protocol (kinds, homes, write rules, reading path): Planned -> Built, not live (live from the next checkpoint of every lane)"
  - "Overlay and document checks (check-overlay, check-docs, docs-brief, docs-index): Planned -> Built, not live (check-docs and test-docs run in npm test after the patch)"
  - "ADR-019 ownership map, first slice: Specified -> Built, not live (docs/registry/owners.json, used by check-overlay)"
touches-shared:
  - CLAUDE.md (patch: section 0e and four sentence updates)
  - CHECKPOINTS.md (patch: frozen note)
  - docs/platform/DEVLOG.md (patch: frozen note)
  - package.json (patch: three commands added to the test script)
  - docs/arc42/11-risks-and-technical-debt.md (patch: restores R-20 to R-28 only if cp66 dropped them)
needs:
  - "owner: install in number order cp66, 67, 68, 69, 70 (REQ-0002), and answer REQ-0002 on the second state vocabulary"
  - "arch, aigov, cyber: answer REQ-0001 (one Range contract)"
  - "every lane from cp71: handoff file, no more CHECKPOINTS or DEVLOG patching, run check-overlay before sending"
requests-open: [REQ-0001, REQ-0002]
next: "cp71 platform: generate the state register and roadmap rows from handoff front matter, move root clutter to docs/archive/, apply REQ-0001 default, extend the Range kernel test to every engine"
---
# Checkpoint 70: knowledge protocol (platform, 2026-12-03)

## What changed
- New protocol for every non-code document: `docs/platform/KNOWLEDGE-PROTOCOL.md` (problem measured, research basis, document kinds and homes, write rules, handoff file, request board, reading path, checks, migration). `CLAUDE.md` gets a short section 0e that points to it.
- `docs/DOCS-MANIFEST.json` classifies all 105 current documents (kind, owner, status, one canonical home per topic) and gives each lane a reading path of at most seven files. `docs/INDEX.md` and `docs/handoffs/INDEX.md` are generated from it.
- Four tools: `docs-brief` (session brief per lane), `check-overlay` (checks a zip before it is sent), `check-docs` (manifest, topics, numbers, vocabulary, stale paths, root clutter), `docs-index`. Tests in `tools/test-docs.mjs`.
- Ownership map `docs/registry/owners.json` with number blocks per lane, so two chats can never take the same ADR or risk number.
- Two requests opened: REQ-0001 (two Range engines) and REQ-0002 (install order and the second state vocabulary from cp66).

## Verified and not verified
- Verified in a throwaway copy: the installs of cp66 to cp70 in number order, the patch run twice, `npm test`, the checks run against the four uploaded overlays (results in the reply).
- Not verified: that other lanes follow the protocol (first test is cp71 to cp75: target zero rejected overlays after the first and zero collisions). Research effects were measured by others on other repositories.
- Not done: generating the state and roadmap rows from handoffs (cp71), moving root clutter, merging aigov `BUILD-PLAN.md` into `ROUND-PLAN.md`, shrinking `CLAUDE.md` (now near its size ceiling).

## Open questions
Only the two requests above.
