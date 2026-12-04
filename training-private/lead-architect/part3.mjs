// Level 6, lessons 17-24: Risk, regulation and resilience (17-20) and Leading the practice (21-24).
// Read 2026-11-28/29: EU AI Act Omnibus timetable and Cyber Resilience Act dates (as in Level 5, lessons 14 and 15); ISO/IEC 21031:2024 (SCI) summary;
// iSAQB CPSA-A module list (ARCEVAL, IMPROVE, EAM); The Open Group learning paths; DORA 2025 report page; Cornell Agentic AI Architecture certificate page (2026-11-27).
// Not re-read in this edition: ATAM (SEI), NIS2 status, Data Act text, ISO/IEC 42010:2022. Cases marked "Illustrative" are invented.
export default [
{
  n: 17, title: 'Risk appetite and the risk portfolio',
  lead: 'Leaders decide how much risk to take. You will state the appetite in numbers, sort risks into one portfolio across systems, and show the board which risks to accept, reduce, transfer or avoid.',
  slides: [
    ['State the appetite', 'Say how much loss the organisation will tolerate.',
      'Without an appetite, every risk is argued from scratch.',
      'Appetite is a statement such as “we accept up to 4 hours of order outage a quarter, and no loss of card data”. Agree it with the executive team and write it in numbers. Level 5 gave you a risk register for one set of systems; here you join them.',
      'Write four appetite statements with numbers.',
      'Which risk has the board never been asked to accept or refuse?'],
    ['Join the registers', 'Combine system risks into one portfolio.',
      'The same cause often shows up in many registers.',
      'Merge the registers, group risks by cause (one provider, one team, one data store) and score each group. A single provider that sits under five systems is one large risk, not five small ones.',
      'Group ten risks by shared cause and score each group.',
      'Which single cause sits under the most systems?'],
    ['Choose a response', 'Accept, reduce, transfer or avoid, and say why.',
      'Every response has a cost and an owner.',
      'Accept inside the appetite. Reduce with a control and a date. Transfer through a contract or insurance, remembering that accountability stays with you. Avoid by not doing the activity. Show cost, owner and review date for each.',
      'Give each of five risks a response, cost, owner and review date.',
      'Which risk are you accepting only because reducing it is costly?'],
    ['Report to the board', 'Show the top risks and the trend.',
      'A board needs five risks, not five hundred.',
      'Show the top five against the appetite, the change since last quarter, and the decisions you need. Include AI risks: agent misuse and cascading failures (OWASP agentic list, read 2026-11-29) and over-reliance on tools. Admit what you do not know.',
      'Write the one-page risk report for the board.',
      'Which risk moved most since last quarter, and why?']
  ],
  guide: [
    'Appetite statements work best when they use numbers a business owner can feel: hours, money, records. Avoid colour-coded matrices as the only output; they hide the numbers the board needs.',
    'Check that risks have owners who can act. A risk owned by “the business” is owned by nobody. Name a person and a date for review, as the Level 5 register required.'
  ],
  case: 'Illustrative case. Doubles-to-Go merges three registers into 24 risks. Six share one cause: a single payment provider. The appetite says no more than 4 hours of ordering outage a quarter, and the provider’s history shows 6 hours (placeholder). The lead architect proposes reducing with a tested fallback provider (cost 10 engineer-weeks, owner CTO, review 2027-06-30) and accepting the rest. The board report shows five risks, the change from last quarter and one decision: fund the fallback.',
  lab: {
    title: 'Build the risk portfolio',
    intro: 'Join the risks of several systems into one portfolio and report it.',
    tasks: [
      'Write four appetite statements with numbers.',
      'List at least ten risks, group them by shared cause and score each group on likelihood and impact from 1 to 5.',
      'Give each of the top five risks a response (accept, reduce, transfer or avoid) with cost, owner and a review date.',
      'Write the one-page board report: top five against the appetite, change since last quarter and the decision you need.'
    ],
    evidence: 'Four appetite statements, grouped and scored risks, five responses with cost, owner and date, and a board report with a decision.',
    model: '**Appetite.** (1) At most 4 hours of ordering outage a quarter. (2) No loss of card data. (3) No agent may spend more than 500 a day without approval. (4) No single provider failure may stop payments for more than 1 day.\n**Groups.** Cause A, one payment provider: 6 risks, likelihood 3, impact 5, score 15. Cause B, no owner for notifications: 3 risks, 4 x 3 = 12. Cause C, one engineer holds payouts knowledge: 2 risks, 3 x 4 = 12. Cause D, agents with broad access: 3 risks, 2 x 5 = 10. Cause E, unsupported menu system: 2 risks, 4 x 2 = 8.\n**Responses.** A: reduce, fallback provider, 10 engineer-weeks, owner CTO, review 2027-06-30. B: reduce, name an owner, 0 cost, owner CTO, review 2027-02-15. C: reduce, pair a second engineer, 6 weeks, owner Finance Tech lead, review 2027-05-01. D: reduce, per-agent identity (lesson 15), owner platform lead, review 2027-04-01. E: accept until merge, owner vendor lead, review 2027-04-01.\n**Board report.** Top five are A to E. A exceeds appetite (6 hours against 4). Change: B closed on 2027-02-15. Decision needed: fund the fallback provider by 2027-01-15.'
  },
  rubric: [
    ['Appetite', 'None', 'Words without numbers', 'Four statements with numbers'],
    ['Portfolio', 'Separate lists', 'Merged without grouping', 'Grouped by cause and scored'],
    ['Responses', 'Not chosen', 'Without cost or owner', 'Cost, owner and review date for each'],
    ['Report', 'Long list', 'Top five without appetite', 'Top five against appetite with the decision needed']
  ],
  quiz: [
    ['What is a risk appetite statement?', ['A statement of how much loss the organisation will accept, preferably in numbers.', 'A list of the risks the organisation has decided to avoid.', 'A description of the controls the organisation will fund.', 'A rating of the most serious risks on the risk register.'], 0, 'Appetite sets the line that risks are judged against. A list of risks, controls and ratings do not give that line.'],
    ['Why group risks by cause across the portfolio?', ['Grouping makes the register shorter and easier to read.', 'One cause, such as a single provider, can sit under many systems and is one large risk.', 'Grouping lowers the cost of assessing each risk separately.', 'Grouping is what the risk standard asks for.'], 1, 'Seeing the shared cause shows the true size of the exposure. Tidiness, cost and standards are side effects.'],
    ['You transfer a risk to a supplier by contract. What stays with you?', ['Nothing, since the contract moves all responsibility.', 'The cost of the risk, but not the responsibility for it.', 'Accountability for the outcome.', 'Only the data held by the supplier.'], 2, 'A contract moves some of the loss, not the accountability to customers and regulators. The other options claim too much or too little.']
  ],
  sources: [
    'OWASP, Top 10 for Agentic Applications, 2025-12-09. Read 2026-11-29.',
    'Intellica Level 5, lesson 9, risk registers that get used, and lesson 15 on regulatory change.',
    'The Open Group, learning paths: specialist topic integrating risk and security. help.opengroup.org. Read 2026-11-29.'
  ]
},
{
  n: 18, title: 'Regulation as a design input across the portfolio',
  lead: 'Rules shape architecture, and several apply at once. You will build a regulatory map for the whole portfolio, tie each duty to a system and a date, and decide what to build once for all.',
  slides: [
    ['List the rules that apply', 'Start from your products, markets and data.',
      'Which rules apply depends on what you make, where, and for whom.',
      'The EU AI Act Omnibus entered into force on 2026-07-27, with high-risk obligations for Annex III systems from 2027-12-02 and for Annex I products from 2028-08-02. The Cyber Resilience Act reporting duties started on 2026-09-11, with full duties from 2027-12-11 (all as read for Level 5, 2026-11-28). Other rules, such as NIS2 and the Data Act, were not re-read in this edition; check their current status.',
      'List the rules that may apply to you, with the date you checked each.',
      'Which rule on your list did you check from the primary source?'],
    ['Map duties to systems', 'Show which system owes what and by when.',
      'A duty without a system and a date is a worry, not a plan.',
      'Build a table: rule, duty, system, owner, date, status. Join it to the portfolio of lesson 9. Mark duties you are unsure about and who will confirm them with legal advice. You are not the lawyer; you design so that the lawyer’s answer can be met.',
      'Map five duties to systems with owner and date.',
      'Which duty has no owning system?'],
    ['Build once for many', 'Find shared capabilities that meet several duties.',
      'Logging, records and reporting paths serve many rules at once.',
      'Reporting clocks, audit trails, asset inventories, human oversight records and data export appear under several rules. Build them as shared capabilities on the paved road (lesson 11) so each system does not reinvent them.',
      'List three shared capabilities that meet more than one duty.',
      'Which capability would meet three of your duties?'],
    ['Watch and respond to change', 'Keep the map alive.',
      'Dates moved in 2026 and will move again.',
      'Keep a watch list, a review each quarter, and an owner. When a date moves, update the map, the roadmap and the board report, using the rules of Level 5 lesson 15.',
      'Write the watch rule and the quarterly review.',
      'Who would tell you that a deadline moved?']
  ],
  guide: [
    'Regulation changes fast, and summaries age quickly. Cite the date you read each source and mark anything you did not read. A map built on old dates is worse than none because it looks certain.',
    'Do not give legal advice and do not claim compliance. Describe what the architecture supports, what evidence it produces, and what a legal adviser must confirm.'
  ],
  case: 'Illustrative case. Doubles-to-Go sells in the EU and operates an assistant that handles refunds. The lead architect builds a map of five duties: reporting of exploited vulnerabilities for a product with digital elements (clock from 2026-09-11), records of assistant decisions, a data export route, an asset inventory and a risk assessment for the assistant. Three duties are met by one shared logging and records capability. Two are unclear; legal counsel will confirm them by 2027-01-31. A watch list names the compliance lead as owner and reviews each quarter.',
  lab: {
    title: 'Build the regulatory map',
    intro: 'Map duties to systems for your portfolio.',
    tasks: [
      'List at least five rules or duties that may apply, with the date you checked each and what you did not read.',
      'Map each duty to a system, an owner, a date and a status.',
      'List three shared capabilities that meet more than one duty and which duties each meets.',
      'Write the watch rule: owner, sources, review rhythm, and what happens when a date moves.'
    ],
    evidence: 'A list of five rules with check dates, a map to systems and owners, three shared capabilities and a watch rule.',
    model: '| Rule or duty | System | Owner | Date | Status |\n|---|---|---|---|---|\n| Reporting of exploited vulnerabilities (CRA, from 2026-09-11) | Orders app | Orders lead | 2026-09-11 | clock built, tested |\n| Records of assistant decisions | Refund assistant | Assist lead | 2027-12-02 if high risk (to confirm) | design done |\n| Data export route | Orders | Orders lead | to confirm | not started |\n| Asset inventory | all systems | Platform lead | 2027-12-11 (CRA full duties) | inventory 70 percent |\n| Risk assessment of the assistant | Refund assistant | Assist lead | to confirm | draft |\n**Not read.** NIS2 status and Data Act text; legal counsel to confirm by 2027-01-31.\n**Shared capabilities.** (1) Audit log with retention: records, reporting and risk assessment. (2) Reporting path with 24 hour and 72 hour clocks: vulnerability reporting and incident handling. (3) Export service: data export and exit.\n**Watch rule.** Owner: compliance lead. Sources: official journals and regulator pages, checked each quarter and noted with the date. If a date moves: update the map, the roadmap and the board report within 10 working days and record the change in the decision log.'
  },
  rubric: [
    ['Rules', 'A list with no dates', 'Dates without unread notes', 'Rules with check dates and what was not read'],
    ['Map', 'No systems', 'Systems without owners or dates', 'Duty, system, owner, date and status'],
    ['Shared', 'None', 'One capability', 'Three capabilities and the duties each meets'],
    ['Watch', 'None', 'An owner only', 'Owner, sources, rhythm and response to change']
  ],
  quiz: [
    ['When did Cyber Resilience Act reporting duties start, according to the lesson?', ['11 December 2027.', '1 January 2024.', 'They have not started yet.', '11 September 2026.'], 3, 'Reporting began on 11 September 2026, and full duties follow on 11 December 2027.'],
    ['Why build shared capabilities for several regulatory duties?', ['Doing so lets you avoid reading each regulation separately.', 'Logging, records and reporting serve many rules at once.', 'The regulators ask for a shared capability in each case.', 'It is cheaper to build one than to buy tools for each.'], 1, 'A shared capability meets several obligations from one design. It does not replace reading each regulation, and it is not required or always cheaper.'],
    ['What should an architect do about legal interpretation?', ['Give an interpretation, flagged as the architect\'s opinion.', 'Wait for the legal adviser before starting any design work.', 'State that the design is compliant once the controls exist.', 'Design so a legal adviser\'s answer can be met, and mark what needs confirming.'], 3, 'The architect does not decide what the law means, but can leave room for the answer. Offering an opinion, waiting and claiming compliance each go wrong.']
  ],
  sources: [
    'EU AI Act Omnibus: in force 2026-07-27; Annex III high-risk obligations 2027-12-02, Annex I 2028-08-02. As read for Level 5, 2026-11-28; check the Official Journal text.',
    'Cyber Resilience Act reporting duties from 2026-09-11; full duties 2027-12-11. As read for Level 5, 2026-11-28.',
    'Intellica Level 5, lessons 14 and 15, and Level 6 lesson 11 on paved roads.'
  ]
},
{
  n: 19, title: 'Resilience, exit and continuity at portfolio level',
  lead: 'Some failures cannot be prevented, so leaders plan how the business carries on. You will set recovery targets by capability, test the plans and decide which dependencies need a tested way out.',
  slides: [
    ['Set targets by capability', 'Decide how long each capability may be down.',
      'Recovery targets come from the business, not from the servers.',
      'For each important capability, set how long it may be unavailable and how much data it may lose, in hours and minutes. Ask the capability owner, and show the cost of reaching the target. Tie to the appetite of lesson 17.',
      'Set a recovery time and data-loss limit for five capabilities.',
      'Which capability would hurt most after two hours down?'],
    ['Find the shared failure points', 'Look for what many systems depend on.',
      'One provider, one region or one team can stop many things.',
      'Draw the dependencies of each critical capability down to providers, regions, identity and people. Mark single points of failure. Use the dependency work and exits from Level 5.',
      'List three single points of failure and what each would stop.',
      'What single thing could stop your three most important capabilities?'],
    ['Plan the way out and the way through', 'Write a runbook and an exit.',
      'A plan nobody has tried is a hope.',
      'For each shared failure point, write what you will do, who decides and how customers are told. For a critical provider, write an exit plan with a time and cost. Decide which exits need a tested fallback and which only a written plan.',
      'Write a runbook outline and an exit plan for one provider.',
      'Who decides to switch to the fallback, and how fast?'],
    ['Test and learn', 'Rehearse on a schedule.',
      'Rehearsals find the gaps that reviews miss.',
      'Run a table-top exercise each quarter and a technical rehearsal each year. Record what failed, fix it and re-test. Include a scenario where an AI provider or an agent platform is unavailable, since many teams now rely on them.',
      'Plan a rehearsal with a scenario, a success measure and a date.',
      'What would your team do if the AI provider vanished for a week?']
  ],
  guide: [
    'Do not copy numbers from other organisations. Recovery targets should come from your own costs of downtime. If you cannot state that cost, estimate a range and say so.',
    'Exit plans cost money to keep current. Choose which providers truly need a tested exit, and keep the rest as light written plans with a review date.'
  ],
  case: 'Illustrative case. Doubles-to-Go sets ordering to recover within 1 hour with no more than 5 minutes of lost data, and payouts within 1 working day. Mapping shows ordering, notifications and the refund assistant all depend on one cloud region and one identity provider. The lead architect plans a tested payment fallback and a written exit for the AI model provider. In a table-top exercise the team finds nobody has authority to switch providers at night; the runbook names the on-call lead with authority up to 4 hours of downtime.',
  lab: {
    title: 'Plan continuity',
    intro: 'Set recovery targets and plan the way through and the way out.',
    tasks: [
      'Set a recovery time and a data-loss limit for five capabilities with the cost of missing them.',
      'List three single points of failure and the capabilities each would stop.',
      'Write a runbook outline and an exit plan for one provider, with who decides, and the time and cost to exit.',
      'Plan one rehearsal with a scenario that includes an AI provider outage, a success measure and a date.'
    ],
    evidence: 'Five capability targets with costs, three single points of failure, a runbook and exit plan with who decides, and a dated rehearsal.',
    model: '| Capability | Recover within | Data loss limit | Cost of missing |\n|---|---|---|---|\n| Ordering | 1 hour | 5 minutes | 6,000 per hour (estimate) |\n| Payments | 1 hour | 0 | 6,000 per hour plus refunds |\n| Payouts | 1 working day | 1 day | late fees, 2,000 per day |\n| Refund assistant | 1 day | 1 day | staff handle manually, 500 per day |\n| Notifications | 4 hours | 1 hour | complaints, 800 per hour |\n**Single points of failure.** (1) One cloud region: stops ordering, notifications and the assistant. (2) One identity provider: stops sign-in everywhere. (3) One engineer for payouts: stops payout changes.\n**Runbook and exit, payment provider.** Switch to the fallback provider when payments fail for 20 minutes. The on-call lead decides, with authority up to 4 hours of downtime; the CTO above that. Customers are told by banner within 15 minutes. Exit plan: export data in a standard format, 8 weeks and about 14 engineer-weeks.\n**Rehearsal.** Table-top on 2027-03-15: the AI model provider is unavailable for a week. Success: the assistant’s work moves to staff with a written procedure within 2 hours.'
  },
  rubric: [
    ['Targets', 'None', 'Targets without cost', 'Five targets with the cost of missing them'],
    ['Failure points', 'Not found', 'Listed without impact', 'Three with the capabilities each stops'],
    ['Plan', 'No runbook', 'A runbook without a decider or exit', 'Runbook, decider, and an exit with time and cost'],
    ['Rehearsal', 'None', 'A date only', 'Scenario, success measure and date, including AI']
  ],
  quiz: [
    ['Where should recovery targets come from?', ['The business cost of downtime and data loss.', 'The capabilities of the servers and backup tools.', 'The figures that the cloud vendor publishes.', 'The targets used by comparable companies.'], 0, 'The business decides how much loss it can bear. Tool limits, vendor figures and peers do not.'],
    ['What is a single point of failure?', ['A slow component in an otherwise healthy system.', 'A backup that has not yet been tested.', 'One thing that many capabilities depend on.', 'A system that only one team understands.'], 2, 'If it fails, everything that depends on it fails. A slow part, an untested backup and key-person risk are separate problems.'],
    ['Why rehearse a continuity plan?', ['Rehearsals prove to auditors that the plan works.', 'Rehearsals reduce the cost of keeping the plan up to date.', 'Rehearsals find gaps that reviews miss, such as who has authority to decide.', 'Rehearsals let teams memorise the steps of the plan.'], 2, 'Reading a plan does not show who will act or what is missing. Proof for auditors and memorising are minor benefits.']
  ],
  sources: [
    'Intellica Level 5, lessons 8 and 14 on dependencies, exits and reporting clocks.',
    'OWASP, Top 10 for Agentic Applications, cascading failures. Read 2026-11-29.',
    'Intellica Level 6, lessons 10 and 17 on sourcing and risk appetite.'
  ]
},
{
  n: 20, title: 'Sustainability and responsible AI at portfolio level',
  lead: 'Leaders now answer for energy, carbon and the responsible use of AI. You will set a measured target across the portfolio, choose where to act first and decide which AI uses are justified and which are not.',
  slides: [
    ['Measure the whole portfolio', 'Use one method across systems.',
      'What is not measured is not managed.',
      'ISO/IEC 21031:2024 defines the Software Carbon Intensity score, SCI = ((E × I) + M) per R, where E is energy, I the carbon intensity of the electricity, M embodied emissions and R a functional unit such as one order (summary read 2026-11-28; see Level 5 lesson 13). Pick one unit per system and measure what you can, marking estimates.',
      'Choose a functional unit for each of three systems and measure or estimate SCI.',
      'Which system is the biggest contributor per order?'],
    ['Pick where to act', 'Target the largest, cheapest reductions.',
      'A few changes usually give most of the reduction.',
      'Rank systems by total share and by ease: idle environments, oversized servers, batch timing, caching, data kept longer than needed. Retiring unused systems (lesson 9) reduces footprint and cost together.',
      'List five reductions with size, cost and owner.',
      'Which reduction costs nothing and saves the most?'],
    ['Decide which AI uses are justified', 'Weigh benefit, cost and harm.',
      'Not every task needs a large model.',
      'For each AI use ask: what is the benefit, can a smaller model or plain code do it, who could be harmed by an error, who is accountable, and what is the footprint. Apply the pilots and stop rules of lessons 3 and 13. Record the answers.',
      'Evaluate three AI uses with the five questions.',
      'Which AI use would you stop if it saved no time?'],
    ['Report and improve', 'Publish the number and the plan.',
      'A target needs an owner and a date.',
      'Set a target per system, report quarterly with the method and estimates stated, and include it in the board report. Do not claim results you have not measured. iSAQB lists a sustainability-related advanced module, which shows the topic is established (module list read 2026-11-28).',
      'Write a target, owner and report rhythm.',
      'How would you explain your number to a sceptical customer?']
  ],
  guide: [
    'Emissions factors for electricity change by region and by time. State the source and the date of the factor you use, and avoid claiming precision you cannot support. A rough, honest estimate beats a precise guess.',
    'Responsible AI is not a separate project. It is the same discipline as the rest of this level: an owner, a measure, a limit, a record and a review.'
  ],
  case: 'Illustrative case. Doubles-to-Go picks one order as the unit and estimates SCI for three systems using cloud usage reports and a published regional factor (placeholders). The largest share comes from idle test environments and an oversized report job. Switching test environments off at night and running the report job in off-peak hours is estimated to cut the portfolio by about 20 percent for no cost. Three AI uses are reviewed: the refund assistant is kept, a summary feature on the menu page is stopped because it saved no time in the pilot, and a code-review bot is limited to large changes.',
  lab: {
    title: 'Set the sustainability and AI-use plan',
    intro: 'Measure or estimate the footprint of three systems and review three AI uses.',
    tasks: [
      'Choose a functional unit for three systems and estimate SCI with your data sources and the date of the electricity factor, marking estimates.',
      'List five reductions with size, cost and owner and choose the first two.',
      'Evaluate three AI uses with the five questions (benefit, simpler option, harm, accountability, footprint) and decide keep, limit or stop.',
      'Write a target, owner and quarterly report rhythm.'
    ],
    evidence: 'SCI estimates for three systems with sources, five reductions with size and cost, three AI uses decided, and a target with owner and rhythm.',
    model: '| System | Unit | E (kWh) | I (g/kWh) | M (g) | SCI per unit (g) |\n|---|---|---|---|---|---|\n| Orders | one order | 0.004 | 300 | 0.3 | 1.5 |\n| Payouts | one payout | 0.02 | 300 | 1.0 | 7.0 |\n| Reports | one report | 0.5 | 300 | 10 | 160 |\n(figures are estimates from usage reports; factor of 300 g/kWh from a published regional source, read 2026-11-29)\n**Reductions.** (1) Switch test environments off at night, about 12 percent, 0 cost, platform lead. (2) Run the report job off-peak and resize, 8 percent, 3 engineer-weeks, Finance Tech. (3) Cache menu lookups, 3 percent, 2 weeks. (4) Delete data kept beyond need, 2 percent, 2 weeks. (5) Retire the legacy exporter, 1 percent, in ROAD-5. First two chosen.\n**AI uses.** Refund assistant: keep, benefit shown, human approval above limit. Menu summary: stop, no time saved in a 4-week pilot. Review bot: limit to changes over 200 lines.\n**Target.** Cut the portfolio SCI by 20 percent by 2027-12-31. Owner: platform lead. Reported quarterly with method, estimates and the date of the factor.'
  },
  rubric: [
    ['Measure', 'None', 'Totals without a unit', 'SCI per unit for three systems with sources'],
    ['Reductions', 'Not listed', 'Listed without size or cost', 'Five with size, cost and owner'],
    ['AI uses', 'Not reviewed', 'Reviewed without decision', 'Three uses decided with reasons'],
    ['Target', 'None', 'A target without owner', 'Target, owner and rhythm, with estimates marked']
  ],
  quiz: [
    ['What does SCI stand for?', ['Software Carbon Intensity.', 'System Cost Index.', 'Secure Code Inspection.', 'Service Capacity Indicator.'], 0, 'SCI is the Software Carbon Intensity specification, published as ISO/IEC 21031:2024.'],
    ['Which question belongs in an AI use review?', ['How many slides would the supplier need to present it?', 'Which suppliers have the largest models available?', 'Who first proposed using AI for this job?', 'Can a smaller model or plain code do the job?'], 3, 'Using more than is needed adds cost, risk and emissions. The other questions do not bear on whether AI is the right tool.'],
    ['How should you present a footprint figure you estimated?', ['As a precise figure, rounded to the nearest unit.', 'With the method, the assumptions and the date of the emissions factor.', 'As a range, without describing how it was produced.', 'Not at all, until it can be measured directly.'], 1, 'Context lets others judge and repeat the estimate. False precision, hidden method or silence all weaken it.']
  ],
  sources: [
    'Green Software Foundation, Software Carbon Intensity specification, ISO/IEC 21031:2024. Summary read 2026-11-28.',
    'iSAQB, CPSA-A module list, including a sustainability-related module. isaqb.org. Read 2026-11-28.',
    'Intellica Level 5, lesson 13, sustainability as a measured quality; Level 6, lessons 3 and 13.'
  ]
},
{
  n: 21, title: 'Building the architecture practice',
  lead: 'A practice is a way of working that outlasts one architect. You will define the roles, the forums, the tools and the career path, and decide how much the practice should centralise.',
  slides: [
    ['Roles and mandate', 'Say who does what and with what authority.',
      'A practice without a mandate becomes advice nobody has to take.',
      'Define roles such as enterprise, solution and platform architect, and what each may decide alone, with advice, or only with approval. Link to the advice process (Level 5 lesson 2). Write a one-page charter.',
      'Write a one-page charter with roles and decision rights.',
      'What may an architect decide today without asking anyone?'],
    ['Forums that earn their time', 'Keep few meetings, each with a purpose.',
      'Every forum costs the time of many people.',
      'Use a short architecture forum for decisions, a guild for sharing, and reviews for risky changes. Give each an owner, a purpose, a time limit and a measure such as decisions made. Close forums that do not earn their time.',
      'Define two forums with purpose, time and a measure.',
      'Which meeting would nobody miss?'],
    ['Tools, templates and a library', 'Make the right thing easy to find.',
      'People copy what they can find.',
      'Keep a small library: templates for decision records, the strategy kernel, risk and roadmap, plus worked examples and a record of past decisions. Make it searchable and give it an owner. Level 2 and Level 3 gave you the templates.',
      'List the five templates and examples in your library and the owner.',
      'Where would a new engineer look for your last decision on messaging?'],
    ['Careers and growth', 'Grow architects, including with AI around.',
      'Practices die when only one person knows how.',
      'Define levels and what each needs to show. The Open Group levels look to leading engagements at the middle level and shaping strategy and influencing executives at the senior level (read 2026-11-29). Set aside time for mentoring and for doing work unaided so skills do not fade, as in lesson 14.',
      'Write the levels and what each shows, and a mentoring rule.',
      'Who is the next architect you are growing?']
  ],
  guide: [
    'Start small. A practice with a charter, one forum, a library and a mentor often beats a large structure. Add structure when a real problem needs it, and remove it when it stops helping.',
    'Centralise only what benefits from being central: standards that cross teams, shared platforms and cross-cutting risk. Leave local decisions with the teams, with advice.'
  ],
  case: 'Illustrative case. Doubles-to-Go has 3 architects. The lead architect writes a one-page charter: teams decide within their service; the advice process applies across services; the CTO decides across the portfolio. One forum meets fortnightly for 45 minutes and recorded 11 decisions in its first quarter. The library holds 5 templates and 12 past decisions. A career path has three levels, and each architect mentors one engineer, who writes a decision record unaided each quarter.',
  lab: {
    title: 'Design the practice',
    intro: 'Define the charter, forums, library and growth path of an architecture practice.',
    tasks: [
      'Write a one-page charter with roles and decision rights (alone, with advice, with approval).',
      'Define two forums with purpose, time limit, owner and a measure.',
      'List the library: five templates and examples, an owner and where it lives.',
      'Write three career levels with what each shows and a mentoring rule.'
    ],
    evidence: 'A charter with decision rights, two forums with measures, a library list with owner and three career levels with a mentoring rule.',
    model: '**Charter.** Team architects decide within their service. Across services, decisions follow the advice process and are recorded. Portfolio decisions (sourcing, retirements, shared platforms) are made by the CTO on the lead architect’s advice.\n| Role | Alone | With advice | With approval |\n|---|---|---|---|\n| Team architect | design within a service | cross-service interfaces | new shared dependency |\n| Platform architect | paved road content | changes affecting 3 or more teams | new provider |\n| Lead architect | standards | portfolio changes | CTO approves sourcing |\n**Forums.** Architecture forum: fortnightly, 45 minutes, owner lead architect, measure decisions recorded (target 8 a quarter). Guild: monthly, 30 minutes, owner platform lead, measure attendance and one shared lesson each time.\n**Library.** Decision record template; strategy kernel; risk and roadmap templates; worked example (Doubles-to-Go); decision log. Owner: lead architect; lives in the main repository under docs/architecture.\n**Careers.** Level 1 designs within a service and writes records. Level 2 leads a cross-team change and mentors. Level 3 shapes strategy and advises executives. Each architect mentors one engineer and writes one record unaided each quarter.'
  },
  rubric: [
    ['Charter', 'None', 'Roles without decision rights', 'Roles and decision rights in a table'],
    ['Forums', 'Many', 'Forums without a purpose or measure', 'Two forums with purpose, time and measure'],
    ['Library', 'None', 'Templates without an owner', 'Five items, an owner and a home'],
    ['Careers', 'Not defined', 'Levels without evidence', 'Three levels with evidence and a mentoring rule']
  ],
  quiz: [
    ['What does a charter for an architecture practice state?', ['The practice\'s marketing claims and aims.', 'Salaries and grades of its members.', 'The tools its members must use.', 'Roles and decision rights.'], 3, 'A charter says who decides what, so the practice can be held to it. Marketing, pay and tools belong elsewhere.'],
    ['What should happen to a forum that does not earn its time?', ['It should be kept, since people expect it to continue.', 'It should gain more members to improve its value.', 'It should be closed or changed.', 'It should be moved to a time that suits attendance.'], 2, 'A forum exists to produce decisions or learning. Keeping it, enlarging it or rescheduling it leaves the cause in place.'],
    ['What do the Open Group senior certification levels emphasise?', ['Producing detailed designs in a modelling tool.', 'Shaping strategy and influencing executives.', 'Administering the repository of architecture assets.', 'Operating the practice\'s review process.'], 1, 'Senior levels look at impact on the organisation. Design detail, administration and process operation belong to earlier levels.']
  ],
  sources: [
    'The Open Group, recommended learning paths for enterprise architects. help.opengroup.org. Read 2026-11-29.',
    'iSAQB, CPSA-A module list, including improvement and soft-skills modules. isaqb.org. Read 2026-11-28.',
    'Intellica Level 5, lesson 2, decision review without a bottleneck; Level 6, lesson 14.'
  ]
},
{
  n: 22, title: 'Reviews and the quality system',
  lead: 'Reviews catch what individuals miss, if they are proportionate and fair. You will design a review that matches risk, set the questions, and make the result useful rather than a gate.',
  slides: [
    ['Match the review to the risk', 'Use light, standard and deep reviews.',
      'The same depth for every change wastes time or misses risk.',
      'Light: a short advice conversation. Standard: a written proposal and two reviewers. Deep: an evaluation against the main quality goals, which the iSAQB advanced list covers in its architecture-evaluation module (read 2026-11-28). Choose by risk: cost, data, regulation, reversibility and agent autonomy.',
      'Write the rule that decides which review a change gets.',
      'Which recent change got more review than it needed?'],
    ['Ask good questions', 'Use a short list tied to the goals.',
      'Good questions open a discussion; checklists close it.',
      'Ask which quality goals matter, what scenarios test them, which risks and trade-offs the design accepts, and what evidence exists. Use the scenarios of Level 3. ATAM, the scenario-based method from the SEI, is the best-known formal approach (not re-read in this edition).',
      'Write ten review questions tied to quality goals.',
      'What question would expose the weakest part of your latest design?'],
    ['Make the outcome useful', 'Record findings, owners and dates.',
      'A review that ends in opinions changes nothing.',
      'Record each finding with severity, owner and date, and track closure. Report themes each quarter so the practice learns, for example repeated gaps in logging or in rollback plans. Use fitness functions from Level 5 to check the fixes keep holding.',
      'Write a findings format and a quarterly theme report.',
      'Which theme appears again and again in your reviews?'],
    ['Be fair and fast', 'Keep the review a service, not a trial.',
      'Teams avoid reviews they dread.',
      'Set a time limit for responses, publish criteria in advance, and let teams respond to findings. Review the review: ask teams for feedback and measure how long reviews take and how many findings were useful.',
      'Set a response time and a feedback measure.',
      'How long does a team wait today for an answer?']
  ],
  guide: [
    'A good review process is invisible when it works. Teams know the criteria, get quick answers and see that findings are fixed. A bad one is visible: queues, surprises and arguments about process.',
    'Where an agent proposes a change, the same review applies, with extra attention to scope and permissions. A human is accountable for the outcome.'
  ],
  case: 'Illustrative case. Doubles-to-Go sets three review levels. A change that touches payments, personal data or agent permissions gets a deep review; a new service gets standard; the rest get advice only. The review questions come from the quality scenarios of each system. In the first quarter there were 14 reviews, 31 findings and 27 closed on time (placeholders). A theme report shows five findings about missing rollback steps, so the platform lead adds a rollback step to the paved road. Teams give the process a score of 4 out of 5 and ask for faster replies; the target becomes 2 working days.',
  lab: {
    title: 'Design the review system',
    intro: 'Design proportionate reviews with questions, findings and feedback.',
    tasks: [
      'Write the rule for light, standard and deep reviews, based on risk factors.',
      'Write ten review questions tied to quality goals and scenarios.',
      'Define a findings format with severity, owner and date, and a quarterly theme report.',
      'Set a response time and one measure of whether teams find reviews useful.'
    ],
    evidence: 'A review rule with three levels, ten questions, a findings format and theme report, and a response time and feedback measure.',
    model: '**Rule.** Deep review if the change touches payments, personal data, regulated duties or agent permissions, or cannot be reversed within a day. Standard if it adds a service or a shared dependency. Light advice otherwise.\n**Questions.** 1. Which two quality goals matter most here? 2. What scenario tests each? 3. What does the design give up? 4. What happens if the provider fails? 5. How is it rolled back, and how long does that take? 6. Who owns it and its agent permissions? 7. What evidence shows it meets the goal? 8. Which duty applies and where is the record? 9. What would make you stop? 10. What did the last similar change teach?\n**Findings format.** FINDING-n, severity (high, medium, low), owner, due date, status. Themes reported quarterly to the architecture forum and in the board report.\n**Service.** Reply within 2 working days; criteria published in advance. Measure: a five-question team survey after each review; target an average of 4 out of 5, and 90 percent of findings closed on time.'
  },
  rubric: [
    ['Levels', 'One review for all', 'Levels without a rule', 'Three levels chosen by risk factors'],
    ['Questions', 'A checklist', 'Questions not tied to goals', 'Ten questions tied to goals and scenarios'],
    ['Findings', 'Opinions', 'Findings without owners', 'Severity, owner, date and a theme report'],
    ['Service', 'No limit', 'A time limit only', 'Time limit and a team feedback measure']
  ],
  quiz: [
    ['How should the depth of a review be chosen?', ['By risk factors such as data, cost, regulation and reversibility.', 'By the seniority of the person proposing the change.', 'By the length of the proposal document.', 'By a fixed rule that every change gets the same depth.'], 0, 'Risk decides how much attention a change needs. Seniority, length and uniformity do not.'],
    ['What makes a review outcome useful?', ['A complete report that records every observation made.', 'Findings with a severity, an owner and a date, tracked to closure.', 'A summary of the opinions raised in the meeting.', 'A private list held by the reviewer.'], 1, 'Findings only change the work if someone owns and closes them. Long reports, opinions and private lists do not.'],
    ['Why measure the review process itself?', ['To rank teams by how often they are reviewed.', 'To justify the cost of the architecture practice.', 'To meet the requirements of the quality standard.', 'Teams avoid reviews they dread, and feedback shows whether it helps.'], 3, 'A review that teams avoid is worse than none, so measure whether it works. Ranking, justification and standards are not the purpose.']
  ],
  sources: [
    'iSAQB, CPSA-A module list, including architecture evaluation. isaqb.org. Read 2026-11-28.',
    'SEI, Architecture Tradeoff Analysis Method (ATAM), overview. Not re-read in this edition.',
    'Intellica Level 3, quality scenarios and evaluation, and Level 5, lessons 2 and 3.'
  ]
},
{
  n: 23, title: 'Measuring the impact of architecture',
  lead: 'Architecture is hard to measure, and unmeasured work is easy to cut. You will choose a few measures of delivery, quality, cost and risk, link them to your bets, and report honestly including what you cannot prove.',
  slides: [
    ['Pick few measures', 'Choose four to six that matter.',
      'More measures mean less attention to each.',
      'Delivery speed and stability (the DORA research programme measures delivery performance; 2025 report page read 2026-11-29), quality (incidents, warnings, rework), cost (run cost per order) and risk (open high risks against appetite). Link each to a bet from lesson 1.',
      'Choose five measures and the bet each serves.',
      'Which measure would show your strategy is failing?'],
    ['Set baselines and targets', 'Know where you start.',
      'A number without a baseline is a story.',
      'Record the starting value, the target and the date. Use ranges when data is rough. Check that the measure cannot be gamed easily, for example counting deployments without checking failures.',
      'Write baseline, target and date for each measure.',
      'How could a team make this number look good without improving anything?'],
    ['Link effect to cause with care', 'Be honest about what you can show.',
      'Several things change at once, so causes are hard to prove.',
      'Compare before and after, compare teams on and off the paved road, and ask users. State what the data cannot show. The studies of lesson 13 show how selection and timing can mislead, so apply the same caution to your own results.',
      'Write what your measures can and cannot prove.',
      'What else changed in the same quarter?'],
    ['Report and decide', 'Use the numbers to change course.',
      'Measures matter when they change decisions.',
      'Report each quarter: measure, trend, what you learned, what you will stop and start. Share results with teams first. If a bet is not working, use the stop sign of lesson 1 and say so.',
      'Write the quarterly report format.',
      'What did you stop last quarter because the numbers said so?']
  ],
  guide: [
    'Teams trust measures that help them, not measures used to rank them. Share the data with the teams first, explain what it means and invite them to challenge it.',
    'Resist the urge to measure everything. A small set, reviewed regularly, beats a large dashboard that nobody reads.'
  ],
  case: 'Illustrative case. Doubles-to-Go picks five measures. Weeks to add a payment method (10 to 7), ordering outage hours per quarter (6 to 4), run cost per order (placeholder 0.12 to 0.10), open high risks against appetite (3 to 1) and share of teams on the paved road (2 of 6 to 5 of 6). After two quarters, weeks to add a payment method is 8 and the paved road has 4 of 6 teams. The report says teams on the road were faster, but that two of them also had fewer changes, so the effect is partly unproven. Based on the data, the platform lead stops one road feature that nobody uses.',
  lab: {
    title: 'Measure the practice',
    intro: 'Choose measures, baselines and targets, and write a quarterly report.',
    tasks: [
      'Choose five measures and link each to a bet from your strategy.',
      'Write the baseline, target and date for each, and how it could be gamed.',
      'Write what the measures can and cannot prove, including what else changed.',
      'Write the quarterly report format, including what you will stop and start.'
    ],
    evidence: 'Five measures linked to bets with baselines and targets, how each could be gamed, what can and cannot be proved, and a report format.',
    model: '| Measure | Bet | Baseline | Target | Date | Gaming risk |\n|---|---|---|---|---|---|\n| Weeks to add a payment method | BET-1 | 10 | 7 | 2027-09-30 | skipping tests |\n| Ordering outage hours per quarter | BET-1 | 6 | 4 | 2027-12-31 | not logging short outages |\n| Run cost per order | BET-3 | 0.12 | 0.10 | 2027-12-31 | moving cost to another budget |\n| Open high risks against appetite | BET-2 | 3 | 1 | 2027-06-30 | lowering scores |\n| Teams on the paved road by choice | BET-1 | 2 of 6 | 5 of 6 | 2027-09-30 | mandating use |\n**Can prove.** The trend in each measure and the difference between teams on and off the road. **Cannot prove.** That the road caused the change: two quarters of data, other changes (new hires, a quiet season) and small teams. We ask the teams and compare similar periods.\n**Report.** Each quarter: measure, trend, what we learned, what we stop and what we start; shared with teams first, then the executive team. A bet with no movement after two quarters triggers the stop sign review.'
  },
  rubric: [
    ['Measures', 'Many, unlinked', 'Measures not tied to bets', 'Five measures, each linked to a bet'],
    ['Baselines', 'None', 'Targets without baselines', 'Baseline, target and date, with gaming risk'],
    ['Honesty', 'Claims of cause', 'Some caution', 'What can and cannot be proved, and what else changed'],
    ['Report', 'None', 'A dashboard only', 'A report format with stop and start decisions']
  ],
  quiz: [
    ['Why record a baseline before a change?', ['Without a starting value, a number is just a story.', 'It makes the target easier to reach.', 'It is a requirement of most funding bodies.', 'It shows how much the team has already done.'], 0, 'A baseline allows you to say what changed. It does not ease a target, meet a rule or show past effort.'],
    ['Several things changed at once and results improved. What should you do?', ['Claim the improvement for the change you made.', 'Share only the data that supports the improvement.', 'Say what the data cannot prove and look for other evidence.', 'Add more charts to make the picture clear.'], 2, 'Honesty about what cannot be separated builds trust. Claiming, selecting and decorating weaken it.'],
    ['How many measures is a good starting set?', ['One, so everyone knows what matters.', 'Around twenty, so no area is left out.', 'Four to six.', 'Fifty or more, collected automatically.'], 2, 'A small set can be read and acted on. One misses too much, and many measures bury the signal.']
  ],
  sources: [
    'DORA, 2025 report page, delivery performance research and AI as an amplifier. dora.dev/dora-report-2025. Read 2026-11-29; the seven capabilities were not read.',
    'METR, arXiv 2507.09089, and arXiv 2511.04427, as read for lesson 13, on how design affects what a study can show. Read 2026-11-29.',
    'Intellica Level 5, lesson 4 on health measures; Level 6, lesson 1 on bets with measures.'
  ]
},
{
  n: 24, title: 'Capstone: the strategy and its defence',
  lead: 'You bring the course together. You will assemble a one-page strategy and a short pack, present it, and answer hard questions from an executive team, then record what you would change.',
  slides: [
    ['Assemble the strategy', 'One page that a board can read in ten minutes.',
      'A strategy is a short argument that holds together.',
      'Combine the kernel (lesson 1), the capability map (2), the business case (3), the roadmap (4), the stakeholder plan (5), the risk and regulatory view (17, 18), and the measures (23). Cut anything that does not support the argument.',
      'Write the one-page summary: diagnosis, policy, bets, roadmap, ask.',
      'Does every item on your roadmap link to a bet?'],
    ['Prepare the pack', 'Support the page with a short, honest appendix.',
      'The pack answers questions, the page makes the argument.',
      'Include the options table, the assumptions, the risk portfolio, the regulatory map, the agent operating model and the measures. Mark invented or estimated figures. State what you did not read or could not verify.',
      'List the appendix items and mark every estimate.',
      'Which number in your pack is weakest?'],
    ['Present and defend', 'Practise the hard questions.',
      'The best test is a sceptical audience.',
      'Present in ten minutes: ask, diagnosis, policy, bets, risks, measures. Take ten hard questions, such as what if it fails, why now, what does it cost to wait, who owns it, what if the provider changes terms, what about regulation, and what do we gain from AI. Answer briefly and honestly.',
      'Write your ten-minute outline and ten hard questions with answers.',
      'Which question do you hope will not come?'],
    ['Learn from the defence', 'Record what you would change.',
      'The defence is a rehearsal for the real conversation.',
      'After the session, note what the audience challenged, what you changed and what you still do not know. Update the pack, the decision log and the stop signs. Plan the first ninety days.',
      'Write what you would change and the first ninety days.',
      'What was the best objection you heard?']
  ],
  guide: [
    'Use a real or realistic organisation and keep figures labelled. The aim is a strategy you could put in front of a real board, with its weak points visible, not a perfect story.',
    'If possible, find a peer or mentor to play the executive team. Ask them to be hard on cost and risk, and kind about delivery.'
  ],
  case: 'Illustrative case. The Doubles-to-Go lead architect presents a one-page strategy to the executive team. The page states the diagnosis (duplicated code, two outages), the policy (share three capabilities, build only what sets us apart), three bets, a nine-item roadmap, five measures and an ask for 14 engineer-weeks and a contract change. The pack holds the options table, a 24-risk portfolio, a regulatory map of five duties, an agent register and a continuity plan. In the defence, the CFO asks what happens if the provider raises fees; the answer cites the exit plan. After the session the architect adds a fee trigger to the risk register and sets a stop sign at 15 percent.',
  lab: {
    title: 'Assemble and defend the strategy',
    intro: 'Bring the course together into a one-page strategy, a short pack and a defence.',
    tasks: [
      'Write the one-page summary: diagnosis, guiding policy, three bets with measures, a roadmap summary and a specific ask.',
      'List the appendix items from this course and mark every estimate and anything you did not verify.',
      'Write a ten-minute outline and ten hard questions with short answers.',
      'Write what you would change after the defence and your first ninety days with dates.'
    ],
    evidence: 'A one-page summary with a specific ask, an appendix list with estimates marked, a ten-minute outline with ten questions answered, and a change list with a ninety-day plan.',
    model: '**One page.** Diagnosis: duplicated payment and notification code caused two outages and slows each new payment method to 10 weeks. Policy: share payments, notifications and identity; build only what sets us apart. Bets: BET-1 shared payments (10 to 7 weeks), BET-2 one notification service (4 incidents a quarter to 1), BET-3 retire four copies. Roadmap: 3 now, 3 next, 3 later. Ask: 14 engineer-weeks and a provider contract change, decision by 2027-01-15.\n**Appendix.** Options table (estimates marked), assumptions, risk portfolio, regulatory map (NIS2 and Data Act not verified, counsel confirms by 2027-01-31), agent register, continuity plan, measures. Estimates: all engineer-week figures and the outage cost.\n**Outline (ten minutes).** Ask (1), diagnosis (2), policy and bets (3), roadmap and risks (2), measures (1), questions (1). **Questions (five of ten shown).** What if the provider raises fees? Contract clause and a six-month exit plan. Why now? Two outages last quarter. What does waiting cost? About 2 engineer-weeks a month. Who owns it? Payments lead. What do we gain from AI? Nothing assumed; a six-week pilot first.\n**After the defence.** Add a fee trigger to the risk register with a stop sign at 15 percent by 2027-01-31. Ninety days: sign the contract change by 2027-02-15, name the notification owner by 2027-02-15, run the table-top on 2027-03-15.'
  },
  rubric: [
    ['One page', 'Long document', 'Missing the ask', 'Diagnosis, policy, bets, roadmap and a specific ask'],
    ['Pack', 'None', 'No estimates marked', 'Appendix with estimates and unverified items marked'],
    ['Defence', 'None', 'Questions without answers', 'Ten-minute outline and ten questions with answers'],
    ['Learning', 'None', 'Changes without dates', 'Changes and a dated ninety-day plan']
  ],
  quiz: [
    ['How should a one-page strategy end?', ['With a specific ask and a deadline.', 'With a summary of the evidence and the risks.', 'With a list of the people who contributed.', 'With a request for feedback at the next forum.'], 0, 'A strategy exists to drive a decision. A summary, credits and a vague request leave nothing to decide.'],
    ['Why mark estimates and unverified items in the pack?', ['It makes the pack longer and so more serious.', 'It is a standard requirement for board papers.', 'It lets the reader skip over them.', 'It shows where the pack is weak and builds trust.'], 3, 'Readers trust a pack that is honest about weak points. Length, rules and skipping are not the reason.'],
    ['Why rehearse the defence of your strategy with a sceptical audience?', ['It makes the audience more likely to agree with you.', 'It reveals weak points before the real conversation.', 'It lets you delay the decision until the pack is ready.', 'It is required by most governance frameworks.'], 1, 'A sceptic finds the gaps while you can still fix them. Persuasion, delay and rules are not the purpose.']
  ],
  sources: [
    'Rumelt, Good Strategy Bad Strategy (2011), the kernel of strategy. Not re-read in this edition; a NASA APPEL summary was read 2026-11-29.',
    'The Open Group, recommended learning paths for enterprise architects, senior levels. help.opengroup.org. Read 2026-11-29.',
    'Intellica Level 6, lessons 1 to 23, which this capstone combines.'
  ]
}
];
