---
checkpoint: 93
lane: cyber
work: level6-governance-scenarios
date: 2026-12-13
base: cp92
docs-only: false
install: "unzip -o Intellica_cp93_cyber_level6-governance-scenarios_overlay.zip && node tools/patch-cyber-cp93.mjs && rm Intellica_cp93_cyber_level6-governance-scenarios_overlay.zip && npm test && git add -A && git commit -m \"cp93 cyber: Level 6 course, learner scenarios on academy pages\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Cyber Level 6 cyber-governance (22 lessons, 104 questions, US$449 / TT$3,149) Built not live"
  - "Learner scenarios (six scenarios, eight tasks each) at the top of the cyber academy landing and level pages; overview sections lower down Built not live"
touches-shared:
  - site/training/catalog.json, tools/cyber-level-course.mjs, tools/build-course.mjs, worker/pay-api.js, worker/cert-api.js, tools/code.mjs, tools/test-code.mjs, tools/lint-quiz.mjs, package.json, site/kit/shell.js (one path), tools/build-training.mjs, tools/build-cyber-academy.mjs, tools/cyber-academy/levels.mjs, tools/browser-test.mjs, tools/test-pay-api.mjs, tools/test-cert-api.mjs (all by patch)
  - docs/registry/claims-baseline.json (one row for cyber-governance, same as cp89; platform to confirm)
  - docs/arc42/A3-design-state-register.md (Level 6 row)
needs: []
requests-open: [REQ-0301, REQ-0302]
next: "cp94 cyber: upgrade Levels 1 to 5 to the upgrade spec v3, then the final cyber launch zip"
---
# Checkpoint 93: Level 6 and learner scenarios (cyber, 2026-12-13)

## What changed
- **Level 6, Agentic Governance and Enterprise Assurance:** 22 lessons (18, 19 and 20 of the live course reused; 19 new), 104 questions, a 22-section governance file lab with a health check. Lessons 1 and 8 are free.
- **Learner scenarios** in the labbook format, in the site's own colours and fonts, at the top of the academy landing page; each level page shows its own work card above the modules. Overview content (cycle, safety, threat families, research) sits lower on the landing page.
- Quiz lint passes (Level 6 new lessons: correct option clearly longest in 21%).

## Not done
Levels 1 to 5 are not yet upgraded to the spec; academy pages still hold older status wording until the final cyber zip. The investigation page (platform) is still needed to play the trail and audit labs.
