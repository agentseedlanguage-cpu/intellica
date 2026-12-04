# Competitive analysis: Pluralsight, TryHackMe, Hack The Box (and HackerDNA)

Written 2026-11-29 for the owner and every chat. Companion files: `POSITIONING.md` (what we say), `research/RESEARCH-LEDGER.md` sections 11 to 16 (sources), `CONTENT-AUDIT.md` (our own pages), `LAUNCH-BLOCKERS.md` (what still reads as unfinished).

Evidence labels: **read** = a primary page or help article was read; **vendor** = a competitor's or reseller's own blog or marketing; **report** = the owner's competitive-intelligence report of 2026-11-29 (HackerDNA, TryHackMe, HTB help articles, a 2026 review of 172 studies); **inference** = my reading, not a fact about them. Prices change and show per region; recheck before quoting any of them publicly.

## 1. The verdict in five lines

1. None of the three competes on what we sell. Pluralsight sells breadth of video courses to employers. TryHackMe and Hack The Box sell offensive-security practice on live virtual machines. None of them teaches software architecture, spec-driven engineering, or the design and assurance of AI-agent systems as a graded programme. (Inference from their catalogues and pages read; I found no such programme. Absence in search is not proof.)
2. They beat us today in four places: a first win in minutes, a persistent "what next" cue, graduated help when stuck, and proctored practical certifications with brand recognition. Those are design problems, not budget problems, and most can be built on our stack.
3. We do not copy their cloud virtual-machine labs. Our labs produce artefacts (an architecture document, a decision record, a threat model, an assurance pack) that a person can mark and a named assessor can defend-test. That is a different product and the right one for a Rolls-Royce position.
4. Their prices are consumer-subscription prices (Pluralsight US$29 a month, TryHackMe about US$14 to 17, Hack The Box VIP+ about US$25, HackerDNA about US$15). We cannot win a price fight with them and we should not enter one. We win on route, depth, currency, verifiable assessment and personal service.
5. The honest weak point is proof. Every strong competitor claim ("job-ready", "trusted by 800+ organisations") rests on scale or recognised exams. We have neither yet. The moat plan below therefore leans on things a solo founder can make true and show: a published evidence register per course, a verifiable assessed credential, a portfolio the learner owns, and a route that tells people what not to take.

## 2. What each competitor is, and what they charge

| | Pluralsight | TryHackMe | Hack The Box | HackerDNA (reference) |
|---|---|---|---|---|
| Core product | Video courses, paths, Skill IQ and Role IQ assessments, labs and sandboxes, Iris AI assistant, team analytics and LMS integrations (read, vendor feature posts) | Rooms and paths with a browser AttackBox, labs, streaks, leagues, badges, certifications (read pricing page; report) | Academy (structured modules with hints and solutions) plus Labs (black-box machines), Pwnbox, practical certifications, enterprise (report; read help articles) | Labs, ATTACK Terminal, lab-aware AI Hacking Coach, Skill Mastery, Daily Hack, XP and ranks (report) |
| Individual price | Complete/AI+/Cloud+/Data+/Security+ US$29 a month or US$299 a year; Core Tech US$45 to 49 a month or US$449 a year (read, ledger 14) | Premium EUR 16.99 a month or EUR 10.50 on annual billing; MAX EUR 29.11 a month or EUR 17.99 annual (read) | VIP+ about US$25 a month or US$223 a year; Academy Silver US$490 a year; Gold US$1,260 a year (vendor blogs, not read on HTB's own page) | Pro EUR 14.99 a month (EUR 8.99 annual); Max EUR 35 (EUR 21 annual) (report) |
| Credentials | Skill IQ scores, course completion | Certificate per path; SAL1 certification: two parts (multiple choice plus a SOC-simulator practical graded on reports), 24-hour window, listed EUR 301 on one line and "from US$349" on another (read), one free retake, Credly badge | CPTS, CWES, CWEE, CAPE, CDSA, CJCA, CWPE, CDEP, COAE: 5 to 10 day isolated-lab exams, 70 of 100 points, an English report is graded, one retake after a report, annual Academy subscription includes a voucher (read help article) | Certificates for courses (report; detail not read) |
| Scale and money | Large enterprise vendor | Bootstrapped, over US$30M ARR and 7M users (vendor/press) | Raised US$69.5M in total (press) | Smaller; member counts are marketing claims |
| Learner promise | Be skilled on the job, teams measurable | Learn by doing in minutes, no setup | Real-world offensive skills, recognised practical exams | Learn, hack, climb; help that reads your terminal |

Cohort-style premium course evidence: one platform dataset (Ruzuku, through August 2026) shows scheduled cohort courses finishing at 53.4 per cent against 41.9 per cent for open self-paced courses, platform median course price US$150, observational and self-selected (read, ledger 16). Treat it as a hint that live cadence helps completion, not as proof.

## 3. Feature matrix and our position

Legend for "Us today": **have** exists in the repo, **partial** exists in a weaker form, **gap** not present, **n/a by design** deliberately not built. Rows are the features learners and buyers actually compare.

| Capability | Who has it | Us today | Decision |
|---|---|---|---|
| First win inside ten minutes | THM, HackerDNA ("first flag"), HTB intro module | partial: free preview lessons; the new Find your path page names a start | Build a "first win" per course: lesson one ends with one scored artefact step (G1) |
| Persistent "next step" cue | THM split-screen task list, HTB Resume, HackerDNA mission | partial: "Continue where you left off" on the course home | Next-step panel inside every lesson and lab (G2) |
| Hint, reveal and solution as separate levels | HTB Academy (hint, reveal, solutions toggle); HackerDNA (coach levels) | partial: one hint string per health check; model solution after marking | Authored four-step ladder per lab step, shown by level (G3) |
| Lab-aware AI coach | HackerDNA; Pluralsight Iris (video context) | gap | Coach that reads the learner's own draft against the rubric, never holds the model answer (G6) |
| Browser attack workstation on cloud VMs | THM AttackBox, HTB Pwnbox, HackerDNA terminal | n/a by design | Our labs are browser artefact labs and a local lab kit; no VM fleet (section 6) |
| Environment readiness, reconnect, safe reset | all three | partial: health checks; no reset | "Reset this step to the template" with undo and a plain statement of what is saved (G4) |
| Save and resume clarity | HTB dashboard, THM | partial: progress in this browser only | State the rule in the player until accounts; accounts sync it (ACCOUNTS plan) |
| Streaks with forgiveness | THM (3 questions a day; midnight local); HackerDNA (freeze per 7 days) | partial: streak in the arc42 points board | One learning-day rule in UTC plus a stored timezone, one freeze per 7 days, all courses (G5) |
| Daily micro-challenge | HackerDNA Daily Hack | partial: spaced recall questions | Daily five from your own weak questions; no points for volume (G5) |
| Skill map by topic, not by course | HackerDNA Skill Mastery; Pluralsight Skill IQ | gap | Tag every question and lab criterion to a skill; show Introduced, Practised, Demonstrated, Assessed (G7) |
| Proctored or marked practical certification | HTB (report graded), THM SAL1 (graded reports), Pluralsight none | partial: owner-marked "assessed" tier with a named assessor and live defence, signed Open Badges 3.0 | Make Assessed the headline credential, with capped monthly seats (M3) |
| Public rank, leagues | THM leagues, HackerDNA ranks, HTB ranking | partial: points board for arc42; Hall of Achievement | Private personal bests by default; optional leagues, never the only measure (report section 8) |
| Team and enterprise features | Pluralsight analytics and LMS connectors; THM and HTB business tiers | gap | After accounts: team seat page, completion export, verified-credential roster (G8) |
| Guidance on what to take | none found (inference) | have, new: Find your path | Extend with test-out (M1) |
| Verifiable credential | THM Credly badge | have: Open Badges 3.0, did:web, verify page | Keep; add employer verification link and print-ready dossier (M2) |
| Currency of content shown to the learner | none found (inference) | partial: cyber review dates and claims register | Show last-reviewed date, sources and changelog on every lesson (M4) |

## 4. What they do better, and what to take from it

Mechanics worth taking, in order of value for us. Each is stated as a design rule for the course-engine chats.

1. **One obvious next action.** THM, HackerDNA and HTB all keep the learner out of the question "what do I do now?". Rule: every lesson and lab screen shows the current step, what success looks like, and one primary button. (report, sections 6.2 and 8)
2. **Help in graduated steps.** HTB separates a contextual hint, an optional reveal and a step-by-step solution the learner switches on. HackerDNA's coach nudges toward method without holding the flag. Rule: ladder of orient, concept, method, scaffold, interpret, solution, with the level named on screen and each use recorded for the learner's own review. (report, sections 2.3, 4.3)
3. **Anti-spoiler architecture.** The coach must not hold the answer key; a separate checker validates. For us the "checker" is the rubric and the health check, which already exist as separate code. (report, section 2.3)
4. **Forgiving streaks that are auditable.** Store UTC, store a chosen timezone, define the learning day once, explain it in the UI. THM's help article documents VPN and timezone resets as a source of complaints. (report, section 3.3)
5. **Separate "saved progress" from "temporary environment".** Never imply a lab environment is saved when only progress is. Our labs are artefacts the learner owns, which makes this easy to get right. (report, section 6.3)
6. **Mission-based first session, not a tour.** Welcome, one starting route, one first mission, one recognised success, one next step. Find your path is the first half of this. (report, section 6.1)
7. **Rewards for answered questions, not for clicking Complete.** HTB returns part of the Cube price as questions are answered. Rule: points and mastery come from checked answers and marked criteria only. (report, section 4.4)
8. **Debrief after the attempt.** A short "what you did, what evidence mattered, what you missed" at the end of each lab. (report, sections 9.8, 9.6)

Research support: a 2026 systematic review of 172 studies found gamification helps when progression, feedback and repeated practice line up, and not when points and badges stand alone (report, Matus et al., Applied Sciences 16(12), 6100). That is the permission to keep our gamification small.

## 5. Where they are weak, which is our opening

Each line is an inference from what I read; none is a claim about a competitor's quality that we should publish.

- **Pluralsight** is video-first and broad. Its spec-driven path is two courses and three hours with no labs (ledger 14). Breadth is its moat; depth in one discipline is not. Its AI assistant answers questions during a video; it does not mark a learner's own artefact against a rubric (inference).
- **TryHackMe** is built for beginners and volume: rooms, streaks, leagues. Its certifications are strong but offensive and SOC-analyst shaped. Nothing about designing or governing AI systems (inference).
- **Hack The Box** has the strongest practical exams and a real ladder, aimed at penetration testers and defenders. It does not teach architecture; AI security appears as a specialist path (ledger 15; owner's report). Its price rises steeply for the Academy tiers (US$490 to 1,260 a year, vendor figures).
- **All three** present a catalogue and let the learner choose. None was found that tells a learner which courses to skip or leave for later. All three sell access; none was found selling a defended, named-assessor credential for design work.
- **All three** market scale, content volume or recognition. None can credibly claim to be the course that "cuts through the noise" for a vibe coder becoming an engineer. That is our sentence (see `POSITIONING.md`).

## 6. What we deliberately do not build

- **A cloud virtual-machine lab fleet.** It needs orchestration, isolation, capacity and a support desk. On a free-tier stack with one founder it would fail on the first busy day, and it would turn a quality brand into an uptime brand. Our cyber labs stay browser-based and local-kit based, and the lab guidance rules above apply to them. Revisit only if the owner funds infrastructure and the security course needs live targets (hosted vulnerable AI apps are the likeliest case).
- **Public rank as the main reward.** It discourages beginners (report, section 8, priority 9). Ranks stay optional.
- **Marketing claims we cannot prove.** No "industry recognised", "job guaranteed" or "real-world equivalent". The report's section 11.3 is our rule too.
- **A price match.** We do not discount toward US$15 subscriptions.

## 7. Gap list (what to fix), with owners

P0 means a buyer will notice it within one session. "Engine" means the shared course player, built in one place and copied to every course by `npm run sync`; the platform chat owns it.

| ID | Gap | Priority | Owner | Built in cp54? |
|---|---|---|---|---|
| G0 | No guidance on which course to take | P0 | platform | Yes: `/training/start/` |
| G1 | First win in ten minutes for each course | P0 | each academy chat (content), platform (engine) | No: design in section 9 |
| G2 | Persistent next-step panel in lessons and labs | P0 | platform (engine) | No |
| G3 | Four-level hint ladder per lab step, with level shown | P0 | academy chats write hints; platform builds the ladder | No |
| G4 | Safe reset to template with undo; a plain "what is saved" line | P1 | platform (engine) | No |
| G5 | One learning-day rule, one freeze per seven days, daily five recall | P1 | platform (board) | No |
| G6 | Rubric-grounded AI feedback on the learner's draft, labelled as AI, answer key never in context | P1 | platform, after accounts and a usage cap | No |
| G7 | Skill map from tagged questions and rubric criteria | P2 | platform, all academies tag | No |
| G8 | Team page, completion export, credential roster | P2 | platform, after accounts | No |
| G9 | Launch gate for unfinished wording | P0 | platform | Yes: `npm run launch-gate` |

## 8. New moat ideas, ranked by value for effort

These are my proposals. None is validated with learners.

**M1. Route, then test-out.** Find your path is built. Next: let a learner skip a level by passing its placement check, with the certificate for later levels recording "tested out of Level 1". Saves the learner time, which is the owner's stated value, and nobody else sells skipping. The cyber academy already has a 48-question placement check to reuse. Risk: test-out must be assessed, not self-marked, or it cheapens the credential.

**M2. The Dossier: one portfolio across six levels.** Every level already ends in an artefact. Join them into one printable, verifiable portfolio per learner (an architecture document set, decision records, quality scenarios, an agent design, a governance pack). Competitor badges prove time spent; a dossier proves work done. It also feeds the transcript and Hall. The cyber academy already plans an "Agentic Enterprise Dossier".

**M3. Assessed as the headline, with capped seats.** The assessed tier exists (named assessor, score, live defence, signed credential). Position it as the thing a hiring manager can rely on, sell a limited number of defence slots a month, and price it like a professional exam. Comparable price evidence: TryHackMe SAL1 listed at EUR 301 (read); Hack The Box includes a voucher in an annual subscription (read); neither price is a measure of our value. Scarcity is honest because the owner marks each one. Hypothesis to test: US$299 to 499 per assessed level.

**M4. Living curriculum.** Every lesson page shows its last-reviewed date, its sources, and a changelog; the cyber chat already keeps a claims register and review dates. After accounts, email a learner "what changed since you finished" for the courses they hold. This is the clearest answer to "AI courses go stale in six months", and it costs us only discipline.

**M5. The claims register, public.** Publish, per course, the dozen or so factual claims it makes and the source and date for each. Trust is the scarce good in AI training. Competitors publish outcomes marketing; we publish evidence.

**M6. Bring your own project.** For the vibe-coder promise: the lab takes the learner's own AI-built project (a README, a spec, an architecture sketch pasted into the editor, nothing uploaded) and runs the rubric and health checks on it. The course teaches on the learner's real system, which is the strongest possible relevance claim. Assessed tier can review it live.

**M7. Cross-academy standing.** No competitor spans design and security of AI systems. Add a combined pathway: Architecture Level 4 plus Cyber Level 2 earns a named cross-academy standing, shown on the transcript and Hall. Cheap (the pathway rules exist), and it gives a reason to buy two academies.

**M8. Concierge, in writing.** Declined by the owner on 2026-11-30 (no written service promise). Replaced by the Desk in `DIFFERENTIATION.md`, which shows measured reply times rather than promising them.

**M9. Cohort weeks as an add-on.** Optional fixed-start weeks with a peer review round and a live debrief, on top of the self-paced course. The dataset above hints at higher completion with cadence. Only after accounts and only if the owner wants the time commitment.

**M10. Employer verification page.** One link per learner that shows the verified credentials, the dossier summary and the assessed marks. Builds on the signed credential and verify pages already built.

## 9. Design notes for the buildable gaps

**G1 first win.** Lesson one of every course ends with one short artefact step the learner can finish inside ten minutes and see marked (health check passes, one criterion scored). The success screen names the skill shown and offers one next step. Free lessons already exist; this tunes them.

**G2 next-step panel.** A compact strip above the lesson and lab: step name, what success looks like, the primary button, "I'm stuck" (opens the hint ladder), and a one-line save status ("Saved in this browser; accounts will sync it" becomes finished-state wording once accounts exist). It changes with state and never shows finished steps.

**G3 hint ladder.** Levels: 1 orient, 2 concept, 3 method, 4 scaffold (partly filled), 5 interpret your draft, 6 model solution. Authors write levels 1 to 4 per lab step in the lesson source; level 5 comes from the health check text; level 6 is the existing model solution. Record which levels were opened and show it back in the end-of-lab debrief. Hints are shown on request; the player never opens one on its own, and a "nudge" after three failed checks is only an offer.

**G4 reset and save.** "Reset this step to the template" keeps one undo in memory. The player states plainly what is saved (the learner's text and marks in this browser) and what is not.

**G5 streaks.** One rule: a learning day in the learner's chosen timezone, qualified by answering three checked questions or marking one lab criterion. A freeze is earned per seven streak days and used automatically. The board already has `streakOf`; it needs a UTC base and a timezone field.

**G6 draft feedback.** Workers AI is already bound for receipt reading. A feedback call receives the learner's draft, the rubric and the lesson objective, never the model answer. It must label output as AI, state what it observed in the draft versus what it infers, and ask a question when the draft is too thin. Usage is capped per learner per day. Needs accounts to meter honestly.

**G7 skill map.** Add a `skills` tag to each question and rubric criterion in lesson source; the map shows introduced, practised, demonstrated, assessed. "Assessed" only from an owner-marked tier.

## 10. Pricing posture (a hypothesis, not a decision)

- Individual consumer subscriptions in this market sit between about US$15 and US$50 a month; enterprise and exam products sit well above. A premium brand is positioned by what surrounds the price: assessment, route, service, currency.
- Working hypothesis from the earlier viability round: per academy about US$39 a month or US$349 a year, all academies about US$69 a month or US$599 a year; assessed credentials priced separately. That is about 1.3 to 2.5 times the competitor monthly price points above, and it requires the proof stack in section 8 to be real before launch.
- Pricing cannot launch until accounts and server-held keys exist, because today's access code is a permanent decryption key.
- No public "plans" page yet: a page that sells something that cannot be bought would break the finished-product rule. The pricing page is built with the accounts upgrade.

## 11. Open questions (not verified)

- HTB certification prices and recognition; Hack The Box's own pricing page (blocked from fetching); Pluralsight Skill IQ and Role IQ details and current team pricing (blocked); TryHackMe's streak, league and badge rules beyond the help article quoted in the report.
- Any learner demand data for the architecture or AI-security niche, and any willingness-to-pay test at US$39 to 69 a month. The single most valuable next step is five conversations with people who match the vibe-coder persona.
- Whether a "relevant and effective by far" claim can be evidenced: it needs outcome data (completion, assessed pass rates, learner-reported results) that does not exist yet. Until then the site states what the course contains and how it is checked, not that it beats others.

## 12. Sources

Read: TryHackMe pricing page; TryHackMe SAL1 details page; Hack The Box Academy certifications help article; Pluralsight feature post (2026-new-features-integrations-ilt); Ruzuku course success index. Report: the owner's `competitive_product_intelligence_lab_guidance_report.md` (HackerDNA pages; TryHackMe and HTB help articles; Matus, Berrios and Isla 2026). Vendor: price figures for Hack The Box and Pluralsight individual plans as recorded in the ledger. Full list with dates and confidence: `research/RESEARCH-LEDGER.md` section 16.

## cp66 complete-system benchmark addendum


**Amended:** cp66, 2026-12-03. Community and hosted environments are part of the target.

Intellica designs to surpass leading platforms across every relevant capability. HTB is a key benchmark, not the only benchmark or ceiling. Compare with TryHackMe, OffSec, INE, SANS/NetWars, RangeForce and relevant LMS/LXP, credential, community and enterprise platforms.

| Dimension | Target |
|---|---|
| Catalogue | Broad, deep, continuously refreshed four-academy curriculum with expert quality gates. |
| Pathways | Competency-based, role-relevant and framework-mapped with traceability. |
| Labs | Katas through multi-day enterprise ranges. |
| Execution | Browser, local, hosted, multi-host and private enterprise. |
| Realism | Versioned environments, telemetry, identity/cloud/app systems and fidelity boundaries. |
| Assessment | Valid/reliable practical assessment, defended artefacts, calibration and appeals. |
| Credentials | Portable/verifiable with clear claim semantics and external scheme governance. |
| Skill reporting | Explainable competency maps, evidence dossiers and role gaps. |
| AI | Grounded tutoring, adaptive coaching, safe agent tooling and AI-specific labs. |
| Community | Forums, teams, guilds, mentors, events, seasons, competitions, authors and moderation. |
| Enterprise | SSO, SCIM, private cohorts, tenant isolation, ranges, integrations and workforce analytics. |
| Accessibility/global | WCAG 2.2 AA, localisation, low-bandwidth and inclusive alternatives. |
| Reliability/support | Measured SLOs, status, incident response and support. |
| Outcomes | Demonstrated retention, transfer, performance and workplace relevance. |

Vendor counts are not independent facts; absent public descriptions do not prove absence. Use dated source, plan/tier, region, hands-on verification, confidence and caveats. Superiority claims require reproducible comparison.
