// AI Governance Academy, Level 1 "AI Governance Foundations", lessons 7-12: Rules, data and suppliers; controls, monitoring and reporting. Same compact format as part1.
// Read on their own pages on 2026-11-30: ISACA COBIT 7 release; IAPP AIGP Body of Knowledge v2.1. Seen in search results 2026-11-30: law-firm summaries of the EU digital omnibus (Regulation (EU) 2026/1744), OCC bulletin 2026-13.
// Marked "not re-read in this edition": ISO/IEC 42001:2023, NIST AI RMF 1.0, Regulation (EU) 2024/1689, Trinidad and Tobago Data Protection Act 2011, ISO/IEC 27001.
// Cases marked "Illustrative" are invented; every count, date and amount in a case is a placeholder, use your own.
export default [
{
  n: 7, title: 'Which rules apply to you: the obligations register',
  lead: 'Rules reach AI use from four directions: law, regulators, contracts and standards you choose. You will write the register that lists each obligation with its source, owner and evidence, and the dates on which you last checked it.',
  slides: [
    ['Four directions of rules', 'Name the four sources of obligations on your AI use.',
      'Law, regulator, contract, standard.',
      'Law binds everyone in its reach, for example data protection law and, for those who place AI on the EU market or use it there, the EU AI Act (not re-read in this edition). Regulators add sector expectations. Customers add contract terms. Standards such as ISO/IEC 42001 bind you only if you adopt them or a customer requires them.',
      'List the four sources and one example of each that could apply to you.',
      'Which of your customers already asks you AI questions in contracts?'],
    ['Match the rule to your role', 'Decide whether you build, sell, buy or only use each AI system.',
      'Obligations differ by role.',
      'Most laws divide duties between those who develop or supply AI and those who deploy or use it. A business that only buys and uses AI still has duties: choosing suppliers, telling people, keeping records and overseeing results. Decide your role for each inventory line.',
      'Add a ROLE (developer, supplier, deployer or user) to each High and Medium line.',
      'Which of your uses make you a supplier to someone else?'],
    ['The obligations register', 'Write obligations as lines you can assign and prove.',
      'One line: obligation, source, owner, evidence.',
      'Write each line as OBL-1: what must be done. SOURCE: the law, rule, contract or standard. OWNER: a named role. EVIDENCE: what would show it is met. A register with owners and evidence turns a legal reading into work that gets done.',
      'Write four register lines in the form OBL-1: obligation. SOURCE: x. OWNER: y. EVIDENCE: z.',
      'What evidence could you show a regulator tomorrow?'],
    ['Rules move: record when you checked', 'Add a check date and a review trigger to every line.',
      'A rule you read last year may have changed.',
      'AI rules are changing quickly. In 2026 the EU agreed changes to the AI Act’s timetable and scope through a digital omnibus, and law-firm summaries seen on 2026-11-30 give new application dates for high-risk systems in 2027 and 2028; read the Official Journal text before relying on a date. Record the date you checked and who will recheck.',
      'Add a CHECKED date and a recheck trigger to each register line.',
      'Who in your organisation would notice that a rule changed?']
  ],
  guide: [
    'Do not try to read every law first. Start from your inventory: for each High and Medium use, ask which rules touch it, using three questions. Does it process personal data? Does it affect a regulated activity such as lending, hiring, health or safety? Does a contract with a customer or supplier mention AI? Each yes opens a line in the register.',
    'You are not writing legal advice for yourself. The register shows what you believe applies, who owns it and what proves it. Have a lawyer or a trusted adviser review the High lines. Where the law is unclear, record your reading and the date, which is itself evidence of good faith.'
  ],
  case: 'Illustrative case. Doubles-to-Go has no EU customers but handles personal data of customers in Trinidad and Tobago and sells through a large delivery partner whose contract requires notice of new AI use. The register has five lines: a data protection obligation for the order chatbot, a contract duty to tell the partner of AI use within 30 days, an internal duty to keep records of High uses, a duty under a bank loan covenant to report major system changes, and an adopted standard (a self-assessment against ISO/IEC 42001 clauses). Each has an owner, evidence and a check date of 2026-12-04. The operations director reviews the register every quarter and when the committee hears of a legal change.',
  lab: {
    title: 'Write the obligations register',
    intro: 'Use your inventory. You will decide your role, find the rules that reach your High and Medium uses and write them as register lines.',
    tasks: [
      'Add a role (developer, supplier, deployer or user) to each High and Medium inventory line.',
      'List the places you operate, the kinds of data you handle and the sectors you serve, and use them to list the laws, regulators, contracts and standards that may apply.',
      'Write at least four register lines in the form OBL-1: obligation. SOURCE: x. OWNER: y. EVIDENCE: z.',
      'Add a CHECKED date and a recheck trigger to every line, and say who will review the register and how often.'
    ],
    evidence: 'Roles for the High and Medium uses, a list of laws, regulators, contracts and standards, at least four complete OBL lines with check dates, and a named reviewer with a rhythm.',
    model: '**Roles.** AI-1 recruiting assistant: user. AI-6 order chatbot: deployer (the supplier builds the model; Doubles-to-Go configures and runs it). AI-4 stock forecast: user.\n**Places and data.** Operates in Trinidad and Tobago only; handles customer names, addresses and payments; serves consumers and a delivery partner.\n**Sources found.** Data protection law (national), the delivery partner contract, a bank loan covenant, and ISO/IEC 42001 adopted as a self-assessment guide.\n**Register.**\n- OBL-1: Protect customer personal data used by the order chatbot. SOURCE: national data protection law. OWNER: head of product. EVIDENCE: data map and supplier agreement. CHECKED: 2026-12-04. RECHECK: any change to the law or the chatbot.\n- OBL-2: Tell the delivery partner of new AI use within 30 days. SOURCE: partner contract clause on technology change. OWNER: operations director. EVIDENCE: dated notices sent. CHECKED: 2026-12-04. RECHECK: contract renewal.\n- OBL-3: Keep a record of every High use, its assessment and approval. SOURCE: our charter. OWNER: committee secretary. EVIDENCE: the register of approvals. CHECKED: 2026-12-04. RECHECK: each quarter.\n- OBL-4: Tell the bank of major system changes. SOURCE: loan covenant. OWNER: finance lead. EVIDENCE: dated letters. CHECKED: 2026-12-04. RECHECK: each year.\n**Review.** Operations director, every quarter and on any report of a legal change.'
  },
  rubric: [
    ['Roles', 'No roles stated.', 'Roles for some uses only.', 'A role for every High and Medium use.'],
    ['Sources', 'Only one kind of source.', 'Laws listed but no contracts or standards.', 'Law, regulator, contract and standards considered, with reasons.'],
    ['Register lines', 'Fewer than four, or lines with no owner or evidence.', 'Four lines but some lack evidence.', 'At least four lines each with obligation, source, owner and evidence.'],
    ['Currency', 'No check dates.', 'Dates but no reviewer or trigger.', 'Check date, recheck trigger and named reviewer on every line.']
  ],
  quiz: [
    ['A company only buys and uses an AI hiring tool. Which statement is closest to correct?', 'It still has duties as a user, such as oversight, notices and records.', 'It has no duties, because the supplier is responsible for the whole tool.', 'It has exactly the same duties as the developer that built the tool.', 'It has duties only if some of its customers are located inside the EU.', 'Rules usually split duties by role. A user has its own duties even when it did not build the system.'],
    ['An obligation line reads “comply with data protection law”. What is missing?', 'A named owner and the evidence that would show the duty is met.', 'A longer quotation from the text of the law to show where it comes from.', 'The date the law was passed and the name of the body that passed it.', 'A list of the fines that could be imposed if the duty is not met.', 'A register line must be assignable and provable. An owner and evidence make it so.'],
    ['A law-firm note says an AI rule’s start date moved. What should you do?', 'Read the official text, update the register line and record the check date.', 'Change the date in the register at once and tell nobody about the change.', 'Wait until a regulator contacts the organisation about its AI use directly.', 'Ignore the note until the register is reviewed at the next annual review.', 'Secondary summaries are a prompt to check. The register should rest on the official text and show when you looked.'],
    ['Which source of obligation applies only if you choose it or a customer requires it?', 'A voluntary management standard, such as ISO/IEC 42001, that you adopt.', 'A data protection statute that covers the personal data of your customers.', 'A binding rule written by the regulator that supervises your sector.', 'A court order that applies to your organisation after a legal dispute.', 'Standards are voluntary unless adopted or demanded by contract. Law and binding rules apply regardless.'],
    ['You are unsure whether a rule applies to a High use. What is the best step?', 'Record your reading and the date, and ask a qualified adviser to review it.', 'Assume that it does not apply and move on to the next register line.', 'Delete the register line, because an unclear rule cannot be assigned or checked.', 'Stop every AI use until the law has been clarified by the regulator.', 'A recorded reading with a review shows care and keeps the work moving. Silence hides the question.']
  ],
  sources: [
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: how laws, standards and frameworks apply to AI (domain II).',
    'Law-firm summaries of Regulation (EU) 2026/1744 (digital omnibus), seen in search results 2026-11-30; read the Official Journal text before relying on a date. Regulation (EU) 2024/1689 not re-read in this edition.',
    'ISO/IEC 42001:2023 (not re-read in this edition); Trinidad and Tobago Data Protection Act 2011, Chapter 22:04, partly proclaimed per a UWI page of February 2025 (current status to be checked on government sources).'
  ]
},
{
  n: 8, title: 'Data, privacy and records behind AI use',
  lead: 'AI use is data use. You will ask five data questions of every High and Medium use, write rules for what may go into an AI tool, and set what records you keep so that you can explain a result later.',
  slides: [
    ['AI use is data use', 'Say why an AI tool is first a data decision.',
      'Whatever goes into an AI tool leaves your control unless you decide otherwise.',
      'Prompts, documents and outputs are data. Some tools keep them, some use them to improve the service, some pass them to other suppliers. The first governance question about any tool is therefore where the data goes and who can see it, before asking how well it works.',
      'Write what data goes into two of your AI uses and where it goes.',
      'What is the most sensitive thing a colleague has pasted into a tool?'],
    ['Five data questions', 'Ask the same five questions of every use.',
      'What goes in, where it goes, who keeps it, is it used for training, how long is it kept?',
      'Answer them from the supplier’s terms and settings, not from marketing. Record the answers on the inventory line. A use that cannot answer them cannot be approved above Low.',
      'Answer the five questions for one Medium or High use.',
      'Which answer would you have to ask the supplier for?'],
    ['Rules for what may go in', 'Write three data classes and what each may enter.',
      'Public, internal, restricted: three classes are enough.',
      'Public information may go into approved tools. Internal information may go into tools that have a supplier agreement and settings that stop training on your data. Restricted data (personal data, contracts, prices, health, credentials) goes only into tools that were approved for that class. Pair each rule with an example staff recognise.',
      'Write the three classes with examples and the tools approved for each.',
      'Could staff tell which class a customer list belongs to?'],
    ['Records that let you explain', 'Decide what you keep to show how a result was reached.',
      'If you cannot reconstruct it, you cannot defend it.',
      'For High uses keep the input, the output, the version of the tool, who reviewed it and the decision taken, for a period you set. For others a lighter log is enough. Keep personal data in records no longer than needed, and say how long. ISO/IEC 42001 and most data protection laws expect records of this kind (not re-read in this edition).',
      'Set what is logged and for how long, for High and for Medium uses.',
      'Could you explain, six months on, why the tool gave a particular answer?']
  ],
  guide: [
    'Staff mostly leak data by accident, in a hurry, using a free tool that was easy. The cure is an approved tool that is just as easy, plus a rule short enough to remember. Banning without an alternative moves the problem.',
    'Records are a cost and a risk as well as a protection. Keep what you need to explain and defend a decision, and no more. Say who may read the records and how they are protected.'
  ],
  case: 'Illustrative case. Doubles-to-Go answers the five data questions for its six main uses. The finance spreadsheet feature sends invoice text to the supplier’s servers for 30 days; the public assistant used for CVs keeps prompts and may use them to improve the service. The owner sets three classes, approves one paid assistant with training on customer data switched off, and tells staff that CVs and customer lists are Restricted. For the order chatbot (High) the records are the customer message, the reply, the tool version and any human edit, kept for 12 months; for Medium uses a monthly sample is kept for 3 months.',
  lab: {
    title: 'Write the data rules and the records rule',
    intro: 'Use your inventory. You will answer five data questions, write three data classes and decide what records to keep.',
    tasks: [
      'Answer the five data questions (what goes in, where it goes, who keeps it, is it used for training, how long) for at least three High or Medium uses.',
      'Write three data classes with an example of each and the tools approved for each class.',
      'Write the records rule for High and Medium uses: what is kept, for how long and who may read it.',
      'Name the three uses where the data answers are weakest and say what you will ask each supplier.'
    ],
    evidence: 'Five data answers for three uses, three data classes with approved tools, a records rule with periods and access, and three supplier questions.',
    model: '**Five data questions.** AI-1 public assistant (CVs): goes in CVs and notes; goes to the vendor’s servers abroad; kept by the vendor; may be used to improve the service; kept until deleted. AI-2 spreadsheet feature: goes in invoice text; goes to the supplier’s cloud; kept 30 days by the supplier; not used for training per supplier terms; kept 30 days. AI-6 order chatbot: goes in customer messages; goes to the chatbot supplier; kept by us and the supplier; training off by contract; kept 12 months by us.\n**Classes.** Public (menus, published prices): any approved tool. Internal (stock levels, rosters): paid assistant with training off. Restricted (CVs, customer lists, contracts, payment data): only the order chatbot platform and the HR system.\n**Records.** High uses: input, output, tool version, reviewer and decision kept 12 months, readable by the committee and the data protection adviser. Medium uses: a monthly sample of 20 outputs kept 3 months.\n**Supplier questions.** AI-1: can training on our data be switched off and prompts deleted? AI-2: where is the data processed? AI-4: who else receives our stock data?'
  },
  rubric: [
    ['Five data questions', 'Answers from marketing claims or missing.', 'Answers for fewer than three uses.', 'All five questions answered from the supplier’s terms or settings for three or more uses.'],
    ['Data classes', 'No classes.', 'Classes with no examples or approved tools.', 'Three classes, each with an example and approved tools.'],
    ['Records', 'No records rule.', 'Records kept but no period or access.', 'What is kept, for how long and who may read it, for High and Medium.'],
    ['Supplier follow-up', 'None.', 'Questions that are vague.', 'Three specific questions tied to the weakest answers.']
  ],
  quiz: [
    ['A free assistant’s terms say prompts may be used to improve the service. What does that mean for your data rules?', 'Restricted data must not go into it, because the data leaves your control.', 'Nothing changes, because these terms are standard across free AI services.', 'It is fine for customer lists, provided that staff are careful with them.', 'It is safe for contracts, because a contract is only a piece of text.', 'Data that may be used to improve a service leaves your control. Restricted data belongs only in tools approved for it.'],
    ['Which first step best reduces accidental data leaks to public tools?', 'Provide an approved tool that is as easy to use, and write a short rule.', 'Ban every AI tool across the organisation until a policy has been written.', 'Send a reminder email once a year to every employee about the data rules.', 'Block one popular website and assume that the other tools will not be used.', 'People use the easy tool. An approved alternative plus a memorable rule changes behaviour; a ban moves it out of sight.'],
    ['A High use keeps no record of inputs and outputs. What is the main weakness?', 'You cannot reconstruct or defend a decision later, because nothing was kept.', 'The tool will run more slowly because it has to store additional records.', 'The supplier will be unhappy because its logs will not match your own.', 'The data will be costly to store, so the annual budget will be exceeded.', 'Records let you explain a result. Without them a complaint or review has nothing to examine.'],
    ['How long should you keep records of AI inputs that contain personal data?', 'As long as needed to explain the decision, with the period written down.', 'For ever, in case a question about the decision is raised at some point.', 'Delete them as soon as the answer has been shown to the user.', 'For whatever period the tool’s default settings happen to allow.', 'Keep what you need and set a limit. Keeping too long adds privacy risk; too short removes the ability to explain.'],
    ['A supplier cannot say where your data is processed. What should you do?', 'Treat the use as no higher than Low until it answers, and ask in writing.', 'Approve it as Medium, because many other customers already use the tool.', 'Assume that the data is processed locally and record that assumption.', 'Approve it now and review the question again when the contract renews.', 'A use that cannot answer the five data questions cannot be approved above Low. Written answers are evidence.']
  ],
  sources: [
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: data governance, data lineage and privacy appear under governing AI development and use.',
    'ISO/IEC 42001:2023 on data and records for AI systems (not re-read in this edition).',
    'Trinidad and Tobago Data Protection Act 2011, Chapter 22:04 (partly proclaimed per a UWI page of February 2025; check current status on government sources).'
  ]
},
{
  n: 9, title: 'Suppliers and tools: buying and using third-party AI',
  lead: 'Most organisations buy their AI. You will write the questions to ask before you buy, the clauses to ask for in the contract and the trigger for checking again when a product changes.',
  slides: [
    ['Buying AI is a governance act', 'Say why procurement is the cheapest place to control risk.',
      'Before the contract you can ask; after it you can only hope.',
      'A purchase decides what data leaves, what the tool may do and what you can find out later. Stronger rights are easier to agree before signing. The supplier’s answers also feed your inventory, data questions and obligations register.',
      'List what a purchase decides that you cannot easily change later.',
      'Who in your organisation can buy an AI tool without any review?'],
    ['Ten questions before you buy', 'Write the supplier questions and score the answers.',
      'Ten plain questions find most problems.',
      'Ask: what does it do and not do, what data does it take, where is it processed and stored, is our data used for training, who else sees it, what testing has been done, how are errors reported, what happens when the model changes, how can we leave and take our data, and what evidence can you share (a certification, test report or assessment).',
      'Write your ten questions and a scoring rule: pass, ask again or fail.',
      'Which question would the supplier least like to answer?'],
    ['Contract clauses to ask for', 'List the clauses that give you control.',
      'Data use, incident notice, change notice, evidence, exit.',
      'Ask for: no use of your data for training without consent, notice of security or AI incidents within a set time, notice before a material change to the model or features, the right to see evidence or an assessment, and a clear exit with data return and deletion. Not every supplier will agree; record what you got and what you accepted.',
      'Write the five clauses and what you will do if the supplier refuses one.',
      'What would you do if a key supplier refused incident notice?'],
    ['Products change; check again', 'Set the events that trigger a new review.',
      'The tool you approved is not the tool you will be using next year.',
      'AI products change models, features and terms often. Trigger a review when the supplier notifies a change, when its terms change, when an incident occurs, when you extend the use to new data or people, and at least once a year. Record the date of each review on the inventory line.',
      'Write at least four triggers and the review owner.',
      'How would you find out that a supplier changed its model?']
  ],
  guide: [
    'Small buyers have little power over large suppliers. Use what you have: choose suppliers who publish their terms and evidence, use the business tier of a product rather than the free tier, and keep the use inside the tier you approved. Record the risks you accept and why.',
    'Ask for evidence, not assurance. A certification, an assessment summary or a test report is better than “we take security seriously”. A management-system certification such as ISO/IEC 42001 shows a supplier has a system in place; it does not prove that every product does what you need (not re-read in this edition).'
  ],
  case: 'Illustrative case. Doubles-to-Go is choosing a replacement order chatbot supplier. Using its ten questions it scores two suppliers: A pass on 8, ask again on 1, fail on 1 (no data return on exit); B passes all but cannot say where data is processed. The owner chooses A after A agrees to a data return clause and incident notice within 48 hours. The contract also requires 30 days’ notice before a model change. The review triggers are noted on the inventory line, with a yearly review on 2027-12-01.',
  lab: {
    title: 'Write the supplier questionnaire and contract checklist',
    intro: 'Use a real or realistic supplier for one of your High or Medium uses. You will write the questions, check the clauses and set the review triggers.',
    tasks: [
      'Write ten supplier questions and a rule for scoring each answer as pass, ask again or fail.',
      'Score one real or realistic supplier against your ten questions, using what it actually publishes, and list what you could not find out.',
      'Write the five contract clauses you want and say what you will do for each if the supplier refuses.',
      'Write at least four review triggers, the review owner and the date of the next planned review.'
    ],
    evidence: 'Ten scored questions, one supplier scored with gaps listed, five clauses with fallback positions and at least four triggers with an owner and date.',
    model: '**Questions (pass / ask again / fail).** 1) What does the tool do and not do? 2) What data does it take? 3) Where is data processed and stored? 4) Is our data used for training? 5) Who else sees our data? 6) What testing has been done? 7) How are errors and incidents reported? 8) What happens when the model changes? 9) How do we leave and take our data? 10) What evidence can you share? **Scoring.** Pass: clear written answer. Ask again: vague. Fail: refused or contradicts our rules.\n**Supplier A (order chatbot).** Passes 1, 2, 3, 4, 5, 6, 7, 8; ask again on 10 (summary only); fails 9 until a data return clause is added. Could not find: test results on wrong-order rates.\n**Clauses.** No training on our data without consent (if refused: do not use for Restricted data). Incident notice within 48 hours (if refused: add our own monitoring and a weekly check). 30 days’ notice of a model change (if refused: retest after each change). Evidence on request (if refused: ask for a summary). Data return and deletion on exit (if refused: do not sign).\n**Triggers.** Supplier change notice; change to terms; any incident; new data or users; every 12 months. Owner: head of product. Next review: 2027-12-01.'
  },
  rubric: [
    ['Questions', 'Fewer than ten, or no scoring rule.', 'Ten questions but vague scoring.', 'Ten clear questions with a pass, ask again or fail rule.'],
    ['Supplier scoring', 'No supplier scored.', 'Scored with no gaps listed.', 'Scored from what the supplier publishes, with unknowns listed.'],
    ['Contract clauses', 'Fewer than five or no fallback.', 'Five clauses but no fallback positions.', 'Five clauses, each with what you do if refused.'],
    ['Review triggers', 'No triggers.', 'Triggers but no owner or date.', 'Four or more triggers, an owner and a next review date.']
  ],
  quiz: [
    ['A supplier says “we take security seriously”. What is the best reply?', 'Ask what evidence it can share, such as a certificate or an assessment summary.', 'Accept the answer, because most suppliers describe their security in the same way.', 'Ask the supplier to sign a general statement that it acts in good faith.', 'Move to the next question without recording what the supplier has said.', 'Assurances are not evidence. A certificate, report or test result can be checked.'],
    ['Why ask for notice of model changes in the contract?', 'An AI product can behave differently after a change, so you may need to retest.', 'Model changes are always harmful, so every change must be refused in writing.', 'A notice clause lowers the price that the supplier is allowed to charge you.', 'It forces the supplier to stop updating its product for the contract period.', 'A changed model can change results. Notice lets you retest before relying on it.'],
    ['A small buyer cannot get a large supplier to change its terms. What is a sensible response?', 'Use the business tier, keep use inside what the terms allow and record accepted risk.', 'Use the free tier for the most sensitive data, because it costs nothing at all.', 'Stop buying from every large supplier and build all AI tools in house instead.', 'Ignore the terms, because a small buyer cannot change them in any case.', 'Where leverage is limited, choose the right tier, limit use and record accepted risk.'],
    ['A tool you approved last year is used for a new group of customers. What should happen?', 'A new review, because new users or new data are a trigger.', 'Nothing, because the tool itself has not changed since it was approved.', 'Switch the tool off for a year, then approve it again from the start.', 'Ask the supplier for a refund and pick a different tool for the group.', 'A change in use changes the risk even if the product stayed the same.'],
    ['What does an ISO/IEC 42001 certificate for a supplier show?', 'That the supplier runs an AI management system, not that each product fits you.', 'That every product the supplier sells is safe for every kind of use.', 'That the supplier’s products contain no bias in any of their outputs.', 'That your own organisation’s use of the product is fully compliant.', 'A management-system certificate speaks to the supplier’s processes. You still assess the product and your own use.']
  ],
  sources: [
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: assessing third-party AI and contract terms appear under governing development and deployment.',
    'ISO/IEC 42001:2023 (not re-read in this edition); ISO/IEC 42006:2025, requirements for bodies auditing AI management systems (ISO page seen in search results 2026-11-30).',
    'ISACA, COBIT 7 release, read 2026-11-30: governance and management objectives cover third-party and sourcing risk (not re-read in detail).'
  ]
},
{
  n: 10, title: 'Controls, human oversight and evidence',
  lead: 'A control is a rule with an owner and evidence. You will write the controls that make your policies true, design human oversight that works rather than rubber-stamps, and decide what training people need.',
  slides: [
    ['A control: rule, owner, evidence, review', 'Write controls that you can show were done.',
      'No evidence, no control.',
      'Write each control as CTRL-1: what is done. OWNER: a named role. EVIDENCE: the record that shows it. REVIEW: a date. Controls come from your policies (lesson 4), your tiers (lesson 3) and your obligations (lesson 7).',
      'Write five controls in the form CTRL-1: control. OWNER: x. EVIDENCE: y. REVIEW: 2027-03-01.',
      'Which of your policies has no control behind it?'],
    ['Human oversight that works', 'Design a review that a busy person will actually do.',
      'A person who approves everything is not an oversight.',
      'People trust fluent AI output and tend to approve it; this is called automation bias. Effective oversight gives the reviewer time, the source material, a clear right to reject and a sample of cases the tool got wrong. Measure how often reviewers change the output.',
      'Design the human check for one High use: who, with what, in how many minutes, and what they may change.',
      'How often do your reviewers change what the tool produced?'],
    ['Evidence you can show', 'Decide what you keep so that a controls review is quick.',
      'Evidence is a record, not a memory.',
      'Typical evidence: approval records, test results, review samples, training lists, supplier answers, incident logs and minutes. Keep it in one place with dates. When an auditor or customer asks, you can answer in a day.',
      'List the evidence for each of your five controls and where it lives.',
      'Could you produce your High approvals within a day?'],
    ['People: literacy and training', 'Plan training that matches each role.',
      'Training is a control when it is role-specific and recorded.',
      'Everyone needs a short briefing on the acceptable use rules. Reviewers need training on oversight and its pitfalls. Owners need training on the tiers and the approval path. The EU AI Act includes an AI literacy duty for those who use AI (not re-read in this edition, check the current text). Record who was trained and when.',
      'Write a three-level training plan with an owner and a date for each level.',
      'Who in your organisation has never been told the AI rules?']
  ],
  guide: [
    'Start with a few controls for your High uses and make them real before adding more. A control that exists only on paper is worse than no control, because it gives false comfort.',
    'Make evidence a by-product of work. If the approval form, the review sample and the training list are produced in the normal course of work, evidence takes no extra effort. If it has to be collected later, it will be late and thin.'
  ],
  case: 'Illustrative case. Doubles-to-Go writes seven controls. Two are for the order chatbot: a person reviews every refund above 50 dollars, and a monthly sample of 100 conversations is read by the call centre manager. The reviewers had been approving 99 percent of drafts in under five seconds; after the owner added the source order, a 60-second target and a monthly count of changes, reviewers changed 9 percent. Evidence is kept in one shared folder, dated, and can be produced in a day.',
  lab: {
    title: 'Write the controls and design the human check',
    intro: 'Use your policies, tiers and obligations. You will write the controls, design one real human check and plan training.',
    tasks: [
      'Write at least five controls in the form CTRL-1: control. OWNER: x. EVIDENCE: y. REVIEW: a date.',
      'Design the human check for one High use: who reviews, what they see, how long they have, what they may change and how you will measure whether it works.',
      'List the evidence for each control and where it is kept.',
      'Write a training plan for three groups (everyone, reviewers, owners) with an owner and a date for each.'
    ],
    evidence: 'At least five complete CTRL lines with owner, evidence and review date, a designed human check with a measure, an evidence location for each control and a three-group training plan.',
    model: '**Controls.**\n- CTRL-1: A person reviews every refund above 50 dollars before it is sent. OWNER: call centre manager. EVIDENCE: review log with decision and time. REVIEW: 2027-03-01.\n- CTRL-2: A monthly sample of 100 chatbot conversations is read and scored. OWNER: call centre manager. EVIDENCE: scored sample sheet. REVIEW: 2027-03-01.\n- CTRL-3: No customer data goes into tools outside the approved list. OWNER: IT lead. EVIDENCE: monthly access log review. REVIEW: 2027-03-01.\n- CTRL-4: Every High use has a signed approval before launch. OWNER: operations director. EVIDENCE: approval record. REVIEW: 2027-06-01.\n- CTRL-5: Every AI user has completed the 20-minute briefing. OWNER: HR lead. EVIDENCE: training list. REVIEW: 2027-06-01.\n**Human check (chatbot refunds).** Reviewer: a trained agent. Sees: the customer message, the order, the proposed reply and the policy. Time: up to 60 seconds. May: approve, edit or reject and escalate. Measure: percent of drafts changed each month; below 3 percent triggers a review of the check.\n**Evidence location.** One shared folder per control, dated.\n**Training.** Everyone: 20-minute briefing by 2027-01-31 (HR lead). Reviewers: 90-minute session on oversight by 2027-02-15 (call centre manager). Owners: 60-minute session on tiers and the approval path by 2027-02-28 (operations director).'
  },
  rubric: [
    ['Controls', 'Fewer than five, or no owner or evidence.', 'Five controls but some lack a review date.', 'Five or more controls with owner, evidence and a dated review.'],
    ['Human check', 'Approve-all check with no measure.', 'A check with a reviewer but no time or right to change.', 'A designed check with time, material, right to reject and a measure.'],
    ['Evidence', 'Evidence not named.', 'Named but no location.', 'Evidence for each control with a location.'],
    ['Training', 'No plan.', 'One audience.', 'Three groups, each with an owner and a date.']
  ],
  quiz: [
    ['Reviewers approve 99 percent of AI drafts in under five seconds. What does that suggest?', 'It may be a rubber stamp, so the design of the check should be tested.', 'The tool is nearly perfect, so reviewers can safely reduce their checking.', 'The reviewers are unusually skilled, so the check is working very well.', 'The sample is too small to matter, so the result can be ignored.', 'Very fast near-total approval often means automation bias. Measure changes and give reviewers time and sources.'],
    ['Which is a complete control?', 'A monthly sample of 100 chats is scored by the manager and filed, reviewed in March.', 'Staff will be careful with customer data and will report any problem they see.', 'The committee takes AI risk seriously and will keep the matter under review.', 'The supplier has been told about our rules and has promised to follow them.', 'A control names the action, owner, evidence and review. The others are intentions.'],
    ['An auditor asks for proof of High approvals and it takes three weeks to find them. What is the lesson?', 'Evidence should be kept in one dated place as a by-product of the work.', 'Approvals should be done less often, so that fewer records need to be found.', 'Auditors should be given less time, so that they ask fewer questions.', 'Approvals should be given verbally, so that no records are needed later.', 'Evidence collected later is slow and thin. Producing it during normal work makes it quick.'],
    ['Why give reviewers the source material and not just the AI answer?', 'Without the source they cannot tell whether the answer is right or wrong.', 'It makes the tool run faster, because it needs to process less text.', 'It reduces the number of reviews that the team has to carry out.', 'The supplier of the tool requires it as a condition of the licence.', 'A reviewer who cannot see the source can only trust the draft, which defeats oversight.'],
    ['Which training approach best fits a control?', 'Role-specific sessions with a recorded list of who attended and when.', 'One annual email to everyone that links to the full text of the policy.', 'A poster in the office that summarises the main rules for visitors.', 'Voluntary reading of the policy by anyone who has time to do so.', 'Training counts as a control when it matches the role and leaves a record.']
  ],
  sources: [
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: human oversight, testing and AI literacy appear under governing development and use.',
    'ISO/IEC 42001:2023 Annex A controls (not re-read in this edition); Regulation (EU) 2024/1689 on AI literacy and human oversight (not re-read in this edition).',
    'Parasuraman and Riley, “Humans and Automation: Use, Misuse, Disuse, Abuse” (1997), on automation bias (not re-read in this edition).'
  ]
},
{
  n: 11, title: 'Monitor, respond to incidents and switch off',
  lead: 'Approval is the start of governance, not the end. You will choose what to watch after launch, write the incident playbook with its clocks, and design a tested way to switch an AI use off.',
  slides: [
    ['Watching after launch', 'Choose measures that tell you a use has gone wrong.',
      'Measure what the harm groups would look like.',
      'For each High and Medium use, choose two or three measures tied to the harms of lesson 1: error rate in a sample, complaints, overrides by reviewers, unusual spending or volume, and drift from the tested behaviour. Set a threshold that triggers action.',
      'For one High use, write three measures with a threshold for each.',
      'What number would make you stop a use?'],
    ['What counts as an AI incident', 'Define incidents so that people report them.',
      'Anything that caused or could have caused harm through an AI use.',
      'Include a wrong output that reached a customer, data in the wrong tool, a biased pattern found in a sample, a supplier change that altered behaviour and a near miss caught by a reviewer. Make reporting easy and blame-free; near misses are the cheapest lessons.',
      'Write your incident definition and three examples.',
      'How would an employee report a near miss today?'],
    ['The first hour: contain, record, tell', 'Write the first steps of the playbook with roles and clocks.',
      'Stop the harm, write it down, tell the right people.',
      'Contain: pause the use or add a manual check. Record: what happened, when, who is affected, what data. Tell: the owner at once, the committee within a day, and any customer, regulator or partner that the law or contract requires within the time it sets (check your register from lesson 7).',
      'Write the playbook for the first hour, the first day and the first week.',
      'Which outside party would you have to tell, and by when?'],
    ['Switching off: a tested exit', 'Design the way to turn a use off and run without it.',
      'If you cannot switch it off, you do not govern it.',
      'For each High use write the switch-off step, who may do it, the manual fallback and how long the fallback can run. Test it once a year. Include the supplier: how do you stop data flowing, and how do you get it back?',
      'Write the switch-off procedure and fallback for one High use.',
      'When did you last test switching something off?']
  ],
  guide: [
    'Thresholds should be set before launch, when you are calm, and agreed by the owner. A threshold chosen during a crisis tends to move. Record the reason for each number so that it can be reviewed.',
    'Practise the incident playbook with a short exercise: a one-hour scenario on paper with the people named in it. You will find that someone is on leave, a phone number is wrong or a clock was never written down.'
  ],
  case: 'Illustrative case. The Doubles-to-Go chatbot measures three things: the share of sampled replies with a factual error (stop above 2 percent), complaints about the bot (review above 10 a week), and refunds issued above the 50-dollar limit (any one triggers review). In week 6 the error rate in a sample of 100 reaches 4 percent after a supplier model change. The call centre manager pauses automatic replies within 30 minutes, drafts go to agents only, and the committee hears the next morning. The supplier is told within 24 hours as the contract requires. Automatic replies resume after a retest on 2027-01-20.',
  lab: {
    title: 'Write the monitoring, the incident playbook and the switch-off',
    intro: 'Use one High use and your register. You will choose measures with thresholds, write the playbook and design the exit.',
    tasks: [
      'For one High use write at least three measures, each with a threshold and the action it triggers.',
      'Write your incident definition with three examples, and how an employee reports one.',
      'Write the playbook for the first hour, first day and first week, naming roles and any outside parties and their clocks from your register.',
      'Write the switch-off procedure for the High use: who may do it, the fallback, how long the fallback can run, what the supplier must do, and when you will test it.'
    ],
    evidence: 'Three measures with thresholds and actions, an incident definition with examples, a three-stage playbook with clocks and a switch-off procedure with a test date.',
    model: '**Measures (order chatbot).** 1) Share of 100 sampled replies with a factual error: above 2 percent pauses automatic replies. 2) Complaints about the bot: more than 10 in a week triggers a committee review. 3) Refunds above 50 dollars issued by the bot: any one triggers an immediate review.\n**Incident.** Anything that caused or could have caused harm through an AI use: a wrong reply that reached a customer, customer data in an unapproved tool, a pattern of unfair outcomes found in a sample, a supplier change that altered behaviour, or a near miss caught by a reviewer. Report by the shared form or by telling the call centre manager; no blame.\n**Playbook.** First hour: call centre manager pauses automatic replies, notes time and cases, tells the operations director. First day: committee informed; affected customers identified; supplier told within 24 hours (contract); data protection adviser consulted if personal data is involved. First week: root cause, fix and retest; decision on resuming; entry in the incident log.\n**Switch-off.** Who: the call centre manager or operations director. Step: toggle “agent review only” in the chatbot console. Fallback: agents write all replies; sustainable for 7 days. Supplier: stop data flow by disabling the integration; request deletion of the incident data. Test: 2027-05-15.'
  },
  rubric: [
    ['Measures', 'No measures, or measures with no thresholds.', 'Thresholds without actions.', 'Three measures with thresholds and an action for each.'],
    ['Incident definition', 'No definition.', 'A definition without reporting route.', 'A definition with examples including near misses and an easy, blame-free route.'],
    ['Playbook', 'No playbook.', 'Steps without roles or clocks.', 'First hour, day and week with roles and outside clocks.'],
    ['Switch-off', 'No exit.', 'An exit with no fallback or test.', 'Who, how, fallback duration, supplier steps and a test date.']
  ],
  quiz: [
    ['Which monitoring measure best shows drift in an AI use?', 'The share of a monthly sample with a factual error, compared with the tested level.', 'The number of staff who attended the annual AI briefing in the last year.', 'The length of the supplier contract and the date on which it renews.', 'The number of policies that the committee approved during the quarter.', 'Sampling output against a known baseline shows whether behaviour has changed.'],
    ['A reviewer catches a wrong answer before it is sent. How should it be treated?', 'As a near miss to record, because it shows where the tool is weak.', 'As nothing, because no harm reached the customer in this case.', 'As a disciplinary matter for the owner of the tool in question.', 'As an incident only if the customer later makes a complaint about it.', 'Near misses are the cheapest lessons. Recording them tells you where the risk is.'],
    ['In the first hour of an incident, which action comes first?', 'Contain the harm by pausing the use or adding a manual check.', 'Write the final report so that the facts are recorded while they are fresh.', 'Decide who was to blame so that the right person can be told.', 'Wait for the supplier to explain what went wrong before doing anything.', 'Stopping further harm comes first. Records and notices follow in the day and week.'],
    ['Why set thresholds before launch?', 'Numbers chosen during a crisis tend to drift toward the convenient.', 'The supplier requires thresholds to be fixed before the contract starts.', 'Thresholds cannot be changed once the use has been launched.', 'Thresholds remove the need to monitor the use after launch.', 'Agreed limits made in calm conditions give an objective trigger when pressure is high.'],
    ['What makes a switch-off procedure credible?', 'It has been tested, names who may use it and gives a fallback with a limit.', 'It is described in the supplier’s brochure and covered by the contract.', 'It relies on the supplier to act whenever the organisation asks for it.', 'It is written down carefully but has never been tried in practice.', 'An untested exit often fails when needed. A named person and a fallback make it usable.']
  ],
  sources: [
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: monitoring, incident management and deactivation appear under governing deployment and use.',
    'NIST AI RMF 1.0, manage function: incident response and decommissioning (not re-read in this edition).',
    'ISO/IEC 42001:2023 on monitoring and continual improvement (not re-read in this edition).'
  ]
},
{
  n: 12, title: 'Report, improve and assemble your governance pack',
  lead: 'Governance that is not reported is not governed. You will build a one-page report for leaders, plan the next 90 days and assemble the whole pack, from charter to switch-off, into a single document you keep and improve.',
  slides: [
    ['The one-page governance report', 'Choose the numbers a leader needs each quarter.',
      'Five numbers, one page.',
      'Report: AI uses by tier, approvals and time taken, open and expired exceptions, incidents and near misses, and overdue reviews. Add one decision you need from leaders. Counts that rise and fall tell a story; a long narrative does not.',
      'Write your report headings and a first set of numbers from your inventory.',
      'What decision would you ask leaders for this quarter?'],
    ['Improve on a cycle', 'Set a review rhythm that changes the programme.',
      'Plan, run, check, adjust, every quarter.',
      'At each cycle review the report, the incidents, the register, supplier changes and the controls that failed. Change one thing at a time and record why. The cycle of governing, running and checking is the same in COBIT, ISO/IEC 42001 and the NIST AI RMF functions (framework texts not re-read in this edition; COBIT 7 release read 2026-11-30).',
      'Write the quarterly review agenda and who attends.',
      'What did your last review change?'],
    ['Where you are and what next', 'Place your programme on a simple maturity scale and pick the next 90 days.',
      'Pick the three gaps that matter most.',
      'Score each of the 12 pack sections 0 to 2 (missing, partial, working). Choose the three gaps with the highest risk and set an owner and a date for each. COBIT 7 adds an assessment model with Board-level, High-level and Detailed views (read 2026-11-30), which you can grow into.',
      'Score your 12 sections and write a 90-day plan with three actions.',
      'Which gap would hurt most if an incident happened this month?'],
    ['Assemble the pack', 'Put every lab section together into one governed document.',
      'The pack is your programme on paper.',
      'Your pack holds the definition, inventory, tiers, charter and policy, decision rights, appetite and paths, obligations, data rules, supplier checks, controls, monitoring and the report. Give it an owner, a version and a review date. Run the health check, fix what it flags and download the file.',
      'Run the health check on your pack and fix every item it flags.',
      'Who will own the pack in a year, and when is its first review?']
  ],
  guide: [
    'A pack is not finished when it is written. It is finished when someone owns it, someone reads the report and something changes because of it. Name the owner on the first page.',
    'Keep the pack short enough to be read. If a section is longer than two pages, move the detail into an appendix and keep a summary. Leaders and auditors read summaries first.'
  ],
  case: 'Illustrative case. After a quarter Doubles-to-Go reports: 22 AI uses (3 High, 10 Medium, 9 Low); 31 requests, 27 on time; 2 open exceptions, none expired; 3 incidents and 5 near misses; 4 reviews overdue. The ask: approve 2 days a month of the outside accountant as the third line. The maturity scores show that supplier checks and monitoring are the weakest. The 90-day plan sets three actions with owners and dates. The pack passes the health check on its second run and is signed by the operations director with a review date of 2027-03-01.',
  lab: {
    title: 'Write the governance report and assemble the pack',
    intro: 'This lab brings your pack together. You will write the leader report, score your pack, plan 90 days and finish the document.',
    tasks: [
      'Write a one-page report for leaders with at least five numbers (uses by tier, approvals and time taken, exceptions, incidents and near misses, overdue reviews) and one decision you need.',
      'Write the quarterly review agenda, the attendees and the rule for what changes after a review.',
      'Score each of your 12 sections 0, 1 or 2, then write a 90-day plan with three actions, an owner and a date for each.',
      'Complete the pack header, run the health check, fix what it flags and download your pack.'
    ],
    evidence: 'A report with five numbers and one decision, a review agenda, 12 scores with a 90-day plan, and a pack that passes the health check.',
    model: '**Report (quarter to 2027-03-01, placeholder numbers).** AI uses: 22 (3 High, 10 Medium, 9 Low). Requests 31, decided on time 27, median 4 working days. Exceptions: 2 open, 0 expired. Incidents 3, near misses 5. Overdue reviews: 4. **Decision needed:** approve 2 days a month of the outside accountant as the third line.\n**Quarterly review.** Agenda: the report, incidents, register changes, supplier changes, failed controls, one improvement. Attendees: the committee and the outside adviser. Rule: change one thing, record the reason, and recheck it next quarter.\n**Scores (0 to 2).** Definition 2, inventory 2, tiers 2, charter and policy 2, decision rights 2, appetite and paths 1, obligations 1, data rules 2, supplier checks 0, controls 1, monitoring 1, report 1.\n**90-day plan.** 1) Score and check the top three suppliers with the ten questions (head of product, 2027-01-31). 2) Set thresholds for the three Medium uses with the most customer reach (call centre manager, 2027-02-15). 3) Write the second-quarter report from the same numbers (operations director, 2027-03-31).\n**Pack.** Owner: operations director. Version 1.0. Next review: 2027-03-01.'
  },
  rubric: [
    ['Report', 'No numbers, or a narrative only.', 'Fewer than five numbers or no decision.', 'Five or more numbers and one decision for leaders.'],
    ['Improvement cycle', 'No review rhythm.', 'A rhythm but no rule for change.', 'An agenda, attendees and a rule that records what changed and why.'],
    ['Maturity and plan', 'No scoring.', 'Scores but no plan.', 'All 12 sections scored and a 90-day plan with owners and dates.'],
    ['The pack', 'Sections missing or placeholders left.', 'Complete but the health check flags items.', 'Complete, health check passes and an owner and review date are named.']
  ],
  quiz: [
    ['A leader report is five pages of narrative. What is the best improvement?', 'Replace it with one page of five counts and one decision requested.', 'Add an appendix with more narrative for those who want the detail.', 'Move the same narrative into a slide deck for the next meeting.', 'Send the report less often so that leaders have time to read it.', 'Leaders act on a few numbers and a clear ask. Long narrative hides both.'],
    ['After a quarterly review the committee changes six rules at once. What is the problem?', 'You cannot tell which change helped and which change made things worse.', 'Six is the maximum number of changes that any review is allowed to make.', 'Rules should never be changed once the committee has approved them.', 'The changes were made too quickly for the supplier to keep pace.', 'Changing one thing at a time, with a recorded reason, lets you learn from the next review.'],
    ['Which is the best 90-day plan item?', 'Check the top three suppliers with the ten questions, with an owner and a date.', 'Improve supplier management across the organisation during the next year.', 'Think more carefully about suppliers at the start of every committee meeting.', 'Aim to be much better at governance than the other firms in the sector.', 'A plan item names an action, an owner and a date. The others are wishes.'],
    ['Your pack passes the health check but nobody owns it. What is likely to happen?', 'It will go out of date, because nobody is accountable for keeping it current.', 'It will update itself, because the health check reruns every time it is opened.', 'The supplier will keep it current as part of the standard service contract.', 'Nothing, because passing the health check once is enough to keep it current.', 'The health check tests structure and effort. Ownership and a review date keep it alive.'],
    ['Which number from the report best signals that governance is being bypassed?', 'The number of uses found outside the approval process each quarter.', 'The number of policies approved by the committee each quarter.', 'The number of staff who completed the AI briefing each quarter.', 'The number of members who attended the committee each quarter.', 'Use found outside the process shows people are not using the route, which is where unmanaged risk collects.']
  ],
  sources: [
    'ISACA, COBIT 7 release (19 November 2026), read 2026-11-30: assessment model with Board-level, High-level and Detailed assessments; performance management.',
    'IAPP, AIGP Body of Knowledge v2.1, read 2026-11-30: ongoing governance and improvement across the lifecycle.',
    'NIST AI RMF 1.0 (not re-read in this edition) and ISO/IEC 42001:2023 (not re-read in this edition): continual improvement and the govern function.'
  ]
}
];
