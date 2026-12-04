// AI Governance Academy, Level 1 "AI Governance Foundations", lessons 1-6: See your AI, and decide who decides. Compact format as the Level 5 and 6 part files.
// Quiz items are written as [question, correct option, wrong, wrong, wrong, why]; tools/aigov-course.mjs places the correct option at a balanced position.
// Read on their own pages on 2026-11-30: ISACA press release on COBIT 7 (19 November 2026); IAPP AIGP Body of Knowledge v2.1 (effective 2 February 2026); ISACA AAIG page.
// Seen in search results on 2026-11-30, to be re-read before they are quoted: ISO pages for ISO/IEC 42005:2025 and 42006:2025, IMDA Model AI Governance Framework for Agentic AI v1.5.
// Marked "not re-read in this edition" in the lessons: ISO/IEC 42001:2023, ISO/IEC 38500, NIST AI RMF 1.0, OECD AI Principles, Regulation (EU) 2024/1689, three lines model.
// Cases marked "Illustrative" are invented; every count, date and amount in a case is a placeholder, use your own.
export default [
{
  n: 1, title: 'What AI governance is, and why the business owns it',
  lead: 'Mission: the owner of a company asks, “Where is AI used here, and who answers for it?” AI governance is the set of decisions, rules, roles and evidence that keep AI use inside what an organisation has chosen to accept. You will sweep an invented company for hidden AI, write your own definition, test five harm groups on one process and name who is accountable.',
  slides: [
    ['Governance is who decides, on what evidence', 'Define AI governance in one sentence you could say to a board.',
      'Governance decides what is acceptable and checks that it holds.',
      'Governance frameworks such as ISO/IEC 38500 and COBIT separate governing from managing: governing sets direction and checks results, managing runs the work (ISO/IEC 38500 not re-read in this edition). ISACA’s COBIT 7 release of 19 November 2026 adds AI risk scenarios to its design guidance (read 2026-11-30), so AI is now part of the mainstream governance toolkit.',
      'Write a one-sentence definition of AI governance for your organisation.',
      'Who decides today which AI tools your people may use?'],
    ['Where AI enters the business', 'List the four routes by which AI reaches an organisation.',
      'AI arrives through purchases, switched-on features, staff accounts and your own builds.',
      'Most organisations find AI they never approved, because AI is now a feature of ordinary software: meeting notes, writing help, search, forms and reports. Governing only the projects you launched on purpose misses most of the use.',
      'Name one example of each of the four routes in your own organisation, then try the AI sweep range lab from this lesson.',
      'Which route do you think hides the most use from you?'],
    ['What can go wrong', 'Sort harms into five groups so that nothing is missed.',
      'Five groups cover most harm: wrong output, unfair outcomes, leaked data, unsafe actions and decisions nobody can explain.',
      'A wrong answer sent to a customer, a screening tool that disadvantages a group, a pasted contract that leaves your control, an agent that sends or pays without a check, a refusal nobody can justify: each is a different group and needs a different control.',
      'For one process, write one realistic harm in each of the five groups.',
      'Which harm group would hurt your customers most?'],
    ['Why leaders cannot hand it to IT', 'Say why accountability must sit with a named business role.',
      'The business owns the risk because it owns the process, the customer and the consequence.',
      'IT can run the tools and secure them, but it cannot decide what risk the business accepts in hiring, lending, pricing or care. Regulators and customers ask one question first: who is accountable? The answer must be a role with a name, not a department. The IAPP’s AIGP outline (v2.1, read 2026-11-30) begins with roles and responsibilities for exactly this reason.',
      'Name the executive who would be accountable for AI use across the whole organisation.',
      'If an AI tool harmed a customer tomorrow, whose name would be in the headline?']
  ],
  guide: [
    'Keep three words apart. Governance is the system of decisions and checks. Management is the daily running of AI tools. Compliance is meeting external rules. A good programme needs all three, and most failures come from treating one as if it were the others, for example buying a tool (management) and assuming that settles the risk (governance).',
    'Do not start with fear or with technology. Start with the processes that matter: how you hire, sell, serve, decide and report. AI governance is the same discipline you already apply to money, safety and data, applied to a new kind of tool that is already in use.'
  ],
  case: 'Illustrative case. Doubles-to-Go is a food-ordering business with 140 staff, a call centre and three software systems. The owner assumes AI means “the chatbot project”, which IT runs. A short walk through the company finds a recruiter pasting CVs into a public assistant, a finance clerk using an AI feature in the spreadsheet, a marketing tool that writes customer emails and a supplier’s forecast tool that sets stock orders. None was approved and nobody owns them. Worked example, with the reasoning shown: the expert starts from evidence, not opinion. The card statement shows one purchased writing tool; the sign-in list shows a free assistant on personal logins; a supplier letter says a forecast “now uses machine learning”; the survey shows a clerk relying on a summary button. Each line is one use with its own route, so the sweep ends with four uses, not one project. The expert also marks what is not AI: a fixed-rule route planner and a spelling checker. The owner’s definition of governance becomes: “every use of AI in Doubles-to-Go has a named owner, a known purpose and an approved level of risk.” The operations director becomes the accountable executive.',
  lab: {
    title: 'Mission: sweep for AI and name who answers for it',
    intro: 'Ticket: the owner asks where AI is used in the organisation and who answers for it. Scope: your whole organisation, or the part you lead; the sweep range lab uses an invented company so that you practise on a case with a known answer first. Baseline: you probably expect fewer uses than a sweep finds. Hypothesis: you will say which of the four routes hides the most use. Action: the four tasks below. Acceptance: the sweep passes (at least 75 percent found, no more than one false alarm, route right for at least 75 percent of those found) and the four rubric criteria score 2. Stop and reset: use New case in the range lab for a fresh file. Fidelity: the sweep models spotting AI from ordinary evidence in an invented company; it cannot show what AI your own organisation uses.',
    tasks: [
      'Describe the organisation in two sentences (what it does, how many people, which processes matter most) and write a one-sentence definition of AI governance for it.',
      'Run the AI sweep range lab until it passes and paste its receipt line here. Then list at least five places where AI is or may be in use in your own organisation, covering the four routes (purchased, switched-on feature, staff account, own build).',
      'Pick one important process and write one realistic harm in each of the five groups (wrong output, unfair outcome, leaked data, unsafe action, unexplained decision). Then write your hypothesis: which of the four routes hides the most use in your organisation, and why.',
      'Name the accountable executive and write three questions about AI use in your organisation that you cannot answer yet. Finish with a short debrief: what the sweep taught you that you did not expect, and what you would change in how you look for AI next time.'
    ],
    evidence: 'A two-sentence description, one definition, the sweep receipt line, five places with their routes, five harms for one process, a route hypothesis, a named accountable role, three open questions and a short debrief.',
    model: '**Organisation.** Doubles-to-Go, a food-ordering business with 140 staff, a call centre and three systems. Customer orders, supplier stock and staff hiring matter most.\n**Definition.** Every use of AI in Doubles-to-Go has a named owner, a known purpose and an approved level of risk.\n**Sweep receipt.** SWEEP aigov-sweep-0.1.0 seed 7 hash 3f9a1c20: found 7 of 8, false alarms 1, route accuracy 86 percent, data accuracy 71 percent, passed. (Illustrative line, yours will differ.)\n**Where AI enters.** 1) Public assistant used by the recruiter to read CVs (staff account). 2) AI feature in the finance spreadsheet (switched-on feature). 3) Marketing tool that drafts customer emails (purchased). 4) Supplier forecast that sets stock orders (purchased or switched on by the supplier). 5) The planned order chatbot (own build).\n**Harms for the hiring process.** Wrong output: a CV summary invents a qualification. Unfair outcome: strong candidates from small schools are ranked down. Leaked data: CVs pasted into a public tool. Unsafe action: an assistant emails rejections without a person checking. Unexplained decision: nobody can say why a candidate was dropped.\n**Hypothesis.** Staff accounts hide the most use, because nobody buys anything and nothing appears in spending records; the sign-in list and a survey are the best evidence.\n**Accountable executive.** The operations director.\n**Open questions.** Which staff use public tools? What data does the forecast supplier keep? Who approved the spreadsheet feature?\n**Debrief.** I missed the helpdesk suggestion feature because it appeared only in a supplier letter. Next time I will ask each supplier in writing what AI features they have switched on before I read the survey.'
  },
  rubric: [
    ['Definition', 'No definition, or a slogan with no decisions in it.', 'A definition that names rules but not owners or evidence.', 'A definition that names decisions, owners and evidence in one sentence.'],
    ['Sweep and routes', 'No sweep receipt, or fewer than three places listed.', 'A receipt that did not pass, or five places in only one or two routes.', 'A passing sweep receipt and five or more places across all four routes, including switched-on features.'],
    ['Harms and hypothesis', 'Harms are generic, or no hypothesis about which route hides most use.', 'Harms in some groups only, or a hypothesis with no reason.', 'One concrete harm in each of the five groups for one named process, and a reasoned route hypothesis.'],
    ['Accountability and debrief', 'No accountable person, or “IT” named.', 'A role named but no open questions or no debrief.', 'A named business role, three honest open questions and a debrief that changes what you will do next time.']
  ],
  quiz: [
    ['A manager says: “IT bought the tool, so IT owns the risk.” What is the best reply?', 'The business owns the risk because it owns the process and the customer; IT runs the tool.', 'IT owns the risk because it chose the supplier and understands how the tool works.', 'The supplier owns the risk once the contract is signed and the tool is delivered.', 'Nobody owns the risk until a regulator or a court asks for a named person.', 'Accountability follows the process and the consequence. IT can operate and protect a tool but cannot decide what risk the business accepts.'],
    ['Which is the clearest example of governing rather than managing AI?', 'The board decides which decisions AI may never make alone and asks for proof the rule holds.', 'The IT team applies the supplier’s latest software update to the chatbot each month.', 'A team lead adjusts a prompt so that the assistant gives shorter and clearer answers.', 'A supplier runs a training session so that staff can use the new writing assistant.', 'Governing sets direction and checks results. The other items are running the work.'],
    ['A clerk finds an AI summary feature already switched on in a tool the company has used for years. Which route into the organisation is this?', 'A feature switched on inside software the organisation already owns.', 'A new purchase of an AI system that went through the procurement review.', 'A personal account on a public assistant used with work documents.', 'An in-house build by the development team using a model provider.', 'The tool was already approved, but the AI feature arrived with an update. These uses are often missed because nobody bought anything new.'],
    ['An assistant drafts a refund email that promises a refund the policy does not allow, and it is sent unchecked. Which harm group is this mainly?', 'Unsafe action: a wrong output was sent to a customer without a check.', 'Leaked data: customer information left the organisation through the assistant.', 'Unfair outcome: one group of customers was treated worse than another group.', 'Unexplained decision: nobody can say how the refund policy was applied.', 'The email is wrong, and sending it without a check made it an action with consequences. Naming the group points to the control: a review before sending.'],
    ['You have two weeks to start a programme. What should you do first?', 'Find where AI is already in use and name an accountable executive.', 'Write a detailed policy that covers every possible future use of AI.', 'Buy a governance platform and let it discover the AI uses for you.', 'Ban every AI tool until a complete policy has been approved by all.', 'You cannot govern what you cannot see, and nothing moves without an accountable person. A long policy or a ban comes before knowing the facts.']
  ],
  sources: [
    'ISACA, press release on COBIT 7 (19 November 2026), read on its own page 2026-11-30: AI risk scenarios added to the design guidance.',
    'IAPP, AI Governance Professional (AIGP) Body of Knowledge v2.1, effective 2 February 2026, read 2026-11-30: domain I covers foundations, roles and responsibilities.',
    'ISO/IEC 38500, Governance of IT for the organization (not re-read in this edition); OECD AI Principles on accountability (not re-read in this edition).'
  ]
},
{
  n: 2, title: 'Find every AI use: the AI inventory',
  lead: 'You cannot govern what you cannot see. You will build the register that every other control hangs from: one line per AI use, with an owner, a purpose, the data it touches and a first risk tier.',
  slides: [
    ['Why an inventory comes first', 'Say what an AI inventory is and what depends on it.',
      'Every approval, control and report points back to a line in the inventory.',
      'The IAPP’s AIGP outline (v2.1, read 2026-11-30) lists maintaining an inventory of AI systems among the governance tasks, and ISO/IEC 42001 (not re-read in this edition) expects an organisation to know the AI systems in scope. Without the list, a policy applies to nothing you can name.',
      'Write the five fields every inventory line will have.',
      'If an auditor asked for your AI list today, what would you hand over?'],
    ['Four ways to find AI use', 'Choose at least three discovery methods and say what each finds.',
      'Ask people, check spending, check sign-ins, ask suppliers.',
      'A short staff survey finds personal accounts. Spend and expense records find purchased tools. Single sign-on and app logs find tools people log into with work accounts. A letter to each key supplier asking what AI features they have switched on finds the uses that arrived with updates.',
      'Plan one discovery step from each of three methods, with an owner and a date.',
      'Which method will surprise you most?'],
    ['What one line records', 'Write an inventory line that someone else can act on.',
      'Name, owner, purpose, data, tier: five fields turn a list into a control.',
      'Use one line per use, not per product: the same assistant used for hiring and for marketing is two uses with different risks. Record who owns it, what it is for, which data goes in (personal, confidential, public) and a first guess of risk tier. Lesson 3 refines the tier.',
      'Write three inventory lines in the form AI-1: name. OWNER: x. PURPOSE: y. DATA: z. TIER: High, Medium or Low.',
      'Which of your AI uses involves personal data?'],
    ['Shadow AI: invite, do not punish', 'Plan an amnesty that brings hidden use into the open.',
      'People hide what they fear will be taken away.',
      'If the first response to discovery is a ban, use goes underground and the inventory is wrong from day one. Offer an amnesty period, a fast approval for low-risk uses and a clear list of what is never allowed. Governance that makes work harder gets bypassed.',
      'Write the amnesty announcement in three sentences, with an end date.',
      'What would make a busy employee tell you about their tool?']
  ],
  guide: [
    'A first inventory is never complete, and that is acceptable. Aim for a useful list in two weeks and a reviewed list every quarter. Give each line an owner who can answer questions about it; a line with no owner is the first thing to resolve.',
    'Count uses, not logos. Ten teams using one assistant in ten ways give ten lines. Include uses inside tools you already own, and include planned builds, so that approval happens before launch rather than after.'
  ],
  case: 'Illustrative case. At Doubles-to-Go a three-question survey, a look at card spending and a letter to six suppliers produce 14 AI uses in two weeks, against the three the owner expected. Four involve customer personal data and two touch hiring. The finance clerk’s spreadsheet feature is the biggest surprise: it sends invoice text to the supplier’s servers. The owner announces a 30-day amnesty, promises a three-day answer for low-risk requests, and publishes a short list of things never allowed. By day 30 the inventory holds 19 lines.',
  lab: {
    title: 'Build the AI inventory',
    intro: 'Use your organisation from lesson 1. You will plan discovery, then write the inventory lines and an amnesty note.',
    tasks: [
      'Plan discovery with at least three methods, each with an owner, a date and what you expect it to find.',
      'Write at least six inventory lines in the form AI-1: name. OWNER: x. PURPOSE: y. DATA: z. TIER: High, Medium or Low (a first guess).',
      'Mark which lines involve personal or confidential data and which are already used by staff without approval.',
      'Write a three-sentence amnesty note with an end date and the promise you make in return.'
    ],
    evidence: 'A discovery plan with three methods, at least six complete AI lines, a note of which involve personal data or unapproved use, and an amnesty note with a date.',
    model: '**Discovery.** Staff survey (HR lead, by 2026-12-11, finds personal accounts). Card and expense review (finance lead, by 2026-12-11, finds purchased tools). Supplier letter (operations director, by 2026-12-18, finds switched-on features).\n**Inventory.**\n- AI-1: CV summaries in a public assistant. OWNER: recruiting lead. PURPOSE: shortlist job applicants. DATA: personal. TIER: High.\n- AI-2: Spreadsheet AI feature. OWNER: finance lead. PURPOSE: summarise invoices. DATA: confidential. TIER: Medium.\n- AI-3: Marketing email writer. OWNER: marketing lead. PURPOSE: draft customer emails. DATA: personal. TIER: Medium.\n- AI-4: Supplier stock forecast. OWNER: operations director. PURPOSE: set stock orders. DATA: confidential. TIER: Medium.\n- AI-5: Call centre reply suggestions. OWNER: call centre manager. PURPOSE: suggest answers to agents. DATA: personal. TIER: Medium.\n- AI-6: Planned order chatbot. OWNER: head of product. PURPOSE: take customer orders. DATA: personal. TIER: High.\n**Flags.** AI-1, AI-3, AI-5 and AI-6 use personal data. AI-1 and AI-2 are used without approval.\n**Amnesty.** From today until 2027-01-15 anyone may tell the operations director about an AI tool they use, with no blame. We promise an answer within three working days for low-risk uses, and we publish the list of things never allowed.'
  },
  rubric: [
    ['Discovery', 'Only one method, or no owners and dates.', 'Three methods but no owners or dates.', 'Three or more methods, each with an owner, a date and an expected finding.'],
    ['Inventory lines', 'Fewer than six lines, or lines without owners.', 'Six lines but some missing purpose, data or tier.', 'Six or more complete lines with owner, purpose, data and tier, one per use.'],
    ['Data and approval flags', 'No flags.', 'Personal data flagged but not unapproved use, or the reverse.', 'Both personal-data uses and unapproved uses are marked.'],
    ['Amnesty', 'Missing, or a threat.', 'An invitation with no date or promise.', 'An invitation with an end date and a promise in return.']
  ],
  quiz: [
    ['Ten teams use the same assistant, each for a different job. How many inventory lines does it need?', 'Ten lines, one per use, because each use has its own owner, data and risk.', 'One line, because the assistant is a single product with a single supplier.', 'Two lines, one for the approved teams and one for the teams without approval.', 'None, because the assistant is bought software and was not built here.', 'Risk comes from the use. The same tool drafting emails and screening applicants is two different uses.'],
    ['Which discovery method is most likely to find AI features that arrived with a software update?', 'A letter to each key supplier asking which AI features are switched on.', 'A staff survey asking people which personal AI accounts they use at work.', 'A review of card and expense spending for new AI subscriptions this year.', 'A scan of the office network that lists every new device on the premises.', 'Update-delivered features involve no purchase or new account, so only the supplier can say what has been added.'],
    ['An inventory line reads: “AI-7: chatbot”. What is the most important thing missing?', 'An owner who can answer questions about it and decide what happens next.', 'The contract signature date and the name of the supplier’s account manager.', 'A technical description of how the model was trained by its supplier.', 'The monthly cost of the licence and the number of seats in use.', 'A line with no owner cannot be approved, reviewed or fixed. Owner, purpose, data and tier are the working fields.'],
    ['A manager threatens to discipline anyone found using an unapproved AI tool. What is the likely effect on the inventory?', 'Use goes out of sight, so the inventory is wrong from the start.', 'Everyone reports their tools straight away and the inventory is complete.', 'The inventory becomes more accurate because fear improves honest reporting.', 'Nothing changes, because staff were already reporting every tool they use.', 'People hide what they fear losing. An amnesty with a fast approval path brings use into the open.'],
    ['How often should a first inventory be reviewed?', 'Every quarter, with new uses added as soon as they are approved.', 'Once at the start of the programme, when the first list is signed off.', 'Only when a regulator or a customer asks to see the list of AI uses.', 'Every five years, together with the review of the organisation’s strategy.', 'AI features appear constantly. A list that is not refreshed stops describing the organisation within months.']
  ],
  sources: [
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: maintaining an inventory of AI systems is among the governance tasks listed.',
    'ISO/IEC 42001:2023, AI management systems (not re-read in this edition): organisations define the AI systems in scope of the management system.',
    'ISACA, COBIT 7 release, read 2026-11-30: design factors and AI risk scenarios as inputs to scoping a governance system.'
  ]
},
{
  n: 3, title: 'Classify use by risk and impact',
  lead: 'Risk comes from how AI is used, not from the tool. You will write five screening questions, three tiers with what each triggers, and a list of uses that are never allowed, then tier every line in your inventory.',
  slides: [
    ['Risk lives in the use', 'Explain why one tool can sit in different tiers.',
      'The same assistant is low risk drafting a menu and high risk ranking job applicants.',
      'Risk depends on who is affected, what is decided and whether a person checks. Risk-based rules, such as the EU AI Act’s categories (Regulation (EU) 2024/1689, not re-read in this edition), work the same way: they classify uses, not products. Your own tiers should do the same.',
      'Pick one tool in your inventory and write two uses with different tiers.',
      'Which of your tools is used for both a harmless and a serious job?'],
    ['Five screening questions', 'Write the questions that decide a use’s tier.',
      'Five yes or no questions can tier most uses.',
      'Ask: does it affect a person’s job, money, health, rights or access to a service? Does it act without a person checking? Does it use personal or confidential data? Is an error hard to reverse? Is its output seen by customers or the public? Two or more yes answers should raise the tier.',
      'Write your five questions and the rule that turns the answers into a tier.',
      'Which question would put your recruiter’s tool in the highest tier?'],
    ['Three tiers and what each triggers', 'Define each tier by what it requires, not by a label.',
      'A tier is useful only if it changes what must happen.',
      'High: written assessment, executive approval and a tested human check. Medium: owner approval, a recorded purpose and standard controls. Low: a line in the inventory and the acceptable use rules. If two tiers require the same work, merge them.',
      'Write what each of your three tiers requires before use.',
      'What is the cheapest control that makes a medium use safe enough?'],
    ['Lines you will not cross', 'Set the uses that are never allowed, whatever the tier.',
      'Some uses are ruled out before any assessment.',
      'Some laws prohibit specific practices outright; the EU AI Act lists such practices (not re-read in this edition, and the list has been amended in 2026). Your own red lines can be stricter, for example no AI-only decision about dismissal and no AI use that hides from a customer that they are speaking to a machine.',
      'Write at least three red lines for your organisation.',
      'What use would you refuse even if it saved money?']
  ],
  guide: [
    'Tiering is a first filter, not a verdict. Its job is to send the few serious uses to careful review and let the many harmless ones through quickly. If everything is high risk, nothing gets reviewed properly; if everything is low risk, the tier means nothing.',
    'Write the screening questions so that two people tiering the same use reach the same answer. Test them by tiering five lines yourselves, then compare. Disagreement shows where a question is vague.'
  ],
  case: 'Illustrative case. Doubles-to-Go tiers its 19 uses with five questions. The recruiting assistant scores four yes answers and becomes High. The marketing email writer scores two and is Medium. The menu description writer scores none and is Low. Two uses move up after a second person reads the answers. The owner adds three red lines: no AI-only decision to dismiss or reject a person, no AI-written customer message that pretends to be from a named staff member, and no customer data in a public tool. Result: 3 High, 8 Medium, 8 Low.',
  lab: {
    title: 'Tier every use and set the red lines',
    intro: 'Use the inventory from lesson 2. You will write the screening questions and tier rule, define what each tier requires and tier every line.',
    tasks: [
      'Write five screening questions and the rule that turns the answers into High, Medium or Low.',
      'Write what each tier requires before use, in one or two sentences each.',
      'Tier every line of your inventory, with the number of yes answers and one sentence of reasoning for each High.',
      'Write at least three red lines and name who may approve an exception, if anyone.'
    ],
    evidence: 'Five questions with a tier rule, requirements for three tiers, every inventory line tiered with reasons for each High, and at least three red lines.',
    model: '**Screening questions.** 1) Does it affect a person’s job, money, health, rights or access to a service? 2) Does it act without a person checking first? 3) Does it use personal or confidential data? 4) Is an error hard to reverse? 5) Is the output seen by customers or the public? **Rule.** Four or five yes answers: High. Two or three: Medium. Zero or one: Low.\n**Requirements.** High: written assessment, approval by the operations director and a tested human check before any effect. Medium: owner approval, recorded purpose and the standard controls. Low: an inventory line and the acceptable use rules.\n**Tiers.**\n- AI-1 recruiting assistant: 4 yes (affects a job, personal data, hard to reverse, no check). High, because it ranks people.\n- AI-6 order chatbot: 4 yes (money, no check, personal data, customer facing). High.\n- AI-3 marketing email writer: 2 yes (personal data, customer facing). Medium.\n- AI-4 stock forecast: 2 yes (acts without check, confidential data). Medium.\n**Red lines.** No AI-only decision to dismiss or reject a person. No AI-written message that pretends to come from a named staff member. No customer data in a public tool. Exceptions: none.'
  },
  rubric: [
    ['Screening questions', 'Vague questions that two people would answer differently.', 'Clear questions but no rule for combining answers.', 'Five clear questions with a rule that gives the same tier for the same answers.'],
    ['Tier requirements', 'Tiers are labels only.', 'Requirements for some tiers only.', 'Each tier states what must happen before use, and the tiers differ.'],
    ['Tiering of the inventory', 'Fewer than half the lines tiered.', 'Every line tiered but no reasons.', 'Every line tiered, with the yes count and a reason for each High.'],
    ['Red lines', 'None, or a vague value statement.', 'Fewer than three, or no exception rule.', 'At least three specific red lines and a clear exception rule.']
  ],
  quiz: [
    ['The same writing assistant drafts menus in one team and screens job applicants in another. How should it be tiered?', 'As two uses: menu drafting is Low, and applicant screening is High.', 'As one tool at the Low tier, because the software is the same in both teams.', 'As one tool at the High tier, because that keeps the register simple to run.', 'It is not tiered at all, because only the supplier should be assessed here.', 'Risk comes from the use. Tiering the use sends the serious one to careful review without slowing the harmless one.'],
    ['Two reviewers tier the same use differently. What is the best fix?', 'Rewrite the vague screening question that caused the split.', 'Always take the higher of the two tiers and stop discussing the use further.', 'Let the use owner decide, because the owner knows the use better than anyone.', 'Drop the tiers and review every use with the same amount of effort instead.', 'Disagreement shows an unclear question. Clear questions give the same tier whoever answers.'],
    ['Your High and Medium tiers both require owner approval and the same controls. What does that tell you?', 'The tiers are not different enough and should be merged or redefined.', 'The tiers are well designed, because consistent requirements are easier to follow.', 'The Medium tier needs more paperwork so that it differs from the High tier.', 'The Low tier should be removed, because only two tiers are ever needed.', 'A tier only helps if it changes what must happen. If two tiers require the same work, one adds nothing.'],
    ['A department asks to use AI to decide alone who is dismissed for poor performance. Your red line says no AI-only decision about dismissal. What is the right response?', 'Refuse, and offer a design where a person decides and the AI is one input.', 'Approve it as Low risk, because it saves time for the managers involved.', 'Approve it for a three-month trial and review the results at the end.', 'Send it to the IT team for a technical opinion before any decision is made.', 'A red line applies whatever the tier. Offering a compliant alternative keeps the business moving without crossing the line.'],
    ['If 15 of your 19 uses end up High, what is the most likely problem?', 'The tiering rule is too cautious, so serious uses will not get proper attention.', 'The organisation is unusually risky, so the tiers are correct and nothing changes.', 'The inventory is too short, so the High count is higher than it should be.', 'Nothing, because a larger High tier is always the safer position for leaders.', 'When most uses are High the review queue clogs and the tier stops separating serious from ordinary uses.']
  ],
  sources: [
    'Regulation (EU) 2024/1689 (AI Act), risk categories and prohibited practices (not re-read in this edition); amended by the 2026 digital omnibus (law-firm summaries seen 2026-11-30, to be re-read in the Official Journal text).',
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: classifying and assessing AI risk appears under governing development and use.',
    'NIST AI Risk Management Framework 1.0 (January 2023), map function: context and impact (not re-read in this edition).'
  ]
},
{
  n: 4, title: 'Principles, policy and the governance charter',
  lead: 'Principles only matter when they change what people do. You will write a short charter that gives the programme its purpose, scope and authority, turn principles into testable rules, and draft the acceptable use policy people will actually read.',
  slides: [
    ['Principles are choices', 'Choose a few principles and say what each rules out.',
      'A principle that rules nothing out is a slogan.',
      'The OECD AI Principles and many company statements use words like fairness, transparency, accountability and safety (OECD not re-read in this edition). The useful step is to say what each one forbids or requires in your organisation: transparency might mean customers are always told when they talk to a machine.',
      'Write five principles, each with one thing it forbids or requires.',
      'Which principle would have stopped your last avoidable error?'],
    ['The charter: purpose, scope, authority', 'Write a one-page charter that gives the programme power.',
      'A charter says why, for what and who can say no.',
      'The charter states the purpose, the scope (which AI uses, which parts of the organisation), the accountable executive and the committee’s authority, including the right to stop a use. COBIT’s guidance on governance systems treats clear structures and decision rights as the starting point (COBIT 7 release read 2026-11-30).',
      'Draft the charter in five short paragraphs.',
      'Who may stop an AI use that the owner wants to continue?'],
    ['The policy set: short and findable', 'List the policies you need and keep each to one page.',
      'Four short policies beat one long manual.',
      'Start with an acceptable use policy for everyone, a data rule for AI inputs, a supplier rule for buying AI and an incident rule for when something goes wrong. Write each in plain words with an owner and a review date, and put them where staff will find them.',
      'Write the acceptable use policy as eight rules in plain words.',
      'Could a new employee follow your rules after reading them once?'],
    ['Make every rule testable', 'Attach a check to each rule so that it can be shown to hold.',
      'If you cannot check a rule, it is only advice.',
      'For each rule, say how you would know it was followed: a sample of outputs reviewed, a log checked, a training record. Rules with checks feed lesson 10, where controls need an owner and evidence.',
      'Add a “How we check” line to each of your eight rules.',
      'Which of your rules could you not prove today?']
  ],
  guide: [
    'Keep the charter to one page and the acceptable use policy to eight to ten rules. People read short documents. Put the most important rule first and the red lines from lesson 3 in plain sight.',
    'Write for the person who will break a rule by accident, not the one who breaks it on purpose. Give examples of what is allowed and what is not. A rule that says “do not use confidential data” helps less than “do not paste customer names, contracts or prices into a public tool”.'
  ],
  case: 'Illustrative case. The Doubles-to-Go charter says: purpose, to use AI safely to serve customers and staff; scope, every AI use in the inventory including free tools; authority, the operations director chairs a committee of four that may approve, condition or stop any use. The acceptable use policy has eight rules, such as “do not paste customer names or order details into a public tool” and “a person checks any message to a customer before it is sent”. Each rule carries a check, for example a monthly sample of 20 sent messages.',
  lab: {
    title: 'Write the charter and the acceptable use policy',
    intro: 'Use your organisation. You will write five principles, a one-page charter and eight plain-language rules with a check for each.',
    tasks: [
      'Write five principles, each with one thing it forbids or requires in your organisation.',
      'Write the charter: purpose, scope, accountable executive, committee and its authority to stop a use.',
      'Write an acceptable use policy of eight rules in plain words, with the red lines from lesson 3 included.',
      'Add a “How we check” line to every rule, naming the evidence.'
    ],
    evidence: 'Five principles with their effect, a charter with purpose, scope, authority and a stop right, eight plain rules including red lines, and a check for each rule.',
    model: '**Principles.** 1) Accountable: every use has a named owner. 2) Transparent: customers are told when they talk to a machine. 3) Fair: no AI-only decision about a person’s job or pay. 4) Private: no customer data in public tools. 5) Safe: a person checks anything sent to a customer.\n**Charter.** Purpose: use AI safely to serve customers and staff. Scope: every AI use in the inventory, including free tools. Accountable executive: the operations director. Committee: operations director (chair), finance lead, HR lead, call centre manager. Authority: approve, condition or stop any use, with a reply in three working days.\n**Acceptable use.** 1) Register every AI use with the committee. 2) Do not paste customer names or order details into a public tool. 3) A person checks any message to a customer before it is sent. 4) No AI-only decision to dismiss or reject a person. 5) Tell customers when they are talking to an AI. 6) Do not present AI text as written by a named colleague. 7) Report mistakes the same day. 8) Use only approved tools for work data. **How we check.** Rule 2: tool access logs reviewed monthly. Rule 3: a sample of 20 sent messages each month. Rule 7: incident log reviewed weekly.'
  },
  rubric: [
    ['Principles', 'Slogans with no effect.', 'Principles with effects for some.', 'Five principles, each with one thing it forbids or requires.'],
    ['Charter', 'No scope or no authority.', 'Purpose and scope but no right to stop a use.', 'Purpose, scope, accountable executive, committee and a right to stop a use.'],
    ['Acceptable use rules', 'Rules are vague or too many to read.', 'Eight rules but some are not actionable.', 'Eight plain rules with examples, including the red lines.'],
    ['Checks', 'No checks.', 'Checks for some rules only.', 'Every rule names how it is checked and what evidence results.']
  ],
  quiz: [
    ['A principle says “we will be transparent”. What turns it into something people can follow?', 'A rule such as “customers are always told when they are talking to a machine”.', 'A longer explanation of why transparency matters to the organisation’s reputation.', 'A request that every manager sets a good example for their own teams.', 'A promise to review the principle at the start of each financial year.', 'A principle changes behaviour only when it forbids or requires something specific that can be seen.'],
    ['Which sentence belongs in the charter rather than in a policy?', 'The committee may stop any AI use, and the operations director chairs it.', 'Do not paste customer names or order details into a public AI tool.', 'Report any mistake made with an AI tool to your manager the same day.', 'Check a sample of 20 sent messages every month and record the result.', 'The charter gives the programme its purpose, scope and authority. Policies and controls say what people do.'],
    ['Staff say the AI policy is a 40-page document nobody reads. What is the best response?', 'Replace it with four short policies and an eight-rule acceptable use page.', 'Make reading it mandatory, with a signed form for every employee each year.', 'Add a one-page appendix with a summary of the main points at the front.', 'Move it to a more prominent place on the intranet where people can find it.', 'Short, plain documents get read. Forced reading of a long document changes little.'],
    ['A rule says “use AI responsibly”. What is the main weakness?', 'Nobody can check whether it was followed, so it works only as advice.', 'It is too short to cover the many ways in which AI tools are used.', 'It uses the word AI, which dates quickly as the technology keeps changing.', 'It has not been signed by a lawyer, so it cannot be enforced at all.', 'A rule with no observable behaviour cannot be tested, so it is advice and not a control.'],
    ['An employee breaks a rule by accident because the rule did not say what counted as confidential. What should change?', 'Rewrite the rule with examples of what is and is not allowed.', 'Discipline the employee, so that others take the rule seriously from now on.', 'Add a second rule that repeats the first rule in slightly different words.', 'Ban the tool for everyone until all staff have completed another course.', 'Rules should be written for accidents. Examples turn a vague term into something a person can apply on the spot.']
  ],
  sources: [
    'ISACA, COBIT 7 release, read 2026-11-30: governance system design, structures and decision rights.',
    'OECD, Recommendation on Artificial Intelligence, principles (not re-read in this edition).',
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: policies and the governance structure appear under domain I.'
  ]
},
{
  n: 5, title: 'Roles, decision rights and the three lines',
  lead: 'Governance fails when nobody can say who decides. You will write a decision-rights table, set up the committee, and place the three lines so that the people who use AI, the people who oversee it and the people who check it are not the same people.',
  slides: [
    ['Decision rights', 'Say for each AI decision who decides, who advises and who is told.',
      'Name one decider per decision.',
      'A RACI table assigns who is Responsible, Accountable, Consulted and Informed. For AI governance the decisions include approving a new use, accepting a high risk, buying a tool, stopping a use and reporting an incident. Exactly one person is accountable for each.',
      'Write a RACI for eight AI decisions with one accountable person each.',
      'Who today approves a new AI tool, and does anyone know?'],
    ['The three lines', 'Place the first, second and third line in your organisation.',
      'Those who use it, those who oversee it, those who check it.',
      'In the three lines model, the first line owns and manages risk in the work, the second line (risk, compliance, legal, security) advises and monitors, and the third line (internal audit) gives independent assurance (not re-read in this edition). In a small organisation one person may hold two hats, but the checker should not check their own work.',
      'Map your people to the three lines, and flag any person who checks their own work.',
      'Who gives independent assurance in your organisation today?'],
    ['The AI governance committee', 'Set up a small committee with real power.',
      'Four to six people, a monthly meeting, a right to say no.',
      'Include the accountable executive, the business owners most affected, and someone from risk or legal, data protection and security. Give it a written remit: approve high-tier uses, review exceptions and incidents, and approve the policy set. Keep minutes with decisions and reasons.',
      'Write the committee’s remit, members, meeting rhythm and decision rule.',
      'What would the committee decide at its first meeting?'],
    ['Small organisations and one-person programmes', 'Adapt the structure when there are few people.',
      'The roles stay; the number of people can shrink.',
      'A ten-person company can name an owner, use an outside adviser as the second line and review decisions with a partner or the board each quarter. What cannot shrink is the written decision right and the record. The IAPP outline (v2.1) treats roles and responsibilities as the foundation of any size of programme (read 2026-11-30).',
      'Write how your structure works if you had only three people.',
      'Which hat could you not wear and still be independent?']
  ],
  guide: [
    'A decision-rights table is the quickest way to find gaps. Where two people think they decide, expect conflict; where nobody does, expect drift. Fix both before writing more policy.',
    'Independence matters most for high-tier uses. The person who built or sponsors the tool should not be the only person who approves it. Even in a small business, a second pair of eyes with a right to say no changes behaviour.'
  ],
  case: 'Illustrative case. At Doubles-to-Go the RACI shows that nobody is accountable for stopping a tool, and that the recruiter both chooses and approves her own assistant. The owner fixes both: the operations director is accountable for stop decisions; high-tier approvals need two signatures, one from the owner’s manager and one from the committee. The committee has four members, meets monthly and keeps one-page minutes. Internal audit is a yearly review by the outside accountant, who becomes the third line.',
  lab: {
    title: 'Write the decision rights and set up the committee',
    intro: 'Use your organisation, the charter and the inventory. You will write a RACI, place the three lines and write the committee’s remit.',
    tasks: [
      'Write a RACI for at least eight AI decisions, with exactly one accountable person for each.',
      'Map your people or roles to the three lines and mark anyone who would check their own work.',
      'Write the committee’s remit, members, meeting rhythm and decision rule (who decides if the members disagree).',
      'Write the escalation path from an employee who spots a problem to the accountable executive, with a time limit for each step.'
    ],
    evidence: 'A RACI of eight or more decisions with one accountable each, a three-lines map with conflicts flagged, a committee remit and an escalation path with times.',
    model: '**RACI (A = accountable).** Approve a Low use: A use owner, informed committee. Approve a Medium use: A department head, consulted finance and HR. Approve a High use: A operations director, consulted committee and the outside adviser. Accept a High residual risk: A owner. Buy an AI tool: A finance lead. Stop a use: A operations director. Report an incident: A call centre manager (first hour), operations director after. Update the policy set: A operations director.\n**Three lines.** First: use owners and department heads. Second: HR lead for people risks, outside data protection adviser. Third: the outside accountant, yearly. Conflict: the recruiter chose and approved her own assistant, so high-tier approvals now need two signatures.\n**Committee.** Operations director (chair), finance lead, HR lead, call centre manager. Monthly, 60 minutes. Majority decides; the chair breaks a tie; any member may escalate to the owner within 5 working days.\n**Escalation.** Employee to line manager the same day; manager to committee chair within 1 working day; chair to owner within 2 working days for any High incident.'
  },
  rubric: [
    ['Decision rights', 'No RACI, or two accountable people for a decision.', 'A RACI with fewer than eight decisions or a missing accountable person.', 'Eight or more decisions, each with exactly one accountable person.'],
    ['Three lines', 'No mapping, or everything in one line.', 'A mapping but conflicts are not flagged.', 'All three lines mapped and each self-checking conflict flagged and fixed.'],
    ['Committee', 'No remit, or no right to say no.', 'Remit and members but no rhythm or decision rule.', 'Remit, members, rhythm and a decision rule for disagreement.'],
    ['Escalation', 'No path.', 'A path without time limits.', 'A path from employee to accountable executive with a limit at each step.']
  ],
  quiz: [
    ['Two directors each believe they approve new AI tools. What is the likely result?', 'Conflict or inconsistency, because two people each think they make the decision.', 'Better decisions, because two senior people compete to find the best answer.', 'Faster approval, because either director can say yes and the request moves on.', 'No effect at all, as long as both directors are equally senior and trusted.', 'Each decision needs exactly one accountable person. Overlap causes disputes and gaps cause drift.'],
    ['The person who sponsors an AI project also gives the final approval. What is the main concern?', 'The checker is checking their own work, so independence is lost.', 'The project will cost more because sponsors tend to request extra features.', 'The approval will be slower because one person must read every document.', 'The sponsor probably lacks the technical skill to judge the tool properly.', 'High-tier decisions need a second view with the right to say no. Without it, risks tend to be accepted too easily.'],
    ['In the three lines model, who gives independent assurance?', 'The third line, usually internal audit or an independent outside reviewer.', 'The department that uses the tool, because it knows the work best of all.', 'The risk and compliance team, because it wrote the policy and sets its rules.', 'The supplier of the tool, because it understands how the system behaves.', 'The third line checks the first two without being part of either. Small organisations may use an outside reviewer.'],
    ['A ten-person company cannot afford a committee. What should it keep?', 'A written decision right, a named owner, an outside view and a record.', 'Nothing at all, because governance needs a large team to be worth doing.', 'A committee that includes all ten staff and meets every single week.', 'A single long policy, with no named owner and no record of decisions.', 'Structure can shrink but the decision right and the record cannot. The second view can be an adviser or a board.'],
    ['An employee finds that a tool is sending customer data to a public service. What does a good escalation path give them?', 'A named next person and a time limit for each step of the path.', 'A suggestion to wait until the next scheduled audit and raise it then.', 'Permission to post a warning to all staff on the company chat channel.', 'A form to complete next month once the quarterly review has been held.', 'Escalation works only when each step has a name and a clock. Otherwise problems sit.']
  ],
  sources: [
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: establishing roles, responsibilities and governance structures.',
    'The Institute of Internal Auditors, The IIA’s Three Lines Model (2020, not re-read in this edition).',
    'ISACA, COBIT 7 release, read 2026-11-30: organisational structures described by role.'
  ]
},
{
  n: 6, title: 'Risk appetite and approval paths',
  lead: 'Governance has to be fast enough that people use it. You will state how much risk the organisation will accept in plain numbers, design an approval path for each tier, and set up exceptions that expire.',
  slides: [
    ['Appetite in plain numbers', 'Write four appetite statements that include a number or a hard limit.',
      'An appetite statement you cannot measure cannot be applied.',
      'Risk appetite is the amount and type of risk an organisation is willing to accept. Say it as limits: “no AI-only decision on refunds above 50 dollars”, “no more than 2 percent of sampled customer messages with a factual error”. Numbers in the examples are placeholders; use your own.',
      'Write four appetite statements, each with a number or hard limit.',
      'What error rate would you accept for customer emails?'],
    ['Approval paths by tier', 'Design who approves what, and how long it takes.',
      'The path should be as short as the risk allows.',
      'Low: self-register, answer within three days. Medium: owner and department head approve with a short form. High: assessment, committee and executive approval, with a written decision. Publish the time each path takes and meet it.',
      'Write the path for each tier with steps, approvers and a target time.',
      'How long does a Medium request take today?'],
    ['Exceptions that expire', 'Allow exceptions without letting them become the rule.',
      'An exception without an end date is a policy change.',
      'Sometimes a use cannot meet a rule yet. Record the exception, the reason, the extra control, the approver and an expiry date. Review all open exceptions at each committee meeting. The count of open and expired exceptions becomes a measure in lesson 12.',
      'Write an exception form with six fields, including an expiry date.',
      'Which current exception in your organisation has no end date?'],
    ['Speed is a control', 'Judge your process by whether people use it.',
      'If the legitimate route is slow, staff take the other route.',
      'Measure the time from request to decision and the number of uses found outside the process. A fast lane for Low uses and a clear answer for Medium ones protect the High tier, because reviewers can spend time where it matters.',
      'Set a time target for each tier and a way to measure it.',
      'What would make your process faster without making it weaker?']
  ],
  guide: [
    'Appetite statements are easier to write for money than for harm, so start there. For each harm group from lesson 1, ask what you would tolerate in a month and what would make you stop. Write the answer as a limit.',
    'Keep the approval form short enough to finish in ten minutes for a Medium use. The longest form belongs to the High tier, and even that should fit on two pages. Anything longer is read by nobody.'
  ],
  case: 'Illustrative case. Doubles-to-Go sets four limits: no AI-only refund decision above 50 dollars; no more than 2 percent of 100 sampled customer messages with a factual error; no customer personal data in any tool without a signed supplier agreement; no High use without a tested human check. Paths: Low in 3 working days, Medium in 5, High in 15. An exception for the old supplier forecast runs until 2027-03-31 with weekly manual stock checks. In the first quarter 31 requests arrive; 27 meet their target time.',
  lab: {
    title: 'State the appetite and design the approval paths',
    intro: 'Use your organisation and your tiers. You will write appetite limits with numbers, the approval path for each tier and an exception form.',
    tasks: [
      'Write at least four appetite statements, each with a number or a hard limit (placeholder numbers are acceptable if you say so).',
      'Write the approval path for Low, Medium and High: steps, approvers and a target time in working days.',
      'Write an exception form with at least six fields, including approver, extra control and expiry date, and record one exception from your organisation.',
      'Set two measures of whether the process is fast enough, with a target for each.'
    ],
    evidence: 'Four appetite limits with numbers, three approval paths with times, an exception form with one recorded exception and an expiry date, and two speed measures with targets.',
    model: '**Appetite (placeholder numbers).** 1) No AI-only refund decision above 50 dollars. 2) No more than 2 percent of 100 sampled customer messages may contain a factual error. 3) No customer personal data goes into a tool without a signed supplier agreement. 4) No High use goes live without a human check tested on at least 30 cases.\n**Paths.** Low: use owner registers; committee secretary replies within 3 working days. Medium: owner and department head sign a one-page form; reply within 5 working days. High: assessment, committee review and signature by the operations director; reply within 15 working days.\n**Exception form.** Use (AI-n), rule not met, reason, extra control, approver, expiry date. **Recorded.** AI-4 supplier forecast: rule 3 not yet met, supplier agreement pending, weekly manual stock check, approved by the operations director, expires 2027-03-31.\n**Speed measures.** Median days from request to decision: Low 3, Medium 5, High 15. Uses found outside the process each quarter: fewer than 3.'
  },
  rubric: [
    ['Appetite statements', 'Value statements with no limits.', 'Limits with no numbers or no link to a harm.', 'Four limits with numbers or hard lines, each tied to a harm.'],
    ['Approval paths', 'One path for everything.', 'Three paths without times or approvers.', 'Three paths with steps, approvers and target times that differ by tier.'],
    ['Exceptions', 'No exception process.', 'A form with no expiry date.', 'A form with extra control, approver and expiry, and one recorded exception.'],
    ['Speed measures', 'No measure.', 'A measure with no target.', 'Two measures with targets that you can collect.']
  ],
  quiz: [
    ['Which statement is a usable risk appetite statement?', 'No AI-only refund decision for any order above 50 dollars.', 'We take a balanced approach to AI risk across the organisation.', 'We value responsible innovation in everything that we do with AI.', 'We aim to avoid harm to customers wherever that is possible.', 'A usable statement is specific enough to apply to a case and to test. The others cannot be checked.'],
    ['A Medium request takes six weeks to approve. What is the most likely outcome?', 'People use the tool anyway, and the inventory becomes wrong from the start.', 'Fewer risks arise, because a long delay is always the safest position.', 'Every request gets a more careful decision because there is more time.', 'Staff wait patiently and no one uses a tool before it has been approved.', 'A slow legitimate route pushes use out of sight. Speed is part of control quality.'],
    ['An exception was approved “until further notice”. What is the problem?', 'It has no expiry date, so it quietly becomes the rule.', 'It was approved by someone senior, which is the wrong level for exceptions.', 'It was recorded with a reason, which makes it harder to review later.', 'It carries an extra control, which makes the exception too costly to use.', 'Every exception needs an end date and a review. Without one it turns into an unrecorded policy change.'],
    ['Why give Low uses a fast lane?', 'It frees reviewers to spend their time on the High uses.', 'It lowers the risk of Low uses to zero, so no review is needed.', 'It removes the need for an inventory of the Low uses entirely.', 'It reduces the number of High uses that the committee must review.', 'Careful review is scarce. A quick route for harmless uses keeps attention where harm is likely.'],
    ['Which measure best shows whether your approval process is working for the business?', 'Median days from request to decision, and uses found outside the process.', 'The number of policies written and approved by the committee this year.', 'The number of staff who have completed the AI briefing session so far.', 'The length of the committee minutes and the number of people present.', 'Time to decision and use outside the process show whether people trust and use the route.']
  ],
  sources: [
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: risk management and approval within the governance structure.',
    'ISO 31000:2018 and COSO ERM on risk appetite (not re-read in this edition).',
    'NIST AI RMF 1.0, govern function: risk tolerance (not re-read in this edition).'
  ]
}
];
