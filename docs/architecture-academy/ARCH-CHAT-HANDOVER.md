---
name: arch-chat-handover
description: Handover for a new chat taking over the Architecture Academy (arch lane): who the owner is, the rules of the repo, what exists, what is open, how to work and verify
---
# Architecture Academy (arch lane): handover for a new chat (cp78, 2026-12-06)

Paste this whole document into the new chat as the first message, with the latest overlay zips attached.

## 1. Who and what
- Owner: Damain Ramsajan, solo founder of Intellica AI Inc., Trinidad and Tobago. Product: Intellica Training (meeting-mind.com/training), four academies: Software Architecture (the "Arc" Academy, this lane), Cyber Security, AI for Business, AI Governance.
- Standing goal of the whole system: be the best in the world at (1) helping learners actually learn by doing the practitioner's work (labs, interactive content, exams), and (2) helping them pass external practitioner and master exams through real core-skill knowledge. Level 3 = Practitioner, Level 6 = Master. iSAQB credit points and accreditation wait until after launch.
- Your lane: the quality of the Architecture Academy only: its six levels, quizzes, exam practice, Range labs, academy pages. Not the training home page or other academies' overview pages: the systems (platform) chat owns those and will change them.

## 2. How the owner works (do not break these)
- Work is delivered as **overlay zips**, one per message, named `Intellica_cp<N>_<lane>_<work>_overlay.zip` (short names; he dislikes tiny extra zips and long names). N is the highest number seen in any chat plus one. Ask for the latest numbers by reading attached zips; the owner will not tell you the number.
- Every message ends with a usable zip and the owner's install line (in `docs/handoffs/cp<N>-arch.md`): `unzip -o <zip> && node tools/patch-arch-cp<N>.mjs && rm <zip> && npm test && npm run training && git add -A && git commit -m "cp<N> arch: ..." && git push && npm run deploy -- home`. Drop `npm run deploy` for documents-only zips.
- He does all reviews himself before launch: do not pad work with review caveats; do say plainly what was verified and what was not.
- He wants the largest useful amount of work per zip, built in stages so a zip exists after each stage (usage limits end chats suddenly).
- Build things yourself (simulators, labs, pages); reports are for sharing with other chats through the repo docs.
- Plain, direct, warm; no jargon without a definition; American-style US$ with TT$ shown on prices; he has no patience for repeated questions you can answer by reading the repo.

## 3. Protocol (read the repo docs; summary)
- Read first: `CLAUDE.md`, `docs/platform/KNOWLEDGE-PROTOCOL.md`, `docs/platform/PLATFORM-CONTRACTS.md`, `docs/platform/LAB-ACCEPTANCE-CHECKLIST.md`, `docs/registry/owners.json` (who owns which path; request and ADR number blocks: arch requests REQ-0201 to 0299, ADRs 70 to 89).
- Overlay zips contain **changed files only**, paths from the repo root. Never include keys, `dist/`, site manifests, ciphertext or `node_modules`. Course content lives in `training-private/<course>/part*.mjs` and is encrypted at deploy with the owner's key.
- Shared files (package.json, CLAUDE.md, build-arch-academy.mjs, A3 register, IMPLEMENTATION-PLAN, owners/manifest files) are edited only by an **idempotent exact-match patch script** `tools/patch-arch-cp<N>.mjs` with `edit(file, mark, fn, optional)`, `once`, `rep` helpers: skip if the mark is present, warn and skip if the anchor is missing, safe to run twice, install order must not matter.
- Since cp70: **no CHECKPOINTS, DEVLOG or ROADMAP patching.** Each zip carries a handoff file `docs/handoffs/cp<N>-arch.md` with front matter (checkpoint, lane, work, date, base, docs-only, install, state-changes, touches-shared, needs, requests-open, next). State vocabulary in `state-changes`: Planned, Built not live, Built live.
- Requests to other lanes: `docs/board/REQ-02xx-*.md` (template in `docs/platform/templates/`). Never work around a failing platform check: undo, or file a request and keep going.
- Protected platform files (golden test, engines.json, conformance test, lab lint, `worker/`, `functions/`, `site/kit/`) need an answered request before an overlay edits them.
- Check an overlay before sending: `node tools/check-overlay.mjs <zip> --base <tree>`.
- Evidence labels used on pages: read, vendor, report, inference (Illustrative for invented companies).

## 4. What exists (arch lane), as of cp78
**Courses (training-private, encrypted at deploy):** Level 1 Foundations; Level 2 arc42 documentation (19 lessons; where they were authored is an open question to the owner); Level 3 Quality and decisions (quality-decisions); Level 4 Agentic architecture (agentic-architecture); Level 5 Governance and evolution (architecture-governance, 16 lessons, 48 quiz items); Level 6 Lead architect (lead-architect, 24 lessons, 72 quiz items). Quiz item format `[stem, options[4], answerIndex, rationale]`. Level 5 and 6 quizzes were rewritten in cp71 (plausible wrong answers, correct option longest in 29% and 35% of items, balanced positions). Tool for the next repair: `tools/arch-academy/apply-quiz-items.mjs`. Lint: `node tools/lint-quiz.mjs` (levels 3 to 6 mapped; limit 35% longest-correct per course; no repeated stems; no all/none of the above; short explanations flagged).
**Academy pages:** generated by `tools/build-arch-academy.mjs` (+ `tools/arch-academy/*.mjs` data: levels.mjs, meta.mjs). Overview has hero, exams section ("Prepare for the exams that matter", cp75), levels, pathways, lesson map, exam practice, Range labs hub, standards and sources, certification policy. Rebuild: `npm run training`. Check: `node tools/check-arch-academy.mjs`.
**Range labs (engine 0.2, `site/training/architecture-academy/range/`):** `engine.mjs` (seeded request-level discrete-event simulator; frozen by platform's golden test: do not change behaviour), `lunchtime-spike.mjs` (Level 3), `agent-desk.mjs` (Level 4), `lab.js` (one page script for all labs; reads `data-lab`; Web Worker runner `runner.worker.js`; contingent hints from cp78; server check button when `/api/range/status` says on), `record.js` (decision record in the browser), `verify.mjs` (LABS registry, `verifySubmission`), `range.css`. Pages built by `tools/build-arch-range.mjs` from `SPECS` (hub at `/training/architecture-academy/range/`). Offline checker: `node tools/arch-academy/verify-range-receipts.mjs <receipts.json>`. Server route `worker/range-api.js` + `functions/api/range/[[route]].js` is off unless `RANGE_VERIFY=1` (one run ≈ 0.35 s of processor time; the free plan allows ≈ 10 ms; decision D17). Tests: `tools/test-arch-range.mjs` (14), `tools/test-arch-range-api.mjs` (10), `tools/test-arch-range-l4.mjs` (10). Guide: `docs/architecture-academy/RANGE-LAB-GUIDE.md`. Standards: `LAB-STANDARD.md` and platform's checklist. Cards for both labs: `tools/range/cards/arch-*.json` (registry quality still `legacy`; see REQ-0201).
**Start with `LAUNCH-PLAN.md` (cp83): it replaces the roadmap and lists the steps S2 to S13, the never-stuck contract and the five owner decisions.** The drift (Level 5) is installed as of cp83 (page `range/drift-lab.js`, engine `range/drift.mjs`, quality draft until platform makes the engine stable); lunchtime-spike and agent-desk are gold.

**Level 6 lab (cp82):** `range/the-merger.mjs`, test `tools/test-arch-range-l6.mjs` (15), card `tools/range/cards/arch-the-merger.json`, registry quality `gold`. Reference plan: layer 5, move 60%, snapshot 50%, new platform 3, old system 2, wait 3 s, breaker, fallback, drop stale; cost 3.90 per hour, 60 of 60 seeds.
**Calibration facts:** lunchtime spike reference design (web 4, api 5, cache 60%, 400 ms db wait, breaker, stale fallback) costs 1.47/h and passes both runs; default fails (~30% errors). Agent desk reference (cache 60%, 6 model units, 5 reviewers, 4 s wait, escalate 5%, breaker, fallback, 1 gateway, 4 agent workers) costs 5.35/h and passed 100 of 100 random seeds in both runs.
**Docs:** `docs/architecture-academy/` (IMPLEMENTATION-PLAN with zip roadmap A1 to H2, RESEARCH-AND-COMPETITOR-REVIEW, RANGE-LAB-GUIDE, LAB-STANDARD, HOME-REDESIGN-SPEC with 13 findings, copy, price research, REQ-0005 to platform), `docs/arc42/` (A3 design-state register: the single place saying what is built, specified or planned).

## 5. Open work for the arch lane, in priority order
1. **The drift (Level 5 lab)**: built and tested; proposal files in `docs/architecture-academy/proposals/the-drift/`; waits for REQ-0202 (engine registration). When answered: move `drift.mjs.txt` to `range/drift.mjs`, the test to `tools/test-arch-range-drift.mjs`, add the page script (rule editor: 5 by 5 layer table, cycle toggle, fan-out slider 3 to 20, gateway toggle, ratchet radio, per-change outcome table), `SPECS` entry, brief (ADR-1 to ADR-4 text is in the module), card, registry row, `verifyRun` hook in `verify.mjs`.
2. **Promote the two labs to gold** once REQ-0201 is answered (set `quality: gold` in `tools/range/labs/arch.json`; the cards already pass lint).
3. **Level 6 lab ("The merger")** and **Level 1 and 2 labs** (see LAB-STANDARD planned labs); each needs its own calibrated scenario.
4. **A4**: Level 1 lesson checks (about 97% of lessons lack them); **B1/B2** registry and Level 2 source comparison; **C1** lab standard follow-through.
5. Local-first save of lab state in IndexedDB; signed verification token, hidden scenarios and stored receipts (need accounts; with platform).
6. Update the A3 register and IMPLEMENTATION-PLAN rows when state changes (by patch, own rows only).
7. If `node tools/check-docs.mjs` still reports errors after the cyber chat's latest checkpoint, note it in your handoff `needs`; the owner believes they came from the cyber chat.

## 6. Open requests and owner decisions
- REQ-0001 (engine convergence; arch agreed with the default), REQ-0003 (range API files live in platform folders), REQ-0005 (training home redesign: now the systems chat's job per the owner), REQ-0201, REQ-0202.
- Owner decisions pending: price ladder (recommended in HOME-REDESIGN-SPEC section 5: 149/199/249/299/299/399, pass 999), payment method beyond bank deposit, hero voice (goals-first vs architecture-first), D17 (RANGE_VERIFY on a plan with more processor time), whether "free to every learner" is a pricing or an infrastructure rule (D16), platform's five lab-standard questions (cp77).

## 7. How to work and verify (method that worked)
- Keep a **throwaway simulated tree**: copy the latest repo tree, unzip every attached overlay in number order, run each `tools/patch-*-cp<N>.mjs`, then unzip yours, run your patch **twice**, then `npm test`, `npm run training`, `node tools/lint-quiz.mjs`, `node tools/check-overlay.mjs`. A simulated tree can lack other lanes' files: errors in other lanes' documents there are not yours, but say so.
- For any page or lab: serve `site/` with a static server and drive it with a real headless browser (Playwright is installed): check console errors, both runs, receipts, 390 px wide for no horizontal scroll. The static server returns 404 for `/api/range/status`: expected.
- Calibrate a lab by sweeping controls over many seeds (forty for tests, one hundred for the calibration note), then write the positive control (reference design passes both runs on every seed) and negative controls (default fails; money alone fails; each decisive control removed fails; retries without a breaker worsen the changed run).
- Content security policy: `script-src 'self'; style-src 'self'`: no inline scripts or styles. Same-origin module workers are fine.
- Quiz authoring: item = `[lesson, stem, correct, [d1, d2, d3], why]`; wrong answers are real misconceptions, similar length to the right answer, and the rationale says why the others fail.
- Avoid: kernel/engine behaviour changes (golden test), new `LAB` exports without registry rows (conformance test fails), editing other lanes' files, long zip names, several zips per message.

## 8. Mistakes already made (do not repeat)
- A zip numbered without checking other chats (cp63, cp69 collisions): read every attached zip's number first.
- Home-page cards that depended on a catalogue field the owner's catalogue lacked: never assume data exists; make it optional.
- Patch marks that did not match the inserted text (patch re-applied on a second run): always run the patch twice.
- A hard-coded count in a platform test broke on promoting labs: ask first when a protected check blocks you.

## Update 2026-12-12 (cp91 and cp92)
- The academy is being reworked as the **Software Engineering Academy**: read `SE-ACADEMY-REWORK-PLAN.md`, `SE-ACADEMY-LAUNCH-PLAN.md` and `CURRICULUM-MAP.md` first. The owner's rule on cp numbers: take a number only after he has uploaded the previous cp; never plan numbers ahead.
- Owner's method wording: design the whole production system and sign it off before any coding; then build in stages that act as prototypes but are small parts of the signed-off whole. Do not write "no prototypes".
- cp91 added the never-stuck layer (`range/stuck*.mjs`, `help.mjs`); cp92 adds the plan, benchmark and curriculum map. Open requests: REQ-0203, REQ-0205, REQ-0206.
