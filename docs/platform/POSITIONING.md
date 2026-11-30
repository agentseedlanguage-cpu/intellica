# Positioning: the rules every chat writes by (owner decisions of 2026-11-29)

Read this with `CLAUDE.md` before you write, change or review any public page or lesson. The analysis behind it is in `COMPETITIVE-ANALYSIS.md`. If a page and this file disagree, fix the page.

## 1. The line

**Vibe coding gets you a demo. Architecture gets you a system.**

It is the headline direction for the Training home and the Architecture Academy. The cyber and AI for Business academies keep their own headline but must fit it: a learner who builds with AI tools needs to design it well and secure it, and use it at work.

## 2. The promise, in the owner's terms

Intellica Training is the best-quality and most effective online training in its field, not the cheapest. The standard is a Rolls-Royce: correct to the last detail, current, personal, and honest about what it is. Two things follow.

1. **A student's time is worth more than their money.** We guide each learner to the courses that will genuinely bring them most value, and we say which to skip. Find your path (`/training/start/`) is where that lives; every academy page links to it.
2. **Students get further and faster with us.** We may say what each course contains, how it is checked and what the learner produces. We may not say it beats competitors or guarantees results until outcome data exists (completion, assessed results, learner reports).

## 3. Who we are for

- **The builder who vibe-coded something and now cannot keep it together.** Wants to keep track of a complex project, write specs an AI can follow, and ship a system that survives change. Architecture Academy, Levels 1 to 4 first.
- **The engineer or security practitioner facing AI agents.** Wants the threat models, controls and evidence that match current research and standards. Cyber Security Academy.
- **The owner, manager or professional who wants agents doing real work.** AI for Business Academy.

## 4. Finished-product rule (the owner's decision, absolute)

Nobody sees the site before it is finished, so every public page is written as the finished product.

- Never write "coming soon", "in development", "planned", "not yet", "first edition", "open now", "live today", "being built", "in design", "release information", "proposed lessons". `npm run launch-gate` fails on all of them and lists the pages (`LAUNCH-BLOCKERS.md`).
- A match means the content behind the page is missing. Write the course or lesson, or remove the page and its links. Do not swap in a synonym.
- Do not sell what cannot be bought or delivered. A "plans" page waits for the accounts upgrade.
- Statements about other organisations ("ISC2's credential is in development") are allowed only through `tools/finished-allow.json` with a reason.
- Status lives in `CLAUDE.md`, `CHECKPOINTS.md`, `ROADMAP.md` and `LAUNCH-BLOCKERS.md`, never on a public page.
- `npm run check` and `npm run deploy` do not fail on this today, so work in progress can still be deployed for the owner's own testing. `npm run launch-gate` must pass before any tester or buyer is contacted.

## 5. How the copy sounds

- Benefit first, mechanism second. Lead with what the learner will be able to do, show the artefact they produce, then explain method.
- Specific and checkable. Counts, artefacts, sources and review dates; no superlatives. "28 lessons, each with a lab and a source list" beats "comprehensive".
- Calm and exact. No hype words (revolutionary, unlock, supercharge), no fear, no countdowns, no popups.
- Honest about status of our credentials: say what a certificate shows (completion by the published rules; assessed means a named person marked it and the learner defended it) and nothing about accreditation or recognition. Never claim credit, accreditation or affiliation.
- Say what a course is ("independent self-study"). Never write negative self-descriptions.

## 6. Proof we can make true (use these, in this order)

1. The artefact each level produces, shown on the level page.
2. The evidence register: the claims a course makes, with sources and review dates.
3. The verifiable credential and, for the assessed tier, the named assessor and live defence.
4. The learner's dossier and transcript.
5. Measured, published responsiveness (real median reply time from the Desk, see `DIFFERENTIATION.md`), never a promise we have not measured.

Testimonials, learner counts and outcome statistics appear only when they are real. Never invent them or imply them.

## 7. Who owns what

- **Platform chat:** shared templates (home, academy pages, catalogue and level pages, Find your path, pathway, Hall), the pricing page when it exists, `check-finished`, the course engine, and this file.
- **Each academy chat:** its own copy and lessons inside the shared templates, its own placement check, and its own claims register. It must keep its pages passing the finished-product rule for the lessons that exist and must write the lessons a page promises.
- Shared files rule in `CLAUDE.md` section 6 still applies.

## 8. Build commitments and open decisions (owner, 2026-11-30)

- **Everything on a page gets built; nothing is hidden or relabelled meanwhile.** Cyber Security Academy has six levels and each becomes a full course. AI for Business gets its six courses. Architecture Level 6 exists (cp54). A new AI Governance Academy is being built in its own chat. Each academy has a core six (the certificate spine) plus further courses (see `DIFFERENTIATION.md` section 6). Work is tracked in `LAUNCH-BLOCKERS.md`, not on public pages.
- **No service promise** (owner declined). Responsiveness is shown only as measured fact.
- **Still open:** subscription prices and the assessed-tier price and capacity (hypotheses in `COMPETITIVE-ANALYSIS.md` section 10); accounts upgrade timing.
