# Content and system audit v2: Intellica Training (2026-11-29, after cp52 and cyber cp53; updated in cp54)

For internal discussion and as the standing checklist for every chat. Facts come from the built site (`site/training` after `npm run training`), the repo and the research ledger (sections 11 to 16). Version 1 was written after cp52; this version adds the competitive findings, marks what cp54 changed, and replaces the findings list with an actionable one. Companion files: `POSITIONING.md`, `COMPETITIVE-ANALYSIS.md`, `LAUNCH-BLOCKERS.md`.

## 1. How the system works
- **Site.** Static pages on Cloudflare Pages, one project, one domain (meeting-mind.com). Three small APIs (board, certificates, payments) run as Pages Functions on D1.
- **Lessons.** Short slide lessons with transcript, read-aloud and recall questions. Paid lesson text is encrypted (AES-256-GCM) and committed to git; the buyer's access code is the decryption key, derived per course. Two free preview lessons per course.
- **Lab.** Every lesson is followed by a lab step: brief, template, snippets, model solution, rubric. The learner writes in a browser editor, marks themselves 0-2 on four criteria, then runs a completeness health check in the browser. Nothing is uploaded; progress lives in localStorage.
- **Practice.** Spaced retrieval questions, scenario/budget/policy tools, a local reference lab kit (cyber), five timed mock papers (Level 1, 206-question bank).
- **Board.** Weekly and all-time points board for the arc42 course only, trust-based (learners report their own numbers).
- **Certificates.** Self-reported completion certificate with a public verify page, LinkedIn add-to-profile, optional owner-marked "assessed" tier, signed Open Badges 3.0 credential (Ed25519, did:web), pathway page and printable transcript, opt-in Hall of Achievement.
- **Payment.** Trinidad and Tobago: bank deposit, AI reads the receipt, owner approves, access code issued. Elsewhere: Polar card checkout is built but not live. One-time price, lifetime access to the edition, 7-day refund.
- **Not present.** Accounts, email, subscriptions, server-side access control, analytics on learner behaviour, testimonials.

## 2. What the courses deliver (public claims)
| Course | Lessons | Lab | Price | Capstone |
|---|---|---|---|---|
| Arch L1 Foundations | 14 | 14 steps, 5 mocks | US$149 | architecture file for a known system, readiness report |
| Arch L2 Mastering arc42 | 19 | own arc42 doc, worked example | US$129 | arc42 documentation of a real system |
| Arch L3 Quality, Decisions, Evaluation | 20 | 20 steps, scenario/budget tools | US$199 | quality scenarios, decision records, evaluation |
| Arch L4 Agentic AI Architecture | 16 | 16 steps, rule and contract checkers | US$249 | one agent system design |
| Arch L5 Governance and Evolution | 12 | 12 steps | US$299 | governance pack |
| Arch L6 Lead Architect Practice | 12 (page says) | not on public page | no price on page | organisation-level practice |
| Cyber L2 Application Cyber Security | 28 | 28 steps, local lab kit | US$399 | assurance pack |
| Cyber Levels 1, 3-6 | 3 to 8 "live lessons" each (the same 28 lessons mapped across levels) | - | - | per-level capstones described |
| AI for Business, 6 courses | 16 planned lessons each | outline only | none | outline only |
Arch L1-L5 one-time total: US$1,025. An arc42 live workshop (cohort, 30 January 2027) is also advertised.

## 3. Public pages (51 pages, about 46,000 words; about 150 more are course-player pages)

| Page | Heading | Words |
|---|---|---|
| `/training/agentic-architecture/` | Agentic AI Architecture | 1063 |
| `/training/ai-agents-business/` | AI Agents and Automation for Business in the Agentic Era | 608 |
| `/training/ai-business-academy/` | AI for Business Academy | 721 |
| `/training/arc42/deck-8676864831f2/` | (deck) | 37 |
| `/training/arc42/example/` | Doubles-to-Go: a worked example you can read and run | 449 |
| `/training/arc42/guide/` | Prepare for arc42 in a Day | 1036 |
| `/training/arc42/` | Master arc42 : architecture docs people and AI can act on | 3751 |
| `/training/arc42/register/` | Reserve a seat for 30 January 2027 | 248 |
| `/training/architecture-academy/certification/` | Certification and independence policy | 848 |
| `/training/architecture-academy/cpsa/` | iSAQB Foundation curriculum mapping | 723 |
| `/training/architecture-academy/` | Software Architecture Academy | 1086 |
| `/training/architecture-academy/lessons/` | Lesson map | 1199 |
| `/training/architecture-academy/level-1/` | Level 1: Software Architecture Foundations | 560 |
| `/training/architecture-academy/level-2/` | Level 2: Mastering arc42 | 521 |
| `/training/architecture-academy/level-3/` | Level 3: Quality, Decisions and Evaluation | 513 |
| `/training/architecture-academy/level-4/` | Level 4: Agentic AI Architecture | 622 |
| `/training/architecture-academy/level-5/` | Level 5: Architecture Governance and Evolution | 585 |
| `/training/architecture-academy/level-6/` | Level 6: Lead Architect Practice | 380 |
| `/training/architecture-academy/paths/` | Pathways by goal | 643 |
| `/training/architecture-academy/standards/` | Standards and sources | 1289 |
| `/training/architecture-governance/` | Architecture Governance and Evolution | 848 |
| `/training/certificate/` | Certificate | 25 |
| `/training/cybersecurity/academy/certification/` | Certification and independence policy | 819 |
| `/training/cybersecurity/academy/gaips/` | External exam alignment | 1577 |
| `/training/cybersecurity/academy/` | Intellica Cyber Security Academy | 1888 |
| `/training/cybersecurity/academy/lessons/` | Lesson map | 678 |
| `/training/cybersecurity/academy/level-1/` | Level 1: Agentic Cyber Security Foundations | 620 |
| `/training/cybersecurity/academy/level-2/` | Level 2: Application Cyber Security for Agentic Environments | 744 |
| `/training/cybersecurity/academy/level-3/` | Level 3: Agentic Security Architect | 698 |
| `/training/cybersecurity/academy/level-4/` | Level 4: Agentic Security Operations Professional | 588 |
| `/training/cybersecurity/academy/level-5/` | Level 5: Agentic Red Teaming and Assurance Professional | 586 |
| `/training/cybersecurity/academy/level-6/` | Level 6: Principal Agentic Security and Governance Professional | 586 |
| `/training/cybersecurity/academy/paths/` | Pathways by role | 487 |
| `/training/cybersecurity/academy/placement/` | Find your level | 4924 |
| `/training/cybersecurity/academy/roadmap/` | Roadmap and gap register | 1441 |
| `/training/cybersecurity/academy/standards/` | Standards and sources | 3980 |
| `/training/cybersecurity/` | Application Cyber Security for Agentic Environments | 1348 |
| `/training/data-analytics/` | Data Analytics, Python and Business Intelligence in the Agentic Era | 570 |
| `/training/digital-marketing/` | Digital Marketing and AI Content in the Agentic Era | 549 |
| `/training/entrepreneurship/` | Entrepreneurship, Consulting and Business Development in the Agentic Era | 565 |
| `/training/hall/` | Hall of Achievement | 121 |
| `/training/` | Choose your academy | 1817 |
| `/training/lead-architect/` | Lead Architect Practice | 574 |
| `/training/my-courses/` | Open your course | 65 |
| `/training/my-pathway/ai-for-business/` | My pathway: AI for Business Academy | 39 |
| `/training/my-pathway/cyber-security/` | My pathway: Cyber Security Academy | 36 |
| `/training/my-pathway/` | My pathway: Software Architecture Academy | 36 |
| `/training/project-operations/` | Project Management and Operations in the Agentic Era | 562 |
| `/training/quality-decisions/` | Quality, Decisions and Evaluation | 906 |
| `/training/software-architecture-foundations/` | Software Architecture Foundations | 1083 |
| `/training/software-development/` | Software Development and No-Code in the Agentic Era | 563 |

## 4. Findings
1. **The core positioning is not on the site.** "Spec-driven development" and "vibe coding" appear on no public page, although the lessons teach them (Level 4 lesson 7; arc42 as "docs people and AI can act on"). The home headline is "Choose your academy", which is navigation, not a promise.
2. **Process-led, not benefit-led.** The home page spends about 1,800 words on how courses are made, pedagogy citations and scope caveats. Outcomes (what you can do after each level, what it is worth) are thin. There is no learner voice, no career or time-to-skill framing, no price comparison.
3. **The niche is not empty.** Spec-driven development has short tool courses (DeepLearning.AI with JetBrains, 1h26m; Pluralsight 3h path; Codecademy US$200 workshop; many Udemy). What none of those read as offering (from their pages) is a graded, artefact-producing, architecture-grounded programme of 90+ lessons. That depth is the defensible claim; "more relevant and effective than all others" is not provable today, because there is no outcome data.
4. **Status language still leaks** against the cp51 finished-state rule: Architecture hero ("credential scheme that is still being built"), Cyber ("Current course and academy status", public "Roadmap and gap register", "live lessons" counts), AI for Business ("In development", "none is for sale until it opens", "planned lessons"). 12 pages say "in development", 20 say "planned".
5. **Two cyber stories.** The home calls the 28-lesson course "Level 2"; the academy page maps the same 28 lessons across all six levels (4, 8, 6, 3, 4, 3 live lessons). A buyer cannot tell what Level 1 is.
6. **AI for Business is a full academy with nothing to buy.** Equal billing with the two real academies dilutes trust.
7. **No pricing page, bundle or subscription.** Prices are scattered across course pages.
8. **Visuals.** Consistent dark theme with one gold accent and a grid motif; clean and readable, also indistinguishable from a generic developer-tool site. Nothing shows the product (lab editor, health check, finished artefact), nothing shows progression as a picture, no human or proof element. Academy pages use 7 to 9 navigation pills (Cyber wraps to two rows). Heroes are text beside six small boxes. Mobile layout is sound.

## 5. Audit v2: status of each finding after cp54

| # | Finding | Status | What to do | Owner |
|---|---|---|---|---|
| 1 | Core positioning absent from public pages | Open: rule set in `POSITIONING.md`; copy not yet rewritten | Rewrite the Training home headline and Architecture Academy hero to the owner's line, show the vibe-coder-to-engineer route and the artefact each level produces | platform (home, shared templates), architecture chat (academy copy) |
| 2 | Process-led, benefit-light | Open | Move method and citations below the outcomes; lead each level page with "you will be able to" and the artefact; add the evidence register | each academy chat |
| 3 | Niche not empty; depth is the claim, "best" is unprovable today | Confirmed by competitor read (`COMPETITIVE-ANALYSIS.md` sections 1 and 5) | Claim contents and checking, not superiority, until outcome data exists | all |
| 4 | Status language leaks | **Now measurable.** `npm run launch-gate` lists 20 pages and about 250 places (`LAUNCH-BLOCKERS.md`): AI for Business (6 course pages plus the academy), Architecture Level 6 and Lead Architect, five Cyber level pages, the Cyber roadmap and exam-mapping pages | Write the missing lessons or remove the pages; do not reword | cyber, AI for Business and architecture chats |
| 5 | Cyber home shows one course as "Level 2" while the academy has six levels | Resolved by owner decision 2026-11-30: six levels, each a full course | Build Levels 1 and 3 to 6 as courses; they then count for Master standing | cyber chat |
| 6 | AI for Business pages exist for courses not yet written | Resolved by owner decision 2026-11-30: the six courses are built; nothing is hidden meanwhile | Write the courses; `LAUNCH-BLOCKERS.md` tracks it | AI for Business chat |
| 7 | No pricing page, bundle or subscription | Deferred by design | Built with accounts and server-held keys; price hypotheses in `COMPETITIVE-ANALYSIS.md` section 10 | platform, after accounts |
| 8 | Visuals generic, nothing shows the product | Open | Add real screenshots of the lab editor, health check and a finished artefact; a progression picture on each academy page; fewer navigation pills (Cyber wraps to two rows); a human or proof element once real | platform (shared templates) |

### New findings from the competitive work (cp54)

9. **No guidance on which course to take.** Fixed in cp54: `/training/start/` asks two questions, recommends a route, and lists courses to skip and to leave for later, quoting each course's own outcomes and prerequisites. Linked from the Training home academies block. Still to do: link it from each academy crumb nav and test-out per level.
10. **The player has no persistent next-step cue, graduated hints, reset, daily-forgiveness streak or skill map.** Present today: resume position, one hint string per health check, a streak on the arc42 board, spaced recall. See gaps G1 to G7 in `COMPETITIVE-ANALYSIS.md` section 7. These belong in the shared engine, built once.
11. **The assessed tier is under-sold.** It is the one thing the competitors' certifications resemble (marked practical, named grader) and it is not on any course page as the headline.
12. **No proof elements.** No evidence register on public pages, no learner dossier, no service promise, no employer verification link. Section 6 of `POSITIONING.md` lists what can be made true and shown.
13. **`catalog.json` academy copy is stale and uses progress language.** The Architecture lead says "Three courses are live today" while five levels are open (1 to 5); the AI for Business lead says "Six courses in development" and "Each page shows what is planned and what is open". It is shared-file wording and feeds the home page and academy cards: rewrite it in the catalogue, then run `npm run training`.

## 6. Method for the next audit

`npm run training && node tools/check-finished.mjs --write` rebuilds the page list and blockers. Page word counts in section 3 come from the generated HTML with scripts and styles removed. Re-run after any content change and update the table in section 5.

## 7. Academy overview pages: audit (2026-11-30, Architecture Academy page and Level 4 page read in full)

What works: the six-level table is clear, lesson counts and prices are visible, "each level ends in an artefact you can inspect" is the right idea, the Level pages list modules with their evidence, and the standards and independence text is honest.

What does not yet work for a premium, benefit-led academy:
1. **The hero describes the product, not the result.** "Original teaching, a lab at every step, and a published policy for independent credentials" says how, not what you become. It should carry the owner's line and the vibe-coder-to-engineer promise.
2. **Everyone is sent to Level 1.** The only primary button is "Start with Level 1", which contradicts the route guidance (Find your path) and wastes an experienced reader's time. Offer three entries by situation plus Find your path.
3. **Progression is a list, not a picture.** Nothing shows Practitioner at three levels, Master at six, or what each certificate is worth. There is no stair, no ribbon.
4. **The page does not know the learner.** A returning learner sees the same page as a stranger. A ribbon reading "You hold 2 of 6; next is Level 3" can be built now from the pathway data and the browser's saved certificates.
5. **The numbers block ("Counted from the course files") is internal proof, high on the page.** Move it below outcomes; lead with what the learner leaves with.
6. **No artefact is shown.** The strongest proof is a real finished artefact (a decision record, a quality scenario set, an agent design) shown as an image or an open sample.
7. **Level pages use course vocabulary.** "External mapping: Related published material, as references and optional pathways only" and "Capstone evidence" are insider terms. Say "How this lines up with the iSAQB curriculum" and "What you produce".
8. **No total.** Five levels at US$129 to 299 and Level 6 at US$399 are shown one by one; no academy total, no bundle, no subscription (held for accounts).
9. **No "skip" guidance on the level page itself** ("You can skip this level if you can already...") and no time view. Reuse the outcomes the Find your path page quotes.
10. **No cross-academy link in the story.** Level 4 says the security side is taught in the cyber academy, which is the strongest differentiator we have and it is in a footnote.
11. **Same template problems will repeat in the cyber, AI for Business and new AI Governance academies**, which is why the fix belongs in the shared template and not page by page.

Proposed academy page v2 order: promise and proof strip; progression picture with the learner's own position; three entries by situation plus Find your path; level cards (outcome verb, artefact, who can skip, price); how it is checked; sample lesson and sample artefact; evidence register; the numbers; standards and independence. Owner of the template: platform chat; copy by each academy chat.
