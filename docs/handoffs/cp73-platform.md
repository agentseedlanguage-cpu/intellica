---
checkpoint: 73
lane: platform
work: protocol-repair
date: 2026-12-04
base: cp72
docs-only: true
install: "unzip -o Intellica_cp73_platform_protocol-repair_overlay.zip && node tools/patch-platform-cp73.mjs && rm Intellica_cp73_platform_protocol-repair_overlay.zip && npm test && git add -A && git commit -m \"cp73 platform: protocol repair\" && git push"
state-changes:
  - "Risk register numbering: broken by cp66 (R-01 to R-16 and R-20 reused, R-21 to R-28 dropped) -> Built, not live (original table restored; cp66's 20 risks are now R-30 to R-49)"
  - "npm test failure on main (check-docs, reported by cyber in cp72): failing -> passing (archived root files may be deleted; protocol no longer names files that move)"
  - "Ownership map: subfolders of lane tools now match (cyber-l3-tools, aigov-range and similar) -> Built, not live"
touches-shared:
  - docs/arc42/11-risks-and-technical-debt.md (patch: restores the original risk table, moves cp66 risks to R-30 to R-49, only if cp66's table is present)
  - docs/architecture/REQUIREMENTS-AND-TRACEABILITY.md (patch: one risk reference R-06 to R-35)
  - docs/board/REQ-0003-range-api-in-platform-folders.md (patch: platform answer, accepted)
  - docs/board/REQ-0001-range-engine-convergence.md (patch: platform evidence note appended)
  - CLAUDE.md, CHECKPOINTS.md, docs/platform/DEVLOG.md, package.json (same patches as cp70, skipped if already applied)
needs:
  - "owner: answer REQ-0002 (second state vocabulary from cp66; two standing-decision conflicts)"
  - "arch, aigov: answer REQ-0001; cyber already agrees"
requests-open: [REQ-0001, REQ-0002]
next: "cp74 platform: one shared Range engine location and conformance test (REQ-0001), generate state and roadmap rows from handoffs, register the cyber agent-cascade lab for server re-run, move root clutter to docs/archive/"
---
# Checkpoint 73: protocol repair (platform, 2026-12-04)

## What changed
- Found while studying cp71 and cp72: both lanes followed the protocol (handoff file, declared cross-lane edits, a board request). Two defects of mine surfaced: `npm test` failed on main (cyber reported it in cp72), and the cp70 risk repair was incomplete: cp66's table had also reused R-01 to R-16.
- This zip supersedes cp70's patch (run it on top of cp70; nothing is lost). The original risk table (R-01 to R-16, R-20 to R-28) is restored whole, so ADR-006, ADR-008, the cyber range plan and other older references are true again. cp66's 20 risks keep their text as R-30 to R-49 (the platform number block).
- REQ-0003 (arch asks platform to own the Range route files) is answered: accepted, with conditions. REQ-0001 gets an evidence note: cyber's Level 3 lab runs on engine 0.2, so the default becomes "engine 0.2 is the shared engine".

## Verified and not verified
- Verified in a throwaway copy: installs of cp66 to cp72 in number order including the original cp70 zip, `npm test` failing before this zip with the errors cyber reported, passing after; this patch run twice.
- Not verified: the two cp66 risk rows that mention other risk numbers inside their text (none found by search). The cp66 state vocabulary question is still the owner's.

## Open questions
REQ-0001 and REQ-0002 only.
