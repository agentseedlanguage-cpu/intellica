---
checkpoint: 80
lane: platform
work: engines-claims-fixes
date: 2026-12-06
base: cp79
docs-only: false
install: "unzip -o Intellica_cp80_platform_engines-claims-fixes_overlay.zip && node tools/patch-platform-cp80.mjs && rm Intellica_cp80_platform_engines-claims-fixes_overlay.zip && npm test && git add -A && git commit -m \"cp80 platform: engines registered, claims register, fixes\" && git push"
state-changes:
  - "npm test failures reported by arch and cyber (INSTALL.md listed but missing, local .pay.json at the root, committed site copy of a registered lab): failing -> passing (E2, reproduced and fixed in a throwaway copy)"
  - "REQ-0201 card test hard-coded the gold count: fixed; arch may promote its two labs to gold (E2)"
  - "Engines drift-0.1.0 and incident-0.1.0 registered as experimental with lifecycle rules and lane-test checks: Planned -> Built, not live (E2)"
  - "Card tier (micro, standard, flagship) with lint: Planned -> Built, not live (E2); counts reported by tier"
  - "Evidence ladder E0 to E5 (answer to REQ-0002) and claims register with minimum evidence by claim type, computed gold count, public-page scan, launch gate: Planned -> Built, not live (E2)"
  - "Owner decisions of 2026-12-06 recorded: REQ-0004 option 1; hint ladder default; no claims before launch; tiers approved; REQ-0002 answered by research (E0, a record)"
touches-shared:
  - CLAUDE.md (patch: one bullet in section 0e)
  - package.json (patch: two test commands)
  - docs/arc42/01-introduction-and-goals.md, 09-architecture-decisions.md, 11-risks-and-technical-debt.md (patch: evidence paragraph, ADR-052 to ADR-054, R-130)
  - docs/board/REQ-0002, REQ-0004, REQ-0201, REQ-0202, REQ-0300 (platform answers, by patch)
  - docs/registry/owners.json, docs/DOCS-MANIFEST.json (platform-owned; patches)
needs:
  - "owner: ADR-031 and ADR-033 from cp66 (target not limited by budget; a hosted Range) conflict with the zero-running-cost rule and the no-hosted-fleet decision; they stay Proposed until you decide (see the reply)"
  - "owner: which markets we sell into (decides which advertising rules bind), and when to design the outcome measurement (it cannot be added after launch)"
  - "arch: install drift (module plus test in npm test; the conformance test tells you what is missing); set quality gold for the two labs when ready"
  - "cyber: register agent-incident as draft; move the card; converge incident engine to the shared generator and a v1 receipt before asking for stable and gold"
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0101]
next: "cp81 platform (research decides; default): the investigation lab page for Cyber built to the card standard (filters, findings with citations, contingent hints, debrief), registry-driven verify route, and synced copy of the investigation engine; next research round: learning-outcome measurement design and OffSec, Immersive, pwn.college"
---
# Checkpoint 80: engines registered, claims register, fixes (platform, 2026-12-06)

## What changed
- **Fixed what you and the lanes reported.** I reproduced three failures that appear only in the real repository: `INSTALL.md` listed in the manifest but gone, a local `.pay.json` at the root, and a committed site copy of the cyber cascade lab. Missing non-canonical documents are now warnings, dotfiles at the root are ignored, and a byte-identical build copy of a registered module is not a new lab. REQ-0201 is fixed (the card test reads the gold count from the registry).
- **Engines registered** (REQ-0202, REQ-0300) under a new lifecycle: experimental (lane-tested, labs may be draft) and stable (shared generator, v1 receipt, golden-tested, labs may be gold). The conformance test checks each engine's exports, its version string and that its lane tests exist and are in `npm test`. The incident engine's divergence (own generator, receipt without a result hash) is recorded, with the route to stable.
- **Tiers.** Cards carry micro, standard or flagship (10 to 20, 21 to 60, 61 to 120 minutes); derived from the minutes when absent, so existing cards still pass.
- **Evidence and claims.** Answer to REQ-0002: two scales, design state and evidence level E0 to E5. A claims register sets the minimum evidence for each claim type; a scan stops new risky phrases on public pages; the launch gate (`node tools/check-claims.mjs --strict`) turns the older phrases into a review list. Research: `docs/research/platform-evidence-claims-round-2026-12-06.md`.

## Verified and not verified
- Verified in a throwaway copy with cp66 to cp79 installed, the three real-repo failures reproduced first: `npm test` before and after, this patch run twice, the drift engine path (installed without its test wired fails with a clear message; wired passes), the claims scan (a new "number one" on a marketing page fails; the baseline records existing phrases).
- Not verified: the baseline is taken from whatever site pages exist when the patch runs, so run the patch after `npm run training` if you want built pages included; the regulators' guidance is UK and US and not legal advice; nothing runs on the live site.

## Open questions
Owner: ADR-031 and ADR-033, the markets, and the outcome design (see `needs`).
