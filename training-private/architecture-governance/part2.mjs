// Level 5, lessons 5-8: Evolving systems. Same compact format as part1.mjs.
// Read on their own pages on 2026-11-28: Fowler, Strangler Fig (martinfowler.com, page modified 22 Aug 2024); iSAQB IMPROVE module page (isaqb.org, last modified 30 Jun 2026);
// Nayebi et al., arXiv 1811.12904; iSAQB CPSA-F 2027.1-RC1 chapter 5 (goal 05-03); DLA Piper, Cloud exit under the EU Data Act (2026). Level 4 lesson 15 for the AI governance record.
// Legal topics are orientation only, not legal advice. Cases marked "Illustrative" are invented; every cost, date and count in a case is a placeholder, use your own.
export default [
{
  n: 5, title: 'Migration strategies',
  lead: 'Rewriting an old system in one go usually fails. You will learn the strangler fig approach, how to make every step reversible, how to remove the temporary scaffolding, and how to state the problem before choosing the solution.',
  slides: [
    ['Why big rewrites fail', 'Explain why replacing a system in one piece is risky.',
      'A full rewrite takes a long time, users cannot wait for features meanwhile, and much of the old behaviour is poorly understood.',
      'Fowler’s page on the strangler fig (modified August 2024) says full replacement of a serious system takes long, existing behaviour is hard to specify and much of it is unwanted, and legacy systems rarely have clean seams. He also says that replacing a system deeply embedded in business processes is never going to be easy. The page does not give a success rate, so do not quote one.',
      'Before choosing a rewrite, write what the business outcome is and what could be delivered earlier in smaller parts.',
      'What would the vendors using the payouts batch lose during a two-year rewrite?'],
    ['The strangler fig', 'Describe the strangler fig approach and its four activities.',
      'New components grow around the old system and take over its behaviour piece by piece, until the old system can be switched off.',
      'Fowler cites four activities from Cartwright, Horn and Lewis and says their order is not a sequence: understand the outcomes you want, break the problem up by finding seams, deliver the parts by replacing small components, and change the organisation so incremental delivery can continue. The transitional architecture that lets old and new run together is temporary overhead that teams often resist.',
      'Write the four activities for your migration and name the first seam, a place where old and new can be separated.',
      'Where is the first seam in a nightly batch that reads and writes one shared database?'],
    ['A way back at every step', 'Make each step small, measured and reversible.',
      'A migration step is ready to run only when it has a measure of success and a way back.',
      'For each step name what traffic or data moves, how you will see it working (a comparison of old and new results, an error count), and how you would undo it (a switch, a flag, a restored route). Run old and new in parallel where you can and compare outputs before cutting over. Set a date to remove the transitional parts, and record it as a decision.',
      'Write each step as: what moves, measure, rollback, removal date of scaffolding.',
      'What would you compare if the old and new payout calculations ran side by side?'],
    ['Problem before solution', 'State the problem and short, mid and long-term responses before choosing a design.',
      'Separate what is wrong from how to fix it, and give a response for the short, medium and long term, each tied to a business goal.',
      'The iSAQB IMPROVE module (Evolution and Improvement of Software Architectures) describes this practice: analyse the current state, separate problem from solution, develop short-, mid- and long-term strategies and align them with business goals. This lesson uses that description as a map of good practice. A quick fix that removes pain this month, a migration step that removes the cause this year and a direction for the next three years can all be right at once.',
      'Write the problem in one sentence without naming a solution, then list a short, mid and long-term response and the business goal each serves.',
      'What is the problem with “we need to move to microservices” as a problem statement?']
  ],
  guide: [
    'Start with the outcome, not the technology. Migrations are justified by something the business wants: fewer outages, faster change, lower cost, an obligation to meet. If you cannot state it, the project will drift. Then find the smallest seam, deliver a small replacement, measure it, and repeat, keeping the old system working until the new one has earned its place.',
    'Plan for the awkward middle. For a time you run two systems, with extra routing, data copying and monitoring. That scaffolding costs money and tempts people to leave it. Put a removal date and an owner on it from the start, and treat a missed date as a decision to be made again rather than a drift to be accepted.'
  ],
  case: 'Illustrative case. The Doubles-to-Go payouts batch is nine years old, runs every night against one shared database and has one maintainer. The company wants vendors paid daily and visible in the app. A rewrite is estimated at 18 months. The team instead finds a seam at the file the batch sends to the bank. They build a small payout service that takes over one vendor group, runs beside the batch for a month and compares totals each day. A flag routes the group back to the batch if totals differ by more than 0.1 percent. After three groups, the batch handles fewer vendors each week, and the removal of the routing code is booked for the quarter after the last group moves.',
  lab: {
    title: 'Plan a migration for the riskiest dependency',
    intro: 'Choose the riskiest old system or dependency in your portfolio. You will state the problem, give three horizons and write a stepwise migration where every step has a way back.',
    tasks: [
      'Write the problem in one sentence without a solution, and the business outcome it blocks.',
      'Write a short, a mid and a long-term response, each tied to a business goal.',
      'Write at least three migration steps as lines STEP-1 to STEP-3, each with what moves, a MEASURE and a ROLLBACK.',
      'Name the first seam, the scaffolding you will need, its owner and the date it is removed.'
    ],
    evidence: 'A problem statement, three horizons with goals, at least three steps each with a measure and a rollback, and the scaffolding with owner and removal date.',
    model: '**Problem.** Vendor payouts are calculated once a night by a batch that one person understands, so vendors wait a day for money and a failed run blocks every payout. **Outcome blocked:** daily visible payouts.\n\n**Horizons.** Short (this quarter): alerting and a second person trained, goal: no failed run unresolved over 24 hours. Mid (this year): payout service for all vendor groups, goal: daily payouts. Long (three years): retire the batch and its shared tables, goal: lower operating cost.\n\n- STEP-1: Move vendor group A to the payout service and run both. MEASURE: daily totals match within 0.1 percent for 30 days. ROLLBACK: flag routes group A back to the batch the same day.\n- STEP-2: Move groups B and C. MEASURE: failed payouts under 0.5 percent. ROLLBACK: flag per group; the batch keeps its data for 60 days.\n- STEP-3: Switch off the batch for all groups. MEASURE: 30 days with no payout discrepancy raised. ROLLBACK: restore the batch from its release and re-run from the saved files within 1 day.\n\n**Seam and scaffolding.** Seam: the file sent to the bank. Scaffolding: routing flag and comparison job. Owner: Finance Tech lead. Removal date: 2027-12-15.'
  },
  rubric: [
    ['Problem', 'A solution in disguise', 'A problem with unclear impact', 'A problem and the business outcome it blocks'],
    ['Horizons', 'One plan', 'Two horizons', 'Short, mid and long-term, each tied to a goal'],
    ['Reversibility', 'No way back', 'Rollback on some steps', 'A measure and a rollback on every step'],
    ['Scaffolding', 'Not mentioned', 'Named without an owner', 'Named with owner and removal date']
  ],
  quiz: [
    ['What is a seam in a legacy system?', ['A place where behaviour can be redirected, so old and new can be separated.', 'A defect at the boundary between two modules written by different teams.', 'A database table shared by two systems that must be split before migration.', 'A planned release date at which the old system will be switched off.'], 0, 'Seams are where you can cut off one piece and replace it without changing the rest. A seam is not a defect, a shared table or a date.'],
    ['Which statement about the transitional architecture in a strangler migration is true?', ['It becomes the permanent integration layer between old and new systems.', 'It is temporary overhead and needs a planned removal date.', 'It is unnecessary if the new system is built to the same interfaces.', 'It belongs to the old system and is retired together with it.'], 1, 'Old and new run together for a while, and the scaffolding that connects them should be removed on purpose. Keeping it forever, skipping it or assuming it disappears with the old system all leave unmanaged overhead.'],
    ['What must a migration step have before it runs?', ['Approval from the architecture board and the budget owner.', 'A completed test of every feature in the old system.', 'A measure of success and a way back.', 'A freeze on all other changes until the step has finished.'], 2, 'Without a measure you cannot tell whether it worked, and without a rollback a failure is costly. Approvals, exhaustive tests and freezes do not give you either.']
  ],
  sources: [
    'Fowler, Strangler Fig (martinfowler.com/bliki, modified 22 August 2024). martinfowler.com/bliki/StranglerFigApplication.html (read 2026-11-28)',
    'iSAQB, CPSA-A module IMPROVE, Evolution and Improvement of Software Architectures (isaqb.org page, last modified 30 June 2026; read 2026-11-28; page content paraphrased, curriculum PDF not read)',
    'Cartwright, Horn and Lewis, Patterns of Legacy Displacement (cited by Fowler; not read)'
  ]
},
{
  n: 6, title: 'Technical debt as a list of decisions',
  lead: 'Debt that nobody wrote down is just a surprise. You will treat debt as recorded decisions with an interest cost, find where it lives with evidence, and rank it by business goal across several systems so that paying it down is a planned choice.',
  slides: [
    ['Debt is a decision with interest', 'Describe architectural debt as a recorded decision with a cost that grows.',
      'Architectural debt is the gap between the architecture you should have and the one you have, and its interest is the extra effort every later change pays.',
      'Nayebi and colleagues (arXiv 1811.12904) define it this way: flaws slip in during routine work and impose extra effort on later changes. Level 3 separated risk from debt for one team. Here you manage a portfolio, so the question is which debts cost the most interest and which business goals they block.',
      'Write each debt as a decision: what we chose, why it was reasonable then, and the trigger that makes us pay it back.',
      'Which shortcut in your systems has a clear trigger for repayment, and which has none?'],
    ['Find it with evidence', 'Use history and structure to find where debt lives.',
      'Look for files that change often, break often and sit in cycles; they carry most of the interest.',
      'The same study looked for the small set of files that covered most of the bugs and used measures such as decoupling level and propagation cost, flaw types such as cycles and unstable interfaces, and cost data from version control and the issue tracker: churn per bug, days to fix, build time. It stresses that this is one case. Use the approach: change history plus structure plus issue data.',
      'For each system list the ten files or modules with the most changes and bugs, and check which sit in a cycle or break a rule.',
      'What would you learn from a file that changes every week but never has a bug?'],
    ['Rank by goal and interest', 'Rank debt by the business goal it blocks and the interest it costs.',
      'Rank debt by what it blocks and what it costs each month, not by how ugly it is.',
      'The iSAQB IMPROVE module asks for estimating problems and solution approaches and aligning them with business goals (page read 2026-11-28). For each item estimate the monthly interest (extra days per change, extra incidents), the cost to repay, and the goal it blocks. Use ranges and mark guesses as guesses.',
      'Make a table: debt, goal blocked, interest per month, cost to repay, trigger, owner. Sort by interest divided by cost.',
      'Which debt would you repay first if it cost 10 days to repay and saved 8 days a month?'],
    ['Pay in the open', 'Plan repayment as ordinary work with a visible budget.',
      'Debt repayment that hides inside feature work is invisible; plan it, budget it and report it.',
      'Set a share of capacity for repayment each quarter, choose items from the ranked list, and report the interest saved afterwards with the limits of that claim. A debt you decide not to repay becomes an accepted risk with an owner and a review date. Do not ask for a large clean-up “sprint” without a list: it will not be funded.',
      'Choose repayment items for the quarter from the list, state the expected saving and check it a quarter later.',
      'How would you report the saving from a repayment without claiming more than the data shows?']
  ],
  guide: [
    'A debt register is a list of decisions that you want to revisit. Because each entry says what was chosen, why, what it costs now and what would trigger repayment, it works like an ADR with a cost. This stops the register becoming a wish list. Review it with the same rhythm as the risk register in lesson 9 and keep the two linked: a debt may create a risk, and a risk may be accepted as a debt.',
    'Evidence matters more than opinion. Teams usually know where the pain is, and the data can confirm it and give the numbers that earn funding. In the case study, interviewed staff said the analysis confirmed their suspicions and helped win management support. Collect the numbers, state their limits, and keep the argument about the business goal.'
  ],
  case: 'Illustrative case. Doubles-to-Go lists 12 debts across three systems. The platform lead gathers change history and issue data, and finds that 9 files in the ordering app account for 41 of the last 60 bugs, six of them in a cycle between orders and payments. The cycle costs an estimated 3 extra days per change to payment code and about 2 incidents a quarter. Repaying it is estimated at 12 days. The payouts batch has a larger debt: one maintainer. Its estimated repayment is 30 days with an interest of about 6 days a month in delayed work. The lead ranks the cycle second, books the batch’s second maintainer first, and records the cost of the other ten as accepted for now, each with an owner and a review date.',
  lab: {
    title: 'Write the debt list and rank it',
    intro: 'Use your three systems. You will list the debts as decisions, find evidence for the top ones, rank them by goal and interest, and choose what to repay this quarter.',
    tasks: [
      'List at least six debts as decisions: what was chosen, why it was reasonable then and the trigger for repayment.',
      'For the top three, state the evidence you have or would gather: change history, bug counts, cycles, days to fix.',
      'Rank all debts by goal blocked, estimated interest per month and cost to repay, marking guesses as guesses.',
      'Choose the items to repay this quarter, the share of capacity, and the debts you accept with an owner and a review date.'
    ],
    evidence: 'Six or more debts with triggers, evidence for the top three, a ranked table with numbers, and the quarter’s plan with accepted debts.',
    model: '| Debt | Goal blocked | Interest per month | Cost to repay | Trigger | Owner |\n|---|---|---|---|---|---|\n| One maintainer for payouts batch | daily payouts | about 6 days (estimate) | 30 days | any absence over 3 days | Finance Tech lead |\n| Cycle between orders and payments | faster payment changes | about 3 days, 2 incidents a quarter (from history) | 12 days | next payment feature | Orders lead |\n| No tests for refund rules | safe refunds | about 2 days (guess) | 8 days | refund rule change | Assist lead |\n| Manual vendor onboarding | vendor growth | about 4 days | 15 days | over 50 vendors a month | Orders lead |\n| Shared database tables | independent releases | about 2 days (guess) | 40 days | batch retirement | platform lead |\n| Old library with a fix pending | security | about 1 day | 5 days | next high-severity advisory | Orders lead |\n\n**Evidence for the top three.** Change and bug counts from version control and the tracker for 12 months, and a cycle report from the scan.\n**This quarter.** 20 percent of capacity: second maintainer for the batch, then the cycle. **Accepted.** Manual onboarding and the shared tables, owner platform lead, review 2027-09-01.'
  },
  rubric: [
    ['Debts as decisions', 'A list of complaints', 'Debts without triggers', 'Each debt has what, why and a trigger'],
    ['Evidence', 'Opinion only', 'Evidence named for one', 'Evidence for the top three with its limits'],
    ['Ranking', 'No ranking', 'Ranked by feeling', 'Ranked by goal, interest and cost with guesses marked'],
    ['Plan', 'No plan', 'A plan without a budget', 'Budget, chosen items and accepted debts with owners and dates']
  ],
  quiz: [
    ['What is the interest on architectural debt?', ['The cost of the first fix, plus the cost of testing it.', 'The age of the flawed code, which grows each year.', 'The share of the budget the team loses to unplanned work.', 'The extra effort every later change pays while the flaw remains.'], 3, 'Interest is what you keep paying while the debt stays. The cost of the first fix is the principal, age is not a cost, and unplanned work is a symptom that can have other causes.'],
    ['How should you rank debts for repayment?', ['By how many engineers complain about each one in retrospectives.', 'By the age of the code, oldest first.', 'By the goal each blocks, the interest it charges and the cost to repay.', 'By the severity assigned by the team that created it.'], 2, 'Value comes from what a debt blocks and costs compared with the cost to remove it. Complaints, age and the creator\'s own rating are not measures of that.'],
    ['A debt you decide not to repay should become what?', ['An accepted risk with an owner and a review date.', 'A backlog item with no date, to be picked up when capacity allows.', 'A note in the code explaining why it was left.', 'A closed item, since the decision not to repay settles it.'], 0, 'Accepting a debt is a decision, so record who owns it and when it is reviewed. An undated backlog item, a code comment or a closed item lets the debt be forgotten.']
  ],
  sources: [
    'Nayebi, Cai, Kazman, Ruhe, Feng, Carlson and Chew, A longitudinal study of identifying and paying down architectural debt, arXiv 1811.12904 (read 2026-11-28; one company, limits stated by the authors)',
    'iSAQB, CPSA-A module IMPROVE (isaqb.org page, last modified 30 June 2026; read 2026-11-28; paraphrased)',
    'Level 3, lesson 18, Risks and technical debt (Intellica). Risk versus debt for one team'
  ]
},
{
  n: 7, title: 'Vendor, platform and AI dependency risk',
  lead: 'Every external service is a dependency you may one day need to leave. You will inventory dependencies across a portfolio, rate how hard each is to leave, test an exit, and treat concentration on one provider, including AI providers, as a risk.',
  slides: [
    ['Inventory the dependencies', 'List every external dependency and what it holds.',
      'You cannot manage a dependency you have not listed. For each, record what data it holds, what breaks without it and who owns the relationship.',
      'Level 4, lesson 15 asked for a governance record for one agent system: data classes, providers and exit plans. Extend that record to the portfolio. A dependency entry has a provider, the service, the data classes sent, the systems that rely on it, the contract end date, the owner and an exit note. Illustrative example: the order-issue assistant depends on a hosted language model that receives customer messages.',
      'Build one table for the portfolio, with one row per provider and service, and keep it in version control.',
      'Which provider would stop two of your three systems at once?'],
    ['How hard is it to leave', 'Rate the switching cost and plan the exit before you need it.',
      'Rate each dependency by how long and how costly it would be to replace, and write the exit before a crisis.',
      'Think of price rises, outages, terms changes and a provider ending a service. Rate switching cost as days or weeks of work, the data you must export, and the interfaces you must rebuild. For cloud services in the European Union, the Data Act sets switching rights: notice of up to two months, a transition of generally up to 30 days, and from 12 January 2027 switching charges, including data egress charges, are prohibited, as summarised by DLA Piper. Check whether and how this applies to you.',
      'For each high-impact dependency write the exit steps, the data export and the time it would take, then rehearse the export once.',
      'What data would you need to export before leaving your payment provider, and in what format?'],
    ['Providers of intelligence', 'Treat an AI model provider as a dependency whose behaviour can change.',
      'A hosted model can change behaviour, be retired or change its terms, so the system needs a way to test a replacement.',
      'The iSAQB Foundation 2027.1 release candidate lists provider dependency among the risks of using AI (goal 05-03, as read 2026-11-28). Keep the evaluation set from Level 4 lesson 14 so you can run a candidate replacement and compare its results. Keep prompts, tool contracts and rules in your own repository, in formats not tied to one provider.',
      'For each AI dependency record the model and version in use, the evaluation set that tests a replacement, and the data sent.',
      'How would you know within a day that a new model version had made refund suggestions worse?'],
    ['Concentration risk', 'Spot risk that builds up across the portfolio.',
      'Several small dependencies on one provider add up to one large risk that no single team can see.',
      'Count how many systems, vendors and data classes sit behind each provider. A provider behind three systems, or a single region behind everything, deserves a portfolio-level risk entry and a decision about whether to accept it, split it or insure against it. Review the inventory when a contract renews or a provider changes terms.',
      'Add a concentration column to the inventory and raise a risk for any provider above your threshold.',
      'What would you do if one provider sat behind every customer-facing system?']
  ],
  guide: [
    'Dependency risk is cheap to manage when you do it early and expensive when you do it during an outage. A one-page inventory, an exit note for each high-impact provider and one rehearsal of a data export turn a vague worry into a plan. Rank by impact and switching cost, and spend effort on the top few.',
    'AI providers add two special points. Their behaviour can change without your code changing, and the data you send may be sensitive. Your best protection is an evaluation set that runs on demand, so that a model change becomes a measured decision, and a clear rule on which data classes may be sent. Record both in the inventory.'
  ],
  case: 'Illustrative case. Doubles-to-Go lists 11 external dependencies. Two providers each sit behind two systems: the cloud host and the payment provider. The order-issue assistant uses one hosted model. The platform lead scores each dependency on impact and switching effort. The payment provider has the highest score: leaving would take about 25 days, because refund and payout formats differ. Exit notes are written for the top four. The team rehearses a data export from the cloud host and finds one table that cannot be exported in the format they assumed. They fix the export script and record the finding. The assistant’s 120-case evaluation set is kept in the repository, so a trial of a second model takes one afternoon.',
  lab: {
    title: 'Assess dependency risk and write the exits',
    intro: 'Use your three systems. You will build the dependency inventory, rate switching cost, write exits for the top dependencies and treat concentration as a risk.',
    tasks: [
      'List at least six external dependencies with provider, service, data sent, systems relying on it, contract end date and owner.',
      'Rate each by impact and switching effort in days (marking estimates as estimates) and find the top three.',
      'For the top three write the exit steps, the data to export and the time needed, and say how you would rehearse one export.',
      'Find any concentration (one provider behind several systems) and write the portfolio risk it creates, including the AI provider and how you would test a replacement.'
    ],
    evidence: 'A dependency table of at least six rows, switching ratings with numbers, three exit notes, a rehearsal plan and a concentration risk entry.',
    model: '| Provider and service | Data sent | Systems | Contract ends | Owner | Impact | Switching effort |\n|---|---|---|---|---|---|---|\n| Cloud host | all | all three | 2028-03-31 | platform lead | very high | about 60 days (estimate) |\n| Payment provider | payments | ordering app, payouts | 2027-10-01 | Orders lead | very high | about 25 days (estimate) |\n| Hosted language model | customer messages | assistant | rolling month | Assist lead | medium | about 3 days with the evaluation set |\n| Email service | customer email | ordering app | 2027-06-30 | Orders lead | medium | about 5 days |\n| Bank file service | vendor payouts | payouts | 2027-12-31 | Finance Tech lead | high | about 20 days |\n| Error tracking | stack traces | all | rolling month | platform lead | low | about 2 days |\n\n**Exits (top three).** Cloud host: export databases and files to a neutral format, stand up on a second host, move traffic by route; about 60 days; rehearse the database export in 2027-02. Payment provider: map refund and payout formats, run both providers in parallel on 5 percent of orders; about 25 days. Bank file service: keep the file format specification and a test bank file; about 20 days.\n\n**Concentration.** The cloud host sits behind every system: raise a risk with owner platform lead; decision: accept for now, rehearse the export every year. For the hosted model, run the 120-case evaluation set against any replacement.'
  },
  rubric: [
    ['Inventory', 'Incomplete list', 'List without data or owners', 'Provider, data, systems, contract date and owner for each'],
    ['Switching cost', 'Not rated', 'Rated without numbers', 'Rated in days with estimates marked'],
    ['Exits', 'None', 'Exit named without steps', 'Steps, data and time for the top three plus a rehearsal'],
    ['Concentration and AI', 'Not considered', 'Concentration noted', 'Portfolio risk raised and a way to test a replacement model']
  ],
  quiz: [
    ['When should you write an exit plan for a dependency?', ['At contract renewal, when the supplier is willing to discuss terms.', 'As soon as the provider announces a price rise or a change of terms.', 'After the first serious outage, when the risk is clearest.', 'Before you need it, while the relationship is still good.'], 3, 'An exit plan written under pressure is slow and error-prone. Waiting for renewal, a price rise or an outage means writing it when options are already narrowed.'],
    ['Why keep an evaluation set when you use a hosted AI model?', ['To fine-tune the hosted model on your own examples at no cost.', 'To test whether a new or replacement model performs as well on your own tasks.', 'To lower your bill by sending fewer calls to the provider.', 'To show the provider that your use case is within its terms.'], 1, 'Models change, and a repeatable test turns the change into a measured decision. An evaluation set does not train the model, cut calls or satisfy terms.'],
    ['What is concentration risk?', ['Too much knowledge about a system held by one engineer.', 'A large share of data stored in one very big database.', 'Many releases scheduled in the same week.', 'Several systems depending on one provider or one region.'], 3, 'Many small dependencies on one provider add up to one large risk no single team sees. Key-person risk, data size and release timing are different risks.']
  ],
  sources: [
    'DLA Piper, Cloud exit under the EU Data Act (2026). dlapiper.com/en/insights/publications/law-in-tech/2026/cloud-exit-under-the-eu-data-act (read 2026-11-28; orientation, not legal advice)',
    'iSAQB, CPSA-F Foundation curriculum 2027.1-RC1, goal 05-03 (release candidate, provisional; read 2026-11-28 through a summarising tool)',
    'Level 4, lessons 14 and 15 (Intellica). Evaluation sets and the governance record for one agent system'
  ]
},
{
  n: 8, title: 'Open source and sovereign options',
  lead: 'Open source and sovereign hosting can reduce dependency, but they move work and risk to you. You will compare the options on a ladder, check the health of an open source project, and decide by requirement rather than by slogan.',
  slides: [
    ['A ladder of options', 'Compare options from a software-as-a-service product to running it yourself.',
      'Between a hosted product and running everything yourself lie several steps, and each step moves control and work towards you.',
      'The ladder runs from a hosted service, to a managed open source service from a provider, to the same software run by you on rented machines, to hardware in a place you choose. Each step adds control over data location, updates and exit, and adds the work of operating, patching and securing it. Illustrative example: self-hosting a database saves a licence and costs a part of a person’s week.',
      'For one component, write which rung you use now, which rung you could use, and what would change in cost, control and work.',
      'What work do you take on when you move a managed database to a server you run?'],
    ['Open source is not free', 'Judge the health of an open source project before you depend on it.',
      'Open source has no licence fee, but it has costs: someone must run it, patch it and decide what happens if its maintainers stop.',
      'Check the licence terms against how you use it, how recently and how often it releases, how many people maintain it, how fast security fixes arrive, and who funds it. Automated tools such as the OpenSSF Scorecard score security practices of open source projects (not re-read in this edition). Treat a score as a prompt for questions, not as a verdict.',
      'Write a short checklist: licence, release rhythm, number of active maintainers, security fix speed, funding, your own ability to fork.',
      'What would you do if the only maintainer of a library you depend on stopped?'],
    ['What sovereignty means', 'Break sovereignty into questions you can answer.',
      'Sovereignty is a set of questions: where data sits, under whose law, who operates the service and whether you can leave.',
      'Ask four questions of each service: where is the data stored and processed; which country’s law can compel access; who operates it and who can see inside; and what are the exit rights and the export format. Legal rights such as the EU Data Act’s switching rules (lesson 7) are one lever, and they apply to services offered to customers in the European Union. Law differs by place, so check yours with someone qualified.',
      'Answer the four questions for each service that holds sensitive data and mark where the answer is unknown.',
      'Which of the four questions is hardest to answer for a hosted language model?'],
    ['Decide by requirement', 'Choose by driver and record the decision.',
      'Choose an option because a requirement, constraint or risk demands it, and record the choice and the cost accepted.',
      'Start from the driver: a legal duty, a customer contract, an exit risk, a cost target. Then compare two or three options on that driver, and write the decision with the work you accept. A slogan such as “we only use open source” or “we only use the big cloud” is not a driver. Revisit the decision when the driver changes.',
      'Write a decision record for one component with the driver, the options on the ladder, the choice and the extra work you accept.',
      'What driver would justify the extra work of running your own search service?']
  ],
  guide: [
    'Do not treat open source or sovereignty as goals. They are ways to meet goals such as lower exit risk, control over data location or lower long-term cost. Name the goal first. Then the comparison becomes concrete: what the option gives you, what it costs you in work, and what could go wrong.',
    'Count the whole cost. Running something yourself means being on call for it, applying security updates quickly and keeping skills in the team. Sometimes that is worth it, particularly where exit risk or law is the driver. Sometimes a managed service with a tested exit is the better answer. Write down which, and why, and review it when contracts renew.'
  ],
  case: 'Illustrative case. Doubles-to-Go considers moving its search feature from a hosted service to an open source engine. The driver is exit risk: the hosted service has no export format. The team compares three rungs: stay hosted, use the engine as a managed service, or run it themselves. They check the project: permissive licence, a release every few weeks, nine active maintainers, security fixes within days. They estimate running it themselves at a fifth of a person’s time and choose the managed service, which gives export and avoids on-call work. The decision record names the driver, the options, the work accepted and a review date when the contract renews.',
  lab: {
    title: 'Choose between options for one component',
    intro: 'Pick one component of your portfolio where dependency or control matters. You will place the options on the ladder, check an open source candidate, answer the sovereignty questions and record a decision.',
    tasks: [
      'Name the component and the driver, and write which rung you use now and two other rungs that are possible.',
      'Check one open source candidate with a short checklist: licence, releases, maintainers, security fixes, funding, your ability to fork.',
      'Answer the four sovereignty questions for your current service and for the option you prefer, marking unknowns.',
      'Write the decision record: driver, options, choice, the work you accept and the review date.'
    ],
    evidence: 'Driver and ladder, a candidate checklist, answers to four sovereignty questions for two options, and a decision record with a review date.',
    model: '**Component and driver.** Search for the ordering app. Driver: exit risk, since the hosted service has no export format. Now: hosted service. Options: managed open source engine; run the engine ourselves.\n\n**Candidate check.** Licence permissive and compatible with commercial use. Release every 3 to 6 weeks. Nine active maintainers. Security fixes within about a week in the last year. Funded by a foundation and two companies. We could fork and run it if needed.\n\n| Question | Hosted service | Managed open source |\n|---|---|---|\n| Where is data | provider region, unknown | our chosen region |\n| Whose law | provider’s country, unknown | host’s country and ours |\n| Who operates | provider | host, with our access limited |\n| Exit rights | none stated | export in open format |\n\n**Decision (ADR).** Choose the managed open source engine. Driver: exit risk. Work accepted: reindex, two weeks of migration, monthly version updates. Review: 2027-10-01, the contract renewal.'
  },
  rubric: [
    ['Driver', 'A slogan', 'A driver stated loosely', 'A concrete driver tied to risk, law or cost'],
    ['Project health', 'Not checked', 'One or two points checked', 'All six points checked and questions noted'],
    ['Sovereignty questions', 'Not asked', 'Asked for one option', 'Asked for both options with unknowns marked'],
    ['Decision', 'No record', 'Choice without accepted costs', 'Driver, options, choice, work accepted and review date']
  ],
  quiz: [
    ['Which is a good reason to choose an open source component?', ['It has no licence fee, which lowers the total cost of ownership.', 'It has many stars and contributors, so it is safe to adopt.', 'A stated driver, such as exit risk or control, that the option meets.', 'It is used by larger companies, so it must fit our needs too.'], 2, 'Choose by a driver you can state and check. Price ignores the cost of running it, popularity is not fitness, and other companies\' needs are not yours.'],
    ['What cost does self-hosting add?', ['A licence fee for the hosted features that the vendor keeps.', 'Operating, patching and being on call for the service.', 'Nothing extra if the software itself is open source.', 'A one-off migration cost, after which running costs fall to zero.'], 1, 'Open source removes a fee but moves the work to you. Running costs continue after migration, and they are not zero.'],
    ['What does a sovereignty review ask?', ['Where the data sits, under whose law, who operates it and how you can leave.', 'Which country the provider is headquartered in and who owns it.', 'Whether the provider holds an international security certificate.', 'Whether the service is available in every region you operate in.'], 0, 'Those four questions turn a slogan into answers you can check. Ownership, a certificate and availability are useful but do not settle control over your data.']
  ],
  sources: [
    'DLA Piper, Cloud exit under the EU Data Act (2026). dlapiper.com/en/insights/publications/law-in-tech/2026/cloud-exit-under-the-eu-data-act (read 2026-11-28; orientation, not legal advice)',
    'OpenSSF Scorecard, automated checks of open source project security practices. securityscorecards.dev (not re-read in this edition)',
    'Level 5, lesson 7 (Intellica). The dependency inventory and exit notes this decision builds on'
  ]
}
];
