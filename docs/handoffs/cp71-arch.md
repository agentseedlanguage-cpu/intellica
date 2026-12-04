---
checkpoint: 71
lane: arch
work: range-verify-questions
date: 2026-12-04
base: cp70
docs-only: false
install: "unzip -o Intellica_cp71_arch_range-verify-questions_overlay.zip && node tools/patch-arch-cp71.mjs && rm Intellica_cp71_arch_range-verify-questions_overlay.zip && npm run training && git add -A && git commit -m \"cp71 arch: Range server re-run, Level 5 and 6 question repair\" && git push && npm run deploy -- home"
state-changes:
  - "Range server re-run of receipts (worker/range-api.js, Pages Function): Specified -> Built, not live (off until RANGE_VERIFY=1, decision D17)"
  - "Range runner in a Web Worker and offline receipt checker: Planned -> Built, live after deploy"
  - "Level 3 page link to the lunchtime-spike lab: Planned -> Built, live after deploy"
  - "Level 5 (48) and Level 6 (72) questions: strict quiz lint failing -> passing (rewritten with plausible wrong answers and balanced lengths and positions)"
touches-shared:
  - tools/build-arch-academy.mjs (patch: Level 3 section)
  - package.json (patch: test line)
  - docs/arc42/A3-design-state-register.md (patch: own row)
  - docs/architecture-academy/IMPLEMENTATION-PLAN.md (patch: own rows)
  - worker/range-api.js (new file in a platform-owned folder; see REQ-0003)
  - functions/api/range/[[route]].js (new file in a platform-owned folder; see REQ-0003)
needs:
  - "platform: answer REQ-0003 (accept the two new files in worker/ and functions/)"
  - "owner: decision D17, set RANGE_VERIFY=1 only on a plan with more processor time per request"
requests-open: [REQ-0003]
next: "cp72 arch: lab standard and a Level 4 retry-storm lab, then local-first save in IndexedDB"
---
# Checkpoint 71: Range server re-run and question repair (arch, 2026-12-04)

## What changed
- Receipts from the Range lab can be re-run on a server route (stateless, 4 KB limit, off by default) and offline with `node tools/arch-academy/verify-range-receipts.mjs <file>`.
- The lab simulation runs in a Web Worker, so the page stays responsive; it falls back to the page if a Worker cannot start.
- The Level 3 academy page now links to the lab.
- Level 5 and Level 6 quiz items (120) were rewritten: wrong answers are believable mistakes, rationale says why the others fail, the correct answer is the longest in 29% (L5) and 35% (L6), positions are balanced. Facts and dates were kept (CRA reporting from 11 Sep 2026, AI Act Omnibus dates, METR, DORA 2025, 806 repositories, CSA April 2026, A2A move of 17 Aug 2026).

## Verified and not verified
- Verified in a throwaway copy with cp62 to cp70 applied: the patch twice, `npm test`, `node tools/lint-quiz.mjs` (exit 0). Earlier in a real browser: lab works with a Worker, no console errors, server and offline hashes match.
- Not verified: the route on a live deployment; the rewritten questions have not been read by the owner (planned before launch).

## Open questions
REQ-0003 only.
