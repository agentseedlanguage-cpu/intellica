// Level 6, lessons 1-8: Strategy, business and people. Same compact format as the Level 5 part files.
// Read on their own pages on 2026-11-28 and 2026-11-29: The Open Group, recommended learning paths for enterprise architects; iSAQB CPSA-A module list;
// Cornell eCornell, Agentic AI Architecture certificate (price page, 2026-11-27); DORA 2025 report page; METR, arXiv 2507.09089; arXiv 2511.04427.
// Older references (Rumelt, Good Strategy Bad Strategy; Hohpe, The Architect Elevator; Skelton and Pais, Team Topologies; Wardley mapping) are marked "not re-read in this edition".
// Cases marked "Illustrative" are invented; every count, date and amount in a case is a placeholder, use your own.
export default [
{
  n: 1, title: 'Strategy: diagnosis, policy and action',
  lead: 'An architecture strategy is not a list of technologies. You will write a diagnosis of the real problem, a guiding policy that chooses what to do and what not to, and a small set of actions that fit together, each with an outcome and a measure.',
  slides: [
    ['Start with the diagnosis', 'Name the challenge in one honest paragraph.',
      'A strategy without a diagnosis is a wish list.',
      'Rumelt’s kernel of good strategy has three parts: a diagnosis that names the critical challenge, a guiding policy that chooses an approach, and coherent actions that carry it out (Good Strategy Bad Strategy, not re-read in this edition; a NASA APPEL summary was read 2026-11-29). Bad strategy often lists goals and calls them a plan.',
      'Write the diagnosis for your organisation in three sentences, with one number.',
      'What is the single biggest obstacle between your organisation and its goals?'],
    ['Choose and give up', 'Write a guiding policy that rules something out.',
      'If a policy rules nothing out, it is not a choice.',
      'A guiding policy says how you will face the challenge, for example “we will reduce the number of platforms from five to two” or “we will buy commodity capabilities and build only what sets us apart”. It should make some proposals easy to refuse. Test it: name a project it would stop.',
      'Write the policy, then name one project it would stop.',
      'Which popular request would your policy refuse?'],
    ['Actions that fit together', 'Pick a small set of actions that reinforce each other.',
      'Three actions that support one another beat ten that compete for the same people.',
      'Limit yourself to three to five actions. Each action names an outcome (what changes for the business) and a measure (how you will know). Check coherence: do any two actions need the same scarce team in the same quarter?',
      'Write each action as a BET line with an outcome and a measure.',
      'Which two of your actions compete for the same people?'],
    ['Strategy is a hypothesis', 'Say what would change your mind.',
      'A strategy you cannot be wrong about cannot be learned from.',
      'For each bet, write the sign that it is not working and the date you will look. Link it to the decision log of Level 5 so the record shows when you changed course and why.',
      'Add a review date and a stop sign to every bet.',
      'What result in six months would tell you a bet was wrong?']
  ],
  guide: [
    'Level 5 asked how to keep many systems healthy. This level asks what the organisation is trying to achieve and what the architecture must do about it. Keep the strategy short enough to be read in ten minutes. Long strategies are rarely read, and the actions in them are rarely checked.',
    'Be careful with the word strategy. A vision (“be the leading platform”) is not a diagnosis, and a list of technology choices is not a policy. Ask of any paragraph: does it name a challenge, a choice, or an action? If it names none, cut it.'
  ],
  case: 'Illustrative case. Doubles-to-Go is a food-ordering business with three systems and 40 engineers. The new lead architect writes a diagnosis: delivery slows because five teams each run their own payment and notification code, and two outages in a quarter came from that duplication. Her guiding policy is to share three capabilities (payments, notifications, identity) and to build nothing else that a provider sells. Actions: one shared payments service by Q3, one notification service by Q4, and a retirement plan for four duplicate copies. Each bet has an outcome (a 30 percent cut in time to add a new payment method, placeholder) and a measure. The policy rules out a request for a fifth custom notification library, and the team agrees that this is the point.',
  lab: {
    title: 'Write the strategy kernel',
    intro: 'Choose a real or realistic organisation. You will write a diagnosis, a guiding policy and three to five bets, each with an outcome and a measure.',
    tasks: [
      'Describe the organisation in two sentences and write a three-sentence diagnosis that includes one number.',
      'Write a guiding policy and name one project or request that it would stop.',
      'Write at least three bets as lines BET-1 to BET-3 with DIAGNOSIS link, OUTCOME and MEASURE.',
      'Add for each bet a stop sign and a review date, and check that no two bets need the same team in the same quarter.'
    ],
    evidence: 'A diagnosis with a number, a guiding policy that rules something out, at least three BET lines with outcome and measure, and a stop sign and review date for each.',
    model: '**Organisation.** Doubles-to-Go, a food-ordering business with 40 engineers and three systems. **Diagnosis.** Delivery is slowing because five teams each keep their own payment and notification code. Two outages in the last quarter (3 hours and 5 hours) came from that duplication, and adding a payment method now takes about 10 weeks.\n**Guiding policy.** Share three capabilities (payments, notifications, identity) and build nothing else that a provider sells. This stops the request for a fifth custom notification library.\n- BET-1: Build one shared payments service. DIAGNOSIS: duplicated payment code. OUTCOME: a new payment method in 7 weeks, down from 10. MEASURE: weeks to add a method. STOP SIGN: no team has moved by 2027-06-30. REVIEW: 2027-04-01.\n- BET-2: One notification service for all systems. DIAGNOSIS: duplicated notification code. OUTCOME: one outage cause removed. MEASURE: notification incidents per quarter, from 4 to 1. STOP SIGN: incidents do not fall after two quarters. REVIEW: 2027-07-01.\n- BET-3: Retire four duplicate copies. DIAGNOSIS: duplicated code. OUTCOME: 4 copies to 0. MEASURE: copies remaining. STOP SIGN: fewer than 2 retired by 2027-12-01. REVIEW: 2027-10-01.\n**Coherence.** BET-1 uses the payments team in Q2 and Q3; BET-2 uses the platform team in Q4, so they do not collide.'
  },
  rubric: [
    ['Diagnosis', 'A vision or a list of goals', 'A challenge without evidence', 'A challenge with a number and a cause'],
    ['Guiding policy', 'Describes what we want', 'A policy that rules nothing out', 'A choice that names what it stops'],
    ['Bets', 'Tasks with no outcome', 'Outcomes without measures', 'Each bet has an outcome and a measure'],
    ['Learning', 'No review', 'Review dates only', 'A stop sign and a review date for each bet']
  ],
  quiz: [
    ['A strategy document lists ten initiatives and no obstacle. What is missing?', ['A vision statement that the initiatives can be said to serve.', 'A diagnosis that names the challenge the initiatives are meant to overcome.', 'A budget line for each initiative, so the board can compare cost.', 'A named owner for the document, who updates it every quarter.'], 1, 'A strategy starts by naming the challenge, so actions can be judged against it. A vision, costs and an owner do not say what problem is being solved.'],
    ['Which guiding policy is a real choice?', ['We will deliver excellent, secure and scalable solutions.', 'We will use modern technology to support the business.', 'We will align technology with business goals across the portfolio.', 'We will not build custom software for payments, billing or identity; we will buy and integrate.'], 3, 'A real policy rules something out, so it settles disputes. The other three are true of almost any plan and would stop nothing.'],
    ['What does a stop sign on a bet record?', ['The result that would show the bet is wrong, and the point at which you will review it.', 'The person who may cancel the bet if it overruns its budget.', 'The date after which the bet stops receiving any funding.', 'The risks the team will accept without escalating them to the board.'], 0, 'A strategy is a hypothesis, and a stop sign says in advance what evidence would change your mind. An owner, a funding date and accepted risks do not do that.']
  ],
  sources: [
    'Rumelt, Good Strategy Bad Strategy (2011), the kernel of good strategy. Not re-read in this edition; a NASA APPEL summary of the kernel was read 2026-11-29 (appel.nasa.gov).',
    'The Open Group, recommended learning paths for enterprise architects: senior levels cover shaping architecture strategy and influencing executive decisions. help.opengroup.org. Read 2026-11-29.',
    'Intellica Level 5, lessons 1 and 2, on principles and decision records, which a strategy links to.'
  ]
},
{
  n: 2, title: 'Capability maps and situational awareness',
  lead: 'Before deciding what to build, see what the organisation can do and how mature each ability is in the market. You will list capabilities, place them on an evolution scale and decide which ones set you apart.',
  slides: [
    ['List what the organisation does', 'Write capabilities as things the business does, not as systems.',
      'A capability is an ability, such as taking payments, not a product, such as a payment gateway.',
      'Start from the business, not the systems. A capability map lists eight to fifteen abilities in plain words, grouped by area. Enterprise architecture management is a topic in the iSAQB advanced module list (read 2026-11-28); this lesson takes its practical core.',
      'List ten capabilities for your organisation in plain words.',
      'Which capability on your list is really a system name?'],
    ['Place each on an evolution scale', 'Judge how common each capability is in the market.',
      'Something rare and new is built differently from something common and cheap.',
      'Wardley maps order components by how evolved they are, from new and uncertain to a common utility (Wardley, not re-read in this edition). The idea you need is simple: a capability moves from experimental to standard, and the right way to source it changes. Treat the placement as a judgement to argue about, not a measurement.',
      'Mark each capability as new, emerging, common or utility, with one reason.',
      'Which of your capabilities was special five years ago and is now common?'],
    ['Find what sets you apart', 'Decide which capabilities are your edge.',
      'Spend your best people on the few capabilities that differentiate you.',
      'Mark the two or three capabilities that customers choose you for. Everything else is a candidate for buying or sharing. This feeds lesson 10, build, buy, partner or sovereign.',
      'Mark your differentiating capabilities and say who says so.',
      'What would a customer say you are best at?'],
    ['Use the map, with care', 'Know what the map cannot tell you.',
      'A map is a conversation tool, not a proof.',
      'Maps depend on who draws them, and placements can be wrong. Draw it with the people who run the capabilities, date it, and redraw it when something shifts. Do not use one map to justify a decision that other evidence contradicts.',
      'Add a date and a list of who took part.',
      'Who is missing from your map?']
  ],
  guide: [
    'Keep the map small and readable on one page. Show capability, evolution stage, owner team and the systems that support it. Many organisations discover that they have three systems supporting one capability and no owner for another. That finding is often worth more than the map itself.',
    'Be honest about the method. Capability maps and Wardley-style maps are practitioner tools with little formal study behind them, and different groups place the same item differently. Use them to surface assumptions, not to settle arguments.'
  ],
  case: 'Illustrative case. Doubles-to-Go lists 12 capabilities: ordering, menu management, payments, payouts, notifications, identity, delivery tracking, vendor onboarding, order-issue handling, reporting, search and promotions. The group places payments, notifications and identity as common or utility, and order-issue handling and promotions as emerging. They mark vendor onboarding and order-issue handling as differentiating, because vendors say that is why they join. The map shows that notifications has three supporting systems and no owner. The lead architect takes that to the roadmap in lesson 4 as a first item.',
  lab: {
    title: 'Draw a capability map',
    intro: 'List the capabilities of your organisation, place them on the evolution scale and decide what is differentiating.',
    tasks: [
      'List at least ten capabilities in plain words, grouped into areas.',
      'Place each capability on the scale new, emerging, common or utility, with one reason.',
      'Mark two or three differentiating capabilities and say who told you so.',
      'For each capability, list the supporting systems and the owner team, and mark any with no owner or too many systems.'
    ],
    evidence: 'At least ten capabilities with an evolution stage and a reason, two or three marked as differentiating, and systems and owners for each.',
    model: '| Capability | Stage | Reason | Differentiating | Systems | Owner |\n|---|---|---|---|---|---|\n| Ordering | common | every competitor has it | no | Orders | Orders team |\n| Payments | utility | providers sell it | no | Orders, Payouts | Payments team |\n| Payouts | common | standard batch | no | Payouts | Finance Tech |\n| Notifications | utility | providers sell it | no | Orders, Assist, Payouts | none (gap) |\n| Identity | utility | standard sign-in | no | Orders, Assist | Platform |\n| Vendor onboarding | emerging | vendors choose us for it | yes | Orders | Vendor team |\n| Order-issue handling | emerging | assistant is new | yes | Assist | Assist team |\n| Promotions | emerging | tests running | no | Orders | Growth |\n| Search | common | standard | no | Orders | Orders team |\n| Reporting | common | standard | no | all three | none (gap) |\nSource of "differentiating": three vendor interviews and the sales lead. Map drawn 2026-12-01 with five team leads. Gaps: notifications has three systems and no owner; reporting has no owner.'
  },
  rubric: [
    ['Capabilities', 'Lists of systems', 'Mixed abilities and systems', 'Ten or more abilities in plain words'],
    ['Evolution', 'No placement', 'Placement without reasons', 'A stage and a reason for each'],
    ['Differentiation', 'None marked', 'Marked without evidence', 'Two or three marked, with who said so'],
    ['Ownership', 'Not shown', 'Systems or owners only', 'Systems and owners, with gaps flagged']
  ],
  quiz: [
    ['What does a capability describe?', ['A system or product that the business runs, such as the payments service.', 'A team and its skills, such as the payments engineering group.', 'Something the business can do, such as taking payments, whichever systems support it.', 'A project the business has funded, such as the payments rebuild.'], 2, 'Capabilities are abilities and stay stable while systems change. Systems, teams and projects are ways of delivering a capability, not the capability itself.'],
    ['Two people place the same capability at different points on the evolution scale. What follows?', ['The more senior person\'s placement is used, since maps need one view.', 'The placements are averaged to give a neutral position.', 'A discussion of the evidence behind each placement, then a dated decision.', 'The capability is left off the map until the placements agree.'], 2, 'Placements are judgements, so the disagreement is useful and is settled by evidence. Seniority, averaging and omission hide the information the map is for.'],
    ['Who should be in the room when a map is drawn?', ['The people who run the capabilities, together with the architect.', 'The architect alone, to keep the map consistent across the portfolio.', 'The executive sponsor, who decides what the map will be used for.', 'An external adviser, who brings a neutral view of the market.'], 0, 'Those closest to a capability know its maturity and gaps. A solo architect, a sponsor or an outsider would draw a map from the outside.']
  ],
  sources: [
    'iSAQB, CPSA-A module list, including enterprise architecture management. isaqb.org/certifications/level-overview/cpsa-advanced-level. Read 2026-11-28.',
    'Wardley, Wardley Maps (2016 onwards), evolution of components. Not re-read in this edition; an overview was seen via search 2026-11-29 and its page could not be fetched.',
    'The Open Group, recommended learning paths for enterprise architects. help.opengroup.org. Read 2026-11-29.'
  ]
},
{
  n: 3, title: 'Value, cost and the business case',
  lead: 'A board funds a business case, not a diagram. You will write a short case that compares options, shows cost and benefit with ranges, states assumptions and says what happens if you do nothing.',
  slides: [
    ['Always include doing nothing', 'Compare options against the status quo.',
      'The cost of doing nothing is the baseline every option must beat.',
      'Write at least three options: do nothing, a small step and a large change. For each, state the one-off cost, the running cost and the expected benefit, with a low, expected and high figure. Doing nothing has a cost too: outages, delay, rework and risk.',
      'Write three options including doing nothing, with ranges.',
      'What is the yearly cost of the status quo, in money or hours?'],
    ['Show the assumptions', 'List what must be true for the numbers to hold.',
      'Every figure rests on an assumption, and the board should see which.',
      'List the five assumptions that move the result most, such as adoption rate, build time and unit cost. For each, say how you will check it early. Mark invented figures. The point is to show how sensitive the case is.',
      'List five assumptions and how you will check each early.',
      'Which single assumption would change your recommendation?'],
    ['Cost of delay and options', 'Show what waiting costs and what a small first step buys.',
      'A small first step buys information, and delay has a price.',
      'Estimate a cost per month of delay for each option, for example lost sales or repeated incidents. Prefer a first step that is cheap, reversible and teaches you most, then decide on the rest. This links to the stepwise migrations of Level 5.',
      'Add a cost of delay per month and a reversible first step.',
      'What is the cheapest way to learn whether the case is right?'],
    ['AI changes the numbers', 'Treat AI benefits as claims to test.',
      'Reported gains from AI tools vary and depend on the setting.',
      'A trial of 16 experienced developers found tasks 19 percent slower with early-2025 AI tools, while they believed they were faster (METR, arXiv 2507.09089, read 2026-11-29). A study of 806 repositories found a short rise in code added and then more warnings and complexity (arXiv 2511.04427, read 2026-11-29). Both have limits. Gartner’s headline forecast that over 40 percent of agentic AI projects will be cancelled by the end of 2027 (press release 2025-06-25, headline seen in search results) is a reason to test the benefit with a pilot before committing.',
      'Put any claimed AI benefit as an assumption with a pilot and a stop rule.',
      'What would you measure in a four-week pilot?']
  ],
  guide: [
    'A business case is a short document of one to two pages. Lead with the ask and the recommendation, then the options table, the assumptions and the risks. Put the detail in an appendix. Boards read the first page, and finance reads the table.',
    'Avoid false precision. A range with stated assumptions is more honest and more useful than one number to the nearest pound. If you cannot give a range, you do not yet know enough to ask for the full sum, so ask for the first step.'
  ],
  case: 'Illustrative case. Doubles-to-Go asks for a shared payments service. Option A, do nothing: duplicated code costs about 6 engineer-weeks a quarter in rework and two outages a quarter, a yearly cost of about 24 engineer-weeks and 8 outages (placeholders). Option B, a payments service for two systems: 14 engineer-weeks once, 2 a quarter to run. Option C, a platform for all three systems: 30 engineer-weeks once, 4 a quarter. The case shows low, expected and high figures and lists five assumptions, the biggest being that two teams will move in the first quarter. It recommends B as a reversible first step, with a review of C after two quarters, and states a cost of delay of about 2 engineer-weeks a month.',
  lab: {
    title: 'Write the business case',
    intro: 'Write a one-to-two page case for one bet from your strategy. Use ranges, list assumptions and include doing nothing.',
    tasks: [
      'Write three options including doing nothing, each with one-off cost, running cost and benefit as low, expected and high.',
      'List five assumptions that move the result most, and how you will check each early.',
      'Estimate the cost of delay per month and propose a cheap, reversible first step.',
      'Write the recommendation and ask in two sentences, and add any AI benefit you rely on as an assumption with a pilot and stop rule.'
    ],
    evidence: 'Three options with ranges, five assumptions with early checks, a cost of delay and first step, and a two-sentence recommendation and ask.',
    model: '| Option | One-off cost | Running cost per quarter | Benefit per year | Notes |\n|---|---|---|---|---|\n| A. Do nothing | 0 | 6 engineer-weeks rework | none; 8 outages a year continue | baseline |\n| B. Shared payments service for two systems | 12 to 18 engineer-weeks (expected 14) | 1 to 3 (expected 2) | 12 to 20 engineer-weeks saved (expected 16), 4 fewer outages | reversible |\n| C. Platform for three systems | 24 to 40 (expected 30) | 3 to 5 (expected 4) | 20 to 32 saved (expected 26), 6 fewer outages | harder to reverse |\n**Assumptions and early checks.** (1) Two teams move in the first quarter: ask them to sign a date by 2027-01-15. (2) Provider fees stay flat: check the contract. (3) Build takes 14 weeks: build the first endpoint in two weeks and compare. (4) Outage cost is 3 hours of lost orders each: check the incident log. (5) Assistant-drafted tests cut test writing by a quarter: pilot for four weeks with a stop rule of no cut.\n**Cost of delay.** About 2 engineer-weeks a month. **First step.** Build the payments service for the orders system only.\n**Recommendation and ask.** We recommend option B and ask for 14 engineer-weeks and one provider contract change. We will review option C after two quarters against the measures in BET-1.'
  },
  rubric: [
    ['Options', 'One option only', 'Options without doing nothing', 'Three options with ranges, including doing nothing'],
    ['Assumptions', 'Not stated', 'Listed without checks', 'Five listed with early checks'],
    ['Delay and step', 'Absent', 'One of the two', 'Cost of delay and a reversible first step'],
    ['Ask', 'Unclear', 'A recommendation with no ask', 'A two-sentence recommendation and a specific ask']
  ],
  quiz: [
    ['Why include do nothing as an option in a business case?', ['It is the option the board will choose if the others look expensive.', 'It makes the case look more balanced and so easier to approve.', 'It is a formal requirement of most investment committees.', 'It has its own cost and sets the baseline every other option must beat.'], 3, 'Doing nothing is rarely free, and stating its cost makes the comparison honest. Treating it as a fallback, a gloss on balance or a rule misses that.'],
    ['A vendor claims its AI tool makes developers twice as fast. How should this appear in your business case?', ['As a fact, with the vendor\'s name given as the source.', 'As an assumption to test in a pilot, with a stop rule if the gain does not appear.', 'As the main argument for the investment, with a risk note beside it.', 'Left out, since vendor claims are unreliable in every case.'], 1, 'Reported gains vary by setting, so test before committing. A vendor claim presented as fact, or as the main argument, is unsupported; leaving it out loses an option worth testing.'],
    ['Which cost belongs in the business case in addition to the purchase price?', ['Only the licence and implementation fees quoted by the supplier.', 'The marketing spend needed to announce the change internally.', 'The cost of the previous system, which is already sunk.', 'Integration, running costs, training and the cost of changing course later.'], 3, 'The price is a small part of what an option costs over its life. Sunk costs and marketing are not costs of choosing the option.']
  ],
  sources: [
    'METR, Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity, arXiv 2507.09089. Read 2026-11-29. 16 developers, 246 tasks.',
    'He and colleagues, Does AI-Assisted Coding Deliver? arXiv 2511.04427 (MSR 2026). Read 2026-11-29. Open-source projects.',
    'Gartner press release, 2025-06-25, forecast that over 40 percent of agentic AI projects will be cancelled by the end of 2027. Headline seen in search results 2026-11-29; the page was not fetched, so no further figures are quoted.'
  ]
},
{
  n: 4, title: 'Roadmaps a board can read',
  lead: 'A roadmap should show outcomes and order, not a calendar of promises. You will write a now, next and later roadmap in which each item has an outcome, an owner and a review date, and you will show how it changes.',
  slides: [
    ['Outcomes, not features', 'Write each item as a change the business will see.',
      'A roadmap of outcomes can survive changes in plan; a roadmap of dates cannot.',
      'Write items as results: “a new payment method in 7 weeks” rather than “build payments service v2”. Give each an owner who can act and a measure. Link each item to a bet from lesson 1.',
      'Rewrite three items from outputs into outcomes.',
      'Which item on your list has no measure?'],
    ['Three horizons', 'Order the work as now, next and later.',
      'Certainty falls with distance, so detail should too.',
      'Now means committed and funded, with named owners and dates. Next means likely, with a rough size and a trigger. Later means possible, with a reason to keep it on the list. Show fewer items in now than in later, and say how an item moves.',
      'Place each item in a horizon and write what would move it.',
      'How many items are in your now column, and can you fund them all?'],
    ['Show dependencies and capacity', 'Make clashes visible.',
      'A roadmap that ignores capacity is a list of hopes.',
      'List which team or person each item needs and when. If two items in the same quarter need the same team, resolve it or say which gives way. Include the debt and migration work of Level 5, or it will always lose to features.',
      'List the team or person each item needs and mark any clash.',
      'Which team is the bottleneck in your next two quarters?'],
    ['Review and change in the open', 'Update the roadmap on a rhythm and say why.',
      'A roadmap that never changes is not being used.',
      'Review each quarter. When an item moves, record the reason in the decision log. Show the previous version so the board can see what changed and why, not only the latest picture.',
      'Set a quarterly review and keep the last two versions.',
      'What would cause you to move a now item to later?']
  ],
  guide: [
    'Boards and executives want to know what will change for the business, when they will see it, and what you need from them. Give them a one-page roadmap with horizons, and put dates only on now items. Avoid showing an unfunded later item as a promise; label it as an option.',
    'The roadmap is where strategy meets the budget. Any bet in lesson 1 that has no item in now or next is not yet a strategy. Any item that links to no bet is a candidate for cutting.'
  ],
  case: 'Illustrative case. The Doubles-to-Go roadmap has 9 items: 3 in now, 3 in next and 3 in later. The three now items are the shared payments service for orders (owner: payments lead, outcome: a new payment method in 7 weeks), an owner for notifications, and a notification service design. The orders system needs the payments team in Q2 and Q3, and the roadmap shows the payouts migration giving way until Q4. Each quarter the lead architect reviews the roadmap with the executive team and records moves in the decision log. In the second quarter the notification service moves from now to next because the payments work ran 3 weeks late (placeholder), and the board sees the reason.',
  lab: {
    title: 'Write the roadmap',
    intro: 'Write a one-page roadmap for your strategy. Each item has a horizon, an outcome, an owner and a review date.',
    tasks: [
      'Write at least six items as lines ROAD-1 to ROAD-6, each with an outcome, a measure, a horizon of now, next or later, an owner and a review date.',
      'Link each item to a bet and say what would move it between horizons.',
      'List the team or person each item needs, and resolve at least one clash.',
      'Write the review rhythm and how previous versions are kept.'
    ],
    evidence: 'At least six ROAD lines with horizon, owner, review date and bet link, one resolved clash and a review rhythm.',
    model: '- ROAD-1: A shared payments service for orders; OUTCOME: new payment method in 7 weeks; MEASURE: weeks to add a method. HORIZON: now. OWNER: payments lead. REVIEW: 2027-04-01. BET-1. Moves to later if the provider contract fails.\n- ROAD-2: An owner for notifications; OUTCOME: one named owner; MEASURE: owner named by 2027-02-01. HORIZON: now. OWNER: CTO. REVIEW: 2027-02-15. BET-2.\n- ROAD-3: Notification service design; OUTCOME: agreed design for one service; MEASURE: design signed off. HORIZON: now. OWNER: platform lead. REVIEW: 2027-05-01. BET-2.\n- ROAD-4: Notification service for all systems; OUTCOME: notification incidents from 4 to 1 a quarter; MEASURE: incidents. HORIZON: next. OWNER: platform lead. REVIEW: 2027-07-01. BET-2. Trigger: design signed off.\n- ROAD-5: Retire four duplicate copies; OUTCOME: 4 copies to 0; MEASURE: copies left. HORIZON: next. OWNER: tech leads. REVIEW: 2027-10-01. BET-3.\n- ROAD-6: Identity as a shared service; OUTCOME: one sign-in across systems; MEASURE: systems on shared identity. HORIZON: later. OWNER: platform lead. REVIEW: 2027-10-01. Kept as an option, not a promise.\n**Clash.** Orders and payouts both need the payments team in Q2; payouts gives way until Q4, agreed with the finance lead on 2026-12-10.\n**Rhythm.** Reviewed each quarter with the executive team; the last two versions are kept in the repository and each move is recorded in the decision log.'
  },
  rubric: [
    ['Outcomes', 'Features and tasks', 'Outcomes without measures', 'An outcome and a measure for each item'],
    ['Horizons', 'One list', 'Horizons without triggers', 'Now, next and later, with what moves an item'],
    ['Capacity', 'Not shown', 'Needs listed, clashes unresolved', 'Needs listed and a clash resolved'],
    ['Change', 'None', 'A review date', 'A rhythm, kept versions and recorded reasons']
  ],
  quiz: [
    ['Which roadmap item is an outcome rather than an output?', ['Build version two of the payments service.', 'Hire a contractor for the integration team.', 'Customers can pay with a new method within seven weeks of signing up.', 'Write the design for the new payment flow.'], 2, 'An outcome is a change the business will see. The other three describe work, which may or may not produce that change.'],
    ['What does an item on the now horizon tell the board?', ['It is the team\'s current favourite and likely to be funded soon.', 'It is committed and funded, with an owner and a date.', 'It is already in progress and cannot be stopped or changed.', 'It has been approved in principle but still needs a business case.'], 1, 'Now means committed. Items on later horizons are options, and a favourite or an approval in principle is not a commitment.'],
    ['Why keep previous versions of the roadmap available to the board?', ['So the board can see what changed and why, which builds trust in the plans.', 'So that any later change can be compared with the original promise.', 'So that the team can show it was right about earlier changes.', 'So that the board does not have to ask for each update.'], 0, 'A visible history shows how plans respond to evidence. Holding people to the original promise, defending the team and saving questions are not what it is for.']
  ],
  sources: [
    'Intellica Level 5, lessons 5 and 6, on migration steps and ranked debt, which a roadmap must include.',
    'The Open Group, recommended learning paths for enterprise architects. help.opengroup.org. Read 2026-11-29.',
    'Rumelt, Good Strategy Bad Strategy (2011), on coherent action. Not re-read in this edition.'
  ]
},
{
  n: 5, title: 'Stakeholders and the architect elevator',
  lead: 'Architects work between the boardroom and the engine room. You will map stakeholders by influence and interest, learn what each needs from you, and plan how you will move between levels without losing either.',
  slides: [
    ['Map the people', 'List who can help or block you.',
      'You cannot manage relationships you have not listed.',
      'List the roles that affect or are affected by your strategy: executives, finance, legal, security, product, engineering leads, vendors and regulators. Rate each for influence and interest and for how they feel about your strategy today.',
      'List twelve stakeholders with influence, interest and current stance.',
      'Who could stop your strategy and are you speaking to them?'],
    ['Know what each needs', 'Frame the same fact for different people.',
      'The same decision means different things to different people.',
      'An executive wants outcomes, cost and risk. A team lead wants clarity, scope and time. Finance wants a number and when it lands. Hohpe describes the architect as riding an elevator between the boardroom and the engine room, translating at each stop (The Architect Elevator, not re-read in this edition). Prepare one sentence for each key person.',
      'Write what each of your top five stakeholders needs from you.',
      'What would an executive ask first about your latest proposal?'],
    ['Build trust before you need it', 'Invest in relationships early.',
      'Trust is built in small deliveries before the big request.',
      'Deliver small things reliably: a clear paper, a fixed problem, a decision made on time. Ask for advice. Listen before proposing. Keep a note of commitments and keep them.',
      'Plan three small, reliable actions for your most important stakeholder.',
      'What small thing could you deliver this month to someone who doubts you?'],
    ['Plan your engagement', 'Decide how often and how you will meet each stakeholder.',
      'Engagement needs a plan, or it happens only in crises.',
      'For each key stakeholder, set a rhythm (weekly, monthly, quarterly), a channel and a purpose. Record agreements. Review the stakeholder map every quarter, as people and positions change.',
      'Write the rhythm and purpose for your top five stakeholders.',
      'Which stakeholder have you not spoken to this quarter?']
  ],
  guide: [
    'Stakeholder maps can feel political. Treat them as a way to be more helpful, not more manipulative: find what people need, and tell them what you need. Keep notes private and factual, and never write a rating you would be ashamed for the person to read.',
    'The iSAQB advanced list includes a module on soft skills (read 2026-11-28) and the Open Group senior architect levels list influencing executive decisions (read 2026-11-29). Both point to the same truth: at this level, your impact comes through other people.'
  ],
  case: 'Illustrative case. The Doubles-to-Go lead architect lists 12 stakeholders. The finance lead has high influence and low interest, and is wary because the last platform project ran over. She is planned for a monthly 20-minute meeting with one number and a risk. The head of product has high interest and medium influence, and wants faster promotions; the architect shows how shared payments cuts the time to add a payment method. The vendor-onboarding lead worries that shared services will slow her team; the architect agrees a service level (response within one working day, placeholder) and names her as a reviewer. After two quarters, finance moves from wary to supportive, and the map is updated.',
  lab: {
    title: 'Map your stakeholders',
    intro: 'Build the stakeholder map for your strategy and plan engagement for the top five.',
    tasks: [
      'List twelve stakeholders with their influence, interest and current stance on your strategy.',
      'For your top five, write what each needs from you and one sentence you would say to each.',
      'Plan three small, reliable actions that build trust with the most important sceptic.',
      'Write the engagement rhythm, channel and purpose for the top five, and when you will review the map.'
    ],
    evidence: 'Twelve stakeholders with ratings, five needs and sentences, three trust-building actions and an engagement plan.',
    model: '| Stakeholder | Influence | Interest | Stance today |\n|---|---|---|---|\n| CTO | high | high | supportive |\n| Finance lead | high | low | wary |\n| Head of product | medium | high | supportive |\n| Vendor-onboarding lead | medium | high | worried |\n| Security lead | medium | medium | neutral |\n| Legal adviser | medium | low | unknown |\n(six more listed in the full map)\n**Needs and sentences.** Finance lead: needs one number and a date. "The first step costs 14 engineer-weeks and we will know in 6 weeks if it works." Head of product: needs faster promotions. "Shared payments cuts the time to add a payment method from 10 to 7 weeks."\n**Trust actions for the finance lead.** (1) Send a one-page cost summary on 2026-12-15 and keep to it. (2) Share the first monthly variance by 2027-01-10. (3) Ask her to review the assumptions in the business case.\n**Plan.** CTO weekly 30 minutes; finance lead monthly 20 minutes with one number; head of product fortnightly; vendor lead monthly with the service level report; security lead quarterly. Map reviewed on the first Monday of each quarter.'
  },
  rubric: [
    ['Map', 'A short list', 'Names without ratings', 'Twelve stakeholders with influence, interest and stance'],
    ['Needs', 'Not stated', 'Needs without sentences', 'Needs and a sentence for each top-five person'],
    ['Trust', 'No actions', 'Vague actions', 'Three small, dated, reliable actions'],
    ['Engagement', 'Ad hoc', 'Rhythm without purpose', 'Rhythm, channel and purpose, and a review date']
  ],
  quiz: [
    ['What does the architect elevator describe?', ['Moving between the boardroom and the engine room and translating at each level.', 'A tool that deploys changes from development through to production.', 'A career path from engineer through to chief architect.', 'A way of ranking decisions by how far they reach in the organisation.'], 0, 'The elevator image is about connecting levels of the organisation and carrying meaning between them. It is not a tool, a career ladder or a ranking.'],
    ['How should you handle a stakeholder map?', ['Share it with the team so everyone knows whom to influence.', 'Use it to be more helpful, keep it factual and private, and update it.', 'Use it to plan how to move sceptics towards your position.', 'Keep it only for the stakeholders who can block the work.'], 1, 'The map is for understanding needs. Sharing it, using it to manipulate and limiting it to blockers all turn it into something else.'],
    ['When should you start building trust with a sceptical executive?', ['When you bring a proposal, by presenting the evidence in full.', 'After the first disagreement, once you know their concerns.', 'Before you need a decision, through small commitments that you keep.', 'When a sponsor asks you to, so the effort is supported.'], 2, 'Trust grows from small, kept commitments over time. Asking for it with a proposal, after a conflict or on request comes too late.']
  ],
  sources: [
    'Hohpe, The Architect Elevator (2020). Not re-read in this edition.',
    'iSAQB, CPSA-A module list, including soft skills. isaqb.org. Read 2026-11-28.',
    'The Open Group, recommended learning paths for enterprise architects, senior levels. help.opengroup.org. Read 2026-11-29.'
  ]
},
{
  n: 6, title: 'Teams and ownership across humans and agents',
  lead: 'Architecture is shaped by how teams are organised, and teams now include AI agents. You will map ownership of every system and agent, set limits on cognitive load and write the working agreements that keep accountability with people.',
  slides: [
    ['Every system and agent has an owner', 'Assign a named owner to everything.',
      'Software without an owner decays, and an agent without an owner is a risk.',
      'List systems, shared services and agents, and name one accountable team or person for each. An agent can do work, but it cannot be accountable; a person must own its scope, permissions and results. Level 4 set the rules for one agent; here you assign owners across the portfolio.',
      'Add an owner and a backup to your list of systems and agents.',
      'Which agent or service in your portfolio has no accountable owner?'],
    ['Watch cognitive load', 'Do not give a team more than it can hold.',
      'A team that owns too much stops improving anything.',
      'Team Topologies describes four team types and treats cognitive load as a design limit (Skelton and Pais, not re-read in this edition). Count what each team owns, including agents and their evaluations. When load is too high, split a system, move a service to a platform team or retire something.',
      'Rate each team’s load as low, fair or high and name one change for each high team.',
      'Which team would you protect first?'],
    ['Platforms as products', 'Offer shared services that teams choose to use.',
      'A platform that teams avoid is a cost; one they choose is leverage.',
      'The 2025 DORA report describes AI as an amplifier of an organisation’s existing strengths and weaknesses (dora.dev, read 2026-11-29). If delivery is already slow or unclear, AI tools tend to magnify that. Strong shared platforms and clear ownership make it easier to use agents safely.',
      'Name one shared service you will offer as a product, with a user and a measure.',
      'Would teams choose your platform if they had a choice?'],
    ['Write working agreements', 'Agree how humans and agents work together.',
      'People accept limits they helped set.',
      'Agree what an agent may change without review, what needs a person’s approval and who reviews. Record these as rules with checks, as in Level 4 and Level 5. Review them each quarter.',
      'Write five working agreements that cover humans and agents.',
      'What may an agent change in your code without a human review?']
  ],
  guide: [
    'Ownership is where governance becomes real. A register of owners, kept short and current, answers most questions in an incident and most questions in an audit. Review it when people change roles and after every reorganisation.',
    'Be careful of claims that agents let one person do the work of a team. The METR trial and the repository study in lesson 3 both show mixed results, and quality problems can accumulate. Plan for review capacity as well as output.'
  ],
  case: 'Illustrative case. Doubles-to-Go has 40 engineers in six teams and two agents: a refund assistant and a code-review bot. The ownership list shows the code-review bot has no owner, and the payouts team owns 9 services, the most of any team. The lead architect names the platform lead as owner of the review bot, moves two payouts services to the platform team and proposes a payments platform with one user team and one measure: time to add a payment method. A working agreement says the review bot may comment but not approve, and an agent’s change to a payment service needs two human reviewers. The agreements are reviewed each quarter.',
  lab: {
    title: 'Map ownership and agreements',
    intro: 'Map the systems, services and agents in your portfolio to owners, check team load and write working agreements.',
    tasks: [
      'List at least ten systems, services and agents with a named owner and a backup, and flag any with none.',
      'Rate the cognitive load of each team and name one change for each team with a high load.',
      'Describe one shared service as a product with its users, a measure and how you will know teams choose it.',
      'Write five working agreements that cover humans and agents, with who checks each.'
    ],
    evidence: 'An ownership list with gaps flagged, load ratings with changes, a platform-as-product description, and five working agreements with checks.',
    model: '| System or agent | Owner | Backup | Note |\n|---|---|---|---|\n| Orders | Orders lead | Platform lead | |\n| Payouts (9 services) | Finance Tech lead | Orders lead | load high |\n| Payments service (new) | Payments lead | Platform lead | |\n| Refund assistant (agent) | Assist lead | Platform lead | Level 4 rules apply |\n| Review bot (agent) | none (gap) | none | assigned to platform lead |\n(five more listed in the full table)\n**Load.** Finance Tech: high; move two services to the platform team by Q3. Orders: fair. Assist: fair. Platform: low.\n**Platform product.** Shared payments service. Users: orders and payouts teams. Measure: weeks to add a payment method (from 10 to 7). Choice test: number of teams that moved by choice by 2027-09-30.\n**Working agreements.** (1) The review bot may comment but not approve. Check: its permissions list. (2) An agent’s change to a payment service needs two human reviewers. Check: repository rule. (3) Every agent has a named owner. Check: ownership list reviewed each quarter. (4) A team owns at most 6 services. Check: quarterly count. (5) Agent changes are labelled in the history. Check: commit label audit by the platform lead.'
  },
  rubric: [
    ['Ownership', 'Incomplete', 'Owners but no backups or flagged gaps', 'Owner and backup for each, gaps flagged'],
    ['Load', 'Not considered', 'Rated with no changes', 'Rated with a change for each high-load team'],
    ['Platform', 'A tool list', 'A service without a user or measure', 'A product with users and a measure'],
    ['Agreements', 'Informal', 'Agreements without checks', 'Five agreements with checks for humans and agents']
  ],
  quiz: [
    ['An agent deletes records it was not asked to touch. Who is accountable?', ['The agent, as the system that carried out the deletion.', 'The vendor of the model, as the maker of the technology.', 'The person who gave the last instruction in the session.', 'A named person or team who owns the agent\'s scope and permissions.'], 3, 'Accountability stays with people, and a named owner set the scope and permissions. An agent cannot be held to account, and the vendor and the last instruction giver do not own the setup.'],
    ['The DORA 2025 report describes AI as what?', ['A fix for delivery problems that existing practices cannot solve.', 'A substitute for platform teams in smaller organisations.', 'An amplifier of an organisation\'s existing strengths and weaknesses.', 'A factor with little effect once practices are mature.'], 2, 'Returns depend on the system around the tool. AI does not repair weak practice, replace platforms or become irrelevant in mature teams.'],
    ['Which sign shows that a team\'s cognitive load is too high?', ['It owns more than it can improve and spends its time firefighting.', 'It ships often but with a small number of changes in each release.', 'It has a backup owner for each of its main systems.', 'It uses a platform that handles part of its operational work.'], 0, 'A team that only firefights cannot improve what it owns. A backup owner and a platform lower load, and frequent small releases are usually healthy.']
  ],
  sources: [
    'DORA, 2025 report page: AI as an amplifier. dora.dev/dora-report-2025. Read 2026-11-29; the page excerpt did not include the report’s figures.',
    'Skelton and Pais, Team Topologies (2019). Not re-read in this edition.',
    'Intellica Level 4, lessons on rules and oversight for agents, and Level 5, lesson 8 on dependencies.'
  ]
},
{
  n: 7, title: 'Communicating with executives and boards',
  lead: 'Executives decide quickly on what they understand. You will write a decision memo that leads with the ask, shows options and risks in plain terms and fits on two pages, and you will prepare for the questions a board will ask.',
  slides: [
    ['Lead with the ask', 'Put the decision you need at the top.',
      'A reader should know in ten seconds what you want from them.',
      'Start with the ask, the recommendation and the deadline. Then give the reason in three sentences. Put options, numbers and risks next, and detail in an appendix.',
      'Write the ask, recommendation and deadline in three lines.',
      'Could a busy reader act after reading only your first paragraph?'],
    ['Plain terms, honest numbers', 'Replace jargon with consequences.',
      'A board needs consequences, not component names.',
      'Say “orders may stop for several hours” rather than “single point of failure in the message broker”. Give ranges and name what you do not know. If a figure is an estimate, say so.',
      'Rewrite three technical lines as business consequences.',
      'Which sentence in your last paper would a non-technical reader not understand?'],
    ['Show options and risks', 'Give a real choice and name what could go wrong.',
      'If there is only one option, it is an announcement, not a decision.',
      'Present two or three options with cost, benefit and risk, and say which you recommend and why. Name the main risk, the owner and what you will do if it happens, as in the register of Level 5.',
      'Add the options table and the top risk with its owner and response.',
      'What is the main reason the board might say no?'],
    ['Prepare for questions', 'List the hard questions before the meeting.',
      'The best preparation is answering the question you fear.',
      'Write the ten hardest questions: cost, delay, risk, alternatives, who owns it, what if it fails, why now. Practise short answers with a colleague. If you do not know, say so and say when you will find out.',
      'Write ten hard questions with a short answer for each.',
      'What is the one question you hope nobody asks?']
  ],
  guide: [
    'Two pages is a discipline. If it does not fit, the argument is not yet clear. Use headings that state the point, such as “We recommend a shared payments service” rather than “Background”. Keep a one-page version for the cover note and a longer appendix for those who want detail.',
    'Do not hide bad news. Boards remember surprises more than problems. Report delays and overruns early, with a plan. A short, honest update builds more trust than a polished one that hides a slip.'
  ],
  case: 'Illustrative case. The lead architect writes a two-page memo for the executive team. The first paragraph reads: “We ask for 14 engineer-weeks and a contract change to build a shared payments service. We recommend this over doing nothing or a full platform. Decision needed by 2027-01-15 so work starts in Q2.” The options table shows three options. The main risk is that two teams do not move in the first quarter, owned by the CTO, with a response of narrowing to the orders system. The architect rehearses ten questions with the CFO’s deputy. At the meeting the board asks what happens if the provider raises fees; the answer is a contract clause and a six-month exit plan from Level 5.',
  lab: {
    title: 'Write the decision memo',
    intro: 'Write a two-page decision memo for one of your roadmap items and prepare the questions.',
    tasks: [
      'Write at least two memos as lines MEMO-1 and MEMO-2, each with an ASK, a RECOMMENDATION and a DEADLINE.',
      'For one memo, add the options with cost, benefit and risk, and the main risk with an owner and response.',
      'Rewrite three technical sentences from your memo into plain business consequences.',
      'Write ten hard questions that the board might ask, with a short answer for each.'
    ],
    evidence: 'Two MEMO lines with ask, recommendation and deadline, an options and risk section, three plain rewrites and ten questions with answers.',
    model: '- MEMO-1: Shared payments service. ASK: 14 engineer-weeks and a provider contract change. RECOMMENDATION: option B, a payments service for two systems, over doing nothing or a full platform. DEADLINE: 2027-01-15, so work starts in Q2.\n- MEMO-2: Notification ownership. ASK: name one owner for notifications. RECOMMENDATION: the platform lead, with a design review in Q2. DEADLINE: 2027-02-01.\n**Options (MEMO-1).** A: do nothing, 8 outages a year, no cost. B: 14 engineer-weeks, 4 fewer outages. C: 30 engineer-weeks, 6 fewer outages, harder to reverse. **Main risk.** Two teams do not move in the first quarter. OWNER: CTO. RESPONSE: narrow to the orders system and review.\n**Plain rewrites.** "Single point of failure in the broker" becomes "orders could stop for several hours". "Duplicated code" becomes "each change is made five times and each copy can fail". "Technical debt" becomes "work we owe that slows every new feature".\n**Questions.** 1. What if the provider raises fees? A: contract clause and exit plan. 2. Why now? A: two outages last quarter. 3. What does it cost if we wait? A: about 2 engineer-weeks a month. 4. Who owns it? A: payments lead. 5. What if it fails? A: we stop at the review in two quarters. (five more in the full list)'
  },
  rubric: [
    ['The ask', 'Buried', 'Present but vague', 'Ask, recommendation and deadline at the top'],
    ['Plain terms', 'Jargon', 'Some translation', 'Consequences in plain words'],
    ['Options and risk', 'One option', 'Options without risk', 'Options, main risk, owner and response'],
    ['Questions', 'None', 'Questions without answers', 'Ten hard questions with short answers']
  ],
  quiz: [
    ['What comes first in a decision memo?', ['The background, so the reader has the context for the decision.', 'A diagram of the proposed design, to make the choice concrete.', 'The risks, since the board must understand them before it decides.', 'The ask, the recommendation and the deadline.'], 3, 'Lead with what you need so a busy reader can act. Background, diagrams and risks follow as support.'],
    ['Why present more than one option to the board?', ['It shows the board that you have been thorough in your search.', 'A single option is an announcement, not a decision.', 'It makes the memo longer, which signals the importance of the issue.', 'The board expects at least three options in every paper.'], 1, 'Real choices let the board decide. Thoroughness may be a result but not the reason, and length and quotas are not the point.'],
    ['A director asks something you cannot answer. What should you do?', ['Give your best estimate and say you will confirm it afterwards.', 'Answer the nearest question you can address and offer a briefing.', 'Ask a colleague in the room to answer for you.', 'Say you do not know and say when you will find out.'], 3, 'Honesty and a date keep trust. An estimate, a deflection or passing it on can each damage it.']
  ],
  sources: [
    'Hohpe, The Architect Elevator (2020), on communication between levels. Not re-read in this edition.',
    'The Open Group, recommended learning paths for enterprise architects: influencing executive decisions at the senior level. help.opengroup.org. Read 2026-11-29.',
    'Intellica Level 5, lesson 9 on risk registers and lesson 4 on health reports that ask for a decision.'
  ]
},
{
  n: 8, title: 'Conflict, negotiation and saying no',
  lead: 'Leading architecture means disagreeing in public and saying no without making enemies. You will separate positions from interests, find options both sides can accept, and say no with an alternative and a reason.',
  slides: [
    ['Interests behind positions', 'Ask why before arguing what.',
      'People defend positions, but they want something underneath.',
      'A product lead who demands a feature by March may need to meet a customer promise. A team that refuses a shared service may fear losing control of its release date. Ask what each person is trying to protect, and write it down.',
      'Pick a current disagreement and write each side’s position and interest.',
      'What does the person who disagrees with you most want to protect?'],
    ['Find options', 'Offer more than two choices.',
      'A fight over one choice often ends when a third appears.',
      'Generate three or more options before choosing. Look for options that meet the main interests of both sides: a pilot, a time-limited exception, a shared owner, a clear service level.',
      'Write three options for your disagreement.',
      'What option would let both sides keep what they care about?'],
    ['Say no with an alternative', 'Refuse a request in a way people can accept.',
      'A good no gives a reason and a way forward.',
      'Explain which principle or limit applies, offer the nearest thing you can do, and say what would change your answer. Keep it short, on the person’s terms and in writing when it matters. Use the advice process of Level 5 where it fits, so a no is a conversation, not a veto.',
      'Write a no, with reason, alternative and what would change it.',
      'What would a no with a path look like for your latest refusal?'],
    ['Escalate and repair', 'Know when to escalate and how to rebuild.',
      'Escalation is for decisions, not for winning.',
      'Escalate when a decision is beyond your authority or a deadline is close, and tell the other party first. After a conflict, thank the other person, record what was decided and why, and check back after a month.',
      'Write your escalation rule and one repair step for your last dispute.',
      'Who have you not spoken to since the last disagreement?']
  ],
  guide: [
    'The classic idea of negotiating from interests, not positions is well known. It is also easy to forget under pressure. Prepare by writing the interests of each person before the meeting, and by listing what you can offer. Practise saying no aloud.',
    'Remember that you are leading a practice, not winning arguments. A team that learns you will listen, explain and offer a way forward will bring problems earlier. A team that learns you only say no will route around you.'
  ],
  case: 'Illustrative case. The vendor-onboarding lead refuses to use the shared notification service because a past shared service slowed her releases. The lead architect asks about interests: she needs to release on her own schedule and fears waiting for another team. Options: a pilot with a one-working-day response service level, an exception for one release, or a shared owner. They choose the pilot, with the vendor lead as a reviewer. A week later the product lead asks for a fifth custom notification library for a promotion. The architect says no: the strategy shares notifications, but offers a feature flag in the shared service and says she will reconsider if the service cannot ship the feature in two weeks. The product lead accepts.',
  lab: {
    title: 'Plan a hard conversation',
    intro: 'Choose a real disagreement or request you must refuse. Prepare it in writing.',
    tasks: [
      'Write each side’s position and interest for a current disagreement.',
      'Write at least three options that could meet the main interests.',
      'Write a no for a request, with the reason, the nearest alternative and what would change your answer.',
      'Write your escalation rule and a repair step.'
    ],
    evidence: 'Positions and interests, three options, a written no with alternative and condition, and an escalation rule and repair step.',
    model: '**Disagreement.** Vendor-onboarding lead refuses the shared notification service. Position: "we will keep our own". Interest: release on her own schedule; fear of waiting for another team. Architect position: "everyone uses the shared service". Interest: fewer outages, one owner.\n**Options.** (1) Pilot for one quarter with a one-working-day response service level and the vendor lead as a reviewer. (2) A one-release exception with a date to rejoin. (3) A shared owner across the two teams. Chosen: option 1.\n**A no.** Request: a fifth custom notification library for the promotion. "Our strategy shares notifications to remove the outages that duplicated code caused, so we will not add a fifth library. We can add a feature flag in the shared service this sprint. If the service cannot ship the feature within two weeks, I will bring an exception to the forum."\n**Escalation.** If we cannot agree within two weeks and a deadline is at risk, I tell the other person and take it to the CTO with both views. **Repair.** Thank the vendor lead in writing, record the decision, check in after a month.'
  },
  rubric: [
    ['Interests', 'Positions only', 'One side’s interest', 'Position and interest for both sides'],
    ['Options', 'One or two', 'Three that do not meet interests', 'Three or more that meet both sides’ interests'],
    ['The no', 'A bare refusal', 'A reason without an alternative', 'A reason, an alternative and what would change it'],
    ['Escalation', 'Not defined', 'Escalate without telling the person', 'A rule that tells the person first, plus a repair step']
  ],
  quiz: [
    ['What is the difference between a position and an interest?', ['A position is a formal stance; an interest is a personal preference.', 'A position is held by a team; an interest is held by a person.', 'A position is what someone demands; an interest is what they want to protect.', 'A position can be negotiated; an interest cannot be.'], 2, 'Interests are the needs behind a demand, and several positions can serve one interest. The other definitions mix up formality, ownership and negotiability.'],
    ['What helps a no to be accepted?', ['Keeping it short and firm so it is clear and not reopened.', 'A reason, an alternative and what would change the answer.', 'Giving it in writing so there is a record of the answer.', 'Delaying it until the other party has had time to think.'], 1, 'A no with a path keeps the relationship. A cold one, a written one or a late one can still leave the other party with nothing to do.'],
    ['When is it right to escalate a disagreement?', ['When the decision is beyond your authority or a deadline is close, after telling the other party.', 'When you are sure that you are right and the other party will not agree.', 'When a peer has ignored your advice on a risk for the second time.', 'Whenever the disagreement lasts longer than a week.'], 0, 'Escalation is for decisions that are not yours to make or that cannot wait, and it is done openly. Winning, repetition and elapsed time are not reasons.']
  ],
  sources: [
    'iSAQB, CPSA-A module list, including soft skills. isaqb.org. Read 2026-11-28.',
    'Fisher and Ury, Getting to Yes (1981), on interests and options. Not re-read in this edition.',
    'Intellica Level 5, lesson 2, the advice process, and Harmel-Law on the advice process (martinfowler.com, read 2026-11-28).'
  ]
}
];
