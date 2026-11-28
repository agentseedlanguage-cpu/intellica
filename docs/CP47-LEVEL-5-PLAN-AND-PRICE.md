# cp47: Level 5 Architecture Governance and Evolution

## Built
12 lessons in 3 modules, 4 slides, field guide, case, 4-task lab with model answer, rubric, 3 questions and 3+ dated sources each. Source `training-private/architecture-governance/part1-3.mjs`; engine `tools/governance-course.mjs`; health check `tools/governance-health.js` (6 checks); practice tools `tools/governance-tools/` (decision log checker, risk register checker); tests `tools/test-governance.mjs`. Wired into pay offers, certificate rules (12 lessons, 12 sections, 6 checks, 36 questions), access codes, catalogue and academy.

## Status
First edition. Independent self-study. Sources read 2026-11-28 (strangler fig, advice process, ADR and MADR supersession, architectural debt case study, blameless postmortems, EU Data Act cloud switching, Thoughtworks Radar vol. 35). Case figures are invented and labelled. No outside review and no learner trial yet (gap G12).

## Price
Planned US$299 / TT$2,099 (about US$25 a lesson). Alternative US$249, matching Level 4 per lesson (about US$15.50 for 16 lessons; 12 lessons gives about US$20.75). Reasons for US$299: later in the ladder, audience is leads and heads of architecture, still a small fraction of live training (AGENTA live about EUR 1,575 to 2,500; Cornell US$3,750, read 2026-11-27). Reason for US$249: first edition without outside review. Your decision; change `prices` and the course block in the catalogue and `OFFERS` in `worker/pay-api.js`.

## To hold back
Set `"enabled": false` in the Level 5 `course` block of the catalogue, run `npm run training`, and set the academy status back to planned.
