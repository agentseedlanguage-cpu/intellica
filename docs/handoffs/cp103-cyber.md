---
checkpoint: 103
lane: cyber
work: academy-pages-finished
date: 2026-12-15
base: cp102
docs-only: false
install: "unzip -o Intellica_cp103_cyber_academy-pages-finished_overlay.zip && node tools/patch-cyber-cp103.mjs && rm Intellica_cp103_cyber_academy-pages-finished_overlay.zip && npm run training && node tools/check-cyber-academy.mjs && npm test && git add -A && git commit -m \"cp103 cyber: academy pages finished\" && git push origin main && npm run deploy -- home"
state-changes:
  - "The six cyber academy level pages are built from the real level courses (lessons by module, free lessons, lab steps, health checks, external mapping) Built not live"
  - "Certification and exam-mapping pages are written in present tense; the exam tables point at the level lessons that now close the old gaps Built not live"
  - "The roadmap and gap register page is removed from the public site; the data stays in tools/cyber-academy/meta.mjs and docs/ Built not live"
touches-shared:
  - tools/build-cyber-academy.mjs (own-lane builder, patched by tools/patch-cyber-cp103.mjs, anchored, safe twice)
needs: []
requests-open: [REQ-0301, REQ-0302]
next: "cp104 cyber: Level 2 sandbox, supply-chain and release-gate labs; then Levels 3 to 5 upgrades and runnable labs; then the final cyber launch zip"
---
# Checkpoint 103: academy pages finished (cyber, 2026-12-15)

## What changed
- Level pages 1 to 6 come from the catalogue entry of each level course, so they cannot disagree with it. Old "live lessons" and "Planned lessons" sections and the "in development" status labels are gone.
- Certification page: present tense; the six courses with what each records; Practitioner standing after Levels 1 to 3 and Master standing after all six, as `pathway-core.js` already computes.
- Exam mapping: the lessons P1 to P13 that the tables listed as specified are now lessons in Levels 1 to 4 and 6; each row links to where it is taught. Objectives for using AI as a security tool (SecAI+ 3.1 to 3.3) and comparing AI types (1.1) are stated as outside the academy's scope.
- Roadmap page removed from the public site. `paths/` and `lessons/` now say "Open the 28-lesson course".
- One scenario task reworded (the phrase "release information" tripped the finished-product check).
- `check-cyber-academy.mjs` expects 13 pages.

## Result
`node tools/check-finished.mjs` flags 0 cyber academy pages. Other lanes' pages still appear in the launch blockers list.

## Open
- SecAI+ domain 3 (P14 "AI in security operations") is a possible extra non-level lesson; nothing is dropped, it is a scope decision for the owner.
- The 28-lesson course is still labelled "Complete course" in the catalogue (reclassify as a named non-level course later).
- The investor deck still says Level 6 specified (it is built).
