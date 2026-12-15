---
checkpoint: 101
lane: cyber
work: academy-overview-rebuild
date: 2026-12-14
base: cp100
docs-only: false
install: "unzip -o Intellica_cp101_cyber_academy-overview-rebuild_overlay.zip && node tools/patch-cyber-cp101.mjs && rm Intellica_cp101_cyber_academy-overview-rebuild_overlay.zip && npm run training && node tools/check-cyber-academy.mjs && git add -A && git commit -m \"cp101 cyber: academy overview rebuilt around the six courses\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Cyber academy landing page rebuilt: hero and a six-course section carry real lesson counts and links to each level course; the old 28-lesson course is no longer presented as Level 2; finished-product wording on the landing page Built not live"
touches-shared:
  - tools/build-cyber-academy.mjs (the landing block is replaced by a call to tools/cyber-academy/landing.mjs; by tools/patch-cyber-cp101.mjs, exact match, safe twice)
needs: []
requests-open: [REQ-0301, REQ-0302]
next: "cp102 cyber: Level 2 upgrade to the spec; retire the 28-lesson course once the owner approves (see below)"
---
# Checkpoint 101: academy overview rebuilt (cyber, 2026-12-14)

## What changed
- The hero button "View Level 2 course" (which opened the old 28-lesson course) is gone. Buttons are Find your level, See the six courses, Start with Level 1. The hero tiles link to the six level courses and show their real lesson counts (15, 14, 16, 18, 20, 22).
- New section "The six courses" with one card per level (lessons, lab steps, free lessons, links to the course and the level overview). Prices stay on the course pages (the academy check requires that).
- Removed from the landing page: the 28-lesson course statistics, the "Level 2 course" block, and the "in development / planned" wording. Assessment principles, how it works and scope were rewritten in present tense and without negative self-descriptions.
- The learner-scenarios section stays first after the hero; the per-level work cards are shorter (no bullet lists; the full list is on each level page).

## Not changed (final cyber zip)
Level pages, lesson map, pathways, exam mapping, roadmap and certification pages still describe the old 28-lesson course and planned lessons. They are rebuilt when the old course is retired.
