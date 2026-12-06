---
checkpoint: 77
lane: platform
work: contracts-golden-lab-standard
date: 2026-12-06
base: cp76
docs-only: false
install: "unzip -o Intellica_cp77_platform_contracts-lab-standard_overlay.zip && node tools/patch-platform-cp77.mjs && rm Intellica_cp77_platform_contracts-lab-standard_overlay.zip && npm test && git add -A && git commit -m \"cp77 platform: contracts, golden test, lab standard\" && git push"
state-changes:
  - "Platform contracts document (what every lane can rely on, who may change it, what guards it, how to write a lab): Planned -> Built (document)"
  - "Golden test (freezes generator, canonical JSON, engine 0.2 and investigation behaviour; mutation-tested): Planned -> Built, not live (in npm test after the patch)"
  - "Protected platform files (an overlay that edits one needs an answered request): Planned -> Built, not live"
  - "Per-lane lab registries, lab cards, lab lint and new-lab scaffolder: Planned -> Built, not live; first gold lab is the reference investigation lab"
  - "Lab acceptance checklist (workshop-grade standard, owner's test): Planned -> Built (draft, waits on owner decisions)"
  - "Lab-quality research round: Planned -> Built (note)"
touches-shared:
  - package.json (patch: three test commands)
  - CLAUDE.md (patch: one bullet in section 0e)
  - docs/registry/owners.json, docs/DOCS-MANIFEST.json (platform-owned; patches)
needs:
  - "owner: the five decisions in the reply that came with this zip (also listed under Open questions)"
  - "every lane: read docs/platform/PLATFORM-CONTRACTS.md; register labs in tools/range/labs/<lane>.json from now on; unlisted documents inside your own docs folder no longer need a manifest row"
  - "arch: the legacy labs (lunchtime-spike, agent-desk) get gold cards when you next touch them; the agent-cascade card is cyber's"
requests-open: [REQ-0001, REQ-0002, REQ-0004, REQ-0005, REQ-0101]
next: "cp78 platform (research decides; default): the investigation lab page for the Cyber academy built to the lab card standard (filters, findings with citations, contingent hints, debrief panel), registry-driven verify route, synced copy of the investigation engine; next research round: learning-outcome measurement and OffSec, Immersive, pwn.college"
---
# Checkpoint 77: contracts, golden test, lab standard (platform, 2026-12-06)

## What changed
- **So no chat breaks the platform again.** `docs/platform/PLATFORM-CONTRACTS.md` lists each contract, its guard, its owner, what is safe and what needs a request. The golden test freezes the seeded generator, canonical JSON, engine 0.2 results and receipts for a frozen model, and the investigation evidence and receipt. It was mutation-tested: changing a generator constant, an evidence timestamp and the canonical key order each failed it. An overlay that edits a protected platform file without naming an answered request is rejected.
- **Built for 1,500 labs without collisions.** Each lane has its own registry file in `tools/range/labs/`, a card per lab in `tools/range/cards/`, a scaffolder (`node tools/range/new-lab.mjs`), and a lint with three quality levels (legacy is frozen to the three existing labs; draft; gold). Only gold counts publicly. Unlisted documents inside a lane's own docs folder no longer need a manifest row, which removes a shared-file edit.
- **Quality standard.** The lab card requires outcomes, a hint ladder that starts with questions and ends with a partial answer and unlocks on what the learner does, a fade rule, a worked solution, per-learner variation, receipt-recorded process and a facilitator guide (frame, show, do, debrief with time boxes). `docs/platform/LAB-ACCEPTANCE-CHECKLIST.md` is the human test the owner will apply. Research: `docs/research/platform-lab-quality-round-2026-12-06.md`.

## Verified and not verified
- Verified in a throwaway copy with cp66 to cp76 installed: `npm test`, this patch run twice, the overlay check, the mutation tests, the scaffolder (created a draft lab that linted clean, then removed).
- Not verified: no learner page yet; the exemplar card's technique identifiers were written from memory and are flagged for checking; the academic sources were read as excerpts; nothing runs on the live site.

## Open questions (owner)
1. Session structure: is frame, show, do, debrief right, or do you use a different structure in your workshops?
2. What counts as a lab publicly (default: gold only, 10 to 120 minutes each)?
3. Lab tiers to reach 1,500: micro (10 to 20 minutes, generated variants), standard (30 to 60), flagship (60 to 120, facilitator-led)?
4. REQ-0004: AI coach (default: authored contingent hint ladder, no model).
5. REQ-0002: the second state vocabulary from cp66.
