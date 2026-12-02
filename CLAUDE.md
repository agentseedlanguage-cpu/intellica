# CLAUDE.md: state transfer for any new chat

Read this first. It lets a new chat start work without the whole repo being uploaded. Last updated: checkpoint 62 (2026-12-01). If it disagrees with the code, the code wins; fix this file in the same change.

Repo `agentseedlanguage-cpu/intellica`, package `intellica-web`, live at https://meeting-mind.com. Owner works in plain language: spell out acronyms, keep replies short.

## 1. What the system is

One static website plus three small APIs, published as ONE Cloudflare Pages project (`intellica-web`) on the domain meeting-mind.com.
- `site/` is the company home, training pages, academy pages, consulting, industries, `site/kit/` (shared shell: styles, scripts, version).
- `products/<name>/site/` are product sites (verichain, vericrypt, sovereign-erp, omc, agentseed). They are copied into the one build under `/<name>/`. There are no subdomains.
- `tools/assemble.mjs` builds `dist/` (git-ignored). `tools/manifest.mjs` writes `site-manifest.json` (a fingerprint of every served file). `/verify-site/` lets anyone check it.
- `functions/api/{board,cert,pay}/[[route]].js` are thin wrappers over `worker/{board,cert,pay}-api.js`. They use Cloudflare D1 (`env.DB`), Workers AI (`env.AI`), `env.SECRETS`, `env.BOARD_PROOF`. Those bindings are set in the Cloudflare dashboard (not in the repo).
- Paid courses are encrypted (AES-256-GCM) lesson files committed to git. The master key is NOT in the repo: `.course-key` (git-ignored) or env `COURSE_KEY`. Per-course keys are derived from it (`course:<id>`); the arc42 course uses the master key directly. Never ask the owner to paste the key.
- Payment is bank deposit: buyer uploads a receipt, an AI vision model reads it, the owner approves on a review page, an access code is issued (`tools/code.mjs`). Phone alerts via ntfy.

## 2. Academies and courses (status at cp42/cp43)

| Area | State |
|---|---|
| Architecture Academy (`tools/arch-academy/`, `build-arch-academy.mjs`) | All six levels are built as courses (cp54): 109 lessons. Platform foundations, beta, outside review and credential launch are later. |
| Level 1 Foundations (`foundations-course.mjs`, `training-private/foundations/`) | Live. Question bank is 206 and there are 5 mock papers (cp44). The 82 added items (`bank-c1n.mjs`, `bank-c3n.mjs`, `bank-c4n.mjs`) were written by Claude in cp44 WITHOUT owner review; the owner reviews them while taking the course and reports problems. The owner's older 82 questions (`bank-c1x/c3x/c4x.mjs`) were never found and are replaced by these. Independent self-study. |
| Level 2 Mastering arc42 | Live (arc42 course, master key used directly). |
| Level 3 Quality, Decisions, Evaluation (`level-course.mjs`) | Live, 20 lessons, US$199. |
| Level 4 Agentic AI Architecture (`agent-course.mjs`, `agent-health.js`, `agent-tools/`, `training-private/agentic-architecture/`) | Live first edition (cp42): 16 lessons, US$249 / TT$1,749. Independent self-study. No outside review yet (gap G11). Lessons 1 and 7 free. |
| Level 5 Architecture Governance and Evolution (`governance-course.mjs`, `governance-health.js`, `governance-tools/`, `training-private/architecture-governance/`) | Live, grown to 16 lessons in cp54 (lessons 13 to 16: sustainability, reporting clocks, moving regulatory dates, assisted records), US$299 / TT$2,099. Independent self-study. No outside review yet (gap G12). Storage prefix `iwg-`. |
| Level 6 Lead Architect Practice (`lead-course.mjs`, `lead-health.js`, `lead-tools/`, `training-private/lead-architect/`, course id `lead-architect`) | Built in cp54: 24 lessons in 6 modules (the longest course), US$399 / TT$2,799, lessons 1 and 13 free, six-check health (bets, roadmap, memos), memo and roadmap checkers, prefix `iwl-`, store `iwl-course-code`. Independent self-study. No outside review yet (gap G13). Part files `part1`-`part3` (8 lessons each). |
| Cyber Academy (`cyber-course.mjs`, `tools/cyber-academy/`, `cyber-tools/`) | Live; Level 2 is 28 lessons, US$399. |
| AI Governance Academy (`tools/aigov-academy/`, `build-aigov-academy.mjs`, `aigov-course.mjs`, `aigov-health.js`, `aigov-tools/`, `training-private/ai-governance-foundations/`, course id `ai-governance-foundations`, prefix `iag-`, pack `ai-governance-pack.md`) | Built in cp63 by the AI governance chat: academy hub, six level pages, pathways, sector overlays, crosswalk and source register; Level 1 course of 12 lessons, US$199 / TT$1,399, lessons 1 and 2 free, six-check health (inventory, obligations and controls registers), two checkers. Levels 2 to 6 are designed (90 lessons in all, curricula in `tools/aigov-academy/levels.mjs`); their courses come in later checkpoints. Inspection range v0.1 in `tools/aigov-range/` (seeded, deterministic, receipts; reuses `tools/range/kernel.mjs` rng and canonical JSON). Master spec: `docs/ai-governance-academy/MASTER-SPEC.md`. Not the same as Arch Level 5 `architecture-governance` (`iwg-`). Notes: `CHECKPOINTS-AIGOV.md`, `docs/ai-governance-academy/`. |
| AI Business Academy, consulting, industries | Generated pages from `build-ai-business-academy.mjs`, `build-consulting.mjs`, `build-industries.mjs`. |

Cross-chat order (cp48/49): the platform chat owns `my-pathway`, certificates and payments; the cyber chat owns `cyber-*`; this chat owns the Architecture Academy. Level 6 uses the course id `lead-architect` (cp48 expectation met in cp54; in `ISSUABLE`, `OFFERS`, `COURSES`).

Public-page rule (cp51): pages read as the finished academy. No progress or readiness language on public pages ("open now", "live today", "planned", "in development", "first edition", "not yet"). Keep status in this file, `CHECKPOINTS.md` and `docs/`.

Wording rule (cp47): say what a course IS ("independent self-study"). Never write negative self-descriptions such as "not accredited" or "not an iSAQB course"; accreditation will be sought later. Never claim credit, accreditation or affiliation either.

Honesty rules (do not weaken): no Intellica academy credential is issued; certificates are self-reported and checked against `ISSUABLE` in `worker/cert-api.js`; Level 1 and Level 4 are independent self-study, and no credit, accreditation or affiliation is claimed; case figures in lessons are invented and labelled Illustrative.

Hall of Achievement (cp52): `/training/hall/`, opt-in via `record.listed`; routes `list`, `hall`, `admin/unlist`, `admin/redact` (`worker/cert-api.js`, `worker/vc.js`). Pathway pages exist for all three academies (`tools/build-catalog.mjs`); a level counts only when its course exists.

Pathway (cp48): `/training/my-pathway/` (rules `site/training/my-pathway/pathway-core.js`) shows six levels, Practitioner at 3, Master at 6, and a printable transcript from certificate IDs held in the browser. Accounts, email sign-in and the admin page are planned but deferred by the owner: `docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md`, ADR-020. A new level course id must be added to `ISSUABLE` and to `site/training/my-pathway/` data (generated from the catalogue).

Exam practice (cp55): `/training/architecture-academy/exam-practice/` from `tools/arch-academy/exam-practice.mjs`. The iSAQB advanced exam is a written assignment plus oral defence, not multiple choice. Audit and ranked backlog: `docs/CP55-PEDAGOGY-AUDIT.md`; format facts: `docs/CP55-EXAM-AND-COMPETITOR-REGISTER.md`.

Pending work, in order: (0) cp62 Range plan, stage 2 first vertical slice (plan section 8); (1) fix Level 1 questions the owner flags; (2) Levels 1 to 3 improvements (`docs/CP41-RESEARCH-AND-BUILD-PLAN.md` section 4); (3) Levels 5 and 6 are built (cp47, cp54); next: the Level 6 portfolio and oral defence design, outside review of Levels 4 to 6 (gaps G11 to G13); ownership guard ADR-019, then ADR-018 and ADR-015; (4) marketing-eye audit of all training/academy sub pages; (5) outside review of Level 4; (6) the architecture improvements in `docs/arc42/11-risks-and-technical-debt.md` and `docs/arc42/09-architecture-decisions.md` (ADR-014 to ADR-019).

## 2b. Positioning and the finished-product rule (owner decisions of 2026-11-29; every chat must follow them)

Full text: `docs/platform/POSITIONING.md`. Differentiation plan (the Desk, shared reference system, specialist courses): `docs/platform/DIFFERENTIATION.md`. Owner rule: every academy is built to completion and nothing is hidden or relabelled meanwhile. Analysis behind it: `docs/platform/COMPETITIVE-ANALYSIS.md`. Our own pages audited in `docs/platform/CONTENT-AUDIT.md`.

- **Line:** "Vibe coding gets you a demo. Architecture gets you a system." Headline direction for the Training home and Architecture Academy; other academies must fit it.
- **Standard:** best quality and most effective, not cheapest (a Rolls-Royce). A student's time is worth more than their money, so we guide each learner to the courses that bring most value and say which to skip (`/training/start/`, "Find your path"; rules in `site/training/start/start-core.js`, tests in `tools/test-start.mjs`). Do not claim we beat competitors until there is outcome data; state contents and how they are checked.
- **Finished-product rule (absolute):** nobody sees the site before it is finished, so every public page reads as the finished product. Never write "coming soon", "in development", "planned", "not yet", "first edition", "open now", "live today", "being built", "in design", "release information". `npm run launch-gate` fails on these and `docs/platform/LAUNCH-BLOCKERS.md` lists the pages (regenerate with `node tools/check-finished.mjs --write`). A hit means the content is missing: write the lesson or course, or remove the page and its links. Never swap in a synonym. Facts about other organisations go in `tools/finished-allow.json` with a reason. Status belongs in this file, `CHECKPOINTS.md` and `docs/platform/ROADMAP.md`, never on a public page. The gate does not block `npm run deploy` (the owner tests unfinished work); it must pass before any tester or buyer is contacted.
- **Ownership:** the platform chat owns shared templates (home, academy and level page templates, Find your path, pathway, Hall), the pricing page when it exists, the course engine and the launch gate. Each academy chat writes its own copy and lessons inside those templates. Subscriptions and the pricing page wait for accounts and server-held keys.
- **Player standards for engine work** (from the competitor study, `COMPETITIVE-ANALYSIS.md` sections 4 and 7): one persistent next step; hints as a named ladder (orient, concept, method, scaffold, interpret, model solution), never opened automatically; never imply a lab is saved when only progress is; points only for checked answers and marked criteria; any AI help reads the learner's draft against the rubric and never holds the answer key.
- **Checkpoint numbers:** chats have collided on numbers (cyber and platform both used 53). Before naming a zip, check the highest number the owner has reported, take the next one, and put it in the overlay notes. Install command format is in section 5.

## 2c. Architecture Range plan (cp62, owner brief of 2026-12-01; every chat reads it)

Full plan: `docs/platform/ARCHITECTURE-RANGE-PLAN.md`; per-chat actions and data shapes: `docs/platform/RANGE-KERNEL-BRIEF.md`. Short version: labs become executable. A learner writes a design as a model, the Range kernel (`tools/range/kernel.mjs`, v0.1.0, seeded and deterministic, tested by `node tools/range/test-kernel.mjs`) runs it under load, failure and change, hidden scenarios are the flags, the server re-runs a submission to confirm it, and a run receipt feeds the dossier. Three tiers of proof: executed, evidenced (calibrated rubric with weak, partial, strong samples), defended (viva). One kernel serves four ranges (Architecture, Cyber browser tier, AI for Business operations, AI Governance inspection). Exam rehearsal copies each external exam's format (iSAQB CPSA-F and CPSA-A written plus oral, TOGAF gradient scenarios, Open CA evidence board). Credit points for CPSA-A come only through iSAQB-accredited providers; we award none and claim none (decision D3). Open decisions D1 to D8 are in the plan section 8. Do not claim we beat any competitor until the pilot reports.

## 2d. Architecture Academy implementation plan (cp64)

The owner's external master report is stored at `docs/architecture-academy/MASTER-REPORT-V7.html`; the zip-by-zip plan, claim check, ground rules and decisions D9 to D16 are in `docs/architecture-academy/IMPLEMENTATION-PLAN.md` (its status column is updated every checkpoint). Order: question repair for Levels 4, 5, 6 and 1 (A1 to A4; confirmed defect: the correct option is clearly longest in 92%, 92% and 94% of items), registry and Level 2 source check (B1, B2), integration of the report author's simulator package (D0, waiting for it), then the lab standard, the Level 3 lunchtime-spike pack, server verification and the other levels. Do not edit `package.json`, `tools/build-course.mjs` or `training-private/quality-decisions/part1.mjs` for this work until the current copies from the report author's package are in hand. Accreditation and credit points are a post-launch partner application, not a build driver.

**Zip naming and numbers (added after two chats shipped a cp63).** Every zip file name carries its lane, for example `Intellica_cp64_arch_overlay.zip`, and the owner states the next number at the start of each message. A chat that edits shared files delivers an exact-match patch script (`tools/patch-<lane>-cpNN.mjs`, idempotent) and replaces no shared file.

## 2e. Working agreement: zips are named by work, not number

The owner no longer carries checkpoint numbers, and two chats once shipped the same number. Name every zip `Intellica_<lane>_<work>_overlay.zip`, every patch script `tools/patch-<lane>-<work>.mjs`, and every `CHECKPOINTS.md` entry by the work and date; commit messages say the work. Do not ask the owner for a number. Shared files are patched with exact-match idempotent scripts and never replaced. Full rules, the install line and the item-writing rules: `docs/platform/WORKING-AGREEMENT.md`. This section overrides any older text in this file that says the owner states the next number.

## 2a. Reading course content without the key

The key is only needed to ENCRYPT. Every course's plain text is already in the repo: `training-private/<course>/` (Level 1 foundations, Level 3 quality-decisions, Level 4 agentic-architecture, plus `cybersecurity-source.json` and `arc42-quiz.json`) and the Level 2 slide deck at `site/training/arc42/deck-*/slides.js`. A chat given the repo (or just `training-private/` and `site/training/catalog.json`) can read every lesson, quiz and rubric. Do this before writing any new level: read the neighbouring levels and the catalogue, list what they already teach, and avoid overlap (cross-level uniqueness check). Never ship `.course-key`.


## 3. Commands

- `npm test` runs every unit test. `npm run sync` runs the whole generation chain (needs the course key). `npm run check` validates the site and links. `npm run gate` = test + sync + check. `npm run verify` = gate + Playwright browser test (CI runs this).
- `npm run launch-gate` lists pages that still read as unfinished (fails if any). `node tools/check-finished.mjs --write` refreshes `docs/platform/LAUNCH-BLOCKERS.md`.
- `npm run training` regenerates training, catalogue and academy pages WITHOUT needing the course key. Use this in throwaway work.
- Sync order matters: training, catalog, cyber academy, arch academy, AI business academy, consulting, industries, course, sync-kit, prerender, manifest, assemble.
- Do not run `npm run sync` in a tree without `.course-key` unless you set a random temporary `COURSE_KEY` in a throwaway copy, and never ship what that produces (ciphertext made with a temporary key would lock out buyers).

## 4. Deploying to the main domain (no dev or preview links)

The ONLY deploy command is:

    npm run deploy -- home

It runs the gate, builds `dist/`, uploads it with Wrangler direct upload to the project `intellica-web` on branch `main`, then fetches https://meeting-mind.com/site-manifest.json and prints VERIFIED only if the live fingerprint equals the upload. If it prints NOT LIVE YET, the domain is attached to a different project: run `npm run deploy:where`, find the project that lists meeting-mind.com, and use the override described in the message.

Never do these (they create throwaway `*.pages.dev` or preview sites, which has caused past mistakes):
- `--branch=<anything but main>` (refused by the tool unless `--preview` is added; do not add it)
- `--project=<other>` (refused unless `--allow-other-project`; only for the case above)
- `wrangler pages deploy` typed by hand, or a deploy from a different tool or the Cloudflare GitHub integration.
The deploy tool also refuses when the checkout is behind `origin/main` (a stale checkout would publish old pages over newer work); fix with `git pull --rebase`. `--no-git-check` skips that and should not be used.

Secrets: during a deploy the tool temporarily writes real values into `worker/secrets.js` and `worker/proof.js` and restores the placeholders (`SECRETS = null`, `PROOF = ''`) afterwards. If a deploy is interrupted, run `git diff worker/` and restore the placeholders BEFORE any `git add -A`. Never commit real values.

Needs env: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, and the course key.

## 5. How work is delivered (the owner commits and deploys; Claude cannot push)

Deliver ONE overlay zip: changed files only, paths from the repo root, no keys, no `dist/`, no ciphertext course directories made with a temporary key, no `site-manifest.json`. Always give the command in the owner's format:

    unzip -o <zip> && rm <zip> && git add -A && git commit -m "cpNN" && git push && npm run deploy -- home

When the deploy creates generated course files, add a second `git add -A && git commit -m "cpNN generated" && git push`. Claude commits only if asked; if it does, end messages with the attribution lines the session gives.

Install command for EVERY zip (the owner's format; the name and number change, nothing else). The first lines of each `CHECKPOINTS.md` entry repeat it, and a chat that hands over a zip also writes the exact command in its message:

    unzip -o Intellica_cpNN_overlay.zip && rm Intellica_cpNN_overlay.zip && git add -A && git commit -m "cpNN" && git push && npm run deploy -- home

Variants: a zip with a patch step runs it right after unzip (`unzip -o Intellica_cp49_cyber_overlay.zip && node tools/patch-cyber-cp49.mjs && rm Intellica_cp49_cyber_overlay.zip && git add -A && git commit -m "cp49" && git push && npm run deploy -- home`); a fix zip uses its own name (`Intellica_cp47b_fix.zip`, message "cp47b"). Install zips in number order. After a deploy that creates generated files, `git add -A && git commit -m "cpNN generated" && git push`.

## 6. Rules for parallel chats (one academy per chat)

Until the proposed isolation work is done (arc42 chapter 5 and ADR-015), these files are SHARED by all academies and are where chats collide. Edit them minimally, change only your own entries, and say so in the overlay notes:
`site/training/catalog.json`, `tools/build-course.mjs`, `worker/pay-api.js` (OFFERS), `worker/cert-api.js` (ISSUABLE), `tools/code.mjs` (COURSES), `tools/test-code.mjs`, `package.json` (test and sync scripts), `site/kit/shell.js` (course path list near line 107), `tools/browser-test.mjs`, `CHECKPOINTS.md`, `tools/cyber-course.mjs` (the shared course engine lives here; other engines import `engineFiles`, `fromCompact`, `slug` from it and patch its text with `replaceAll`, so a change to wording there can silently break them).
Rules: an overlay zip replaces whole files, so a chat working from an old copy of a shared file will erase another chat's lines. Start every chat by uploading (or being given) the current version of any shared file you must edit, and diff before delivering. One chat owns `package.json` and `catalog.json` merges at a time; the owner says which.
Safe to edit freely inside one academy: its own `training-private/<course>/`, its own `tools/<course>-course.mjs`, `*-health.js`, `*-tools/`, `test-<course>.mjs`, `tools/<academy>/`.

## 7. Where things are

- Cyber Security Academy level courses (cp62 on): `tools/cyber-level-course.mjs` (generic, one `LEVELS` entry per level), `training-private/cyber-level-<n>/`, catalogue entries with `academy: 'cybersecurity'` and `level`. Plan: `docs/cyber-academy/BUILD-PLAN-V7.md`.
- Course source: `training-private/<course>/` (compact lesson format). Engine: `tools/<course>-course.mjs`. Health check: `tools/<course>-health.js`. Practice tools: `tools/<course>-tools/`. Tests: `tools/test-<course>.mjs`.
- Adding a new course touches: `build-course.mjs`, `pay-api.js` OFFERS, `cert-api.js` ISSUABLE, `code.mjs` COURSES and `test-code.mjs`, catalogue `course` block and `prices`, `package.json` test script, the academy's level data, kit nav if it needs a path. Copy `agent-course.mjs` as the newest example.
- Generated and committed (do not hand-edit): ciphertext course directories, generated training/academy pages, sitemap, `site-manifest.json`, product kit copies under `products/*/`.
- Positioning, competitor study, content audit, launch blockers, roadmap, accounts plan, research ledger: `docs/platform/` (start with `POSITIONING.md`).
- Architecture documentation: `docs/arc42/` (read 03, 05, 07, 09, 11 first). Plans: `docs/CP41-*.md`, `docs/CP42-*.md`. History: `CHECKPOINTS.md`.

## 8. Working style for Claude

Work sequentially, save to disk, no parallel agent fan-outs (one caused a usage-limit failure). State sources and dates for any research used in course content, mark invented figures, never invent real names. Run `npm test` and `npm run check` (with `npm run training`) in a throwaway copy before delivering. Update this file and `CHECKPOINTS.md` in every checkpoint.

Quiz quality (cp56): `node tools/lint-quiz.mjs` reports item-writing defects per course. Level 3 has 5 items per lesson (100) and is clean; Levels 4 to 6 (3 per lesson) still need the same rewrite (correct answer clearly longest in over 90%).

Overview page (cp57): the landing page in `tools/build-arch-academy.mjs` is outcome-led (starting points, artefact ladder, lesson anatomy, closing call to action). Do not add testimonials or counts of invented proof.
Consulting menu (cp58): `CONSULTING_STRIP` in `site/kit/shell.js` lists the consulting pages in the header dropdown. Standalone consulting pages live in `site/consulting/<name>/` with an external stylesheet (CSP forbids inline styles and scripts).
