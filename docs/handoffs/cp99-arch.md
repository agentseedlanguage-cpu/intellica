---
checkpoint: 99
lane: arch
work: software-engineering-rebrand
date: 2026-12-14
base: cp97
docs-only: false
install: "unzip -o Intellica_cp99_arch_se-academy-rebrand_overlay.zip && node tools/patch-arch-cp99.mjs && rm Intellica_cp99_arch_se-academy-rebrand_overlay.zip && npm run training && node tools/test-arch-practice.mjs && node tools/test-arch-scenarios.mjs && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && git add -A && git commit -m \"cp99 arch: rebrand to Software Engineering Academy, level names, overview, cp98 Level 3 tasks\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Academy renamed to the Software Engineering Academy (display name) on all arch pages, the training home, the catalogue entry and the course page text: Built not live until deployed"
  - "Level display names changed (six); credential working titles changed: Built not live until deployed"
  - "Address /training/architecture-academy/, ids and certificate keys: unchanged (REQ-0205 address switch still open)"
  - "20 do-it-now tasks for Level 3 (from cp98, included here): Built not live until deployed"
touches-shared:
  - "tools/build-training.mjs, tools/build-catalog.mjs, tools/catalog-html.mjs, tools/build-ai-business-academy.mjs, site/training/catalog.json, site/training/my-pathway/levels.json: academy name strings only, by tools/patch-arch-cp99.mjs (exact match, safe twice); regenerate with npm run training"
needs:
  - "platform: address switch with redirect, certificate worker text, footer, sitemap (REQ-0205, reduced)"
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207]
next: "cp100 onwards: write the new lessons, level by level, starting with the Level 1 software engineering modules (number taken after cp99 is uploaded)"
---
# Checkpoint 99: Software Engineering Academy rebrand (arch, 2026-12-14)

The owner asked for the rename now and pointed out that all lessons in all levels are arch's, not platform's.

## In this checkpoint
- `tools/arch-academy/brand.mjs` (name and six level names); levels, taglines, overview hero, the six-point thesis, section intros, credential working titles and scenario copy rewritten for software engineering for agentic environments; level pages say which catalogue course each level is.
- `tools/patch-arch-cp99.mjs`: academy-name strings in the shared builders and catalogue data (see touches-shared). Then `npm run training` regenerates the training home, the course pages and the catalogue page.
- Fixed a fault of mine from cp96: the research block on the overview page contained study sample sizes that the claims check flags as risky phrases. Removed.
- REQ-0208 withdrawn; REQ-0205 updated; launch plan re-sequenced (new lessons first from cp100); research note `docs/research/arch-rebrand-round-2026-12-14.md`.
- This zip also carries everything from cp98 (Level 3 tasks), so it is safe whether or not cp98 was installed first.

## Verified and not verified
- Verified (clean copy of cp94 state plus cp96, cp97, cp98 and this overlay; patch applied twice, `npm run training` run): practice and scenario tests pass; `check-arch-academy` ok; `check-claims` shows only the old cyber "accredited" error; regenerated pages differ from the old ones only in the academy name strings and the new arch pages.
- Not verified: `npm test` in full (it takes longer than my limit; claims error above is not mine); the certificate pages and worker text still say the old name until platform acts; the course lesson pages themselves still carry their original course titles; keyboard and screen-reader use; the deployed site.
- Not done: the new software engineering lessons. They begin in cp100.
