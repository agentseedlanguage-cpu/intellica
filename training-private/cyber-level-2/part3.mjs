// Level 2, data and orientation: privacy and logging in agent systems, then external exam orientation (course lessons 12 and 14).
// Compact format as cyber-level-1. Running example: Quayside Repairs. Every case and every figure in a lab is invented and marked Illustrative.
// Facts were read on the dates in the sources; "not re-read" marks a stable reference cited from memory of the document. Nothing here is legal advice.
export default [
{
  n: 12, title: 'Privacy, sensitive data and logging in agent systems',
  lead: 'An agent copies personal data into prompts, tool results, memory, search stores and logs, and each copy has its own life. This lesson teaches you to trace one record through all of them, remove what you do not need before it is written, and prove that deletion reaches every copy.',
  slides: [
    ['Sensitive data travels further in an agent', 'Name the places where an agent leaves copies of sensitive data.',
      'An agent leaves copies in its prompts, tool arguments and results, memory, retrieval stores, logs, traces, evaluation sets and the provider’s systems, so a data map has to cover all of them.',
      'OWASP’s LLM02:2025 Sensitive Information Disclosure (read 2026-12-03) describes a model or application revealing private data, proprietary algorithms or confidential details through its output, and lists prevention headings that begin with sanitisation and access controls.',
      'Draw the path of one customer record from entry to deletion and mark every place it is stored, logged or sent outside.',
      'A refund is discussed with the agent. Name four places the customer’s email address may now exist.'],
    ['Send and keep only what is needed', 'Apply data minimisation to prompts and storage.',
      'Collect and pass on only the fields the task needs, because a field never sent cannot leak, be logged or need deleting.',
      'The General Data Protection Regulation, Article 5(1)(c) (read 2026-12-03), says personal data must be adequate, relevant and limited to what is necessary for the purposes of processing. That is a legal principle for those it covers and a good engineering rule for everyone: replace a name with a case number before it reaches the model if the model does not need the name.',
      'For each tool and prompt, list the fields it truly needs, mask or drop the rest, and give the model a case reference instead of an identity where possible.',
      'The agent drafts a reply to a delayed repair. Which customer fields does it need, and which does it not?'],
    ['Logs are copies you forget', 'Redact at the source and keep the identifiers engineers need.',
      'Redact before a line is written, because a log that stores a secret or a card number becomes a second, weaker copy of the data that is kept longer and read by more people.',
      'The OWASP Top 10:2025 names Security Logging and Alerting Failures as a category (read 2026-12-03), so logging is required; the answer is not to log less but to log safely. Redaction rules need testing in both directions: they must remove emails, cards, tokens and keys, and they must leave request ids, order ids and trace numbers so that engineers can still follow a request.',
      'Put redaction in the logging layer, test it with seeded sample lines, and never log whole prompts or raw tool results by default.',
      'A redaction rule removes every run of nine digits. Name one good result and one harm.'],
    ['Retention and deletion that reaches every copy', 'Write a retention schedule and a deletion test.',
      'Give every store a retention period and a deletion method, and test that a deletion request reaches logs, memory, search indexes, caches and backups.',
      'GDPR Article 5(1)(e) (read 2026-12-03) says personal data should be kept in an identifiable form for no longer than is necessary for the purposes of processing. Which law applies to you depends on where you and your customers are. The Trinidad and Tobago Data Protection Act 2011 is described as only partly in force by a DLA Piper country page last modified in January 2023, which may be out of date, so check the current position with a qualified adviser. This lesson is engineering guidance, not legal advice.',
      'Write the schedule as a table of store, data, period in days and method; delete a test record end to end and check every store for it.',
      'A customer asks for deletion. Which copy is most likely to be missed, and how would you find it?'],
    ['Providers and third parties', 'Record what leaves your boundary and on what terms.',
      'Anything sent to a model provider or other service is outside your deletion, so record what is sent, the provider’s retention and training-use settings, and who can read it.',
      'Prevention headings in the OWASP LLM02 page (read 2026-12-03) include access controls, secure system configuration and user education and transparency. Provider terms differ and change, so read the current terms for the plan you use and record the date you read them.',
      'Keep a list of third parties that receive prompts or logs, the fields sent, and the retention and training settings you chose, with the date you checked.',
      'Why does a deletion in your own database not complete a deletion request?']
  ],
  guide: [
    'Privacy engineering for agents starts with a map, not a policy. A policy says what should happen; a map shows where the data actually goes. In a conventional application a customer’s email sits in a database and perhaps a log. In an agent it can also sit in a prompt, a tool result, a memory entry, an embedding store, a trace viewer, an evaluation set and a provider’s servers.',
    'The cheapest control is not to send the field at all. After that, redact before writing, keep for a stated period and delete by a method you have tested. Each step is simple; the difficulty is that nobody owns the whole chain, so one team deletes the database row while another keeps the log line for ninety days.',
    'Redaction is easy to get wrong in two ways. Too weak and the card number survives in a debug line. Too strong and the request id disappears and no engineer can trace a failure. Test both with sample lines, and treat the redaction rules as code with tests.'
  ],
  case: 'Illustrative case. Quayside Repairs turns on debug logging for its support agent to find a refund bug. The log lines contain customer emails, phone numbers, a payment test card number and the key for the payment service. Nobody expected the log to hold them, and the log is kept for 365 days and readable by every engineer. The fix has four parts: stop logging whole prompts, redact emails, phones, cards, tokens and keys in the logging layer, keep request and order ids, and set 30 days for debug logs with a tested deletion.',
  lab: {
    title: 'Redact a log, map the data and prove deletion',
    intro: 'Use the log redaction workbench (course/lab/redact/) with seed 3. It shows eight synthetic log lines containing emails, phone numbers, a test card number, a bearer token and an API key, plus request ids, order ids and a trace number that engineers need. Everything is invented. Toy agent: it takes a customer message, searches a notes store, calls a refund tool and writes a debug log. Stores: the prompt sent to the provider, tool results kept in a cache, a long-term memory table, a vector index of past tickets, the application debug log, and the provider’s system.',
    tasks: [
      'Switch rules on until no sensitive value shows and no request id, order id or trace number is destroyed; record which rules you used, then switch on the crude nine-digit rule and record what it breaks.',
      'Write a data-flow map for the toy agent with at least six stores, saying for each which sensitive fields it holds and who can read it.',
      'Write a retention schedule as a table with a period in days and a deletion method for every store.',
      'Write an end-to-end deletion test for one customer: at least five steps, what you check in each store and the evidence you keep.'
    ],
    evidence: 'The rule set and the crude-rule result, a data-flow map with six or more stores, a retention schedule with days, and a deletion test with at least five steps.',
    model: '**Redaction.** Rules email, phone, card, bearer token and API key give 0 leaked values and keep every request id, order id and trace number. Adding the crude nine-digit rule removes the numeric trace values engineers use to follow a request while adding nothing the specific rules did not already catch, so it fails the debugging test.\n\n**Data-flow map.** Prompt to provider: message text, name, email (provider staff and provider systems). Tool-result cache: order details, email (the agent service). Long-term memory table: preferences and past issues (the support team). Vector index: past ticket text with names and emails (the agent and search users). Debug log: request ids, redacted text (all engineers). Provider’s system: whatever was sent, for the provider’s retention period.\n\n**Retention schedule.** | Store | Data | Days | Deletion method | | Prompt to provider | message text | provider setting, recorded with the date read | request deletion through the provider’s process and keep the record | | Tool-result cache | order details | 1 | automatic expiry | | Memory table | preferences | 365, or on request | delete by customer key | | Vector index | ticket text | 180 | rebuild without the customer’s tickets | | Debug log | redacted lines | 30 | log retention rule | | Backups | all stores | 35 | expire with the backup cycle and record that restores re-apply deletions.\n\n**Deletion test.** (1) Create a test customer with a unique marker string in a message. (2) Run the agent so the marker reaches every store. (3) Delete the customer through the normal process. (4) Search every store for the marker: database, cache, memory, vector index, log, and the provider’s record of the deletion request. (5) Check a restored backup for the marker and confirm the re-apply step removes it. Evidence: a dated table of each store, the search used and the result, signed off by an owner.'
  },
  rubric: [
    ['Redaction', 'Rules chosen without checking the result', 'No leaks but ids or trace numbers destroyed', 'Zero leaks, debugging identifiers kept, and the crude rule’s harm recorded'],
    ['Data-flow map', 'Fewer than four stores or no fields named', 'Six stores but readers or fields missing', 'Six or more stores with fields and readers'],
    ['Retention', 'A general statement such as "keep as little as possible"', 'Periods given without deletion methods', 'A table with days and a deletion method for every store'],
    ['Deletion test', 'Deletes one table only', 'Several stores but no marker or no evidence', 'Five or more steps with a marker, every store searched and evidence kept']
  ],
  quiz: [
    ['What is the safest way to stop a customer’s name leaking from an agent’s prompt?', ['Tell the model in its instructions not to repeat names.', 'Send a case number instead of the name when it is not needed.', 'Store the prompt in a database that few people can read.', 'Ask the provider to delete every prompt after one week.'], 1, 'A field that is never sent cannot be repeated, logged or need deletion. Instructions to the model and later cleanup are weaker than not sending it.'],
    ['Why should redaction happen before a log line is written?', ['Redacting later takes much more storage space.', 'Logs cannot be redacted once they have been written.', 'A written log is a long-lived copy more people can read.', 'Log systems refuse to store any line with a number.'], 2, 'Once a secret is in a log it is copied, searched and kept. Removing it at the source means the second copy never exists.'],
    ['A redaction rule removes every run of nine or more digits. Which problem does this create?', ['It lets email addresses through unchanged.', 'It makes the log larger than it was before.', 'It stops tokens from being recognised as tokens.', 'It destroys numeric trace values engineers need.'], 3, 'Over-redaction removes identifiers used to follow a request. Rules should be specific and tested in both directions.'],
    ['Which test shows that a deletion request really reached every copy?', ['Search every store for a marker planted in a test record afterwards.', 'Check that the main database table no longer has the row.', 'Read the privacy policy to confirm deletion is promised.', 'Ask each team whether it believes it deleted the record.'], 0, 'Only searching every store for a known marker proves the copy is gone. Belief and a single table do not.'],
    ['Why does deleting a customer from your own database not complete a deletion request?', ['Databases cannot delete a customer’s record fully.', 'Copies may remain in logs, caches, indexes and a provider.', 'Deletion requests apply only to the customer’s account.', 'A provider keeps no copies once data has been used.'], 1, 'Agent systems copy data into many places. The deletion has to reach each of them, including those held by third parties.']
  ],
  sources: [
    'OWASP GenAI Security Project, LLM02:2025 Sensitive Information Disclosure. Read 2026-12-03: the definition and the six prevention headings.',
    'OWASP, Top 10:2025, introduction page. Read 2026-12-03: the category Security Logging and Alerting Failures.',
    'Regulation (EU) 2016/679 (GDPR), Article 5(1)(c) data minimisation and 5(1)(e) storage limitation, as published at gdpr-info.eu. Read 2026-12-03.',
    'DLA Piper, Data Protection Laws of the World, Trinidad and Tobago. Read 2026-12-03; the page was last modified 26 January 2023 and says it may not reflect recent updates: the Data Protection Act 2011 is partly in force. Verify the current position with a qualified adviser. This lesson is not legal advice.',
    'The Quayside Repairs case, the log lines and every number in the lab are invented and marked Illustrative.'
  ]
},
{
  n: 14, title: 'External exam orientation: published objectives and exam mechanics',
  lead: 'Two external certifications cover this ground: GIAC’s AI Platform Security and CompTIA’s SecAI+. This lesson teaches you to read published objectives honestly, map them to your own evidence, find the gaps and plan study, without confusing a course that covers a topic with an exam you have not passed.',
  slides: [
    ['Alignment is not equivalence', 'Say what a mapping between a course and an exam can and cannot show.',
      'A mapping shows where a course touches an exam’s topics; it does not show that the course prepares you fully, awards any credit or equals the certification.',
      'Credit towards a certification is awarded only by its owner, and Intellica has no affiliation with GIAC or CompTIA. Exams are written by their owners, change versions, and are judged on their own content and format, so the only authority on what is tested is the owner’s current published objectives.',
      'Use the owner’s current objectives as the checklist, treat this course as one source of evidence against it, and say which parts are covered and which are not.',
      'A colleague says finishing this course means they are ready to pass an exam. What do you ask them to show you?'],
    ['GIAC AI Platform Security (GAIPS)', 'State the GAIPS format and the shape of its objectives.',
      'GAIPS is a proctored exam whose published objectives are organised into eight domains, and its format and passing score can change between versions.',
      'GIAC’s page (read 2026-12-03) gives 54 questions in 2 hours, proctored remotely or at a test centre, with a passing score of 65 percent for exam versions released on or after 25 July 2026, and tells candidates to check their own account for the version and score. The eight domains are Agentic Systems and AI Integrations; AI and LLM Foundations; AI Application Architecture and Development Frameworks; AI Infrastructure and Deployment Security; AI Risk Management and Strategic Application; Development Pipelines and MLOps Security; Knowledge Augmentation and Retrieval; and Model Customization and Alignment.',
      'Download the current objectives, read the domain list, and note the version and date of everything you rely on.',
      'The passing score depends on the exam version. Where do you confirm yours?'],
    ['CompTIA SecAI+', 'State the SecAI+ format and weights.',
      'SecAI+ weights its domains, so a study plan should spend time in proportion to the weights and to your own gaps.',
      'CompTIA’s page (read 2026-12-03) gives exam code CY0-001, a launch date of 17 February 2026, a maximum of 60 questions that are multiple-choice and performance-based, 60 minutes, and a passing score of 600 on a scale of 100 to 900. Domain weights are Basic AI concepts related to cybersecurity 17 percent, Securing AI systems 40 percent, AI-assisted security 24 percent and AI governance, risk and compliance 19 percent.',
      'Weight your study time by domain weight multiplied by your gap, and practise the performance-based format as well as the multiple choice.',
      'Which SecAI+ domain carries the most weight, and why does that not settle where you should study first?'],
    ['Map objectives to your evidence', 'Build a crosswalk from objective to evidence with honest gaps.',
      'A useful crosswalk lists each objective statement, the evidence you hold for it and a rating (covered with evidence, partial or gap), and it names the gaps.',
      'Our own reading of the published domain titles is that this course’s lessons on prompt injection and tools touch Agentic Systems, identity and sandboxing touch Infrastructure and Deployment Security, retrieval lessons touch Knowledge Augmentation, the supply-chain and pipeline lessons touch Development Pipelines, and the fine-tuning lesson touches Model Customization. That reading is from domain titles only; the exam owners’ detailed objective statements are more specific and were not mapped line by line.',
      'Copy the objective statements from the owner’s page, link each to a dossier section or lab, rate it, and count gaps by domain.',
      'Why is a mapping built only from domain titles weaker than one built from objective statements?'],
    ['Study plan and exam mechanics', 'Turn gaps into a dated plan and check the facts that change.',
      'A study plan is a dated list of gaps, hours, practice under the real format and a checklist of facts to confirm with the exam owner before booking.',
      'Facts that change include version, price, retake policy, proctoring options and passing score; GIAC’s own page says the passing score depends on the version (read 2026-12-03). Practise under the real time limit: 54 questions in 2 hours is about 2.2 minutes each, and 60 questions in 60 minutes is one minute each.',
      'Rank gaps by weight and effort, schedule hours and a timed practice, and write down the date you confirmed each exam fact.',
      'You have eight weeks and six gaps. How do you decide what to do first?']
  ],
  guide: [
    'Certifications are useful signals to employers and useful checklists for learners, and they are owned by someone else. The honest relationship between a course and an exam is a map with labelled gaps. It is not a promise. Learners who treat a course as equal to an exam are surprised by the exam’s format, time limit and wording; learners who use the published objectives as a checklist and the course as evidence against it are not.',
    'Reading objectives is a skill. Domain titles tell you the neighbourhood; objective statements tell you what you are asked to do. A good crosswalk uses the statements, quotes the owner’s wording, notes the version and date, and rates each line against evidence you can show, such as a dossier section, a lab result or a test you wrote.',
    'Planning is arithmetic and honesty. Weight, gap and available hours decide the order. Timed practice in the real format tells you what reading cannot. And every fact that can change, from price to passing score, is confirmed with the owner on the day you book.'
  ],
  case: 'Illustrative case. Priya, an application security engineer at Quayside Repairs, wants a platform-security certification within eight weeks. She copies twenty-four objective statements from the owners’ pages, links each to a dossier section from this course or marks it a gap, and finds eight gaps: six in domains this course touches lightly and two it does not touch. She weights the gaps by the published domain weights, books timed practice for week six, and writes down the date she confirmed each exam fact. She does not tell her manager the course makes her ready; she shows the crosswalk.',
  lab: {
    title: 'Build a dated crosswalk and a study plan',
    intro: 'Open the current published objectives pages for GIAC GAIPS and CompTIA SecAI+ in your browser. This lab needs the owners’ pages, because only they state what is tested today. Use your dossier from this course as the evidence. Record the date you read each page.',
    tasks: [
      'Copy at least ten objective statements from the two pages (at least four from each) into a table with the owner, the domain and the date you read the page.',
      'Link each statement to evidence in your dossier or labs, or mark it a gap, and rate it covered with evidence, partial or gap; count the ratings.',
      'Rank your gaps by domain weight (use the SecAI+ weights where they apply) and effort, and write a study plan with hours per gap and a timed practice date.',
      'Write a checklist of at least five facts to confirm with the exam owner before booking, with the date you confirmed each.'
    ],
    evidence: 'A dated crosswalk of at least ten statements with ratings and counts, a ranked gap list with hours, and a checklist of exam facts with dates.',
    model: '**Crosswalk (example rows).** | Owner | Domain | Statement (copied from the page, read 2026-12-03) | Evidence | Rating | | CompTIA | Securing AI systems (40%) | a statement about protecting model inputs and outputs, as worded on the page | Dossier section for lesson 3 and lesson 4 labs | Covered with evidence | | CompTIA | Securing AI systems | a statement about securing the training and deployment pipeline | Dossier section for lesson 10 gate and tests | Covered with evidence | | CompTIA | AI-assisted security (24%) | a statement about using AI tools in security operations | none | Gap | | CompTIA | AI governance, risk and compliance (19%) | a statement about compliance obligations for AI | lesson 12 retention schedule, partly | Partial | | GIAC | Knowledge Augmentation and Retrieval | a statement about securing retrieval | lesson 8 lab | Covered with evidence | | GIAC | Model Customization and Alignment | a statement about evaluating customised models | lesson 11 comparison | Covered with evidence | | GIAC | AI Risk Management and Strategic Application | a statement about managing AI risk | none | Gap |. Counts after twelve rows might be 7 covered, 2 partial and 3 gaps.\n\n**Ranking.** The gap in AI-assisted security (24%) ranks above the partial in governance (19%) only if the learner’s effort estimate for it is lower; weight times gap times 1 over effort decides. A plan might give 12 hours to AI-assisted security, 8 to governance, 6 to risk management, a first timed practice of 60 questions in 60 minutes in week five and the full GAIPS-style 54 questions in 2 hours in week seven.\n\n**Fact checklist.** Confirm on the owner’s page and record the date: exam version and code; number of questions; time; passing score for that version; price; retake policy; proctoring options; whether performance-based items exist; renewal and expiry rules. Each line gets a date and the page it was read on.'
  },
  rubric: [
    ['Crosswalk', 'Objectives paraphrased with no source or date', 'Ten statements but no ratings or dates', 'At least ten copied statements with owner, domain, date, evidence and rating'],
    ['Gap analysis', 'Claims everything is covered', 'Gaps listed but not counted or weighted', 'Ratings counted and gaps ranked by weight and effort'],
    ['Study plan', 'A general intention to study more', 'Hours given but no timed practice', 'Hours per gap, dated timed practice and an order justified by weight and effort'],
    ['Exam facts', 'Relies on remembered facts', 'Facts listed without dates', 'Five or more facts each with the date confirmed with the owner']
  ],
  quiz: [
    ['What does a mapping between a course and an exam show?', ['That the course is accepted as credit for the exam.', 'That completing the course guarantees a passing score.', 'That the exam owner reviewed and approved the course.', 'Where the course touches the exam’s published topics.'], 3, 'A mapping is a statement about overlap. It cannot show readiness, credit or approval, which only the exam owner can grant.'],
    ['Where should you confirm the passing score for your own GAIPS attempt?', ['Your GIAC account, for your exam version.', 'A study forum post from last year.', 'This course’s lesson text alone.', 'A friend who passed an older version.'], 0, 'GIAC says the passing score depends on the exam version and that candidates should check their own account.'],
    ['Which SecAI+ domain has the largest weight on the published list?', ['Basic AI concepts related to cybersecurity.', 'Securing AI systems.', 'AI-assisted security.', 'AI governance, risk and compliance.'], 1, 'Securing AI systems is weighted at 40 percent, the largest of the four. Your own gaps still decide where to start.'],
    ['Why is a crosswalk built from domain titles weaker than one built from statements?', ['Titles are always longer than statements.', 'Titles change every month while statements do not.', 'Titles are chosen by the learner, not the owner.', 'Titles show the area but not what you are asked to do.'], 3, 'A title names a neighbourhood. The statements say what you must be able to do, so only they let you rate evidence honestly.'],
    ['Which order of study is best justified?', ['Alphabetical by domain name.', 'By domain weight, your gap and the effort needed.', 'Easiest topics first, then stop.', 'Whatever the course covered first.'], 1, 'Weight shows how much a domain counts, the gap shows your need and the effort shows the cost, which together justify an order.']
  ],
  sources: [
    'GIAC, AI Platform Security (GAIPS) certification page. Read 2026-12-03: 54 questions, 2 hours, proctored, 65% passing score for versions released on or after 25 July 2026 with the instruction to check the account, and the eight exam domains.',
    'CompTIA, SecAI+ certification page. Read 2026-12-03: exam code CY0-001, launch 17 February 2026, maximum 60 multiple-choice and performance-based questions, 60 minutes, passing score 600 on 100 to 900, and the four domain weights (17, 40, 24 and 19 percent).',
    'Credit towards a certification is awarded only by its owner; Intellica has no affiliation with GIAC or CompTIA. Check the owner’s current page before relying on any figure above.',
    'The Priya case is invented and marked Illustrative.'
  ]
}
];
