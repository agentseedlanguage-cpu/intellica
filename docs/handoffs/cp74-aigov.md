---
checkpoint: 74
lane: aigov
work: value-labs-plan
date: 2026-12-05
base: cp73
docs-only: false
install: "unzip -o Intellica_cp74_aigov_value-labs-plan_overlay.zip && node tools/patch-aigov-cp74.mjs && rm Intellica_cp74_aigov_value-labs-plan_overlay.zip && npm run deploy -- home && git add -A && git commit -m \"cp74 aigov: value-lab plan, academy pages, three ranges\" && git push"
state-changes:
  - "AI Governance master curriculum plan (value-lab doctrine, benchmark, range roster, Operating Organisation, build standard): Planned -> Built, live (document)"
  - "AI Governance academy hub, 13 pages including How labs work, work product per lesson, lab columns: Built live -> Built live (rewritten, regenerated)"
  - "Governance ranges inventory, tier, rules (pure modules, 12-seed calibration tests): Specified -> Built, not live"
  - "Levels 2 to 6 (78 lessons) with a lab and work product each: Specified (unchanged)"
touches-shared:
  - package.json (patch, one test line)
  - site/training/catalog.json (patch, aigov course entry and academy lead only)
  - docs/DOCS-MANIFEST.json (platform-owned; patch, aigov rows: add MASTER-CURRICULUM-PLAN, mark BUILD-PLAN superseded)
  - docs/arc42/A3-design-state-register.md (patch, own rows C.5, includes a fix: cp69 had written the state "Built (two pieces)")
  - CLAUDE.md (patch, own row: removes a path that is not in the repository)
needs:
  - "platform: REQ-0004 (lab hosting, receipt verification); no blocker"
  - "owner: Level 1 price, quiz review, whether Level 1 lessons 2 to 12 convert to value labs before Level 2 (recommended)"
requests-open: [REQ-0004]
next: "cp75 aigov: Level 1 lessons 2 to 4 as value labs with pages for the inventory, tier and rules ranges, the lab kit and the pack parser (ROUND-PLAN R2)"
---
# Checkpoint 74: master curriculum plan and value-lab academy pages (aigov, 2026-12-05)

## What changed
- `docs/ai-governance-academy/MASTER-CURRICULUM-PLAN.md`: the AI governance curriculum in the structure of the architecture and cyber plans: value-lab doctrine (work order, work product, range run, live run on the learner's own records, ship-it step, receipt), benchmark against the leading hands-on platform and against how practitioners are hired, six levels with exit gates, range roster, the Operating Organisation simulation, assessment and build standard. Research note: `docs/research/aigov-labs-and-roles-2026-12-05.md`.
- `ROUND-PLAN.md` now holds the order of work (R2 to R24), the currency register and the gaps; `BUILD-PLAN.md` is superseded.
- Academy pages rewritten from data: new hub, a How labs work page, a lab and work product for every lesson on the level pages and the Lesson map (`tools/aigov-academy/labs.mjs`), sector notes rest on the source register. Public copy does not name competitors.
- Three range modules banked with tests: inventory build, tier challenge, rule tester (`tools/test-aigov-ranges.mjs`: reference answers pass on 12 seeds, the obvious shortcuts fail, no truth in the public case, receipts stable).

## Verified and not verified
- Verified in a throwaway tree (main zip with cp53 to cp73): patch twice, academy build and check, `node tools/test-aigov*.mjs`, `node tools/check-docs.mjs` (no new errors from this lane; other errors are older and belong to platform), `node tools/check-overlay.mjs` on this zip.
- Not verified: a browser run of the rewritten pages (static pages, generated; the earlier sweep page was browser-tested in cp69); the range modules have no pages yet; cp64 and the cyber and arch work between cp58 and cp62 that this tree lacks.

## Open questions
Level 1 price (US$199 / TT$1,399 is a proposal) and quiz review while taking the course remain with the owner. REQ-0004 asks platform about lab hosting and receipt verification.
