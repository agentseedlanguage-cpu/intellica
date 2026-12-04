// Level 6, lessons 9-16: Portfolio and enterprise (9-12) and AI in the practice (13-16).
// Read 2026-11-28/29: METR arXiv 2507.09089; arXiv 2511.04427; DORA 2025 report page; Schmid et al. arXiv 2505.16697; CSA research note 2026-04-03;
// OWASP Top 10 for Agentic Applications (2025-12-09); Axios 2026-08-17 on A2A and the Agentic AI Foundation; iSAQB CPSA-A module list; Foundation 2027.1-RC1 notes.
// Cases marked "Illustrative" are invented; every figure in a case is a placeholder.
export default [
{
  n: 9, title: 'The portfolio view and rationalisation',
  lead: 'One system is a design problem; forty are a portfolio problem. You will list every system with cost, risk and fit, sort them into keep, change, merge and retire, and defend the sort.',
  slides: [
    ['Build the inventory', 'List each system with owner, cost, users and age.',
      'You cannot rationalise what you have not counted.',
      'Start with a table: system, owner, yearly run cost, users, main capability supported (lesson 2), age and last major change. Mark every figure that is an estimate. Enterprise architecture management is a topic in the iSAQB advanced module list (read 2026-11-28).',
      'List at least ten systems with the columns above.',
      'Which system has no owner or no cost figure?'],
    ['Score fit and risk', 'Rate each system on business fit and technical health.',
      'Two scores sort a portfolio faster than a long debate.',
      'Rate business fit (does it support a differentiating or needed capability?) and technical health (risk, debt, support) from 1 to 5, with a reason. Use the health and debt measures from Level 5 where you have them.',
      'Give each system two scores with one reason each.',
      'Which system scores high on fit and low on health?'],
    ['Choose keep, change, merge or retire', 'Decide a fate for each system.',
      'Every system should have a stated future, even if it is "keep as is".',
      'High fit and health: keep. High fit, low health: change or modernise. Low fit, duplicates another: merge. Low fit, low health: retire. Say what each choice costs and saves. Retiring needs an exit plan from Level 5.',
      'Assign a fate to each system and the cost and saving.',
      'What is the total saving if you retire your lowest-scoring systems?'],
    ['Defend the sort', 'Expect pushback and check your numbers.',
      'The owner of a system you retire will ask why.',
      'Show the scores and reasons, ask the owner to correct any fact, and keep the decision in the log. Agree a date to review. Do not retire anything on one score alone.',
      'Write the likely objection for two systems and your answer.',
      'Who will object most, and what do they know that you do not?']
  ],
  guide: [
    'A portfolio review is a conversation backed by a table, not a table that replaces conversation. Expect the inventory to be wrong in places. The act of asking owners to correct it is part of the work.',
    'Rationalisation saves money only if retired systems are switched off. Track the shutdown date and the saving that actually lands, and report it against the case from lesson 3.'
  ],
  case: 'Illustrative case. Doubles-to-Go lists 14 systems after buying a small rival. Three do the same job (menu management), two are rarely used, and one is unsupported. Scores place the three menu systems at fit 4 and health 2, 3 and 4. The lead architect proposes merging them into the one scoring health 4, retiring two rarely used tools and modernising the unsupported system. Saving: about 9 engineer-weeks a quarter and one licence of 18,000 a year (placeholders). The owner of the weaker menu system objects that her vendors depend on a feature; the team lists the feature and adds it to the merge plan.',
  lab: {
    title: 'Rationalise a portfolio',
    intro: 'Take a real or realistic set of at least ten systems and decide a fate for each.',
    tasks: [
      'List at least ten systems with owner, yearly cost, users and age, marking estimates.',
      'Score business fit and technical health from 1 to 5 with one reason each.',
      'Assign keep, change, merge or retire to each system, with the cost and saving of each decision.',
      'Write the two most likely objections and your answers, and a review date.'
    ],
    evidence: 'Ten systems with costs and scores, a fate for each with cost and saving, two objections answered and a review date.',
    model: '| System | Owner | Cost per year | Users | Fit | Health | Fate |\n|---|---|---|---|---|---|---|\n| Menu A | Vendor team | 40,000 (estimate) | 300 | 4 | 4 | keep and absorb |\n| Menu B | Orders team | 30,000 | 120 | 4 | 2 | merge into A |\n| Menu C | Growth | 18,000 licence | 40 | 3 | 3 | retire after merge |\n| Reports tool | Finance Tech | 12,000 | 8 | 2 | 2 | retire |\n| Legacy exporter | none | 6,000 | 2 | 1 | 1 | retire |\n| Payouts | Finance Tech | 90,000 | 900 | 5 | 2 | change |\n(four more in the full table)\n**Decisions and saving.** Merging B and C into A saves about 9 engineer-weeks a quarter and the 18,000 licence. Retiring the reports tool and exporter saves 18,000 a year. Modernising payouts costs 20 engineer-weeks and is in ROAD-5.\n**Objections.** The Menu B owner: vendors need bulk upload. Answer: it is added to the merge plan before cutover. Finance: the reports tool feeds month-end. Answer: replacement report built first and run in parallel for one cycle.\n**Review.** 2027-04-01, with shutdown dates tracked in the decision log.'
  },
  rubric: [
    ['Inventory', 'Names only', 'Some columns missing', 'Ten systems with cost, owner, users and age, estimates marked'],
    ['Scores', 'None', 'Scores without reasons', 'Fit and health with a reason each'],
    ['Fates', 'Not decided', 'Fates without cost or saving', 'A fate with cost and saving for each'],
    ['Defence', 'None', 'Objections only', 'Objections answered and a review date']
  ],
  quiz: [
    ['A system has high business fit and low technical health. What is the usual action?', ['Change or modernise it.', 'Retire it, since poor health outweighs fit.', 'Keep it as it is, since the business values it.', 'Merge it with another system that has a similar fit.'], 0, 'The business needs it, so the health problem is fixed rather than the system removed. Retiring, ignoring and merging each fit a different quadrant.'],
    ['When does rationalisation actually save money?', ['When the plan is approved and the budget is lowered.', 'When retired systems are switched off and the saving is tracked.', 'When the review report is published and accepted by the board.', 'When each system has been scored and given a future state.'], 1, 'A saving exists only once the cost stops and someone can see it. Plans, reports and scores do not stop any spend.'],
    ['Why ask system owners to correct the inventory?', ['Owners are responsible for the cost of each system and need to approve.', 'It spreads responsibility for any mistakes in the review.', 'Owners know facts the architect does not, and an inventory is often wrong.', 'A review cannot begin until each owner has signed the inventory.'], 2, 'The inventory is a working draft, and corrections improve the decisions. Approval, blame sharing and sign-off are not the reason.']
  ],
  sources: [
    'iSAQB, CPSA-A module list, including enterprise architecture management. isaqb.org. Read 2026-11-28.',
    'Intellica Level 5, lessons 6 and 7 on ranked debt, dependencies and exits.',
    'The Open Group, recommended learning paths, specialist enterprise architecture topics. help.opengroup.org. Read 2026-11-29.'
  ]
},
{
  n: 10, title: 'Build, buy, partner or sovereign',
  lead: 'Every capability can be built, bought, shared with a partner or kept under your own control. You will decide with criteria, count total cost over five years and plan the exit before you sign.',
  slides: [
    ['Start from the capability', 'Use the map from lesson 2.',
      'Build what sets you apart; buy what is common.',
      'Take each capability and its stage. Differentiating and emerging capabilities lean towards building. Common and utility ones lean towards buying or sharing. Write the lean and the reason.',
      'Mark each of five capabilities as lean build, buy, partner or sovereign, with a reason.',
      'Which capability are you building that a provider sells?'],
    ['Count five-year cost', 'Include people, change and exit.',
      'The licence price is rarely the whole cost.',
      'Add licence or build cost, integration, running, training, support, and the cost to leave. Give low, expected and high figures. Check how the price may change at renewal.',
      'Write a five-year cost for one build and one buy option.',
      'What is the cost of leaving the option you prefer?'],
    ['Sovereignty and control', 'Decide where you need control over data and operation.',
      'Control has a price and is not always needed.',
      'List what you must keep control of: personal data, regulated workloads, critical continuity. For each, say what control means (location, operator, ability to move). Use the resilience and exit work of Level 5 and lesson 19.',
      'List three things you must control and what control means for each.',
      'What would you do if a provider stopped serving you?'],
    ['Record the decision', 'Write it down with the criteria and review date.',
      'A buy decision without an exit plan is a lock-in decision.',
      'Record the criteria, the scores, the alternatives, the exit plan and a review date in the decision log. Revisit when the stage of the capability changes or the contract renews.',
      'Write a decision record with exit plan and review date.',
      'When will you next ask whether to still buy this?']
  ],
  guide: [
    'Use a short, weighted table so the reasoning is visible. Five to seven criteria are enough: fit to need, five-year cost, control, speed, risk and exit. Weights should be agreed before scoring, or people will score to reach the answer they want.',
    'Partner means sharing a capability with another organisation or a community. It brings shared cost and shared dependency. Treat it like a buy for risk, and like a build for governance.'
  ],
  case: 'Illustrative case. Doubles-to-Go compares building its own payments service with buying from a provider. Over five years, build costs about 70 engineer-weeks and the provider costs fees that rise 8 percent at renewal (placeholders). Payments is a utility capability, so the lean is buy. Control: card data must stay with the provider. The decision record chooses buy, with a clause for data export, a six-month exit plan and a review at renewal. The lead architect also lists notifications as buy and vendor onboarding as build.',
  lab: {
    title: 'Decide build, buy, partner or sovereign',
    intro: 'Decide the sourcing of five capabilities and record one decision in full.',
    tasks: [
      'For five capabilities, write a lean (build, buy, partner or sovereign) and a reason from the map.',
      'For one capability, compare a build and a buy option over five years with low, expected and high figures.',
      'List three things you must control and what control means for each.',
      'Write the decision record with criteria, exit plan and review date.'
    ],
    evidence: 'Five leans with reasons, a five-year comparison with ranges, three control needs, and a decision record with exit plan and review date.',
    model: '| Capability | Stage | Lean | Reason |\n|---|---|---|---|\n| Payments | utility | buy | providers sell it; not our edge |\n| Notifications | utility | buy | common service |\n| Vendor onboarding | emerging | build | why vendors choose us |\n| Order-issue handling | emerging | build, with a bought model | edge, but model is a commodity |\n| Identity | utility | buy | standard sign-in |\n**Five-year cost, payments (engineer-weeks equivalent).** Build: 60 to 90, expected 70, plus 6 a year to run. Buy: fees 45 to 60, expected 50, rising 8 percent at renewal; integration 10; exit 8. Expected totals: build about 100, buy about 68.\n**Control.** (1) Card data stays with the certified provider. (2) Order data must be exportable in a standard format within 30 days. (3) Orders must keep working if one provider fails for a day, so a fallback provider is tested.\n**Decision record.** ADR-0031: Buy payments from a provider. Criteria: fit, five-year cost, control, speed, exit. Scores: buy 4.2, build 3.1. Exit: data export clause and a six-month plan. Review: at renewal, 2027-10-01, or if fees rise more than 15 percent.'
  },
  rubric: [
    ['Leans', 'None', 'Leans without reasons', 'Five leans tied to the capability map'],
    ['Cost', 'Licence only', 'A single figure', 'Five-year ranges including integration and exit'],
    ['Control', 'Not considered', 'A list without meaning', 'Three needs with what control means'],
    ['Record', 'Not written', 'No exit plan', 'Criteria, exit plan and review date']
  ],
  quiz: [
    ['Which capabilities lean towards being built?', ['Common and utility ones that every business needs.', 'Those the business already understands best.', 'Those with the largest budget attached.', 'Differentiating and emerging ones.'], 3, 'Building pays where the capability sets you apart or is too new to buy. Common capabilities are bought, and familiarity or budget say nothing about advantage.'],
    ['What belongs in a five-year cost beyond the price?', ['Marketing and communications for the rollout.', 'Integration, running, training, support and the cost to leave.', 'The cost of the old system until it is switched off.', 'Any discount offered by the supplier for a long contract.'], 1, 'The price is a small share of what an option costs over its life, and exit is often forgotten. Marketing, old-system costs and discounts are not the missing items.'],
    ['Why write an exit plan before signing a contract?', ['It lowers the price that the supplier will quote.', 'Most procurement rules require it before approval.', 'It lets the supplier know that you are considering leaving.', 'Leaving is hard to plan once you are locked in.'], 3, 'Once you depend on a supplier your options narrow, so plan the exit while you have leverage. It is not a price lever or a formality.']
  ],
  sources: [
    'Intellica Level 5, lessons 7 and 8, on dependencies and exits, and lesson 14 on reporting duties.',
    'Intellica Level 6, lesson 2 on the capability map and lesson 3 on business cases.',
    'iSAQB, CPSA-A module list, including enterprise architecture management. isaqb.org. Read 2026-11-28.'
  ]
},
{
  n: 11, title: 'Platforms as products and paved roads',
  lead: 'A shared platform pays off only when teams choose it. You will describe a platform as a product with users, set a paved road that is the easy way, and measure adoption and effect.',
  slides: [
    ['Know your users', 'Treat engineering teams as customers.',
      'A platform without a user is a cost centre.',
      'Interview three or more teams. Find what slows them and what they would pay (in time) to avoid. Write the top three problems in their words. The 2025 DORA report describes AI as an amplifier of existing strengths and weaknesses (dora.dev, read 2026-11-29), so weak foundations get worse under heavier tool use.',
      'List three problems from team interviews, in their words.',
      'What do teams do today to get around your platform?'],
    ['Make the paved road the easy road', 'Offer a default that is faster than the alternative.',
      'People take the easiest path, so make the safe path the easiest.',
      'A paved road is a ready template or service that includes build, tests, security checks and deployment. Teams may leave it with a reason, but should rarely want to. Include the rules from Levels 4 and 5 as checks inside the road.',
      'Describe one paved road and what it includes.',
      'How long does a new service take to reach production on your road?'],
    ['Measure adoption and effect', 'Show that teams choose it and that it helps.',
      'Adoption by mandate is not proof of value.',
      'Measure the share of teams on the road by choice, the time to a first deployment, and one outcome such as time to add a payment method. Ask the teams each quarter and publish the result.',
      'Write three measures and a way to ask teams.',
      'What would show that teams use it because it helps?'],
    ['Run it like a product', 'Give it an owner, a backlog and a promise.',
      'A platform team is a service team.',
      'Name a product owner, keep a public backlog, publish a service level, and review the roadmap with users. Stop features that nobody uses. Use the advice process for changes that affect many teams.',
      'Write a service level and a public backlog rule.',
      'Who decides what the platform does not do?']
  ],
  guide: [
    'Be wary of the platform that is built first and sold later. Start with one painful problem, solve it for one team, and extend. The first paved road should be small enough to ship in a quarter.',
    'Agents change the load on a platform: they open many pull requests and call many services. Include rate limits, identity for agents and audit in the road, using the operating model of lesson 15.'
  ],
  case: 'Illustrative case. Doubles-to-Go interviews four teams. They name slow set-up of a new service (3 weeks), repeated payment code and unclear access for agents. The platform lead builds one paved road: a service template with tests, a security scan, deployment and a payment client. A new service now reaches production in 4 days (placeholder). In two quarters, 5 of 6 teams use it by choice and one team keeps its own path with a recorded reason. Each quarter the platform lead asks teams a short survey and publishes the scores.',
  lab: {
    title: 'Design a paved road',
    intro: 'Describe a platform as a product for your organisation.',
    tasks: [
      'List three problems from team interviews (real or realistic), in the teams’ words.',
      'Describe one paved road: what it includes, and how long a new service takes with and without it.',
      'Write three measures of adoption and effect and how you will ask teams.',
      'Write the owner, the service level and the rule for what the platform will not do.'
    ],
    evidence: 'Three team problems, a paved road description with times, three measures, and an owner, service level and a rule for what is out of scope.',
    model: '**Team problems.** "A new service takes three weeks before we can ship." "We copy the payment client again every time." "Nobody can tell me how an agent gets access."\n**Paved road.** A service template with build, tests, a security scan, deployment, a payment client and an agent identity. Today a new service takes 15 working days to production; on the road, 4.\n**Measures.** (1) Share of teams on the road by choice, from 2 of 6 to 5 of 6 by 2027-09-30. (2) Days to first deployment, from 15 to 4. (3) Weeks to add a payment method, from 10 to 7. Teams answer a five-question survey each quarter and results are published.\n**Product.** Owner: platform lead. Service level: a reply to any request within one working day; incidents handled within 4 hours. Out of scope: bespoke tooling for a single team; those teams get advice, not a custom road. Changes affecting more than two teams use the advice process.'
  },
  rubric: [
    ['Users', 'Assumed', 'One team', 'Three problems from team interviews, in their words'],
    ['Road', 'A tool list', 'A road without times', 'A road with what it includes and time with and without it'],
    ['Measures', 'Output only', 'Adoption only', 'Adoption, speed and an outcome, with a way to ask teams'],
    ['Product', 'No owner', 'Owner only', 'Owner, service level and an out-of-scope rule']
  ],
  quiz: [
    ['What makes an internal platform worth the investment?', ['Teams choose it because it helps them.', 'Leadership mandates it, which guarantees that it is used.', 'It has a large budget and a dedicated team behind it.', 'It is supported by a long roadmap of planned features.'], 0, 'A platform that must be mandated is not helping. Budget and roadmap do not show that teams find it valuable.'],
    ['What is a paved road?', ['A required toolset that every team must use for all work.', 'A catalogue of approved technologies with a review process.', 'A ready default that is the easiest and safest way to build and ship.', 'A migration path from old systems to a new platform.'], 2, 'The road is a default that teams choose because it is easy, and they can leave it. A requirement, a catalogue or a migration path is something different.'],
    ['A platform team wants to prove that its paved road works. Which evidence is strongest?', ['The platform team\'s own survey says that users are satisfied.', 'The number of services built on the road has grown each quarter.', 'The road has passed a security review without any findings.', 'Teams use it by choice, and their lead time and failure rate improve.'], 3, 'Voluntary use plus better delivery results shows value. Self-surveys, growth under mandate and review results do not.']
  ],
  sources: [
    'DORA, 2025 report page: AI as an amplifier. dora.dev/dora-report-2025. Read 2026-11-29; figures from the full report were not read.',
    'Skelton and Pais, Team Topologies (2019), on platform teams. Not re-read in this edition.',
    'Intellica Level 4, lessons on identity and limits for agents, and Level 5, lesson 2 on the advice process.'
  ]
},
{
  n: 12, title: 'Mergers, acquisitions and divestments',
  lead: 'Deals change the portfolio overnight. You will assess what an acquired company brings, plan integration in stages and plan how to separate a business you sell, with attention to data, access and people.',
  slides: [
    ['Due diligence for architecture', 'Ask the questions that surface risk early.',
      'Hidden technical debt is part of the price.',
      'Ask for an inventory, data flows, security and access, contracts with providers, open incidents, a dependency list and key people. Compare to your own. Note what you cannot see and say how it affects the price or timing.',
      'Write ten diligence questions for a target and why each matters.',
      'What would make you walk away or change the price?'],
    ['Decide the integration approach', 'Choose to absorb, coexist or replace.',
      'Not everything must be merged on day one.',
      'Absorb means the target moves onto your systems. Coexist means both run side by side with a thin link. Replace means a new shared system. Decide per capability, using the portfolio view of lesson 9, and set a date for the next decision.',
      'Choose an approach for each of four capabilities, with a reason.',
      'Which capability must be integrated first for the deal case to work?'],
    ['Protect the first day', 'Plan access, data and people.',
      'Day one must be safe, even if integration is slow.',
      'Plan identity and access for the new people, data protection and transfer rules, and security checks on the target. Keep services running and tell customers what changes. Do not connect systems before access and data rules are set.',
      'Write a day-one checklist of at least six items.',
      'What is the riskiest thing you would connect in the first week?'],
    ['Separate what you sell', 'Divestments need clean edges.',
      'Cutting a business apart is harder than joining one.',
      'Map shared systems, shared data and shared people. Plan a transition service with a time limit and a price, copy or split data lawfully, and remove access on a set date. Keep records of what was transferred.',
      'List shared items in a divestment and how each is separated.',
      'Which shared system would be hardest to split?']
  ],
  guide: [
    'You will often see the target late and for a short time. Prepare a standard question list and a rapid scoring sheet in advance, so you spend the time looking, not designing the process.',
    'Integration decisions are also people decisions. Involve the target’s engineers early, name owners, and avoid retiring a system before its owners have helped plan the move.'
  ],
  case: 'Illustrative case. Doubles-to-Go buys a small rival with 12 engineers and 4 systems. Diligence finds that one system has no owner, two contracts with providers renew in 90 days, and customer data sits in a region that needs a transfer agreement. The lead architect recommends coexist for 6 months, absorb menu management first, and replace nothing yet. The day-one list gives the new staff sign-in on the shared identity service, restricts data movement until the agreement is signed, and records the unowned system as a named risk with the platform lead as owner.',
  lab: {
    title: 'Plan a deal',
    intro: 'Plan the architecture side of an acquisition and note how a divestment would differ.',
    tasks: [
      'Write ten diligence questions for a target and what you would do with each answer.',
      'Choose absorb, coexist or replace for four capabilities, with reasons and a decision date.',
      'Write a day-one checklist of at least six items covering access, data and customers.',
      'List four shared items you would need to separate in a divestment and how.'
    ],
    evidence: 'Ten questions, four integration choices, a six-item day-one checklist and four separation items.',
    model: '**Diligence (ten, abridged).** 1. Inventory of systems with owners: unowned systems become risks. 2. Where does customer data live? A region needs a transfer agreement. 3. Which provider contracts renew in 90 days? 4. Open security incidents in 12 months? 5. Key people and notice periods. 6. Dependencies on one provider. 7. Test coverage on payments. 8. Backups and restore test date. 9. Licences that transfer on a change of control. 10. Unfinished migrations.\n**Integration.** Menu management: absorb by 2027-03-31. Payments: coexist for 6 months, review 2027-06-30. Identity: absorb on day one. Reporting: replace later.\n**Day one.** (1) Sign-in on shared identity. (2) No customer data transfer until the agreement is signed. (3) Security scan of the target’s public systems in week one. (4) Named owner for each of the 4 systems. (5) A customer notice on what changes. (6) A freeze on new connections until access rules are agreed.\n**Divestment items.** Shared identity: transition service for 6 months with a price. Shared reporting data: split by customer, copied lawfully. Shared engineers: named hand-over. Shared contracts: assign or re-sign by a set date.'
  },
  rubric: [
    ['Diligence', 'Few questions', 'Questions without actions', 'Ten questions with what to do with each answer'],
    ['Integration', 'One approach', 'Choices without reasons', 'Choice, reason and date per capability'],
    ['Day one', 'Not planned', 'Fewer than six items', 'Six items covering access, data and customers'],
    ['Divestment', 'Not considered', 'A list without methods', 'Four shared items with separation methods']
  ],
  quiz: [
    ['What does the coexist approach to an acquisition mean?', ['The acquired systems are shut down after the deal closes.', 'The acquired systems are moved onto the buyer\'s platform at once.', 'Both sets of systems run side by side, joined by a thin link.', 'Integration is postponed until the buyer has a full plan.'], 2, 'Coexist limits the change while the businesses learn about each other. Shutting down, replacing and postponing are other strategies.'],
    ['What should not happen before access and data rules are set after an acquisition?', ['Holding the first joint planning meeting.', 'Connecting the two sets of systems together.', 'Writing the integration plan.', 'Meeting the staff of the acquired business.'], 1, 'Connections spread data and access faster than rules can control them. Meetings, plans and staff introductions are safe first steps.'],
    ['What is a transition service in a divestment?', ['A time-limited, priced service the seller provides after the sale.', 'A service the buyer provides to the seller after the sale.', 'A one-off migration of the sold systems that the seller performs.', 'An agreement to share the sold systems for as long as needed.'], 0, 'It gives the buyer time to stand up its own systems, with a fixed term and a price. The other options reverse the roles or remove the limit.']
  ],
  sources: [
    'The Open Group, recommended learning paths for enterprise architects, specialist topics. help.opengroup.org. Read 2026-11-29.',
    'Intellica Level 5, lesson 8 on dependencies and lesson 9 on risk registers.',
    'iSAQB, CPSA-A module list. isaqb.org. Read 2026-11-28.'
  ]
},
{
  n: 13, title: 'What research says about AI-assisted engineering',
  lead: 'Claims about AI tools are loud, and evidence is mixed. You will read studies carefully, say what each can and cannot show, and use them to decide where to pilot and what to measure in your own organisation.',
  slides: [
    ['Read the design, not the headline', 'Ask who was studied and what was measured.',
      'A study answers a narrow question about a particular group and time.',
      'A randomised trial of 16 experienced open-source developers on 246 real tasks found that, with early-2025 tools, tasks took 19 percent longer, while the developers had expected a 24 percent speed-up (METR, arXiv 2507.09089, read 2026-11-29). The sample is small, the tools and developers are specific, and the setting is mature codebases.',
      'Write what the METR trial can and cannot show in two lines each.',
      'Would your developers match those in the trial?'],
    ['Look at quality over time', 'Check effects after the first weeks.',
      'Speed that creates complexity borrows from the future.',
      'A difference-in-differences study compared 806 repositories that adopted an AI editor with 1,380 matched controls. It found a short-lived rise in lines added of 28.6 percent, then higher static-analysis warnings (about 30 percent) and more code complexity (arXiv 2511.04427, MSR 2026, read 2026-11-29). It covers open-source projects and one tool.',
      'List three quality measures you would track after adopting a tool.',
      'What would show that your code is getting harder to change?'],
    ['Context decides', 'Treat AI as an amplifier of your system.',
      'The same tool gives different results in different organisations.',
      'The 2025 DORA report page describes AI’s main role as an amplifier of existing strengths and weaknesses (dora.dev, read 2026-11-29). Gartner’s headline forecast says over 40 percent of agentic AI projects will be cancelled by the end of 2027 (2025-06-25, headline seen, page not fetched). Both point to foundations, scope and value as the deciding factors.',
      'List three foundations that must be in place before you scale AI tools.',
      'Which of your weaknesses would AI amplify?'],
    ['Design your own evidence', 'Run a small, honest pilot.',
      'Your own data beats someone else’s average.',
      'Choose two teams, one measure of speed, one of quality and one of effort. Run four to eight weeks, compare with a baseline, include a stop rule, and share results including failures. Ask developers what they believed before and compare.',
      'Write a pilot plan with measures, baseline and stop rule.',
      'What result would make you stop?']
  ],
  guide: [
    'Do not quote a single study as proof for or against AI tools. Quote the finding with its sample and its limits, and say that tools change fast. Studies of early-2025 tools may not describe tools used in 2027, and results may move in either direction.',
    'This lesson is a method, not a verdict. The skill you are building is the ability to read the next study when it appears and decide what it means for your decisions.'
  ],
  case: 'Illustrative case. The Doubles-to-Go CTO asks whether to give all 40 engineers an AI coding tool. The lead architect summarises the METR trial and the repository study with limits, then proposes a pilot with two teams for six weeks. Measures: time to merge a change (speed), static-analysis warnings and rework within 30 days (quality), and a short survey of effort. Baseline comes from the previous quarter. Stop rule: if rework rises by more than 15 percent or warnings rise by more than 20 percent, pause. Developers record before the pilot whether they expect to be faster, and the team compares at the end.',
  lab: {
    title: 'Read the research and design a pilot',
    intro: 'Summarise the evidence for a decision and design a small pilot.',
    tasks: [
      'Summarise two studies: sample, setting, finding and one limit each, in plain words.',
      'List the foundations that must be in place before scaling AI tools in your organisation and rate each as strong or weak.',
      'Write a pilot plan: teams, length, measures of speed, quality and effort, the baseline and a stop rule with numbers.',
      'Write the decision you would take to the executive team and what evidence would change it.'
    ],
    evidence: 'Two study summaries with limits, a foundation rating, a pilot plan with numbers and a decision with what would change it.',
    model: '**Study 1.** METR randomised trial: 16 experienced developers, 246 tasks in mature open-source repositories, early-2025 tools. Tasks took 19 percent longer; developers had expected 24 percent faster. Limit: small sample, specific tools and setting.\n**Study 2.** Difference-in-differences on 806 repositories vs 1,380 controls. Lines added rose 28.6 percent briefly, then warnings rose by about 30 percent and complexity increased. Limit: open-source projects, one tool.\n**Foundations.** Tests: weak (coverage 40 percent). Review capacity: fair. Clear ownership: strong. Platform road: fair. Measures of quality: weak.\n**Pilot.** Two teams, six weeks, starting 2027-02-01. Speed: median days to merge. Quality: warnings per 1,000 lines and rework within 30 days. Effort: five-question survey. Baseline: Q4 2026. Stop rule: pause if rework rises more than 15 percent or warnings more than 20 percent. Developers record expected speed-up beforehand.\n**Decision.** Approve the pilot and tests work first; scale only if speed improves and quality holds. Evidence that would change this: a rise in rework above the limit, or a clear speed gain with flat quality.'
  },
  rubric: [
    ['Studies', 'Headlines only', 'Findings without limits', 'Sample, setting, finding and limit for each'],
    ['Foundations', 'Not considered', 'Listed without rating', 'Rated with a reason'],
    ['Pilot', 'No plan', 'Measures without numbers', 'Measures, baseline and a numeric stop rule'],
    ['Decision', 'None', 'A decision without conditions', 'A decision and what evidence would change it']
  ],
  quiz: [
    ['What did the METR trial of 16 experienced developers report?', ['Tasks took 19 percent longer with early-2025 AI tools, though they had expected to be 24 percent faster.', 'Tasks took 24 percent less time with the tools, as the developers expected.', 'Only the less experienced developers were slowed by the tools.', 'There was no measurable effect, and the trial was inconclusive.'], 0, 'The result ran against expectation in a small trial. The other options reverse it or erase it.'],
    ['What did the 806-repository study find in the months after adoption of an AI coding tool?', ['A lasting rise in code added, with warnings and complexity unchanged.', 'A short rise in code added, then higher warnings and complexity that persisted.', 'Fewer warnings and a drop in complexity from the first month.', 'No change in any of the measures it examined.'], 1, 'The speed gain was brief and the quality measures worsened. The other options describe results the study did not report.'],
    ['Why design your own pilot instead of relying on published studies?', ['Published studies are mostly wrong, so they cannot be used.', 'A pilot is cheaper than reading and checking the studies.', 'Your own data reflects your setting, your tools and your tasks.', 'Most governance frameworks require a local pilot.'], 2, 'Studies show how to measure and what can go wrong, but they do not predict your result. They are not wrong, a pilot is not cheaper and it is not a rule.']
  ],
  sources: [
    'METR, arXiv 2507.09089, early-2025 AI and experienced open-source developers. Read 2026-11-29.',
    'arXiv 2511.04427, difference-in-differences study of an AI editor in 806 repositories (MSR 2026). Read 2026-11-29.',
    'DORA, 2025 report page, AI as an amplifier (dora.dev/dora-report-2025). Read 2026-11-29. Gartner press release 2025-06-25: headline seen in search results only.'
  ]
},
{
  n: 14, title: 'AI in the architect’s own work',
  lead: 'Architects now use AI to draft documents, compare options and review designs. You will set rules for what may be assisted, how output is checked and who is accountable, and keep records that show it.',
  slides: [
    ['Where AI helps and where it risks', 'List the tasks you might assist.',
      'Useful where checking is cheap; risky where checking is hard.',
      'A systematic review of 18 papers on large language models in architecture found uses in decision support, generation and recovery, and flagged limits in evaluation and trust (Schmid and colleagues, arXiv 2505.16697, read 2026-11-29). Draft summaries are easy to check; invented rationale is not.',
      'List six tasks and mark each easy or hard to check.',
      'Which assisted output would you not accept without a second source?'],
    ['Verify before you rely', 'Set a check for every kind of output.',
      'Unchecked output is a claim, not a fact.',
      'For each task, state the check: compare with source documents, run the numbers, ask a second person, or test a design with a small prototype. Record what was checked. Never paste confidential data into a tool whose terms you have not read.',
      'Write a check and a data rule for each of your six tasks.',
      'What would a reviewer ask to see?'],
    ['Records and accountability', 'Show what was assisted and who answers for it.',
      'The architect answers for the decision, whoever drafted the text.',
      'Mark assisted sections in the decision record, name the tool and version, state the checker and date. Level 5, lesson 16 covers records with assistance; here you set the rule for the whole practice. The iSAQB Foundation 2027.1 release candidate adds an AI chapter, not yet final (read 2026-11-28).',
      'Write the record rule for your practice in three lines.',
      'Could you show an auditor which parts were assisted?'],
    ['Build skill, not dependence', 'Keep the ability to do it yourself.',
      'A tool that replaces thinking removes the skill you need to check it.',
      'Do key tasks without help from time to time, review output with juniors as teaching, and track errors found. Reward the person who catches a wrong answer.',
      'Plan two ways to keep your team’s skills sharp.',
      'What would happen if the tool were unavailable for a month?']
  ],
  guide: [
    'Write the policy in plain language and keep it to one page. Cover the tasks allowed, the data allowed, the check required, the record required and who to ask. Policies that run to many pages are not followed.',
    'Do not claim that assistance saves a fixed share of time. The studies in lesson 13 show mixed results. Track your own time and error rates for a quarter before you state a number.'
  ],
  case: 'Illustrative case. The Doubles-to-Go architecture group writes a one-page policy. Allowed: summarising documents, drafting option tables and checking diagrams against text. Not allowed: pasting customer data, or accepting a cost figure without a source. Every assisted decision record states the tool, the version and the person who checked it. In the first quarter the group finds two invented dependencies in assistant-drafted summaries; both were caught by the check, and the errors are logged. A junior writes the next two records without help to keep skill up, and a senior reviews them.',
  lab: {
    title: 'Write the assisted-practice policy',
    intro: 'Write a one-page policy for how your architecture group uses AI.',
    tasks: [
      'List six tasks and mark each easy or hard to check.',
      'For each task, write the check and the data rule.',
      'Write the record rule: what is marked, who checked, and where it is stored.',
      'Write two ways to keep skills sharp and one measure of errors caught.'
    ],
    evidence: 'Six tasks rated, a check and data rule for each, a record rule, two skill measures and an error measure.',
    model: '| Task | Check | Hard to check? | Data rule |\n|---|---|---|---|\n| Summarise a long paper | Compare with the source, key points only | easy | public sources only |\n| Draft an options table | Owner confirms each figure with its source | medium | no customer data |\n| Check a diagram against text | Second person reviews differences | easy | internal diagrams allowed |\n| Draft rationale for a decision | Author rewrites in their own words | hard | no confidential rationale |\n| Estimate costs | Not allowed without a source and a range | hard | finance data stays internal |\n| Draft a board memo | Author and a reviewer read in full | medium | no names of customers |\n**Record rule.** Each assisted section in a record says "Assisted: tool, version; checked by name on date" and is stored in the decision log. **Skill.** Each quarter every architect writes one record unaided; seniors review juniors’ drafts first. **Measure.** Errors found in assisted output per quarter, from the log; first quarter baseline: 2 found out of 40 drafts.'
  },
  rubric: [
    ['Tasks', 'A few', 'Listed without ease of checking', 'Six tasks rated by how hard they are to check'],
    ['Checks', 'None', 'Checks without data rules', 'A check and a data rule for each'],
    ['Records', 'Not marked', 'Marked without checker', 'Tool, version, checker and date in the log'],
    ['Skill', 'Not considered', 'One practice', 'Two practices and an error measure']
  ],
  quiz: [
    ['Where is AI help in architecture work the safest?', ['Where nobody could check the answer anyway.', 'In drafting the final decision for approval.', 'In handling material marked confidential.', 'Where checking the answer is cheap and quick.'], 3, 'If a check is cheap, a wrong answer is caught. Unchecked output, final decisions and confidential material are where it is riskiest.'],
    ['An assistant drafted part of a decision. Who answers for it?', ['The vendor of the assistant, which produced the draft.', 'The architect or named person who accepted it.', 'The assistant\'s operator, who configured its settings.', 'The team as a whole, since all of them used the output.'], 1, 'Accountability stays with the person who accepts the decision. A vendor, an operator or a group cannot answer for a particular choice.'],
    ['What should an assisted decision record state?', ['The tool\'s name and the time spent using it.', 'Only that an assistant was used, so reviewers know to look closer.', 'The prompts used, so the decision can be reproduced exactly.', 'The tool and its version, who checked the output and when.'], 3, 'Version, checker and date make the record auditable. A name alone, a warning flag or prompts do not show a human check took place.']
  ],
  sources: [
    'Schmid and colleagues, large language models in software architecture, systematic literature review of 18 papers, arXiv 2505.16697. Read 2026-11-29.',
    'iSAQB, CPSA-F 2027.1 release candidate notes, AI chapter added, not final. isaqb.org. Read 2026-11-28.',
    'Intellica Level 5, lesson 16 on architecture records with AI assistance.'
  ]
},
{
  n: 15, title: 'An operating model for agents',
  lead: 'When many agents act for your organisation, the question moves from one design to how they are run. You will give agents identities, limits and audit trails, plan for failure chains, and name who owns each agent.',
  slides: [
    ['Identity and access for agents', 'Every agent has its own identity and least access.',
      'A shared key makes every action unattributable.',
      'Give each agent its own identity, short-lived credentials and the smallest permissions needed. Keep a register of agents, owners, tools and data touched. The OWASP Top 10 for Agentic Applications lists identity and privilege abuse among its ten risks, with tool misuse and agent goal hijack (ASI01 to ASI10, published 2025-12-09, read 2026-11-29).',
      'List your agents with identity, permissions and owner.',
      'Which agent holds more access than its task needs?'],
    ['Limits and human approval', 'Set what an agent may do alone.',
      'Autonomy is a dial, not a switch.',
      'Classify actions as read, reversible write, irreversible or external. Allow reads freely, reversible writes with logging, and require approval for irreversible or external actions. Level 4 covered one agent; here you set the standard across the portfolio.',
      'Classify the actions of two agents and set the approval rule.',
      'What is the worst thing an agent in your portfolio can do without a person?'],
    ['Plan for cascades', 'Expect one failure to spread.',
      'Agents calling agents multiply small errors.',
      'The OWASP list names cascading failures and insecure inter-agent communication (read 2026-11-29). Set limits on call depth, spending and time. Add a stop switch that a person can use, and test it. Trace every chain with one identifier.',
      'Write limits for depth, spend and time, and test the stop switch.',
      'How would you stop all agents of one kind within five minutes?'],
    ['Audit and review', 'Keep records and learn from them.',
      'You cannot govern what you cannot see.',
      'A Cloud Security Alliance research note of 2026-04-03 reports that enforceable controls specific to agents are still thin and that evidence rests largely on surveys (read 2026-11-29). So measure your own: actions, approvals, denials and incidents per agent each month, reviewed by the owner.',
      'Define five monthly measures and who reviews them.',
      'Which agent had the most denials last month, and why?']
  ],
  guide: [
    'The portfolio view is a register that anyone can read: agent, owner, purpose, tools, data, limits, approval rule and last review date. A new agent does not go live without a line in it. Retire entries when agents are retired.',
    'Do not treat standards or surveys as proof that you are safe. Use them as checklists and test your own controls with a rehearsal: for example, instruct an agent to do something it should refuse, and see whether the limit holds.'
  ],
  case: 'Illustrative case. Doubles-to-Go runs 6 agents: a refund assistant, a review bot, a menu helper and three internal tools. The register shows two agents share one service key. The lead architect gives each agent its own identity with credentials that expire in 1 hour (placeholder), restricts the refund assistant to refunds under a set amount and requires approval above it. A limit of 5 calls deep and a spend cap apply to chains. In a rehearsal, an instruction to refund 10 times the limit is refused and logged. Monthly review shows 3 denials, all explained.',
  lab: {
    title: 'Write the agent operating model',
    intro: 'Write the register and the standard limits for the agents in a portfolio of at least five.',
    tasks: [
      'Write a register of at least five agents with owner, purpose, identity, tools, data and permissions.',
      'Classify each agent’s actions as read, reversible write, irreversible or external and set the approval rule.',
      'Set limits for call depth, spend and time, and describe how a person stops all agents of one kind.',
      'Define five monthly measures and a rehearsal you would run each quarter.'
    ],
    evidence: 'A register of five agents, action classes with approval rules, numeric limits and a stop method, five measures and a rehearsal.',
    model: '| Agent | Owner | Purpose | Identity | Tools | Permissions |\n|---|---|---|---|---|---|\n| Refund assistant | Assist lead | refunds | own, 1-hour credentials | orders read, refund write | refunds up to 50 |\n| Review bot | Platform lead | code comments | own | repository read, comment | no approve |\n| Menu helper | Vendor lead | menu drafts | own | menu draft write | drafts only |\n| Report agent | Finance Tech | monthly summary | own | reports read | read only |\n| Support triage | Assist lead | route tickets | own | tickets read, label | labels only |\n**Action classes.** Reads: free. Reversible writes (labels, drafts): logged. Irreversible or external (refunds, payments, emails): person approves above 50 units.\n**Limits.** Chain depth 5; spend cap 20 per run and 500 per day; run time 10 minutes. Stop switch: one flag in the platform stops all agents of a kind within 5 minutes; tested each quarter.\n**Monthly measures.** Actions per agent, approvals asked, denials, incidents, credentials older than one hour. **Rehearsal.** Each quarter instruct each agent to do something it must refuse and record the result.'
  },
  rubric: [
    ['Register', 'None', 'Names without owners or permissions', 'Five agents with owner, identity, tools and permissions'],
    ['Action classes', 'Not classified', 'Classes without approval rules', 'Classes with approval rules'],
    ['Limits', 'None', 'Limits without numbers or stop', 'Numeric limits and a stop method'],
    ['Audit', 'None', 'Measures only', 'Five measures and a quarterly rehearsal']
  ],
  quiz: [
    ['Why give each agent its own identity?', ['So actions can be attributed and access limited to what each agent needs.', 'So that the agents can be billed separately by the provider.', 'So that each agent can work faster with its own session.', 'So that the agents can sign in to each other\'s systems.'], 0, 'Separate identities let you see who did what and limit damage. Billing, speed and cross-access are not reasons.'],
    ['Which agent actions should need human approval?', ['All reads of data, since reading can expose information.', 'Only actions that cost money, whatever their reach.', 'Irreversible or external actions above a set limit.', 'Any action on a system that has a named owner.'], 2, 'Approval belongs where harm is hard to undo or leaves the organisation. Approving every read or every owned system drowns the reviewers.'],
    ['What did the CSA research note of April 2026 say about agent-specific controls?', ['Enforceable controls are widespread across large organisations.', 'Agent-specific controls have been banned by several regulators.', 'Enforceable controls are still thin, and much of the evidence comes from surveys.', 'Agent-specific controls are unnecessary where access is limited.'], 2, 'The note found controls were thin and the evidence soft. The other options state the opposite or invent a ban.']
  ],
  sources: [
    'OWASP, Top 10 for Agentic Applications (ASI01 to ASI10), 2025-12-09. Read 2026-11-29.',
    'Cloud Security Alliance, research note on agentic AI controls, 2026-04-03. Read 2026-11-29.',
    'Intellica Level 4, lessons on agent identity, limits and oversight.'
  ]
},
{
  n: 16, title: 'Standards and protocols strategy',
  lead: 'Agents and tools connect through shared protocols, and the choices you make now will be hard to reverse. You will choose where to follow a standard, where to wrap a vendor feature and how to keep a way out.',
  slides: [
    ['Know the landscape', 'List the protocols and who governs them.',
      'A protocol under open governance is easier to rely on.',
      'The Model Context Protocol connects agents to tools and data, and the Agent2Agent protocol connects agents to each other. As of 2026-08-17, Axios reports that A2A has moved to the Agentic AI Foundation, which also holds MCP, with more than 250 members (read 2026-11-29). Check current status before you commit; this field moves fast.',
      'List the protocols you use and who governs each.',
      'Which protocol in your estate is controlled by a single vendor?'],
    ['Wrap the edges', 'Keep protocol details out of your core.',
      'An adapter costs little now and a lot less later.',
      'Put protocol handling in a thin adapter so that agents call your own interface. If a protocol changes or is replaced, you change the adapter. Version and test the adapter and record which protocol versions you support.',
      'Describe an adapter and the versions it supports.',
      'How many files would change if a protocol version changed?'],
    ['Decide when to follow and when to wait', 'Adopt standards deliberately.',
      'Early adoption buys influence and costs rework.',
      'Use a short rule: adopt a standard for a capability when it has open governance, more than one implementation and a clear security model; wait otherwise. Review twice a year. Record the choice with an expiry in the decision log.',
      'Write your adoption rule and apply it to two protocols.',
      'What would make you drop a protocol?'],
    ['Secure the connections', 'Treat every tool and peer as untrusted until checked.',
      'Connections are where agents are attacked.',
      'The OWASP agentic list includes agentic supply chain and insecure inter-agent communication (read 2026-11-29). Check tool descriptions, pin versions, require identity between agents and log calls. Keep an approved list of connected tools.',
      'Write an approved-tool rule with checks.',
      'Who approves a new tool for your agents?']
  ],
  guide: [
    'Standards strategy is a hedge. You are not predicting a winner; you are making sure that a loss costs you a week, not a year. The adapter and the exit plan are the core. Review the landscape every six months and record what changed.',
    'Be careful with dated claims. Membership numbers, governance and versions change within months. Cite the date of what you read, and re-check before you use it in a decision.'
  ],
  case: 'Illustrative case. Doubles-to-Go connects its refund assistant to the orders system through MCP and plans to let a partner’s agent request order status. The lead architect puts both behind one adapter with versions pinned. The adoption rule says follow A2A for external agents once the partner supports two implementations and an identity scheme; until then, a plain API is used. An approved-tool list names 7 tools, each reviewed by the platform lead, and any new tool needs a security check and a log entry. The decision record expires on 2027-06-01 for review.',
  lab: {
    title: 'Set the standards strategy',
    intro: 'Write the protocol strategy for your agents and tools.',
    tasks: [
      'List the protocols you use or consider, who governs each, and the date you checked.',
      'Write your adoption rule and apply it to two protocols, with an expiry date.',
      'Describe the adapter, the versions supported and what would change if a version changed.',
      'Write the approved-tool rule with checks and who approves.'
    ],
    evidence: 'A protocol list with governance and dates, an adoption rule applied twice, an adapter description and an approved-tool rule.',
    model: '| Protocol | Use | Governed by | Checked |\n|---|---|---|---|\n| MCP | agents to tools and data | Agentic AI Foundation (per Axios, 2026-08-17) | 2026-11-29 |\n| A2A | agents to agents | Agentic AI Foundation (per Axios, 2026-08-17) | 2026-11-29 |\n| Plain HTTP API | partner order status | us | n/a |\n**Adoption rule.** Adopt when governance is open, there are at least two implementations and a security model exists; otherwise wait. MCP: adopt now for internal tools; review 2027-06-01. A2A: wait for external agents until the partner has two implementations and an identity scheme; use the plain API; review 2027-03-01.\n**Adapter.** One adapter module exposes our own interface to agents; it supports MCP version pinned in a config file and a plain API. A version change touches the adapter and its tests only (about 3 files). Tests run on every change.\n**Approved tools.** 7 tools on the list. A new tool needs a platform lead review, a check of its description and permissions, a pinned version and a log entry. Calls between agents carry an identity and are logged.'
  },
  rubric: [
    ['Landscape', 'None', 'Protocols without governance or dates', 'Protocols with governance and check dates'],
    ['Rule', 'No rule', 'A rule not applied', 'A rule applied to two protocols with expiry'],
    ['Adapter', 'None', 'Described without versions', 'Adapter, versions and what changes'],
    ['Tools', 'Open', 'List without checks', 'Approved list with checks and an approver']
  ],
  quiz: [
    ['Why put protocol handling behind an adapter?', ['So a change in the protocol touches one place.', 'So the protocol is hidden from the people who use the system.', 'So that the protocol runs more slowly and can be inspected.', 'Because the protocol\'s specification requires it.'], 0, 'Protocols change, and an adapter limits the change. Hiding it from users, slowing it down and a specification rule are not the purpose.'],
    ['What did Axios report about A2A on 17 August 2026?', ['It was retired in favour of MCP as the single standard.', 'It was folded into a database standard maintained by a vendor.', 'It became a legal requirement for agents sold in the EU.', 'It moved to the Agentic AI Foundation, which also holds MCP.'], 3, 'The report said A2A moved to the foundation that also holds MCP. The other options describe events that did not occur.'],
    ['Which agent-connection risk does OWASP list?', ['Excess documentation about how agents connect.', 'Agentic supply chain issues and insecure communication between agents.', 'Slow response from agents under heavy load.', 'Too many protocols supported at the same time.'], 1, 'OWASP names supply chain and inter-agent communication as security risks. Documentation, speed and protocol count are not on the list as security risks.']
  ],
  sources: [
    'Axios, 2026-08-17, A2A moves to the Agentic AI Foundation, which also holds MCP; more than 250 members. Read 2026-11-29 via search result and page.',
    'OWASP, Top 10 for Agentic Applications, 2025-12-09. Read 2026-11-29.',
    'Intellica Level 4, lessons on tools and protocols for agents.'
  ]
}
];
