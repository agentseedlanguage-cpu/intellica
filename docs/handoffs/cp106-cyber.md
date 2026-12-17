---
checkpoint: 106
lane: cyber
work: overview-home-research-refresh
date: 2026-12-17
base: cp105
docs-only: false
install: "unzip -o Intellica_cp106_cyber_overview-home-research-refresh_overlay.zip && node tools/patch-cyber-cp106.mjs && rm Intellica_cp106_cyber_overview-home-research-refresh_overlay.zip && npm run training && node tools/check-cyber-academy.mjs && npm test && git add -A && git commit -m \"cp106 cyber: overview, home tile and research refresh\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Overview page: jump strip, Certificates and standing section, the 28-lesson course shown as a seventh stand-alone course, Level 2 work text corrected Built not live"
  - "Level 2 label is Build (was Application Cyber Security) on the training home and the pathway page Built not live"
  - "Two NIST agent-standards sources, four 2026 papers and one academic domain added; Level 3 lesson 15 updated Built not live"
touches-shared:
  - site/training/catalog.json (cyber academy summary text only)
  - tools/catalog-html.mjs (cyber tile label and one line of tile text)
needs: []
requests-open: [REQ-0301, REQ-0302]
next: "cp107 cyber: Level 2 sandbox, supply-chain and release-gate labs; then Levels 3 to 5 upgrades; final launch zip"
---
# Checkpoint 106: overview, home tile and research refresh (cyber, 2026-12-17)

Numbering: arch took cp104 and cp105, so this is cp106 (rule in CLAUDE.md 0f).

## What changed
- The catalogue's cyber academy summary said "Level 2 is the complete 28-lesson course", which stopped being true at cp62. It now describes the six courses, the two standings and the stand-alone course.
- The training home listed Level 2 as "Application Cyber Security" while the other tiles are verbs; it is now "Build". The tile line mentions Practitioner and Master standing. Owner said not to wait on platform; both shared edits are exact-match and quoted in the patch.
- Overview page: jump strip under the hero; "Certificates and standing" (level certificate, Practitioner after Level 3, Master after Level 6) and a card for the 28-lesson course; Level 2 work text now says five tools and fourteen lab sections; pathway cards say "Level 1" in the singular; course-card links keep their arrow on one line.
- Research (see `docs/research/cyber-agent-security-literature-2026-12-17.md`): S54, S55, four papers, one domain, Level 3 lesson 15.

## Not changed
- Lesson text elsewhere, quizzes, labs. The 28-lesson course is still marked "Complete course" in the catalogue (reclassification later).
