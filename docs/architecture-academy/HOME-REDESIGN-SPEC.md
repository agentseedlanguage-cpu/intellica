---
name: home-redesign-spec
description: Audit of the /training home page and academy pages (2026-12-04) and a build-ready redesign spec with finished copy, structure, visual direction and acceptance tests
---
# Training home redesign: audit and spec (arch lane, cp75, 2026-12-05)

Evidence: the generated pages (`/training/`, the Software Architecture Academy overview, a level page) were opened in a real browser at 1280 px and 390 px wide on 2026-12-04 (read); the pedagogy and certification statements were read from the page text (read). Not read: the live site, analytics (none exist), competitor pages beyond public descriptions (inference where marked).

## 1. Findings

| # | Finding | Evidence | Effect |
|---|---|---|---|
| 1 | The home page is documentation, not a sales page: nine numbered sections, about 9,000 px on desktop, 17,000 px on a phone. Process, pedagogy and research sit in the middle, before any proof. | Page height measured | Buyers leave before the proof |
| 2 | The strongest differentiator, a runnable simulator, appears only as a text pill on one academy page. No screenshot of a lab, receipt or certificate anywhere. | Page text | The product is invisible |
| 3 | The hero headline is about architecture; four academies are offered. | Hero text | Cyber, governance and business visitors do not see themselves |
| 4 | The four academy cards are identical: same border, eyebrow, button. Taglines state structure ("Six levels…") not benefit. Level names mix nouns and single verbs. AI for Business has no levels. All six levels are shown as links whether built or not. | Screenshot | No scent of difference; promises beyond what exists |
| 5 | The course grid heading says "Architecture and cyber security courses" and leaves out AI Governance and AI for Business. | Page text | Two academies are missing from the buying path |
| 6 | Pricing has no visible logic: Architecture L1 US$149, L2 US$129, L3 US$199, Cyber L2 US$399, Cyber L3 US$299. Everything is in US$ though the owner and workshop work in TT$. Payment is bank deposit with receipt upload. | Page text, cp72 | Price anxiety; friction at the moment of purchase |
| 7 | Scope disclaimers repeat five or more times ("self-reported", "unproctored", "not accredited", "our claims stay within what we can show"). | Page text | Reads as legal defence, drowns the positive claim |
| 8 | The external-exam promise (Level 3 practitioner, Level 6 master) is absent from the home page. | Page text | The second standing objective is not sold |
| 9 | No people: no founder, no instructor, no learner voice, no workshop photograph. | Page text | Trust rests on prose alone |
| 10 | Academy navigation uses internal vocabulary (Curriculum mapping, Standards and sources, Certification policy) in eight pills; the ninth wraps alone. | Screenshot | Tabs describe the repository, not the learner's questions |
| 11 | Unexplained terms: arc42, artefact, health check, Range lab, iSAQB. Mixed spelling conventions. | Page text | Jargon for non-architects |
| 12 | Visual: every block is a bordered dark card; amber is used for buttons, eyebrows, borders and links; no imagery; narrow hero column with an empty right half on desktop; body text is muted grey on navy (contrast not measured: measure before launch). | Screenshot | Flat hierarchy |
| 13 | Mobile: each academy card stacks six full-width level rows before the next academy begins. | 390 px screenshot | Long scroll before any choice |

What works and must be kept: the headline "Vibe coding gets you a demo. Architecture gets you a system."; the plain, dated, source-cited tone; "Training that ends with work you can show"; the Level 3 page structure (who it is for, before you start, capstone evidence, how it is assessed); the consistent dark and amber identity.

## 2. Structure (five sections, about 3,500 px on desktop)

1. **Hero** with two actions and the four doors.
2. **Academies**: four distinct cards.
3. **Try it now**: the Range lab, with a screenshot and a one-line promise.
4. **Proof**: certificate and receipt, founder note, workshops.
5. **Price and questions**: one ladder, TT$ shown, FAQ of six.
Process, pedagogy and research move to `/training/how-it-works/` (existing text, lightly edited). The footer keeps teams and workshops.

## 3. Finished copy

### Hero
- Eyebrow: INTELLICA TRAINING
- Headline: **Learn by doing the work. Pass the exams that matter.**
- Sub: Hands-on academies in software architecture, cyber security, AI governance and AI for business. Every course ends with work you can show and a certificate anyone can verify.
- Primary action: **Try a lab free** (to the Range labs page; no sign-up).
- Secondary action: **Find my route** (the two-question route finder).
- Under the buttons, one line: Free preview lessons in every course. Seven-day refund.

### The four doors (cards)
Each card: accent colour, outcome line, who it is for, status badge, price from, two actions (Explore, Preview free lessons). Levels are collapsed under "See the levels" (accordion; one line per level; unbuilt levels show **Opening soon** and are not links).

| Academy | Outcome line | For | Accent | Status badge (set from the catalogue) |
|---|---|---|---|---|
| Software Architecture | Design systems that last, and defend the decisions. | Engineers, tech leads, aspiring architects | Amber | N of 6 levels open |
| Cyber Security for the AI Age | Secure the AI agents your organisation is about to run. | Security engineers, architects, developers | Teal | N of 6 levels open |
| AI Governance | Run AI under rules you can show an auditor. | Risk, compliance, product, legal, leaders | Violet | 1 of 6 levels open |
| AI for Business | Put AI agents to work in your team this month. | Managers, founders, operations, marketing | Green | 6 courses open |

Level names (one convention: noun phrase naming the skill). Proposed: Architecture L1 Foundations, L2 Documenting with arc42, L3 Quality and decisions, L4 Agentic architecture, L5 Governance and evolution, L6 Lead architect. Cyber L1 Understanding agent risk, L2 Application security, L3 Security architecture, L4 Detection and response, L5 Assurance, L6 Governance. (Keep the existing course titles on course pages; use these on cards.)

### Try it now
- Heading: **Make the decision. See it break.**
- Body: Range labs are simulators for the choices real architects make. Size the system, face a surge you cannot argue with, then a failure you did not plan for. Your result comes with a receipt anyone can re-run.
- Visual: screenshot of the agent desk results table with its pass/fail column and the receipt line.
- Action: **Open a lab**.

### Proof
- **A certificate people can check.** A credential ID and a public page that confirms it. Share to LinkedIn or save as PDF. (Image: the certificate.)
- **Receipts, not claims.** Your lab results are fingerprinted so a reviewer can re-run them and get the same numbers.
- **Built by a practitioner.** One paragraph from the founder (owner to write or approve; a real photograph; the Vibe Coding workshops at UWI St. Augustine named only if the owner confirms the wording).
- **Prepare for the exams that matter.** Strip of five lines taken from the academy page: iSAQB CPSA-F (Level 1), written design assignments (Levels 2 and 3), iSAQB CPSA-A AGENTA and IMPROVE (Levels 4 and 5), Open CA and experience-based routes (Level 6). Sentence once: independent self-study; exams are booked separately.
- No testimonials until real ones exist. When they do: a name, a role, one sentence, permission recorded.

### Price and questions
- Heading: **One payment. Yours to keep.**
- Body: Lifetime access to your edition and its updates, free preview lessons, and a seven-day refund. Prices shown in US$ and TT$.
- Ladder: see section 5.
- FAQ (six): Can I try before I pay? How long does a course take? What do I need to know first? What does the certificate mean? (one box, the only place the scope sentence appears: *It records that you met the published course rules, based on progress reported by your browser. It is self-reported and not an accredited qualification.*) How do I pay? Can my team take it?

### One scope sentence (replaces the five repeats)
"Certificates record completion against published rules. They are self-reported and not an accredited qualification." Shown once on the home page, once on each course page.

### Glossary line (footer of the how-it-works page)
arc42 (a free template for documenting architecture), artefact (a document or design you produce), health check (an automatic completeness check in your browser), Range lab (a simulator), iSAQB (the International Software Architecture Qualification Board).

## 4. Visual direction
- Keep dark navy and amber as the base; give each academy an accent (amber, teal, violet, green) used on its card border, eyebrow and badge only. Amber stays the single action colour.
- Hero: two columns on desktop. Left copy and buttons; right a real lab screenshot (results table with green and red verdicts) in a browser frame. No stock imagery.
- Cards: outcome line larger than the title's subtitle; level list collapsed; one primary button.
- Body text: raise muted text to meet 4.5:1 on the card background (measure with the contrast check in `tools/`, add one if missing).
- Section rhythm: alternate plain and tinted bands; one idea per band; at most three cards in a row.
- Motion: none beyond focus states; respect reduced motion.
- Mobile: hero image below the buttons; academy cards as a horizontal snap list or an accordion; sticky bottom bar with **Try a lab free**; page under 6,000 px.
- Academy pages: tabs become five (Overview, Levels, Exams, Range labs, About the programme (mapping, sources, certification policy)). Every level page gets a screenshot of its lab or work product next to the "Open the course" button.

## 5. Price and payment (researched 2026-12-05; decisions for the owner, with my defaults)

### What the market charges (read, 2026-12-05)
- Hack The Box Academy, from 12 October 2026 (HTB's own announcement of 3 September 2026): Student US$10 a month; Silver US$30 a month or US$550 a year (includes two exam vouchers); Gold US$95 a month or US$1,400 a year; Platinum US$125 a month. All renew; none is a one-off purchase.
- iSAQB CPSA-F Foundation exam: US$151.21 for the exam alone (ISQI page), 42 questions, 75 minutes, 60% to pass. Accredited training providers charge separately for courses (not read; do not quote a figure).
- Inference: our courses are one-off and lifetime, so they compete with a year of a subscription, not a month. A visitor compares a level with one exam fee (about US$150) and a six-level pass with one year of a subscription (US$550 to US$1,400).

### What is wrong today
Architecture L1 US$149, L2 US$129, L3 US$199; Cyber L2 US$399, L3 US$299. A later level costs less than an earlier one, and the same level costs different amounts across academies. Visitors read that as arbitrary.

### Recommended ladder (every academy, same rule: each level costs more than the last)
| Level | US$ | About TT$ (at 7.0) | Anchor |
|---|---|---|---|
| 1 | 149 | 1,043 | about one Foundation exam fee |
| 2 | 199 | 1,393 | |
| 3 | 249 | 1,743 | |
| 4 | 299 | 2,093 | |
| 5 | 299 | 2,093 | |
| 6 | 399 | 2,793 | Master: exam-evidence route |
| **Academy pass, all six, lifetime** | **999** | **6,993** | list sum is 1,594; the pass is 37% below it and below one year of HTB Gold |

Why this shape: it fixes the Level 2 anomaly; it uses the exam fee as a price anchor for the first level; the pass gives a reason to commit to a path (the system's whole promise is the path); and it stays below the yearly price of the leading hands-on subscription while being owned for life.

Cheaper alternative if conversion matters more than revenue: L1 99, L2 149, L3 199, L4 249, L5 249, L6 349, pass 799.
Keep-current alternative: leave existing prices and add TT$ only; accept the oddity.

### Payment
Bank deposit with receipt upload stays as the fallback. Card or local payment is the single biggest conversion lever for visitors outside Trinidad and Tobago: decide a provider (none assumed here). Show US$ and TT$ at a published rate.

### Early-bird
The workshop card drops "the early-bird price has ended" and shows the current price and date only.

Ownership: the systems (platform) chat owns the home page and every academy overview page; this section is input for that chat and for the owner's decision. Arch's own academy pages are not blocked by it.

## 6. Acceptance tests (platform builds; arch reviews)
1. `/training/` is under 4,000 px at 1280 px and under 6,000 px at 390 px, measured by a browser test.
2. Every academy appears in the cards and in the course grid; the grid heading names none of them.
3. No level is a link unless its course page exists (checked against the catalogue); unbuilt levels say Opening soon.
4. The scope sentence appears once on the page.
5. "Try a lab free" opens a working lab without sign-up (browser test).
6. All prices show US$ and TT$; the ladder is monotonic within an academy (test).
7. Contrast of body text at least 4.5:1 on each card background (test).
8. No horizontal scroll at 390 px; keyboard focus visible; content security policy unchanged.
9. No testimonial text unless the catalogue holds one with a permission flag.

## 7. Build notes
- Ownership: `tools/build-training.mjs` and the shell are platform's; REQ-0005 asks platform to build this spec (or authorise arch). Cards read from `catalog.json` (academy status, price, outcome line, accent): add those fields by patch.
- Order of work: (1) hero and cards; (2) how-it-works page (move text); (3) proof band and screenshots; (4) price ladder and TT$; (5) academy tabs.
- Screenshots are taken from the real labs by a script, so they cannot go stale.

## 8. Competitor note (inference, from public descriptions; not re-read today)
Hack The Box wins on product-first pages, job-role paths, live progress and community. We cannot match scale. We can win on: a free runnable lab on the front page, receipts anyone can verify, and the exam path. The hero is built around those three.
