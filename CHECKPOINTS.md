# Checkpoint 70: Level 2 hardening, storage keys and tests (cyber, 2026-12-04)

**Install:** `unzip -o Intellica_cp70_cyber_level2_hardening_overlay.zip && node tools/patch-cyber-cp70.mjs && rm Intellica_cp70_cyber_level2_hardening_overlay.zip && git add -A && git commit -m "cp70 cyber: Level 2 hardening" && git push && npm run deploy -- home`. Needs cp67 installed first (it is). Generated files change (Level 1 and Level 2 storage prefixes), so then `git add -A && git commit -m "cp70 cyber: Level 2 hardening generated" && git push`.

**Next step:** Level 3 with its Range slice (cp71). **Open questions:** none new.

- **Defect fixed:** Level 1 (`iwf-`) stored its access code under the same browser key as Software Architecture Foundations, and Level 2 (`iwa-`) under the same key as Agentic Architecture, so a learner holding both would lose the first code. Level 1 now uses `iwx-`, Level 2 `iwy-`. No buyer is affected because no code has been issued for either.
- **Tests added:** Level 2 browser steps (page and price, free lessons of 12 and 5 slides, locked lesson opens only with the Level 2 code and not with a Level 1, old-course or wrong code, 14-section dossier download, both practice tools, my-courses), a payment test (TT$1,749, derived key, price matches the catalogue) and a certificate test (own key only, 14/14/6 counts).
- **Known:** `tools/browser-test.mjs` already has 13 failing steps on the repository before cp67 (stale assertions: Level 1 and 2 Architecture wording, header tiles, home, my-courses cybersecurity wording, certificate card selector, and a flaky view-transition console message). They are not caused by Level 2 and are left for the platform lane.

> Frozen after cp69. From cp70 each checkpoint is one file in `docs/handoffs/` (see `docs/platform/KNOWLEDGE-PROTOCOL.md`).

# Checkpoint 69: Level 1 lesson 1 as a range-lab work order, AI sweep range (aigov, 2026-12-04)

**Install:** `unzip -o Intellica_cp69_aigov_l1-range-lab_overlay.zip && node tools/patch-aigov-cp69.mjs && rm Intellica_cp69_aigov_l1-range-lab_overlay.zip && git add -A && git commit -m "cp69 aigov: Level 1 range lab" && git push && npm run deploy -- home`. Needs the AI governance wiring (cp63) installed; the patch stops with a message if the catalogue entry is missing. The deploy re-encrypts the course (lesson 1's lab text changes for buyers); course, lesson and certificate IDs and the rule (12 lessons, 12 sections, 6 checks, 60 questions) are unchanged. Then `git add -A && git commit -m "cp69 aigov: Level 1 range lab generated" && git push` if the deploy creates generated files.

**Next step:** R2, Level 1 lessons 2 to 4 as work orders with the inventory build, tier challenge and rule tester ranges (`docs/ai-governance-academy/ROUND-PLAN.md`). **Open questions:** Level 1 price (US$199 / TT$1,399 is a proposal); quiz review while taking the course; whether the range panel will sit in the course player (platform) or stay as per-lesson tool pages.

- **Lesson 1 amended** (`training-private/ai-governance-foundations/part1.mjs`): work order with Ticket, Scope, Baseline, Hypothesis, Action, Acceptance, Stop and reset, Fidelity; mission brief; worked example with the expert's reasoning; a passing sweep receipt as evidence; route hypothesis; debrief. Rubric rewritten. Same four tasks, so the health check and certificate rule are unchanged.
- **AI sweep range lab:** `tools/aigov-range/sweep.mjs` (seeded, deterministic, pure; `rng` and `canonical` from `tools/range/kernel.mjs`, checked against the cp68 kernel), page `/training/ai-governance-foundations/course/lab/sweep/`, `tools/aigov-tools/sweep.js`. Invented company, eight AI uses and five decoys, classified by route and data class, scored on recall, false alarms and route accuracy, receipt line for the pack. Calibrated as the range lab guide asks: perfect answers pass on 12 seeds; doing nothing, flagging every line and looking only at purchases each fail.
- **Tests:** `tools/test-aigov-sweep.mjs` (in `npm test` via the patch), work-order assertions in `tools/test-aigov.mjs`. Run in a throwaway copy with cp53 to cp68 applied: patch twice, `npm test`, `npm run sync`, `npm run check`, and a headless Chromium run of the sweep page (13 lines, perfect answers pass, receipt shown, New case works, no console errors).
- **Plan:** `docs/ai-governance-academy/ROUND-PLAN.md`: release rule for every range lab, a range lab per Level 1 lesson, rounds R1 to R24, and a check against `docs/architecture/ACADEMY-AND-CURRICULUM-STANDARD.md` section 8 (every AI Governance topic has a lesson; lab-standard gaps listed).
- **Shared files touched, by the patch only:** `site/training/catalog.json` (this lane's entry), `package.json` (one line), `CHECKPOINTS.md`, `docs/arc42/A3-design-state-register.md`, `docs/platform/ROADMAP.md`, `docs/platform/DEVLOG.md` (document edits warn if an anchor moved).
- **Not done:** lessons 2 to 12 are not yet work orders; range panel and server re-run are platform lane; `WORKING-AGREEMENT.md`, the cyber `BUILD-PLAN-V7.md` and the live pages were not read (GitHub blocks folders from this chat); outside review; re-reading ISO/IEC 42001, NIST AI RMF, OECD and the EU Act text for Level 1.

# Checkpoint 68: Architecture Range engine and the lunchtime-spike lab (arch, 2026-12-03)

**Install:** `unzip -o Intellica_cp68_arch_range-lab_overlay.zip && node tools/patch-arch-cp68.mjs && rm Intellica_cp68_arch_range-lab_overlay.zip && npm run training && git add -A && git commit -m "cp68 arch: Range engine and the lunchtime-spike lab" && git push && npm run deploy -- home`. Needs cp62 (kernel) only. Adds a public page, so the deploy changes the site. Numbered 68 as the highest checkpoint seen was cp67.

Arch lane. The owner said the simulator work is ours to build (the report author's job was the report), so this checkpoint builds it.

- **Engine 0.2** (`site/training/architecture-academy/range/engine.mjs`): seeded request-level simulator of a service network: random arrivals with spikes, request slots, waiting lines, time-outs, retries with backoff, circuit breaker, dropping abandoned requests, stale-data fallback, load shedding. Pure and deterministic, so the browser, Node and a future server give the same receipt. Includes `judge`, per-learner `variant`, `receipt` (hashes cover model, workload, injects, seed, scenarios and engine version).
- **First lab, "The lunchtime spike"** (Level 3): page `/training/architecture-academy/range/lunchtime-spike/` (also in the academy nav). Learners set servers, cache, time-out, retries, breaker, fallback; run a seeded spike and a changed condition (database slows eightfold); see verdicts, charts, tier table and a receipt; get hints one at a time; write a decision record against a four-criterion rubric with weak, partial and strong samples; download receipts. Brief is Illustrative; limits stated on the page. Verified in a real browser (no console errors, both runs pass with the resilient design).
- **Calibration:** the default design fails (about 30% errors); buying servers alone passes the spike but breaks the cost limit and fails the slow-database run; retries without a breaker make that run worse; only cache, short time-out, breaker and stale-data fallback pass both, on ten seeds.
- **Tests:** `tools/test-arch-range.mjs` (14 tests, positive and negative controls) and the kernel test are now in `npm test`. Kernel defect from the cp66 review fixed: its receipt hash now includes the seed.
- **Docs:** `docs/architecture-academy/RANGE-LAB-GUIDE.md` (how any chat builds a lab on the engine; extension order; the server re-run design).
- **Shared files touched by the patch:** `tools/build-arch-academy.mjs` (import and nav item), `package.json` (test script), `CHECKPOINTS.md`, `docs/platform/DEVLOG.md`, `docs/platform/ROADMAP.md`, `docs/arc42/A3-design-state-register.md`, `docs/architecture-academy/IMPLEMENTATION-PLAN.md`.
- **Not done:** server re-run route (zip D2, needs the owner's approval for a new route); Web Worker runner; save to an account; the lab is not yet linked from the Level 3 lesson pages (the course source is encrypted and owned by the quality-decisions chat); a subject reviewer has not read the page text or the rubric samples; no learner has used it (no pilot), so no effectiveness claim.
- **Engine change request for the platform lane:** none. The page needs no engine change.
- **NEXT:** Level 5 and Level 6 question repair (the strict quiz lint still fails on them), then the lab standard and a second lab (retry storm, Level 4).

# Checkpoint 67: Level 2 course, Application Cyber Security for Agentic Environments (cyber, 2026-12-03)

**Install:** `unzip -o Intellica_cp67_cyber_level2_overlay.zip && node tools/patch-cyber-cp67.mjs && rm Intellica_cp67_cyber_level2_overlay.zip && git add -A && git commit -m "cp67 cyber: Level 2 course" && git push && npm run deploy -- home`. Install the cp66 documentation overlay first if you have not already; this patch does not touch the arc42 files. The deploy creates generated files for the new course, so then `git add -A && git commit -m "cp67 cyber: Level 2 generated" && git push`.

**Next step:** Level 3 (16 lessons, 10 new) with its Range slice; the browser-machine prototype; seeded receipts and server re-run. **Open questions:** price of Level 2 (set at US$249 / TT$1,749 to match the 16-lesson Level 4 Architecture course); the old 28-lesson course stays until Levels 3 to 6 exist and is then retired.

- **New course, id \`cyber-application\`:** 14 lessons in four modules, 54 check questions, a 14-step lab that builds one security dossier, a six-item health check (including a regression table in section 3). Eight lessons are live lessons 5, 6, 7, 8, 10, 11, 26 and 27 reused by reference; six are new (secure API design and authorisation testing; web security for agent-connected systems; model pipelines; fine-tuning and alignment limits; privacy and logging; external exam orientation), each with five slides, field guide, worked case, lab with model solution, rubric, five questions and dated sources.
- **Two practice tools:** API authorisation test bench and Log redaction workbench, seeded and synthetic (\`tools/cyber-l2-tools/\`).
- **Old course:** \`cybersecurity\` is marked \`supersededBy\`, retitled "the complete 28-lesson course", labelled "Complete course" on its page and left out of the pathway picker; it is still sold and still builds.
- **Wiring (exact-match, idempotent):** catalogue entry and price, build-course, pay OFFERS (US$249 / TT$1,749), cert ISSUABLE (14/14/6/54), code COURSES, test-code, lint-quiz, package.json test script, shell nav, catalogue pages, Training home tile, Level 2 academy page button and status, CHECKPOINTS, DEVLOG.
- **Facts used:** OWASP API Security Top 10 2023, OWASP Top 10:2025, OWASP LLM02 and LLM05 2025, Hugging Face pickle documentation, Sigstore model signing v1.0, Anthropic's October 2025 poisoning study, Sleeper Agents abstract, GIAC GAIPS and CompTIA SecAI+ pages, GDPR Article 5, all read 2026-12-03 and dated in each lesson's sources. Not re-read and labelled so: LoRA paper, cookie same-site specification, OWASP API item pages.
- **Not done (deliberate):** academy pages keep earlier wording apart from Level 2, Levels 3 to 6 not built, \`browser-test.mjs\` has no Level 2 steps, no Range kernel changes.

# Checkpoint 66 — Complete-system ARC 42 design and research baseline (2026-12-03)

**Overlay:** documentation/specification only. No application source, generated site, production configuration, database or deployment files changed.

## Purpose

Complete the design of the finished Intellica system without reducing ambition to current budget, implementation capacity or an MVP. Target includes four complete academies, global learning platform, hybrid browser/local/hosted Range, practical assessment, portable credentials, full community, enterprise workforce, AI-native learning/agents, global operations, security, privacy, accessibility and research governance.

## Files

The prior checkpoint history is preserved below this cp66 entry.

- Replaced arc42 sections 01–13 and appendices A2/A3/A4.
- Added `docs/architecture/` target architecture, academy standard, assessment/credential standard, Range, security/privacy/trust, competitive benchmark, traceability, operations/resilience, capability catalogue, implementation mapping, data/event, API/integration, identity/tenancy, commerce/entitlement, AI/agent, community/enterprise, content/release, security verification, academic governance and target requirements specifications.
- Added `docs/research/` standards/frameworks, research evidence and source bibliography.
- Updated platform differentiation, competitive analysis and roadmap.

## Verified discrepancies recorded

- `worker/pay-api.js`: positive AI receipt judgement currently marks paid; `claim()` returns course key for review as well as paid.
- `tools/range/kernel.mjs`: receipt hash currently excludes seed from hashed canonical object.
- Range test exists but is not in `npm test`.
- Quiz linter is invoked without strict mode.
- Secret handling and text-patched engine customisation require remediation.

## Decisions

ADR-031–ADR-051. Community and hosted labs are first-class target capabilities; hybrid Range supersedes the previous no-hosted-VM target constraint; payment confirmation is separate from AI receipt extraction and entitlement release.

## Validation

Documentation-only overlay. ZIP integrity and expected paths checked. Source repository validation on the supplied snapshot:

- `npm test`: passed. The quiz linter ran in non-strict mode; OPA-specific test was skipped because OPA was not installed in this environment.
- `node tools/lint-quiz.mjs --strict`: failed. Level 5 has 92% and Level 6 has 94% of correct answers clearly longest, against the configured 35% ceiling.
- `npm run launch-gate`: failed. 18 pages contain 234 unfinished-state references.
- No source files were modified and no deployment was attempted.

These are existing product/readiness blockers, not defects introduced by this documentation-only overlay. Re-run repository gates after merge; no deploy is required solely for docs.

## Owner action

Extract at repository root, review manifest and ADR supersession statements, inspect A3 actual-vs-target state, then commit.


---

# Checkpoint 65: Design state docs, defaults and cyber Range plan (platform, 2026-12-02)

**Install:** `unzip -o Intellica_cp65_platform_design-state_overlay.zip && node tools/patch-platform-cp65.mjs && rm Intellica_cp65_platform_design-state_overlay.zip && git add -A && git commit -m "cp65 platform: design-state docs, defaults, cyber Range plan" && git push && npm run deploy -- home`. Docs only; the deploy republishes the same site. Needs the repository at the Level 1 cyber commit or later.

**Next step:** the browser-machine prototype (engineering gate), then the Level 2 cyber course. **Open questions:** none blocking; the loose-ends list for launch is in `docs/arc42/A2-open-items.md`. Working defaults (subscription prices from the Hack The Box and TryHackMe pages read 2026-12-02, Polar for all countries, T5 trigger) are ADR-030 and can be amended.

- **arc42:** objectives O1 to O9, state vocabulary, constraints, ADR-021 to ADR-029, risks R-20 to R-28, runtime and deployment views for subscriptions and the Range, glossary, amendment log.
- **New:** `A3-design-state-register.md`, `A4-how-we-work.md`, `docs/platform/CYBER-RANGE-PLAN.md`.
- **CLAUDE.md** rewritten as constitution and index (guarded by a hash of the previous file; otherwise written as `CLAUDE.md.proposed`). Old deploy, commands and where-things-are sections kept; stale academy table and pending-work list replaced by pointers to A3 and the ROADMAP.
- **Naming:** back to `cpNN` plus lane and work; the next number is 66. `docs/platform/WORKING-AGREEMENT.md` gets an amendment note at the top.
- **Not verified:** no code changed; the machine-lab figures in the Range plan are read facts or inference as labelled there.

# Checkpoint: Level 1 course, Agentic Cyber Security Foundations (cyber, 2026-12-02)

**Install:** `unzip -o Intellica_cyber_level1-course_overlay.zip && node tools/patch-cyber-level1-course.mjs && rm Intellica_cyber_level1-course_overlay.zip && git add -A && git commit -m "cyber: Level 1 course, Agentic Cyber Security Foundations" && git push && npm run deploy -- home`. Needs nothing beyond the repo at 2026-12-02 (works alongside the AI Governance wiring). The deploy creates generated files for the new course, so then `git add -A && git commit -m "cyber: Level 1 generated" && git push`.

**Next step:** Level 2 (14 lessons: 8 live plus 6 new), trimming the 28-lesson `cybersecurity` course. Plan: `docs/cyber-academy/BUILD-PLAN-V7.md`. **Open questions:** price of Level 1 (set at US$199 / TT$1,399 by scaling the other levels); the academy pages still carry old wording and are rewritten in the last cyber checkpoint.

- **New course, id \`cyber-foundations\`:** 12 lessons in four modules, 52 check questions, 12-step lab that builds one security dossier, six-item health check. Lessons 1, 2, 9 and 10 are live lessons 1 to 4 reused by reference; eight are new (hosts, networks, cloud, identity, cryptography, vulnerabilities, logs and evidence, foundation practical), each with five slides, field guide, worked case, lab with model solution, rubric and five questions.
- **Three practice tools:** Packet trace detective, Permission matrix tester, Evidence hasher (browser SubtleCrypto). Synthetic data only.
- **Engine:** \`tools/cyber-level-course.mjs\` is generic for the later level courses; \`tools/cyber-l1-health.js\`; source in \`training-private/cyber-level-1/\`; tests in \`tools/test-cyber-l1.mjs\`.
- **Patch step (exact-match, idempotent):** catalogue entry plus \`academy\`/\`level\` fields, build-course, pay OFFERS, cert ISSUABLE (12/12/6/52), code COURSES, test-code, lint-quiz, package.json test script, shell nav, catalogue and tile pages, the Level 1 academy page button and status label, CLAUDE.md line, DEVLOG line.
- **Not done (deliberate):** academy pages keep earlier wording, \`cybersecurity\` is still the 28-lesson course, \`browser-test.mjs\` has no Level 1 steps.
- **Verified in a throwaway copy:** \`npm test\`, \`npm run sync\`, \`npm run check\`; browser smoke test of the three tools, the course pages and a free lesson.

# Checkpoint: Level 4 question repair and the working agreement (arch, 2026-12-02)

**Install:** `unzip -o Intellica_arch_level4-repair.zip && node tools/patch-arch-level4-question-repair.mjs && node tools/patch-platform-training-home-aigov-tile.mjs && rm Intellica_arch_level4-repair.zip && npm run training && git add -A && git commit -m "arch: Level 4 quiz repair, working agreement, AI Governance tile on Training home" && git push && npm run deploy -- home`. Needs nothing else installed (the plan-status edit is skipped with a warning if the Architecture plan docs are not there yet). The deploy re-encrypts Level 4 with the new questions; course, lesson and certificate IDs are unchanged.

- **Level 4 questions (48 items) rewritten** in `training-private/agentic-architecture/part1.mjs` to `part4.mjs`. Same lessons, same topics, same 3 items per lesson. Every distractor is now a plausible misconception or partial truth, the rationale explains why the answer is right and why the others fail, and the cognitive-debt item that appeared in lessons 11 and 16 now appears only in 16 (lesson 11 asks about verified versus inferred claims instead). `node tools/lint-quiz.mjs`: Level 4 correct option clearly longest in 27% of items (was 92%), positions 12/12/12/12 (was 0/46/2/0).
- **`tools/lint-quiz.mjs` extended:** flags repeated stems, and the limit for a clearly longest correct option is now 35% per course (was 45%), as the master report asks. Levels 5 and 6 now report as over the limit until zips A2 and A3 repair them. `--strict` is not in `npm test`, so the test run is unaffected.
- **Training home now lists the AI Governance Academy** (second patch, `tools/patch-platform-training-home-aigov-tile.mjs`): fourth academy card with six level tiles, "Four academies" wording, 2x2 tile grid. It was in the catalogue and header strip but had no tile or link on /training/.
- **`docs/platform/WORKING-AGREEMENT.md` (new): read it.** Zips are named by lane and work, never by number; install order does not depend on numbers; shared files are patched not replaced; item-writing rules for every lane.
- **Shared files touched by the patch:** `CHECKPOINTS.md`, `CLAUDE.md` (new section 2e), `docs/platform/ROADMAP.md`, `docs/platform/DEVLOG.md`, `docs/platform/research/RESEARCH-LEDGER.md`, and `docs/architecture-academy/IMPLEMENTATION-PLAN.md` (status column, only if present).
- **Run:** `npm test` in a throwaway copy of the repo (passes) and the lint above. **Not run:** the deploy encryption (needs the owner's key); the Level 4 pages in a browser.
- **Not verified:** the item rationales cite the lesson sources already in the course; I did not re-read the AGENTA curriculum for this change. A subject reviewer should read the 48 items once before launch (report 44.3 asks for a reviewer and date per item).
- **NEXT:** zip A2, Level 5 question repair (48 items), same method. Owner questions still open: where the 19 Level 2 lessons were authored; whether "free to every learner" is a pricing decision; the report author's simulator package.

# Checkpoint 64: Architecture Academy implementation plan from the owner's master report v7

**Install:** `unzip -o Intellica_cp64_arch_overlay.zip && node tools/patch-arch-cp64.mjs && rm Intellica_cp64_arch_overlay.zip && git add -A && git commit -m "cp64" && git push && npm run deploy -- home`. On top of cp62 and cp63. Docs and one patch script only: no page, lesson, tool or worker file changed, so the deploy republishes the same site. This overlay replaces no shared file; the patch script adds this entry and the lines below with exact-match edits. (First drafted as cp63; renumbered because the AI governance chat shipped its own cp63.)

Platform-level chat, owner's brief of 2026-12-01: read the external Architecture Academy master report (v7) and plan its implementation in zips that fit a usage window, one checkpoint per message.

- **`docs/architecture-academy/MASTER-REPORT-V7.html`:** the owner's report, stored unchanged (1.3 MB).
- **`docs/architecture-academy/IMPLEMENTATION-PLAN.md`:** claim check against the cp61 repo (`node tools/lint-quiz.mjs`: Level 4 92%, Level 5 92%, Level 6 94%, Level 3 21% of items have the correct option clearly longest); zip roadmap A1 to H2 in dependency order with a status column; ground rules; owner decisions D9 to D16; collision risks.
- **Findings that change work:** (1) the report's V6 and V7 code (queue simulator, service-network simulator, two Level 3 lab pages, quiz balancer, edits to `package.json`, `tools/build-course.mjs`, `training-private/quality-decisions/part1.mjs`) exists only in the report author's working copy; it needs its own numbered overlay, and no zip from this chat edits those three files until the current copies are supplied. (2) The report's Level 2 "no plaintext source" claim is partly true: deck, quiz and `lab.json` are plaintext, equality with the 19 encrypted lessons is not established. (3) The report's "free to every learner" premise conflicts with the live Polar checkout and is logged as decision D16; checkout is unchanged. (4) The report says the 2026 iSAQB rules reject an arc42-shaped CPSA-A submission; that is the report's reading, not re-verified here.
- **Owner direction recorded:** accreditation and credit points are a post-launch partner application; build for real skill and exam-format practice.
- **Number collision:** two chats named a zip cp63. The AI governance chat's cp63 was installed; this one is cp64 and its file name carries the lane (`_arch_`). Rule added to `CLAUDE.md` section 2d.
- **Shared files touched by the patch:** `CLAUDE.md` (section 2d), `CHECKPOINTS.md`, `docs/platform/ROADMAP.md`, `docs/platform/DEVLOG.md`, `docs/platform/research/RESEARCH-LEDGER.md`, `docs/platform/ARCHITECTURE-RANGE-PLAN.md` (status note in section 6).
- **Not run:** `npm test` and `npm run check` (docs only). NEXT: zip A1, Level 4 question repair.

# Checkpoint 62: Architecture Range plan (surpassing Hack The Box), range kernel v0, cross-academy brief

**Install:** `unzip -o Intellica_cp62_overlay.zip && rm Intellica_cp62_overlay.zip && git add -A && git commit -m "cp62" && git push && npm run deploy -- home`. On top of cp61. No patch step. Docs and one new standalone tool folder only: no page, lesson, catalogue or worker file changes, so the deploy republishes the same site.

Platform-level chat, from the owner's brief of 2026-12-01: use the cyber report's learnings across the whole system, starting with the Architecture Academy, to surpass Hack The Box and the other leaders. Two objectives: (1) labs, interactive content and exams that let anyone learn by doing the practitioner's work; (2) Levels 3 and 6 that prepare for practitioner and master accreditation and exams.

- **`docs/platform/ARCHITECTURE-RANGE-PLAN.md`:** HTB teardown from its own pages; repo gap table; the Architecture Range (executable design, deterministic simulator, hidden scenarios, server re-run, run receipts); seven lab families and the Range by level; learning-science upgrades with evidence and limits; exam alignment (iSAQB CPSA-F and CPSA-A, TOGAF, Open CA, SEI, AWS) with the iSAQB advanced-module credit-point table and the accreditation lever; how the cyber patterns and one kernel serve all four academies; decisions D1 to D8; build order by gate.
- **`docs/platform/RANGE-KERNEL-BRIEF.md`:** what each chat does next and the kernel's data shapes.
- **`tools/range/kernel.mjs`, `tools/range/test-kernel.mjs`:** seeded one-second-tick simulator, scenario judge, per-learner variants, receipt. `node tools/range/test-kernel.mjs` passes. Not yet in the `package.json` test script (shared file; platform chat adds it).
- **Shared files touched (merged, other chats' lines kept):** `CLAUDE.md` (section 2c and the pending list), `CHECKPOINTS.md`, `docs/platform/ROADMAP.md` (rows), `docs/platform/DEVLOG.md`, `research/RESEARCH-LEDGER.md` (section 18).
- **Not done, by design:** no lab, lesson or player change; the Range panel, server re-run route, scenario packs and pilot are the next steps in the plan's section 8. IASA CITA, SEI ATAM Evaluator and iSAQB provider requirements were not verified.
- **Tests:** `node tools/range/test-kernel.mjs` passes. The full `npm test` and `npm run check` were not run in this chat (no repo key or Node toolchain set up); no existing file read by them was changed except the shared docs above.

# Checkpoint 61: share image and link preview for the Open Payments Reform Lab page

**Install:** `unzip -o Intellica_cp61_overlay.zip && rm Intellica_cp61_overlay.zip && git add -A && git commit -m "cp61" && git push && npm run deploy -- home`. On top of cp60. No patch step.

Why: the page had no Open Graph (link preview) tags at all, because the site's automatic tag step only covers the home-site tabs, so LinkedIn found no image or title. Added `og:*` and `twitter:*` tags and a dedicated 1200x630 image `site/assets/og-open-payments-reform-lab.png`. After deploy, refresh LinkedIn's cache with its Post Inspector.

# Checkpoint 60: Consulting menu made robust; Open Payments Reform Lab in the Intellica style

**Install:** `unzip -o Intellica_cp60_overlay.zip && rm Intellica_cp60_overlay.zip && git add -A && git commit -m "cp60" && git push && npm run deploy -- home`. On top of cp59. No patch step.

- **Header dropdown:** `site/kit/shell.js` (kit 0.6.4) now shows the Consulting dropdown for any Consulting link written with or without a trailing slash, so a differently written nav entry in `site.json` can no longer hide it. Product copies and the kit manifest regenerated.
- **Open Payments Reform Lab restyled:** the page now uses the shared site header, footer, tokens and buttons (`/kit/tokens.css`, `/kit/shell.css`, `shell.js`) and a dark, token-based `lab.css`, so it looks like every other Intellica page. Content, anchors and diagrams are unchanged; the diagrams were recoloured for the dark theme; the page's own header bar and footer were replaced by the shared ones, and the closing note stays at the end of the document.
- **Consulting page:** the "Published work" card uses its own class (`k-work`), so the six-offer count in the browser test stays 6.
- **Tests:** `tools/browser-test.mjs`: the consulting and home header checks now read link text with `textContent` (links inside closed dropdowns have no visible text) and check the Consulting dropdown contents and the Published work section. Other browser-test failures (course, lab, board, performance budget) already existed before this change and need the real course key or the budget to be reviewed; they are not touched here.

# Checkpoint 59: platform work (positioning, competitor study, Find your path, launch gate, differentiation plan) and the consulting write-up

**Install:** `unzip -o Intellica_cp59_overlay.zip && rm Intellica_cp59_overlay.zip && git add -A && git commit -m "cp59" && git push && npm run deploy -- home`. Apply on top of cp58 (consulting). No patch step is needed. This one overlay replaces the two platform zips I numbered cp57 and cp58 earlier (the numbers collided with the Architecture and consulting chats); if you already applied either, applying this is safe. It replaces `CLAUDE.md`, `CHECKPOINTS.md` and `docs/platform/research/RESEARCH-LEDGER.md` with merged versions that keep every other chat's entries (including cyber cp53's ledger section 15).

Platform chat, from the owner's decisions of 2026-11-29 and 2026-11-30: line "Vibe coding gets you a demo. Architecture gets you a system"; premium Rolls-Royce standard, time worth more than money; no progress language on public pages; every academy built to completion with nothing hidden meanwhile; no written service promise.

- **Docs:** `docs/platform/POSITIONING.md` (rules every chat writes by), `COMPETITIVE-ANALYSIS.md` (Pluralsight, TryHackMe, Hack The Box, HackerDNA: pricing, feature matrix, gaps G0 to G9, moat ideas, what we will not build), `DIFFERENTIATION.md` (the Desk, one reference system across academies, evidence chips, time-respect, core six plus specialist courses with endorsements, build order), `CONTENT-AUDIT.md` v2 including section 7 (academy overview pages audit), `LAUNCH-BLOCKERS.md` (generated), ledger sections 16 and 17, CLAUDE.md section 2b and commands, ROADMAP rows.
- **Find your path** (`/training/start/`): two questions, a recommended route, courses to skip (quoting each course's own outcomes) and to leave for later. Rules in `start-core.js`, data `start.json` from the catalogue, tests `tools/test-start.mjs`.
- **Launch gate:** `npm run launch-gate` (`tools/check-finished.mjs`, allowances in `tools/finished-allow.json`, tests `tools/test-finished.mjs`). It does not block deploy. Pages that still read as unfinished are listed in `LAUNCH-BLOCKERS.md`; all need content, not rewording.
- **Training home:** the headline is the owner's line, with a lead that links Find your path (`tools/build-training.mjs`). `site/training/catalog.json` academy leads and status lines are in finished-state wording.
- **Consulting:** a "Published work" section on `/consulting/` (before "How we work") with a write-up of the Open Payments Reform Lab and a link to it (`site/consulting/consulting.json`, `tools/build-consulting.mjs`, `consulting.css`). The header Consulting dropdown (Consulting overview, Open Payments Reform Lab) came with cp58 and was checked: it opens, lists both pages and the page has no horizontal scroll at phone width.
- **Not done, by design:** pricing page and subscriptions (need accounts and server-held keys); player features G1 to G7 and the Desk (specified, need engine work); linking Find your path from each academy's crumb nav.
- **Tests:** `npm test`, `npm run check` pass in a throwaway copy with a temporary key.

# Checkpoint 58: Open Payments Reform Lab in Consulting, Consulting menu

**Install:** this overlay on top of cp57.

Added the Open Payments Reform Lab (arc42 architecture and delivery blueprint for a Trinidad and Tobago merchant gateway) at `/consulting/open-payments-reform-lab/`. The inline `<style>` block was moved to `lab.css` because the site Content-Security-Policy allows only `style-src 'self'`; the page has no scripts. Added a Consulting dropdown (Consulting overview, Open Payments Reform Lab) in `site/kit/shell.js` (kit 0.6.2 to 0.6.3, product copies and manifest regenerated); `tools/browser-test.mjs` now looks for the "Consulting overview" link. To add another consulting page, add it to `CONSULTING_STRIP` in `shell.js` and bump the kit version.

# Checkpoint 57: Architecture Academy overview page redesigned

**Install:** this overlay on top of cp56.

The overview (`/training/architecture-academy/`) is rewritten and the "programme in numbers" section is removed. New order: outcome-led hero, "Where are you today?" starting points (six self-selecting cards that lead to a level), a six-level ladder showing the artefact built at each level, what makes the academy different, what one lesson looks like, six ideas, assessment, exam practice, sources, and a closing call to action. No testimonials or invented proof: honesty rules unchanged. Research: course landing-page guidance (outcome-focused headline, clear call to action; Thinkific, read 2026-11-30) and a self-determination study of online learners (competence the strongest predictor of wanting to keep learning; PMC8404548). Files: `tools/build-arch-academy.mjs`, `site/training/architecture-academy/academy.css`, generated `index.html`.

# Checkpoint 56: Level 3 quiz rewrite and item-quality lint

**Install:** this overlay on top of cp55.

Level 3 (Quality and Decisions) now has five recall questions per lesson (100, up from 60). Every item was rewritten as a short application question (what would you do, which is the problem) with plausible wrong answers of similar length; correct answers sit at positions 25/25/25/25. New `tools/lint-quiz.mjs` checks all four courses (no "all of the above", no duplicates, an explanation per item, answer positions, length cue) and runs at the start of `npm test` (report only). Certificate rule for Level 3 follows: `ISSUABLE` questions 100 (needs 70 mastered).

**Not done:** Levels 4, 5 and 6 still have three questions per lesson, with the correct answer clearly longer in over 90% of items and (Level 4) bunched answer positions. Same rewrite is the next backlog item.

# Checkpoint 55: exam practice section, format research and pedagogy audit

**Install:** this overlay on top of cp54.

    unzip -o Intellica_cp55_overlay.zip && rm Intellica_cp55_overlay.zip && git add -A && git commit -m "cp55" && git push && npm run deploy -- home

(Then `git add -A && git commit -m "cp55 generated" && git push` if the deploy created generated files.)
**New pages** (`/training/architecture-academy/exam-practice/`): hub with exam formats, how to practise and an Open CA evidence guide; assignment practice (three original tasks: information, web, embedded; six subtasks; nine-row rubric); defence practice (30 questions); scenario mock (two papers of eight gradient-scored scenarios, 5/3/1/0, 90 minutes, 60 percent). Data: `tools/arch-academy/exam-practice.mjs`; builder: `tools/build-arch-academy.mjs`; browser script: `site/training/architecture-academy/exam-practice/scenarios.js` (tested in Chromium: scores, timer and all four pages load without errors).
**Research** (`docs/CP55-EXAM-AND-COMPETITOR-REGISTER.md`): iSAQB CPSA-F (about 40 multiple-choice questions, about 75 minutes, 60 percent), CPSA-A (written assignment of about 40 hours plus a 30 to 60 minute oral defence; 70 credit points through accredited training; fees 2,550 EUR plus VAT), TOGAF Part 1 and 2, Open CA (no exam, written evidence and board interview), AWS SAP-C02. Learning science: Karpicke 2025 retrieval review, a 2026 architecture-course case study, a 2026 viva study on self-assessment.
**Audit** (`docs/CP55-PEDAGOGY-AUDIT.md`): Levels 3 to 6 have 3 recall questions per lesson and no mocks (Level 1 has 5 and 206 bank items); self-marking is uncalibrated; the advanced exam's subtasks match Levels 2 and 3, not Level 6; ranked backlog included.
**Not done:** the backlog items (extra recall questions, sample answers, bridge tasks, learner pilot, outside review). Not read: Azure and Google architect exam pages, the iSAQB mock exam, SEI pages. Wording: no claim of preparation equivalence, accreditation or result prediction; the pages say the content is original and independent.
**Verified** in a throwaway copy with a temporary key: `npm test`, `npm run sync`, `npm run check`.

---

# Checkpoint 54: Level 6 Lead Architect Practice built; Level 5 grown to 16 lessons; sync with cp52 (platform) and cp53 (cyber)

**Install order:** the platform cp52 (`Intellica_cp52_overlay.zip`), then the cyber cp53 (`Intellica_cp53_cyber_overlay.zip` with `node tools/patch-cyber-cp53.mjs`), then this overlay. This chat's earlier docs-only "cp52" was withdrawn and never installed; the number now belongs to the platform chat.

    unzip -o Intellica_cp54_overlay.zip && rm Intellica_cp54_overlay.zip && git add -A && git commit -m "cp54" && git push && npm run deploy -- home

When the deploy creates generated course files add: `git add -A && git commit -m "cp54 generated" && git push`.
**Level 6 (`lead-architect`).** 24 lessons in 6 modules, US$399 / TT$2,799, lessons 1 and 13 free. Source `training-private/lead-architect/part1-3.mjs` (8 lessons each). Modules: strategy and the business case; people, teams and influence; portfolio and enterprise; AI in the practice; risk, regulation and resilience; leading the practice (capstone: strategy and defence). Engine `tools/lead-course.mjs` (store `iwl-course-code`, prefix `iwl-`), health `tools/lead-health.js` (24 sections, 6 checks: BET lines need OUTCOME and MEASURE, ROAD lines HORIZON, OWNER, REVIEW date, MEMO lines ASK, RECOMMENDATION, DEADLINE date), tools `tools/lead-tools/` (memo and roadmap checkers), test `tools/test-lead.mjs`. Wired: `worker/pay-api.js` OFFERS, `worker/cert-api.js` ISSUABLE (24, 24, 6, 72), `tools/code.mjs`, `tools/test-code.mjs`, `tools/build-course.mjs`, `package.json`, catalogue entry (6 modules, 24 lab steps, course block, benchmark), academy `levels.mjs` and `meta.mjs` (gap G13), training home card.
**Level 5 grown to 16 lessons** (`part4.mjs`: sustainability as a measured quality, reporting clocks, deadlines that move, records with AI assistance); health 16 sections; ISSUABLE 16/16/6/48.
**Research read 2026-11-28/29 and used:** METR trial (arXiv 2507.09089), Cursor study (2511.04427), DORA 2025 page, Schmid et al. review (2505.16697), CSA note 2026-04-03, OWASP agentic Top 10, Axios on A2A and the Agentic AI Foundation, Open Group learning paths, iSAQB advanced module list. Marked "not re-read": Rumelt, Hohpe, Team Topologies, Wardley, SEI ATAM, Fisher and Ury, NIS2, Data Act. Gartner 40 percent figure is a search headline only.
**Wording.** Architecture hero no longer says the credential scheme "is still being built". Case figures are labelled Illustrative.
**Sync.** Merged by three-way merge with cp52 and cp53: `CLAUDE.md`, `CHECKPOINTS.md`, `worker/cert-api.js` (kept the platform Hall routes and added the two course entries). Cyber wording was not changed here. The content audit of 2026-11-29 (other chat) found remaining progress wording on cyber and AI for Business pages; those belong to their chats.
**Verified** in a throwaway copy with a temporary key: `npm test`, `npm run sync`, `npm run check` pass (281 pages). The browser test was not completed here (timed out); CI or `npm run verify` runs it.
**Not done.** Levels 1 to 4 gap-filling beyond Level 5 was not made; no learner trial or outside review (G11 to G13); Level 6 portfolio and oral defence assessment design.

---

# Checkpoint 52: Hall of Achievement, privacy routes, pathway for every academy

**Install (after cp48 to cp51, and the cyber cp49 with its patch step):**

    unzip -o Intellica_cp52_overlay.zip && rm Intellica_cp52_overlay.zip && git add -A && git commit -m "cp52" && git push && npm run deploy -- home

When the deploy creates generated course files (each course's `cert.js` is regenerated), add: `git add -A && git commit -m "cp52 generated" && git push`.
**Hall of Achievement.** `/training/hall/`: learners opt in (tickbox when claiming, or a button on the certificate card) and appear with name, course, date and a link to the public verify page. Ranked by distinct courses completed, assessed above equal self-reported, earlier finisher first; "Practitioner standing" and "Master standing" pills use the pathway rules. Worker: `POST /api/cert/list` (same access-code proof as claiming; also withdraws) and `GET /api/cert/hall` in `worker/cert-api.js`; the flag is `record.listed` inside the existing JSON column, so no schema change.
**Privacy.** The claim form says what becomes public. Owner-only routes in `worker/vc.js`, header `x-admin-key`, body `{"id":"IC-..."}`: `POST /api/cert/admin/unlist` removes a listing; `POST /api/cert/admin/redact` also replaces the printed name with "Name withdrawn" (the certificate still verifies as issued). Research ledger section 13. Get a legal read on the Trinidad and Tobago Data Protection Act 2011 and GDPR before collecting emails.
**Pathway for every academy.** `tools/build-catalog.mjs` builds `/training/my-pathway/` (Architecture), `/cyber-security/` and `/ai-for-business/`; each academy's sub-navigation links to its page; `training/my-pathway/courses.json` links each certificate page to the right one. A level with no course cannot be counted until its course exists.
**Tests.** `tools/test-hall.mjs` (9), `tools/test-pathway.mjs` (8). `npm test`, `npm run sync` and `npm run check` pass in a throwaway copy with a temporary key and the cyber patch applied.
**Limits.** Hall entries merge by name; names are not proof of identity; no profiles or handles. Accounts fix these (ADR-020, `docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md`).
**Needed from other chats.** Add each new course id to `ISSUABLE` in `worker/cert-api.js` and the catalogue (an enabled `course` block). Level 6 (`lead-architect`) needs both before its certificate and Master standing work. Cyber and AI for Business: the pathway counts a level only when its course exists.
**Shared files touched.** `worker/cert-api.js`, `worker/vc.js`, `tools/build-catalog.mjs`, `tools/build-cyber-academy.mjs` and `tools/build-ai-business-academy.mjs` (one link each), `site/training/arc42/course/cert.js` and its regenerated copies, `site/training/certificate/certificate.js`, `site/training/catalog.css`, `package.json`.

---

# Checkpoint 51: finished-state wording for the Architecture Academy and the training pages

**Install cp48, cp49 and cp50 first.**
**Rule from the owner.** Public pages read as the finished academy: no progress or readiness language ("open now", "live today", "planned", "in development", "first edition"). Internal status stays in `CLAUDE.md`, `CHECKPOINTS.md`, docs and `tools/arch-academy/meta.mjs`.
**Changed.** Architecture Academy: all six level boxes uniform with lesson counts (the old accent highlight on open levels is gone); "The programme in numbers" counts all six levels; the public Roadmap page and gap register are removed (the build deletes `site/training/architecture-academy/roadmap/`); status pills removed; curriculum notes written without "was read on". Training home: course cards now include Levels 4 and 5 (the "Four courses" block was stale); FAQ and "Plain about scope" block reworded. Catalogue pages: status chips, "N of 6 live", "Planned" notes removed.
**Known leftovers until the matching course exists.** Level 6 pages still show "Planned curriculum" until Level 6 is built (next). AI business pages say "in development" (not this chat's area).
**Checked.** `npm test`, `npm run sync`, `npm run check` in a throwaway copy with a temporary key.

---

# Checkpoint 50: academy wording and counts, both academies

**Install cp48 and cp49 first**, then this zip. Build order for later: Level 5 growth to 16 lessons and Level 6 (`lead-architect`, 16 lessons) follow in cp51 and cp52.
**Fixed.** Architecture Academy home: the highlights said "81 lessons live across Levels 1 to 3" and "65 lab sections". Lessons now read "across Levels 1 to N" from the live level count, and lab sections now include Level 5. The intro no longer says "three working courses".
**Wording.** Negative status phrases replaced with neutral, positive ones in both academies ("no credential has been issued", "no accreditation claim", "creators do not endorse", "does not prepare for", "none has been issued"). Meaning is unchanged: nothing claims credit, accreditation or affiliation. Files: `tools/build-arch-academy.mjs`, `tools/arch-academy/{data,levels,meta,sources}.mjs`, `tools/build-cyber-academy.mjs`, `tools/cyber-academy/meta.mjs`. The cyber academy files belong to the cyber chat: it should take these small wording changes into its copy.
**Checked.** `npm test`, `npm run sync`, `npm run check` pass in a throwaway copy with a temporary key, with cp48 and cp49 applied.
**Still to reword by the platform chat.** `site/training/certificate/certificate.js` line 55 ("not accredited qualifications"), `docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md` line 41.
**Research so far for cp51 (read 2026-11-28/29).** EU AI Act Omnibus in force since 2026-07-27 (Annex III high-risk 2027-12-02, Annex I 2028-08-02); Cyber Resilience Act vulnerability and incident reporting live since 2026-09-11 (24 hours, 72 hours, final report), full duties 2027-12-11; iSAQB advanced module list read (22 modules incl. EAM, GREEN, SOFT, SWARC4AI, REQ4ARC 2026.1 with an AI chapter).

---

# Checkpoint 48: My pathway, Practitioner and Master rules, printable transcript; accounts planned

**Install cp45, cp46, cp47 and cp47b first**, then this zip.
**What it adds.** `/training/my-pathway/` shows the six architecture levels, progress to Practitioner (any 3 levels) and Master (all 6), and a printable transcript (Save as PDF). It reads each certificate ID that the courses already save in the browser and checks every one on the public `/api/cert/<id>`, so the server confirms each line. Rules are in `site/training/my-pathway/pathway-core.js` (7 tests in `tools/test-pathway.mjs`). A "See my pathway and transcript" button is on architecture certificate pages and a "My pathway" link is in the academy sub-navigation. Page and level data are generated by `tools/build-catalog.mjs` from the catalogue and the academy capstone text.
**Honest limits (also on the page).** Certificates live in one browser; a new device needs an ID added by hand. The holder is the name on most certificates, and names are public, so this is not proof of identity. Practitioner and Master are working titles, not degrees, not accredited. No signed Practitioner or Master credential exists until accounts do; the transcript is a compilation whose every line verifies at its own address.
**Deferred by the owner.** Accounts, database tables, email and Google sign-in, progress sync, signed awards and the admin page: `docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md`, ADR-020, `docs/platform/ROADMAP.md`. Do these after the lessons are finished and before inviting testers or buyers.
**Needed from the Level 6 chat.** Add `lead-architect` to `ISSUABLE` in `worker/cert-api.js` and to `OFFERS`, `COURSES` and the certificate course list, and confirm the course id is exactly `lead-architect`. The pathway page already expects it.
**Checked.** `npm test`, `npm run sync` and `npm run check` pass in a throwaway copy with a temporary key. A real Chromium run with stubbed certificate lookups showed 3 levels done, the Practitioner transcript, no script errors, and a print-to-PDF that contains the transcript only.
**Not verified.** Live certificate lookups from the deployed site; the repo browser test (`npm run verify`); phone layout beyond the CSS rules.
**For other chats.** Shared or academy files touched: `tools/build-catalog.mjs` (new import and pathway page), `tools/build-arch-academy.mjs` (one link in the sub-navigation), `site/training/catalog.css`, `site/training/certificate/certificate.js`, `package.json` (test list). Academy chats: each level's capstone line in `tools/arch-academy/levels.mjs` is printed on the transcript, so keep it accurate.

---

# Checkpoint 47: Level 5 Architecture Governance and Evolution, uniqueness audit

**Install cp45 and cp46 first**, then this zip.
**Level 5.** 12 lessons, labs, two checker tools, six-check health test, tests, pay/certificate/code wiring, catalogue and academy updated (81 live lessons). See `docs/CP47-LEVEL-5-PLAN-AND-PRICE.md`.
**Audit.** `docs/CP47-UNIQUENESS-AUDIT.md`: ladder notes, Level 1 lesson 13 rewritten for Foundation RC1 AI chapter, Level 4 AGENTA gaps closed, Level 2 deck "where this fits" slide.
**Wording.** Neutral status wording across Architecture Academy and catalogue.
**Checked.** `npm test`, `npm run sync`, `npm run check` pass in a throwaway copy with a temporary key. Browser test not run.
**Not verified.** Outside review of Levels 4 and 5; owner review of the 82 Level 1 questions.
**For other chats (platform-owned wording still negative).** `tools/test-cert-api.mjs` line 75, `tools/test-vc.mjs` lines 39 and 41, catalogue `certificate.scope`, AI business academy honesty line. Shared files touched: catalogue, `build-course.mjs`, `pay-api.js`, `cert-api.js`, `code.mjs`, `test-code.mjs`, `package.json`, `browser-test.mjs` (one assertion).
**Not done.** Task 3: ownership guard (ADR-019), catalogue split (ADR-018), manifests (ADR-015).

---

# Checkpoint 46: assessed certificate tier and signed, verifiable credentials

**Why.** The certificate was the weakest part of the offer for trust: self-reported, unproctored, and AI can pass unproctored written work (research ledger section 3). Employer data points the same way: relevance and independent assessment carry the value. This adds the missing tier without claiming anything we cannot show.
**Tiers.** `completion` (default, says in plain words it is self-reported and not accredited) and `assessed` (you marked a named sample of the lab work against the rubric and say the scope, the score and whether a live defence was held). Shown on the public certificate page and inside the credential.
**Credential.** `GET /api/cert/vc/<id>` returns an Open Badges 3.0 shaped W3C credential signed as a compact JWS (EdDSA, Ed25519). The public key is at `/.well-known/did.json` (did:web). It proves who issued the statement and that it was not altered; it does not prove who sat at the keyboard. Code: `worker/vc.js`; tests: `tools/test-vc.mjs` (7, including real signature verification and a one-byte tamper check).
**Owner.** The orders page (`/training/<course>/course/admin/`) has a new "Mark a certificate as assessed" form (same owner key) and a withdraw button. API: `POST /api/cert/admin/assess` and `admin/unassess`, header `x-admin-key`.
**To switch on (you).** `node tools/vc-keygen.mjs` (once; saves `vcKey` into git-ignored `.pay.json`, back that file up) then `npm run deploy -- home`. Without the key everything still works and the credential link simply does not appear.
**Checked.** `npm test` all pass; `npm run sync` and `npm run check` pass in a throwaway copy with a temporary key. Regenerated `pay.js` and admin pages for every course are in this zip.
**Not verified.** The 1EdTech Open Badges validator (EdDSA JWS interop is unconfirmed), whether LinkedIn displays OB 3.0, and the browser test. The assessed tier is only as strong as the marking behind it: sample at least 3 to 4 lab steps (one artefact is a weak assessment, ledger section 3) and keep your marking notes.
**Pricing and capacity are yours.** Evidence puts a person-marked tier at US$300 to 900 (ledger section 6). Nothing in the code sells it yet; decide capacity first.
**For other chats.** Shared files touched: `worker/cert-api.js` (import, lookup returns `tier` and `vc`, one dispatch line), `tools/build-course.mjs` (admin page form), `tools/deploy.mjs` (passes `vcKey`), `site/training/certificate/certificate.js`, `site/training/arc42/course/pay.js`, `package.json`, `functions/.well-known/did.json.js` (new). Academy chats can put an `evidence` line on each lab step now so assessing is quicker.

---

# Checkpoint 45: card checkout for buyers outside Trinidad and Tobago (Polar), research ledger, delta sync tool

**Why.** Every visitor outside Trinidad and Tobago saw "card payment is opening soon". Stripe does not operate in T&T and Lemon Squeezy shuts down 2027-03-31, so this is built on Polar, a merchant of record that lists T&T payouts (read 2026-11-27). The merchant of record is the seller of record and handles sales tax and VAT.
**How it works.** `worker/intl-pay.js` (new, 9 tests in `tools/test-intl-pay.mjs`): `POST /api/pay/intl/checkout` makes an order in the same `orders` table and a Polar checkout; `POST /api/pay/intl/webhook` verifies the signature (both Polar key derivations, 5 minute window, replay-safe), marks the order paid on `order.paid`, and pauses access on `order.refunded`. The existing `/api/pay/claim` then hands over the access code. `/api/pay/region` now also says `intl: true` when card checkout is configured, so the buy button switches itself on only after you add the secrets. Without them nothing changes: buyers still see the WhatsApp line.
**Client.** `site/training/arc42/course/pay.js` (the engine copy source): non-TT visitors get the same name and email form, then go to Polar; the welcome page waits up to three minutes for the webhook and opens the course. Other courses get it from `npm run sync`.
**Research.** `docs/platform/research/RESEARCH-LEDGER.md`: competitors (prices read 2026-11-27), AI tutoring and hint evidence, completion, credentials, payments, assessment and market data, each with source and limits. Every academy chat should append to it.
**Sync tool.** `node tools/delta.mjs make|apply|status|snapshot`: a few-KB zip of only what changed, with hash checks, out-of-order warning, and conflicts saved as `<file>.incoming`. Test in `tools/test-delta.mjs`.
**To switch card checkout on (you).** (1) Create a Polar account, an organisation and one product per course priced in USD. (2) Add `"polar": { "token": "<organization access token with checkouts:write>", "webhookSecret": "<secret shown when you add the webhook>", "products": { "arc42": "<product uuid>", "quality-decisions": "...", "cybersecurity": "...", "software-architecture-foundations": "...", "agentic-architecture": "..." }, "server": "sandbox" }` to `.pay.json` (git-ignored). (3) In Polar add webhook `https://meeting-mind.com/api/pay/intl/webhook` for `order.paid` and `order.refunded`. (4) `npm run deploy -- home`. (5) Make one sandbox purchase, then set `"server": "production"` and redeploy. Confirm the T&T payout fee and your tax position with an accountant.
**Not verified.** No live Polar call was made (no account). Polar's docs do not publish the customer email path in the webhook, so the code relies only on the order id we put in metadata. Multi-currency is not used (USD only). Browser test not run.
**For other chats.** Shared files touched: `worker/pay-api.js` (import, region flag, one dispatch line), `tools/deploy.mjs` (passes `polar` through), `package.json` (two test entries, `delta` script), `site/training/arc42/course/pay.js`.

---

# Checkpoint 44: Level 1 question bank 206 and five mock papers

**Questions.** 82 new original items (chapter 1: 10, chapter 2: 14, chapter 3: 30, chapter 4: 18, chapter 5: 10) in `training-private/foundations/bank-c1n.mjs`, `bank-c3n.mjs`, `bank-c4n.mjs`. They test only R1 and R2 learning goals (the validator rejects R3-only goals), each wrong option has a misconception note. Not yet reviewed by the owner.
**Mocks.** `assemble()` now builds 5 forms of 40 (quota per chapter 5/7/14/9/5, bank has 26/36/72/46/26). Wording changed from three to five in the catalogue, course pages, academy data, tests and browser test; the academy check now requires 5 mocks. Practice-ready guidance (80 percent on three different mocks, no chapter below 70) is unchanged.
**Also in this zip (cumulative from cp42).** cp43 documents and deploy tool, CLAUDE.md update.
**Checked.** `npm test`, `npm run sync` and `npm run check` pass in a throwaway copy with a temporary key. The browser test could not be run reliably in the build sandbox (fonts and timing); CI or your machine must run `npm run verify`.
**Deploy.** `npm run deploy -- home`, then commit the generated course files.

---

# Checkpoint 43: architecture amendment, CLAUDE.md state transfer, safer deploy

**Docs.** `docs/arc42/` rewritten to the real system (sections 1 to 12, new `13-amendment-log.md`): ADR-001 to 013 reconstructed, ADR-014 to 019 added (guard rails accepted; ownership guard, course manifests, split catalogue, secrets via bindings, infrastructure as code proposed), risk register R-01 to R-14, quality scenarios. New root `CLAUDE.md` for any new chat.
**Code.** `tools/deploy.mjs`: refuses preview branches and other projects without explicit flags, refuses a checkout behind origin/main, verifies the live site by manifest root hash. `tools/deploy-lib.mjs` and `tools/test-deploy-lib.mjs` (in `npm test`).
**Not done.** The proposed ADRs; the Level 1 questions; Level 5. See `CLAUDE.md` section 2.
**Deploy.** `npm run deploy -- home`.

---

# Checkpoint 42: Level 4 Agentic AI Architecture built (first edition)

**Course.** 16 lessons, 16 lab steps with model answers and rubrics, 48 recall questions, lessons 1 and 7 free. Rules checker and tool contract checker. Health check has six checks, including "every rule names VERIFIED_BY or REVIEWED_BY". Price US$249 / TT$1,749. Source in `training-private/agentic-architecture/`.
**Wiring.** `tools/agent-course.mjs`, `tools/build-course.mjs`, `worker/pay-api.js`, `worker/cert-api.js`, `tools/code.mjs`, `tools/test-agent.mjs` (added to `npm test`).
**Academy.** Level 4 live; live lessons counted from the catalogue (69 live, 24 outlined); roadmap, gap G11 and source S18 added.
**Not done.** 82 extra Level 1 questions (files not in the repo), improvements to Levels 1 to 3, Level 5 build. See `docs/CP42-LEVEL-4-AND-NEXT-PLAN.md`.
**Deploy.** `npm run deploy -- home` builds the Level 4 course files with your key; commit them afterwards.

# Checkpoint 41: Level 4 outline rebuilt against AGENTA, source register, research brief

**Level 4 outline.** Rebuilt against the official iSAQB AGENTA curriculum (2026.1-rev5, read 2026-11-27): 4 modules, 16 lessons, 8 lab steps, a new health check ("every rule names the check that verifies it, or says a person reviews it"). Still "In development": no course, no price, no credential.
**Academy pages.** Level 4 mapping states what was read; source register adds S13 to S17 (AGENTA, MCP update press report, focus group, A-SAW, harness study) and corrects S8.
**Plan.** `docs/CP41-RESEARCH-AND-BUILD-PLAN.md`: deploy path to meeting-mind.com, sources and their limits, changes for Levels 1 to 3, Level 4 design.
**Not changed.** Lesson text, encrypted data, payments, keys, certificates. Checks and tests pass; browser test not run.

# Checkpoint 38: Training page restructured around three academies

**Training page.** The hero is now a small title, "Choose your academy", with three equal cards first: Software Architecture, Cyber Security for the AI Age, and AI for Business. Each card lists its six levels or courses and has its button at the bottom. The four fact boxes come next, then the page buttons. The long title and write-up are gone.

**Third academy.** "AI for Business Academy" at `/training/ai-business-academy/`, built by `tools/build-ai-business-academy.mjs` from `catalog.json` (`academies` entry `aibusiness`, six courses). All six are in development and are marked that way. Standalone course breadcrumbs now read Training / AI for Business Academy / course.

**Categories.** The catalogue tracks are now `cyber` (the six cyber levels, with Level 2 as the live 28-lesson course) and `aibiz` (six courses). The old "Build and secure" and "Run and grow" groups are removed.

**Academy pages.** Smaller titles, and small boxes for each academy's levels or courses in the hero. Cyber breadcrumb now reads Training / Cyber Security Academy.

**Checks.** `npm run check` includes the new page check. Browser test selector updated (not run).

# Checkpoint 37: Training polish (fonts, hero, cards) and the Architecture Academy rebuilt to match the Cyber Security Academy

**Fonts.** The font files in `site/assets/fonts` were never loaded: no `@font-face` existed, so every visitor saw their own device font. `site/kit/shell.css` now declares IBM Plex Sans (text), Bricolage Grotesque (headings) and IBM Plex Mono (labels), all self-hosted, with `font-display: swap`. `tokens.css` has `--font-sans`, `--font-display`, `--font-mono`. Kit files and the font files are copied to every product site by `tools/sync-kit.mjs`.
**Training page.** Hero cards are now three equal panels with compact link rows (no dead space, no mid-word breaks, mobile-friendly). Shorter academy and course copy. Planned levels say "Planned" and "See the outline". Two wide academy cards. Trust strip no longer wraps.
**Architecture Academy.** One thin page became 13 pages in the same layout as the Cyber Security Academy: overview, six levels, pathways, lesson map, iSAQB curriculum mapping (including the 2027.1 release candidate, read 2026-11-25), standards and sources, certification policy, roadmap and gap register. Data in `tools/arch-academy/`, builder `tools/build-arch-academy.mjs`, checker `tools/check-arch-academy.mjs` (in `npm run check`). Lesson titles, counts and free lessons are read from the live catalogue. Wired into `npm run training` and `npm run sync`.
**Breadcrumbs.** Architecture level pages now link to the Architecture Academy and the matching academy level page.
**Not changed.** No course content, lesson text, encrypted data, payments, keys or certificates.

# Checkpoint 36: Level 1 Software Architecture Foundations built, Architecture Academy page, refund terms

**Level 1 is a live online course** (`software-architecture-foundations`, US$149 / TT$1,049). 14 lessons in six modules, 8 slides each (112), 5 quiz questions per lesson (70), a field guide, worked case, lab (14 sections) and rubric per lesson, one health check of 6 items, and a certificate rule in `worker/cert-api.js` (14 lessons, 14 sections, 6 checks, 70 questions). Free lessons: 1 and 10. Source in `training-private/foundations/`; the topic list in `curriculum-map.json` follows the iSAQB CPSA-F curriculum 2025.1 (read 2026-11-24). It is independent self-study, not an iSAQB course; Intellica is not an accredited provider.
**Mock exams.** 124 original practice items (116 single choice, 5 choose-N, 3 allocation) build three papers of 40 with fixed chapter quotas (5/7/14/9/5), 75 or 90 minute exam mode and a practice mode, graded by Intellica's practice scoring, with a readiness report (80 percent on three different mocks, no chapter below 70 percent: Intellica guidance, not a guarantee). Paper data is encrypted per course like lessons.
**Architecture Academy page** `/training/architecture-academy/`: the six levels with honest statuses (open or planned), how the academy works, and what it is not. Linked from the catalogue.
**Refunds and wording.** 7-day refund terms and the bank-deposit access text are on every course FAQ. The arc42 purchase title is now "Mastering arc42, online course".
**Tests.** `tools/test-foundations.mjs` (in `npm test`): source validation, scoring rules, mock assembly, catalogue/worker/code agreement. Browser test covers Level 1 pages, free and locked lessons, slide fit for all 14 lessons, mock page and encrypted data, academy page.
**Honest limits.** The bank is a first edition, checked by machine, not by a human reviewer; the blueprint's 600-item bank is not met. Goal 04-04 title is unconfirmed. The 2027.1 curriculum (AI topics) is a release candidate and not covered as exam content. OPA is still unverified here.
**Encryption.** Level 1 ciphertext in this zip uses a temporary key. Run `npm run deploy -- home` with your own `.course-key` to re-encrypt it. Unchanged courses keep checkpoint 33 ciphertext.

# Checkpoint 35: Cybersecurity course upgrade (audit C1 to C9, local lab kit, standards gaps)

**Page truth (C1 to C3, C5).** The course page now shows the real 28-section lab and the five real health checks. The health check is described as a completeness check, not a judge of your design. "Build and attack your own agent setup" and "run authorised red-team tests" are reworded: the labs are design and planning work, attacks run only in the local kit on synthetic data. Module notes are filled, so "undefined" is gone. `tools/build-catalog.mjs` now refuses to write any page containing undefined, NaN, [object or null.
**Reference lab kit (C4).** `agent-lab-kit.mjs`: one Node file, no packages, no network. 18 seeded flaws from lessons 14 and 22 to 28 (audience, token passthrough, SSRF on discovery, issuer mix-up, state-handle hijack, scope, delegation, revocation, expiry, egress, file paths, poisoned memory and tool descriptions, rug pull, shadowing, approval TOCTOU, tainted egress). Each has a reference control that blocks it and an unsafe baseline that misses it. New course pages: Reference lab kit and Changelog.
**Certificate (C6).** ADR-34, risks R21 to R23; the certificate scope says the record is self-reported; `tools/test-cert-api.mjs` fails if that copy goes.
**Rego (C7).** `agent_guardrail_test.rego` is generated from the scenarios; `tools/test-cyber.mjs` checks decisions against a hand-written table and the Rego structurally, and runs `opa test` when OPA is installed. CI installs OPA. OPA was NOT available where this was built, so the Rego has not been executed.
**FAQ (C8).** The access answer describes the real bank-deposit and receipt flow including provisional access. Refund terms are not invented: the FAQ says they are not published yet (decide, see CONTENT-TODO).
**Claims and dates (C9).** `training-private/cybersecurity-claims.json` ledger and `tools/check-cyber-claims.mjs` (in `npm run check`): counts, lab steps, certificate rule vs worker, reference markers, copy overclaims. Last-reviewed date on every lesson, plus a changelog.
**Content (from the handoff).** Lesson 4: OWASP Agentic Top 10 ASI01 to ASI10 mapped to lessons. Lesson 6: stateless MCP, state-handle hijacking, confused deputy for proxies. Lesson 7: DPoP and token exchange. Lesson 14: approval binding and TOCTOU. Standards read 2026-11-23.
**Not re-encrypted here:** no `.course-key`, so encrypted files are as in checkpoint 33. Run `npm run deploy -- home` with your own key to publish the new lesson text. Open: refund terms, whether Level 3 stays purchasable, C10 live-page parity after deploy.

# Checkpoint 34: six-level architecture path, new Level 1 Foundations, titles renamed

The architecture path is now six levels. New Level 1, **Software Architecture Foundations** (`software-architecture-foundations`, catalogue page only, course not built): 20 lessons in six modules (what architecture is; requirements and constraints; designing the solution; specifying and communicating; evaluating, risk and AI; exam readiness), an 8-step lab that builds one architecture file, suggested price US$149 (`prices`, not shown on the site). Topics follow the iSAQB CPSA-F curriculum (2025.1). The page carries an `honesty` line (new optional field, rendered under the syllabus): not an iSAQB course, Intellica is not an accredited provider, the exam is booked separately and training is not required to sit it. Exam prep is the closing module of Level 1, not a seventh level.
Renumbered and renamed (ids, paths, prices and access keys unchanged): Level 2 Mastering arc42 (was Level 1; the live workshop keeps the name arc42 in a Day), Level 3 Quality, Decisions and Evaluation (was Architecture for Quality and Decisions), Level 4 Agentic AI Architecture, Level 5 Architecture Governance and Evolution, Level 6 Lead Architect Practice. `allLevels()` in tools/catalog-html.mjs now builds the path from `n` and counts levels instead of assuming five; "five levels" copy changed to "six" in catalog.json, training.json, family.json, site/index.html, build-training.mjs. Browser test expects 6 level cards and 13 header tiles.
Not re-encrypted here: this checkpoint was prepared without your `.course-key`, so every encrypted course file is exactly as in checkpoint 33. Run `npm run sync` in your Codespace (with your key) once to pick up the new Level 3 course wording (lab intro now says "Mastering arc42 (Level 2)", record template, practice tool titles). Until then the course pages still show the old title inside the lessons. `OFFERS` (worker/pay-api.js) and `COURSES` (tools/code.mjs) carry the new Level 3 title for receipts, alerts and owner codes; credentials already issued keep the title they were issued with.
Research behind the levels (read 2026-11-23): iSAQB CPSA-F curriculum 2025.1 valid from 1 April 2025, exam about 40 multiple-choice questions, about 75 minutes, 60% to pass, training not required; release candidate 2027.1 (valid from 1 April 2027) adds a chapter "Use and Risks of Artificial Intelligence", so the Foundations course already has an AI lesson; CPSA-A needs 70 credit points across modules such as AGENTA and IMPROVE; CPSA-E needs CPSA-A, 7 years and a roadmap, article and oral exam; arc42 is a 12-section template under CC BY-SA 4.0 by Hruschka and Starke; arc42's own Foundation-prep course is Mastering Software Architectures; German providers run CPSA-F as a 3 to 4 day live course at about EUR 1,900 to 2,900 with the exam booked via a voucher. Our certificates are never described as iSAQB or arc42 credentials.
Open: exam-prep add-on as a separate product (decide), Level 1 course build, bundle price (US$999 now covers six levels).

# Checkpoint 33: instant access after the receipt, owner phone alerts, soft revoke

Buying: the buyer uploads the receipt and is taken straight into the course, with no code to copy. If the automatic check cannot confirm the receipt (status `review`), the course still opens ("provisional") and the owner gets a high-priority phone alert; a passing receipt sends a normal "New sale" alert. Alerts use ntfy.sh (free, no account): `deploy.mjs` creates a random topic in `.pay.json` (`ntfyTopic`), prints it once, and puts it in the uploaded Function's secrets; the owner subscribes to that topic in the ntfy app. `worker/pay-api.js`: `notify()`, `claim` returns the code for `paid` and `review`, a `rejected` (revoked) order is refused (403) and cannot reopen itself by sending another receipt. Owner page buttons: "Money is in: confirm" and "Revoke access".
Revoke is soft, by design (no database for access): a code is a key held in the buyer's browser. Course pages for a buyer (`recheck()` in pay.js) ask the server on load; a revoked order removes the code it issued and shows a message; an approved one opens the course on a device that lacks the code. Someone who copied the key out of the code can still decrypt offline. Owner-issued codes are never touched.
Also: "Step 2 of 3 / 3 of 3" in the buy dialog, "Your course opens the moment you send your receipt" on the price note.

# Checkpoint 32: Level 2 course (Architecture for Quality and Decisions), 20 lessons

Level 2 is now an online course like Level 1 and the cybersecurity course: 20 lessons in five modules (quality in numbers, deciding well, structure for change, review and risk, decisions in the AI era), four slides each plus field guide, worked case, rubric, three recall questions and sources; one lab step per lesson that builds a single decisions record on top of the learner's arc42; a certificate rule (20 lessons, 20 sections, 6 health checks, 70% of 60 questions). Price US$199 / TT$1,399 (catalog `ladder.levels[quality-decisions].course`, `OFFERS` in worker/pay-api.js, `ISSUABLE` in worker/cert-api.js, `COURSES` in tools/code.mjs). Owner code: `npm run code -- quality-decisions "Buyer name"`.
Source lessons: `training-private/quality-decisions/part1-4.mjs` (compact format as frontier.mjs). Built by `tools/level-course.mjs`, which reuses the cyber engine copy (`engineFiles` in cyber-course.mjs) with storage prefix `iwq-`, health check `tools/level-health.js` (adds a "numbers present" check), key `deriveKey(master,'quality-decisions')`. Practice tools: scenario checker and budget calculator (`tools/level-tools`, unit tests in tools/test-level.mjs).
Facts read on their pages 2026-11-22: arc42 sections 9, 10, 11 and Q42 (191 characteristics, CC BY-SA 4.0), ISO/IEC 25010:2023 (nine characteristics), Nygard 2011 ADR post, SEI ATAM report (1998), Google SRE book chapter 3 (52.56 min, 250 errors in 2.5M), Context Matters (EASE 2026, arXiv 2604.03826), AgenticAKM (arXiv 2602.04445, preprint). Not iSAQB coursework: topics only, no accreditation claims.
Also: home proof panel waits 2.5 s after it scrolls into view before fetching the manifest (keeps the 150 KB page budget as the manifest grows).

# Checkpoint 27: Training page restructured (feature + one catalogue + live workshops), cybersecurity course structure

Training page order: hero, a four-fact strip (hands-on lab, verifiable certificate, always current, yours to keep), a featured course (Cybersecurity for the Agentic Era), the full catalogue as one set of tracks with no available/soon split (architecture Levels 1 to 5, Build and secure, Run and grow), Live workshops as the dated section, certificate, how we teach, teams. Cybersecurity catalogue page now follows the 20-lesson course (five modules, capstone) with a matching lab. Level 1 card keeps its Get access button. Research findings for the cyber course are in the chat reply, not in a file.

# Checkpoint 26: buy by bank deposit with automatic receipt check, TT$/US$ by visitor, per-course status

arc42 online course: US$129 flat (live workshop stays TT$999). Visitors in Trinidad and Tobago (Cloudflare country) see TT$899 and a Buy button; everyone else sees US$129 and a WhatsApp prompt until card payment (Stripe) is added. Popup: details, then bank details (Royal Bank, St Augustine branch, account 110000005001825) with a personal reference IC-XXXXXX, then Scan with camera / Upload a photo. `worker/pay-api.js` + `functions/api/pay/` (tables `orders`, `receipts` create themselves). The receipt is read by Workers AI (needs the `AI` binding); it passes only if amount, receiving account, recent date and a transaction number are all found, and the photo and transaction number are not already used. Anything else is held and the owner approves or rejects it at `/training/arc42/course/admin/` (owner key from `.pay.json`, git-ignored, created and printed by the first `npm run deploy -- home`). Limits, stated plainly: nothing sees the bank account, so a receipt is read, not proven; and an access code is the course key, so it cannot be taken back once given. Catalog: every new course has `status: soon` in `site/training/catalog.json`. Tests: `tools/test-pay-api.mjs` and a browser test of the popup, upload and unlock. WiPay code was dropped (needs a separate approved business account).

# Checkpoint 25: five-level architecture path, seven agentic-era courses, verifiable certificates
Training index now lists: architecture Levels 1 to 5 (Level 1 = arc42 in a Day, open; 2 to 5 'Opening soon') and seven agentic-era courses (AI agents for business, cybersecurity, data analytics, software development, digital marketing, project and operations, entrepreneurship), plus a certificate section. Content lives in `site/training/catalog.json`; `tools/build-catalog.mjs` writes `/training/<id>/` pages (hero, why now, outcomes, syllabus, lab, method, certificate, Contact sales on WhatsApp) and `/training/certificate/`. Shared shell in `tools/training-shell.mjs`, HTML pieces in `tools/catalog-html.mjs`, styles in `site/training/catalog.css`. No prices, dates or testimonials are shown. Course 6 of the source list was not supplied.
Certificates: `worker/cert-api.js` + `functions/api/cert/` (same free D1 database and same join proof as the leaderboard; table `certs` creates itself). Criteria: all 19 lessons, 12 lab sections and 6 health checks, at least 70% of 34 check questions mastered (first try or right in a later review). Claim card on My course (`course/cert.js`); verify, share, Add to LinkedIn and Save as PDF on `/training/certificate/?id=IC-...`. Only arc42 can issue; add a course to ISSUABLE in `worker/cert-api.js` when it opens.

# Checkpoint 24: trust-based leaderboard (weekly and all-time, streaks, personal bests)

Leaderboard (trust-based, cp24): the browser works out points, streak and four progress parts from the learner's own activity and shares only those numbers under an opt-in handle. `functions/api/board/` (Cloudflare Pages Function, free plan) with logic in `worker/board-api.js`; the D1 table creates itself on first use. Points: first-try answer 10/2, review 8/4/2, section 15, health check 10, daily 5 + streak up to 10. Weekly board resets Monday 00:00 UTC, plus all-time; everyone sees their own rank, neighbours and points to the next learner; personal-best week target; streak forgives one missed day. Join gate: `worker/proof.js` is filled in by `npm run deploy -- home` from the course key and restored afterwards (no dashboard secret). 34 check questions in `training-private/arc42-quiz.json` with instant client-side feedback. Rules in `board-core.js`.
Also: process mirror in the lab (Maier et al., arXiv 2609.20143), Training as the sixth card on the home page, defensive copy rewritten across training, course, consulting and product pages, five sector pages under `/industries/`, `tools/check-links.mjs`, home CSS split to stay inside the 150 KB budget, deploy sends `functions/` only with the home project.
Tests: `npm test` (scoring rules, API against real SQLite) and `npm run verify`.

# Checkpoint 22: sector pages, "Get access" button, link check, more evidence

The five sector links on the home page were dead (`/legacy/*.html` was never imported). They are now real pages at `/industries/enterprise|finance|government|energy|smb/`, generated by `tools/build-industries.mjs` from `site/industries/industries.json` (strict CSP rule added). The online-course button on the training page says "Get access", and says "Open the course" (straight to My course) when this browser holds a working code (`site/training/access.js`, shared with the course). `tools/check-links.mjs` runs in `npm run check`: every internal link, image, script and #anchor, plus paths in family.json, site.json and shell.js, must exist. Research blocks gain three cited studies (practice testing, self-explanation, MOOC completion) and a plain statement that we make no claim about other courses.

# Checkpoint 21: Consulting page and assessments, new header, home messaging, lab showcase and evidence on workshop and course pages

Header is Consulting, Training, Systems (kit 0.7.0). New: site/consulting (consulting.json, assessments.json, consulting.js), tools/build-consulting.mjs, tools/lab-html.mjs. Home leads with "AI engineering for work that has to be right". Old contact email removed from structured data. CSP rule added for /consulting/*.

# Checkpoint 20: deploy message points at meeting-mind.com (project intellica-web)

# Checkpoint 19: lab shown on the course page; deploy can target the project that holds meeting-mind.com

`npm run deploy:where` lists Pages projects and their domains; `npm run deploy -- home --project=NAME` uploads to a named project. Course page, inclusion card and lesson rows now mention the lab.

# Checkpoint 18: hands-on lab (your own arc42 inside the course)

New: `/training/arc42/course/lab/`. 16 lab steps, one per lesson, from the workshop's real exercises (source: `site/training/arc42/lab.json`; paid steps are encrypted like the lessons). Autosave in the browser (`iw-lab-doc`), live preview, health check, Markdown import and download, a lab card on each lesson and on My course. Logo SVGs slimmed 30%.

# Checkpoint 17: dark-only, new logo, player upgrades, hero layout fix

# Checkpoints

## cp31: cybersecurity upgrade (28 lessons, practice tools)
- Lessons 26 MCP authorization (2026-07-28 spec: RFC 9728, 8707, 8414/OIDC, 9207 iss, client metadata documents, no token passthrough), 27 skills and tool trust (OWASP Agentic Skills Top 10 list as read on the project page, MAESTRO layers, rug pulls, shadowing), 28 agent identity and delegation (NIST CAISI and NCCoE status stated as in progress). Facts checked on the spec, OWASP, NCCoE and CSA pages on 2026-11-22.
- Practice tools (free to open, with downloadable fixtures): `/training/cybersecurity/course/lab/policy/` (policy tester, Rego reference) and `/lab/trace/` (trace spotter). Source in `tools/cyber-tools/`.
- Certificate rule: 28 lessons, 28 sections, 5 checks, 70% of 84 questions.
- Home page: the live proof now loads the manifest only when its panel scrolls into view (keeps the page under the 150 KB budget); manifest written compact.
- From the handoff, not applicable to our build: truncation at lesson 16, duplicate citation chips, purple --panel (those belong to the source HTML, not this site). Not done: JSON export of the lab dossier.

## cp30: one place to enter a code, header tiles
- `/training/my-courses/`: paste a code for any course; it finds the course, saves it, opens it. Returning visitors see a Continue button. Linked from the training header ("I have an access code"), every course subnav ("Enter access code") and the course hero.
- Training header: the empty right side is now 12 small tiles (five levels, seven courses) that jump to each course page.
- Prices on course cards (arc42 US$129, cybersecurity US$399). Cyber course strip no longer shows arc42-only figures (timed exercises, worked example).
- Page generated by `tools/my-courses-html.mjs` from build-course.mjs; logic in `site/training/my-courses.js`.

## cp28: Cybersecurity for the Agentic Era (complete)
- 25 lessons: your 20 (slides, field guide, worked case, rubric, 3 questions, lab) plus 5 frontier lessons (21 adaptive evaluation, 22 out-of-band enforcement, 23 containing your own agents, 24 measuring poisoning, 25 runtime monitors) from `training-private/frontier.mjs`. Every figure there was read on its source page on 2026-11-21 and is cited in the lesson.
- "2026 update" notes added to lessons 6, 9, 10, 15, 16, 17, 18.
- Lab: one assurance pack, 25 sections. Certificate: lessons 25, sections 25, health checks 5, 70% of 75 questions. Cert API derives each course's proof from the master key.
- Price US$399 / TT$2,799 (catalog.json and `OFFERS` in worker/pay-api.js; a test keeps them equal). Bank-deposit buying works for both courses; the claim returns that course's own key.
- Owner code command (no chat needed): `npm run code -- list`, `npm run code -- cybersecurity "Buyer name"`. Logged in `.codes.log` (git-ignored). Needs `.course-key` in the folder.
- Not yet: leaderboard for cyber (hidden), Stripe, templates/glossary pages, key rotation.

## Checkpoint 16 (current): after a code is entered the buyer lands on a new "My course" page (welcome, next lesson, progress ring, curriculum with status, review, resources); lessons numbered in study order. Earlier: cp15 header fix.

## Checkpoint 14: v14 — one domain: every system lives under meeting-mind.com/<system>/ and one deploy (`npm run deploy -- home`) uploads `dist/` (built by tools/assemble.mjs).  (kit files are now revalidated on every load, so a deploy shows at once)
Includes 13. New logo (I-beam tile with a cyan checkable half), the original interactive twelve-section card on the workshop page (aligned with the headline), a visible "You are in" banner after a course code is pasted, `npm run course:check`, course price TT$299 (regular TT$399, shown crossed out), proof strip, "How it works" and a sales band on the home page, WhatsApp-only purchase.

## Checkpoint 13 (superseded): professional identity
Includes checkpoint 12. Kit 0.6.0.
- No personal name or email address is displayed anywhere. Contact is a WhatsApp button labelled "Contact sales" (icon plus label; the number is only in the link). Facilitator is described by role.
- "Intellica family" is now "Systems".
- New I-beam logo mark and favicon; IBM Plex Sans and IBM Plex Mono (run `npm run fonts` again after unzipping).
- Square-cornered engineering style, mono labels, drafting grid, new footer.
- Home: animated system map of the five systems and a live panel in which the page re-hashes its own files against the public manifest.
- Motion (scroll reveal, page transitions) only where the browser supports it and never when reduced motion is requested.
- Remaining: security.txt and the booking mailto keep the company address in link targets (not displayed).

## Checkpoint 12 (superseded by 13): fonts
Includes checkpoint 11. Adds `npm run fonts`, which self-hosts IBM Plex Sans and Bricolage Grotesque (the typefaces of the original workshop page). Run it once in the Codespace; `node tools/install-fonts.mjs --remove` undoes it.

## Checkpoint 11 (superseded by 12): the online course, made visible and rebuilt
Includes checkpoint 10. The course is now promoted on Home, Training and the workshop page; the course page has a live slide preview, four syllabus modules, a price and access panel and the instructor; lessons have an outline sidebar and progress bar.

## Checkpoint 10 (superseded by 11): the online course
Includes checkpoint 9. Upload this one.
- **Online course** at `/training/arc42/course/`: the workshop as 19 lessons built from the slide deck (breaks and lunch dropped, appendices merged). Narrated slide player with transcript, read-aloud, optional recorded audio, keyboard control; free recall cards at the end; review at 1, 3, 7, 21 days; progress saved in the browser. Two lessons are a free preview; the rest are encrypted and open with an access code you issue (`npm run course:code -- "Buyer name"`).
- **Worked example** page `/training/arc42/example/`: Doubles-to-Go arc42 plus the working app (33 tests pass) as a download; source in `training-material/doubles-to-go/` (`npm run example:pack` rebuilds the zip).
- **MP4 export** per lesson: `npm run course:video -- <lesson-id>` (needs ffmpeg).
- Slides (7) are byte-identical to the deck already in checkpoint 8, so nothing changed there.
- Payments: Stripe is not available in Trinidad and Tobago, so access codes are issued by you after you receive payment. See ADR-29 and INSTALL.md.
- Also fixed: numbered steps on the register page rendered as broken columns.
- Browser check now has 37 checks. Kit unchanged (0.5.0).

## Checkpoint 9 (superseded by 10, may be uploaded): deploy from the Codespace
Includes checkpoint 8. Adds `npm run deploy -- <home|verichain|vericrypt|erp|omc|agentseed|all>`: syncs, runs the gate, creates the Pages project if needed and uploads with Wrangler (direct upload, no GitHub integration). `tools/deploy.config.json` holds the project names. INSTALL.md section 6 rewritten for this route.

## Checkpoint 8 (superseded by 9, may be uploaded): the Training section
Includes everything from checkpoints 6 and 7 (neither was confirmed uploaded). Upload this one.
- **`/training/`** index and **`/training/arc42/`** workshop (arc42 in a Day, **Saturday 30 January 2027**, UWI St Augustine), with **Student guide** and **Register** pages. Linked from a Training item in the home header, a Training block on the home page and the family menu on every product site.
- Built from one data file, `site/training/training.json`, into real HTML (works without JavaScript; Event structured data; in the sitemap). `training.js` only adds the deadline countdown, saved checklists, copy buttons and the email form.
- **Early bird TT$999 until 30 November 2026**; the text counts down and ends on its own. The standard price after that is not set: add `price.standard` in `training.json` when decided.
- **Your slides** (210) are a private presenter page at an unlisted address (`site/training/arc42/deck-<token>/`): not linked, not in the sitemap, manifest or robots, `noindex`, strict CSP, microphone and screen capture allowed for its recording feature. Converted without changing a slide. See INSTALL.md for real access control.
- Registration uses the company address (`dpramsajan@meeting-mind.com`), not a personal mailbox.
- Copy corrected from the original page: it said "fifteen short parts" but the programme has thirteen; the count is now computed from the data.
- Header no longer overflows at 320 px. Kit 0.5.0. Browser audit: 27 checks.

## Checkpoint 7 (superseded by 8, not uploaded): faster, safer headers, better docs
- **Found and fixed: `/verify-site/` had no Content-Security-Policy** (the rule list missed it). Added it, plus Cross-Origin-Opener-Policy and Strict-Transport-Security. A new test fetches every HTML page of every site and fails if any lacks a strict policy.
- **Found and fixed: layout shift.** Pages jumped while the shell built the header (CLS up to 0.18 on some pages; the limit is 0.1). The body and footer now wait for the shell; with a 2.5 s and 4 s time limit so nothing stays blank. Browser audit now enforces CLS, LCP and a 150 KB page budget on every product page.
- **Docs:** search across the whole manual (built in the browser), copy buttons on code blocks. Fixed a broken table cell in the VeriCrypt install page and added a test for stray backticks.
- Structured data (JSON-LD) on the home and every product overview.
- 320 px reflow test on every page (WCAG 1.4.10).
- Kit 0.4.0. Browser audit: 20 checks.

## Checkpoint 6 (superseded by 7, not uploaded): the site verifies itself; briefs for the product chats
- **Verify this site** on every site: published `site-manifest.json` (SHA-256 of every file plus a root hash) and a page that re-hashes everything in the visitor's browser. Footer link on every page.
- **What it does not do yet** section on every product Overview, from each repo's own limits.
- Briefs for the five product chats in `docs/briefs/` (paste-ready, with questions, demo concept, hand-back list and the shared contract) and `docs/CONTENT-SCHEMAS.md`.
- Checker guards: status and limits required; demo engine label must match the demo's code.
- `npm run scaffold` no longer overwrites finished work without `--force`.
- Browser audit: 15 checks.
- arc42: ADR-13 to 17, new scenarios and risks.
- Kit 0.3.0.

## Housekeeping after checkpoint 5
- Found in the uploaded repo: `node_modules/` was committed (no `.gitignore`) and a stale `INSTALL-CODESPACES.md` from checkpoint 1 was still present. Added `.gitignore`, removed the stale file. Verified a clean clone builds, scaffolds and passes the gate.

## Checkpoint 5 (uploaded): discoverable, accessible, useful when empty
- Every page now carries its own title, description, canonical link and link-preview tags, baked in without JavaScript (`tools/prerender.mjs`, run by `npm run sync`). Added sitemap.xml, robots.txt and security.txt per site.
- Download tab: when there are no binaries it shows build-from-source commands with a copy button instead of an empty table.
- Support tab: known problems (FAQ) per product, from each repo's own troubleshooting notes, plus a security note.
- Markdown headings are demoted so each page has exactly one h1.
- Print stylesheet.
- Home copy no longer implies the demos run in-browser today.
- Browser check now has 13 checks, including an accessibility audit (landmarks, heading order, names, WCAG AA contrast in light and dark on every page of every site) and a no-JavaScript metadata check.
- Kit 0.2.0.

## Checkpoint 4 (superseded by 5): five products, real content
- Fifth product: AgentSeed (ASL toolchain).
- Every product site now has a real user manual, installation guide, reference, architecture overview and Verify page, written from that product's own repository (README, arc42, install guides, CLAIMS.md). No more "Nothing is published here yet" in the docs.
- Status line per product, taken from each repo's own status.
- VeriCrypt content follows its `CLAIMS.md` registry (see CONTENT-TODO).
- Browser check now loads every tab and docs page of all five products (9 checks).
- Verified commands: vcv verify (VeriChain), vericrypt analyze/verify (VeriCrypt), seed check/run/build (AgentSeed), cargo test (Sovereign ERP), python scripts/demo.py (OMC).

## Checkpoint 3
Dependencies and browser check: `npm run setup`, `npm run verify`, devcontainer and CI.

## Checkpoint 2
Fresh `IntellicaWeb` repo layout; `npm run legacy -- <path>`.

## Checkpoint 1
Kit 0.1.0, home, template, scaffolds, tools, arc42 1 to 12. Docs sidebar fix.
