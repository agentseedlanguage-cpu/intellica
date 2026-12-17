# CLAUDE.md: the constitution and index for every chat

Read this first, then `docs/arc42/A4-how-we-work.md`. It lets a new chat work exactly as the owner and earlier chats do, without the whole repo being uploaded. Last updated: cp70 (platform, 2026-12-03). If it disagrees with the code, the code wins; fix this file in the same change. Detail lives in the documents it points to; this file holds the rules that must never be missed.

Repo `agentseedlanguage-cpu/intellica`, package `intellica-web`, live at https://meeting-mind.com. The owner works in plain language: spell out acronyms, keep replies short, end every message with a usable zip.

## 0. Objectives and owner decisions in force

Objectives O1 to O9 are in `docs/arc42/01-introduction-and-goals.md` section 1.4. In short: the best-quality academies for architecture, cyber security, AI governance and AI for business, built to completion, with executable labs, verified proof of skill, and one shared engine. Decisions in force (owner, 2026-12-02):
1. **Engineering-sound over cheap, but zero running cost until launch.** Free means free to operate (Cloudflare free tier, static assets, learner-side compute). Nothing may add a recurring bill before launch.
2. **All courses are paid; each academy has a subscription** that unlocks all its courses. Subscriptions need accounts and a Worker that releases the course key to active entitlements (ADR-021, ADR-022). Access codes cannot be recalled; do not sell subscriptions on codes. Working terms of record (ADR-030): US$29 a month or US$249 a year per academy, card checkout through Polar for every country, bank deposit for one-offs and prepaid terms; amend before launch, never let it block building.
3. **No hosted lab fleet.** Real Linux machines run in the learner's browser (v86 WebAssembly emulator), with per-learner seeds, Worker-issued challenge tokens, and assessment by report, viva, seeded variants and server-checked derived answers. Hosted live-fire (tier T5) is revenue-gated (ADR-025). Plan: `docs/platform/CYBER-RANGE-PLAN.md`.
4. **Match and surpass Hack The Box** on everything except community; community is built after launch. Parity matrix: Range plan section 3.
5. **All work gets done.** Order is a sequence, never a cut. Range-first sequencing, nothing dropped.
6. **One universe** (ADR-026): Asterion Group is the holding company; Doubles-to-Go and ClinicBook are business units. Case studies across academies use it.
7. **Do not stop for small decisions.** Take the default recorded in ADR-030 or the nearest sensible one, record it, and keep building; loose ends are tied before launch (A2 "Before launch" list). The goal now is a professional, complete product to show testers and investors.
8. **Design state is communicated one way** (A3 register, vocabulary below). Every chat updates it.

Design-state vocabulary (use exactly): **Built live / Built not live / Specified / Planned / Decision needed.** Evidence labels in lessons: Illustrative, vendor, report, read (dated), inference, not re-read. Register of what is in each state: `docs/arc42/A3-design-state-register.md`.

## 0a. Absolute rules (never weaken)

- **Finished-product rule:** public pages read as the finished product; see section 2b. Status goes in docs, never on a public page.
- **Honesty:** no Intellica credential is issued; certificates are self-reported and checked against `ISSUABLE`; no accreditation, credit or affiliation is claimed; invented case figures are labelled Illustrative; never invent real names; never claim to beat a competitor without outcome data.
- **Secrets:** never ask the owner for the course key, never commit keys, never ship `dist/`, `site-manifest.json` or ciphertext made with a temporary key.
- **Shared files are patched, never replaced** (exact-match, idempotent script). One exception: whole-file replacement of this file is allowed only through a guarded patch that checks the base hash.
- **Quiz quality:** `node tools/lint-quiz.mjs` must pass (correct option longest in at most 35%). Level 1 and above follow the item-writing rules in the working agreement.
- **Sequential work**, no parallel agent fan-outs, save to disk, verify in a throwaway copy.
- **Naming: `cpNN` plus lane and work** (section 2e). The owner gives the number.

## 0b. Lanes and who owns what

`platform` (engine, accounts, commerce, Range kernel, docs, launch gate), `arch`, `cyber`, `aibiz`, `aigov`. A chat stays in its lane; engine change requests go in its checkpoint entry. Shared-file list: section 6.

## 0c. Document map (what to read for what)

| Need | Read |
|---|---|
| How we work, session protocol, templates | `docs/arc42/A4-how-we-work.md`, `docs/platform/WORKING-AGREEMENT.md` |
| What is built, live, planned (current) | `docs/arc42/A3-design-state-register.md`, `docs/platform/ROADMAP.md` |
| Objectives, constraints, ADRs, risks, glossary | `docs/arc42/` chapters 01 to 12; open owner decisions in `A2-open-items.md`; amendment log `13` |
| Cyber Range and machines, HTB parity | `docs/platform/CYBER-RANGE-PLAN.md` |
| Architecture Range and kernel | `docs/platform/ARCHITECTURE-RANGE-PLAN.md`, `RANGE-KERNEL-BRIEF.md` |
| Cyber academy build | `docs/cyber-academy/BUILD-PLAN-V7.md` |
| Architecture academy plan | `docs/architecture-academy/IMPLEMENTATION-PLAN.md` |
| AI Governance academy | `docs/ai-governance-academy/MASTER-SPEC.md`, `CHECKPOINTS-AIGOV.md` |
| Positioning, competitors, launch blockers | `docs/platform/POSITIONING.md`, `COMPETITIVE-ANALYSIS.md`, `LAUNCH-BLOCKERS.md` |
| History | `CHECKPOINTS.md`, `docs/platform/DEVLOG.md` (newest first) |

## 0d. Session protocol (short form)

Start: read this file, then run `node tools/docs-brief.mjs <lane>` and read only the reading path it prints; confirm the repo's newest commit against your base. Say in one sentence what you will do. End: one zip with one handoff file `docs/handoffs/cpNN-<lane>.md` (install line, state changes, needs, next step) and your A3 rows by patch; run `node tools/check-overlay.mjs <zip> --base .`; reply with what changed state, what was and was not tested, the install line, the next step, and any owner decisions needed. Full text: `docs/platform/KNOWLEDGE-PROTOCOL.md` sections 5 and 7.

## 0e. Knowledge protocol (cp70; binding from cp71)

Why: documents had spread to 130 files with several homes per topic and chats overwrote each other. Research basis, formats and checks: `docs/platform/KNOWLEDGE-PROTOCOL.md`. Index of every document: `docs/INDEX.md`.

- **Precedence:** when any document disagrees with the code or the tests, follow the code and say so in your reply; fix the document in the same change. (A stale instruction file otherwise wins over working code.)
- **Read:** run `node tools/docs-brief.mjs <lane>` and read only its reading path. Do not read the other documents unless a handoff, a request or the manifest sends you there.
- **Write:** one new file per checkpoint, `docs/handoffs/cpNN-<lane>.md`, from the template in `docs/platform/templates/`. Cross-lane asks and owner questions are `docs/board/REQ-NNNN-<slug>.md`. Research is a new dated file `docs/research/<lane>-<slug>-<date>.md`. `CHECKPOINTS.md`, `docs/platform/DEVLOG.md` and the research ledger are frozen history.
- **Never:** replace a shared file; add files at the repository root (no README, UPLOAD-INSTRUCTIONS or manifest files in a zip); create a folder under `docs/`; reuse or remove an ADR or risk number; use a design state other than the five.
- **Numbers:** ADR and risk numbers come from your lane block in `docs/registry/owners.json`.
- **Before sending:** `node tools/check-overlay.mjs <zip> --base .` must print "ok to install". `npm test` runs `node tools/check-docs.mjs`.
- **Platform contracts:** before touching `tools/range/`, `functions/`, `worker/`, `site/kit/` or writing a Range lab, read `docs/platform/PLATFORM-CONTRACTS.md`. If a platform check fails for you, undo or open a request; never edit a check or run `--update` on the golden test. Start a lab with `node tools/range/new-lab.mjs`; register it in your own lane file `tools/range/labs/<lane>.json`.
- **Claims:** write no public claim of a count, comparison, ranking, outcome or credential (no "number one", "better than", "accredited", learner numbers). If `node tools/check-claims.mjs` flags a phrase, rephrase it or ask platform; evidence levels and the register are in `docs/platform/EVIDENCE-AND-CLAIMS.md`.
- Where sections 0d, 2e and 5 below mention `CHECKPOINTS.md` or the DEVLOG, this section wins.

## 0f. How the owner and chats work together (owner-confirmed, December 2026)

- **Numbers:** the owner says which `cpNN` is next, after he has uploaded the previous one. Use the number after the highest uploaded checkpoint of any lane. If another chat took your number while you waited, renumber (zip, patch script, handoff, commit message) and carry on.
- **Do not wait on other chats.** If something belongs to another lane and the owner says do it yourself, do it by an exact-match patch script, quote his words in your handoff, and leave a `docs/board/REQ-NNNN-*.md` note so that lane can read and adjust. Never leave a lane's work blocked on a reply.
- **Git:** everything is on `main`. Never create or suggest a branch. Never copy a file out of an old commit with `git checkout <ref> -- file`. Local-only files (`.pay.json`, `.course-key`) are never deleted, committed or shipped.
- **Every message ends with one copy-paste command block** run in the GitHub Codespace at `/workspaces/intellica` with the zip in that folder. If something breaks, give the simplest next command, not an explanation.
- **Say plainly what was checked and what was not.** Plain words, US$ with TT$, no jargon, no question the repo can answer.
- **Research every round:** read the latest papers and offers for what you build; save a dated note `docs/research/<lane>-*` labelling each source (read, abstract, title only, known).
- **Method:** signed-off design first, built in stages that are each a working part of that design. Not prototypes and not MVPs. Agents draft; a named person decides and answers for the result.
- **Handoff:** one `docs/handoffs/cpNN-<lane>.md` per checkpoint, front matter as in the template.

## 0g. Starting a new chat (copy and paste)

1. In the Codespace, make the start pack (no secrets):

       cd /workspaces/intellica && git pull --rebase origin main && rm -f ../start_pack.zip && zip -rq ../start_pack.zip CLAUDE.md package.json docs tools site/training/catalog.json worker/cert-api.js -x "docs/archive/*" "*.zip" && ls -lh ../start_pack.zip

2. Download `start_pack.zip` from the folder above the repo (right-click, Download) and attach it to the new chat. For lesson work add a lane pack:

       cd /workspaces/intellica && rm -f ../lane_pack.zip && zip -rq ../lane_pack.zip training-private -x "*.zip" && ls -lh ../lane_pack.zip

3. Attach other lanes' newest zips if they shipped since your last upload.
4. First message to paste (change the lane and the number):

       New chat for lane <arch|cyber|aigov|aibiz|platform>. start_pack.zip is attached. Read CLAUDE.md first, then run node tools/docs-brief.mjs <lane> and read only what it prints. The latest checkpoint I have uploaded is cp<NN>, so your first zip is cp<NN+1>. Tell me in one sentence what you will do, then start.

## 2. Academy state (summary; the register is authoritative)

Five academies: Software Engineering (renamed from Architecture in December 2026; six levels built as courses; Level 1 has 21 lessons, 14 on the exam syllabus and 7 beyond it; address and ids unchanged for now), Cyber Security (Level 1 `cyber-foundations` built; Level 2 is the existing 28-lesson `cybersecurity` course to be trimmed to 14 lessons; Levels 3 to 6 and the Range are next), AI Governance (Level 1 built, Levels 2 to 6 designed), AI for Business (pages generated, courses not enabled), and the shared platform. Per-course status, prices, lesson counts and wiring: `docs/arc42/A3-design-state-register.md` (section 5.5 of arc42 has the building blocks). Catalogue and prices: `site/training/catalog.json`.

Cross-chat ownership: the platform chat owns `my-pathway`, certificates, payments, subscriptions, the Range kernel and the shared templates; each academy chat owns its own `tools/<academy>/`, course engines, `training-private/<course>/` and copy.

Public-page rule (cp51): pages read as the finished academy. No progress or readiness language on public pages ("open now", "live today", "planned", "in development", "first edition", "not yet"). Keep status in this file, `CHECKPOINTS.md` and `docs/`.

Wording rule (cp47): say what a course IS ("independent self-study"). Never write negative self-descriptions such as "not accredited" or "not an iSAQB course"; accreditation will be sought later. Never claim credit, accreditation or affiliation either.

Honesty rules (do not weaken): no Intellica academy credential is issued; certificates are self-reported and checked against `ISSUABLE` in `worker/cert-api.js`; Level 1 and Level 4 are independent self-study, and no credit, accreditation or affiliation is claimed; case figures in lessons are invented and labelled Illustrative.

Hall of Achievement (cp52): `/training/hall/`, opt-in via `record.listed`; routes `list`, `hall`, `admin/unlist`, `admin/redact` (`worker/cert-api.js`, `worker/vc.js`). Pathway pages exist for all three academies (`tools/build-catalog.mjs`); a level counts only when its course exists.

Pathway (cp48): `/training/my-pathway/` (rules `site/training/my-pathway/pathway-core.js`) shows six levels, Practitioner at 3, Master at 6, and a printable transcript from certificate IDs held in the browser. Accounts, email sign-in and the admin page are planned but deferred by the owner: `docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md`, ADR-020. A new level course id must be added to `ISSUABLE` and to `site/training/my-pathway/` data (generated from the catalogue).

Exam practice (cp55): `/training/architecture-academy/exam-practice/` from `tools/arch-academy/exam-practice.mjs`. The iSAQB advanced exam is a written assignment plus oral defence, not multiple choice. Audit and ranked backlog: `docs/CP55-PEDAGOGY-AUDIT.md`; format facts: `docs/CP55-EXAM-AND-COMPETITOR-REGISTER.md`.

Pending work is kept in `docs/platform/ROADMAP.md` and the A3 register, not here.

## 2b. Positioning and the finished-product rule (owner decisions of 2026-11-29; every chat must follow them)

Full text: `docs/platform/POSITIONING.md`. Differentiation plan (the Desk, shared reference system, specialist courses): `docs/platform/DIFFERENTIATION.md`. Owner rule: every academy is built to completion and nothing is hidden or relabelled meanwhile. Analysis behind it: `docs/platform/COMPETITIVE-ANALYSIS.md`. Our own pages audited in `docs/platform/CONTENT-AUDIT.md`.

- **Line:** "Vibe coding gets you a demo. Architecture gets you a system." Headline direction for the Training home and Architecture Academy; other academies must fit it.
- **Standard:** best quality and most effective, not cheapest (a Rolls-Royce). A student's time is worth more than their money, so we guide each learner to the courses that bring most value and say which to skip (`/training/start/`, "Find your path"; rules in `site/training/start/start-core.js`, tests in `tools/test-start.mjs`). Do not claim we beat competitors until there is outcome data; state contents and how they are checked.
- **Finished-product rule (absolute):** nobody sees the site before it is finished, so every public page reads as the finished product. Never write "coming soon", "in development", "planned", "not yet", "first edition", "open now", "live today", "being built", "in design", "release information". `npm run launch-gate` fails on these and `docs/platform/LAUNCH-BLOCKERS.md` lists the pages (regenerate with `node tools/check-finished.mjs --write`). A hit means the content is missing: write the lesson or course, or remove the page and its links. Never swap in a synonym. Facts about other organisations go in `tools/finished-allow.json` with a reason. Status belongs in this file, `CHECKPOINTS.md` and `docs/platform/ROADMAP.md`, never on a public page. The gate does not block `npm run deploy` (the owner tests unfinished work); it must pass before any tester or buyer is contacted.
- **Ownership:** the platform chat owns shared templates (home, academy and level page templates, Find your path, pathway, Hall), the pricing page when it exists, the course engine and the launch gate. Each academy chat writes its own copy and lessons inside those templates. Subscriptions and the pricing page wait for accounts and server-held keys.
- **Player standards for engine work** (from the competitor study, `COMPETITIVE-ANALYSIS.md` sections 4 and 7): one persistent next step; hints as a named ladder (orient, concept, method, scaffold, interpret, model solution), never opened automatically; never imply a lab is saved when only progress is; points only for checked answers and marked criteria; any AI help reads the learner's draft against the rubric and never holds the answer key.

## 2c. Range and academy plans

The Architecture Range plan (kernel, tiers of proof, D1 to D8) and the Architecture Academy implementation plan (D9 to D16) are in the documents listed in section 0c. The cyber Range plan (browser machines, HTB parity) supersedes the earlier cyber-browser-tier sketch. Do not edit `package.json`, `tools/build-course.mjs` or `training-private/quality-decisions/part1.mjs` for Architecture work until the current copies from the report author's package are in hand.

## 2e. Working agreement: cpNN naming (restored 2026-12-02, cp65)

The owner tracks chats by checkpoint number and states the next one at the start of a message (the highest number in the repo is cp65 after this one, so the next is 66 unless told otherwise; if no number is given, take the highest in `CHECKPOINTS.md` plus one and say so). Every zip carries the number, the lane and the work: zip `Intellica_cpNN_<lane>_<work>_overlay.zip`; patch script `tools/patch-<lane>-cpNN.mjs`; handoff file `docs/handoffs/cpNN-<lane>.md` (replaces the `CHECKPOINTS.md` entry and the DEVLOG line, both frozen after cp69); commit `cpNN <lane>: <work>`. Shared files are patched with exact-match idempotent scripts and never replaced. This amends and overrides the by-work-only rule in `docs/platform/WORKING-AGREEMENT.md`; the rest of that file (item-writing rules, every message ends with a usable zip) still applies.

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

Deliver ONE overlay zip per message: changed files only, paths from the repo root, no keys, no `dist/`, no ciphertext course directories made with a temporary key, no `site-manifest.json`. Name it `Intellica_cpNN_<lane>_<work>_overlay.zip`. Install line (the handoff file repeats it, and the message states it):

    unzip -o <zip> && node tools/patch-<lane>-cpNN.mjs && rm <zip> && git add -A && git commit -m "cpNN <lane>: <work>" && git push && npm run deploy -- home

Leave out the `node` step when the zip has no patch script. When the deploy creates generated course files, add a second `git add -A && git commit -m "cpNN <lane>: <work> generated" && git push`. Docs-only zips say so. Claude commits only if asked; if it does, end messages with the attribution lines the session gives.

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
