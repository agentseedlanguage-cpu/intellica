---
checkpoint: 76
lane: platform
work: investigation-engine-and-range-doctrine
date: 2026-12-05
base: cp75
docs-only: false
install: "unzip -o Intellica_cp76_platform_investigation-engine_overlay.zip && node tools/patch-platform-cp76.mjs && rm Intellica_cp76_platform_investigation-engine_overlay.zip && npm test && git add -A && git commit -m \"cp76 platform: investigation engine, Range doctrine, fixes\" && git push"
state-changes:
  - "npm test failure after cp75 (agent-desk lab not in the registry; REQ-0005 used twice): failing -> passing"
  - "Investigation lab engine inv-0.1.0 (evidence from a seed, findings must cite records, v1 receipt) and first scenario: Planned -> Built, not live (Node reference; page and server route are cp77)"
  - "Range registry: now tells the truth about the verify route (serverVerified flags checked against it): Built, not live -> Built, not live (changed)"
  - "Request numbering by lane block: Planned -> Built, not live (owners.json and check-docs)"
  - "Range doctrine (five rules for every academy's labs): Planned -> Built (document: research note)"
touches-shared:
  - package.json (patch: investigation test added)
  - docs/registry/owners.json (platform-owned; patch: request blocks)
  - docs/platform/KNOWLEDGE-PROTOCOL.md (platform-owned; patch: section 6)
  - docs/research/platform-competitive-round-2026-12-04.md and docs/handoffs/cp74-platform.md (platform-owned; REQ-0005 renumbered to REQ-0101)
needs:
  - "cyber, aigov: answer REQ-0101 (read the first scenario before it is frozen)"
  - "owner: REQ-0004 (AI coach) and REQ-0002 (state vocabulary) still open"
  - "cyber: register agent-cascade in verify.mjs (arch-owned file; ask arch) to make it server-verifiable, then set serverVerified true in tools/range/engines.json"
requests-open: [REQ-0001, REQ-0002, REQ-0004, REQ-0005, REQ-0101]
next: "cp77 platform (research decides; default): the investigation lab page for the Cyber academy (filter records, write findings with citations), registry-driven verify route, sync of the engine to where page and Worker import it; next research round: learning-outcome measurement design (pre and post) and OffSec, Immersive, pwn.college"
---
# Checkpoint 76: investigation engine and Range doctrine (platform, 2026-12-05)

## What changed
- **Fixed a failure I caused.** After cp75 installed, `npm test` failed twice: arch's new agent-desk lab was not in my registry, and arch's REQ-0005 and my REQ-0005 shared a number. The registry now lists agent-desk, and the conformance test checks each lab's `serverVerified` flag against what the verify route really accepts. Mine is renumbered REQ-0101; from now on each lane numbers requests from its own block and `check-docs` enforces it.
- **Academic round** (`docs/research/platform-academic-round-2026-12-05.md`): dynamic ranges (AI attackers solve static ones), proposal-then-deterministic-validation, model-based SOC authoring, the assessment gap. Output: five rules for every academy's labs (the Range doctrine) and a lab-type table by academy.
- **Investigation engine** (`tools/range/investigation.mjs`) with the first scenario "Phish to payroll" (invented company, five objectives, 140 noise records, a different account, address and file for every seed). A finding passes only if its answer is right and it cites a record that really proves it. The receipt has the same v1 shape as engine 0.2, so one server route can verify both. 11 tests plus 17 conformance checks.

## Verified and not verified
- Verified in a throwaway copy with cp66 to cp75 installed: npm test (fails before this zip with the two errors above, passes after), this patch run twice, the overlay checker.
- Not verified: no page exists yet, so no learner has used it; the scenario has not been reviewed by cyber; the academic excerpts were read through search results, not full text (limits in the note). Nothing runs on the live site.

## Open questions
REQ-0101 (cyber, aigov); REQ-0002 and REQ-0004 (owner).
