// Level 5, lessons 13-16: Regulation, sustainability and records. Same compact format as part1.mjs.
// Read on their own pages on 2026-11-28 and 2026-11-29: Green Software Foundation, Software Carbon Intensity (greensoftware.foundation/standards/sci, ISO/IEC 21031:2024);
// European Commission news item on Cyber Resilience Act reporting (2026-09-11); Future of Privacy Forum and Gibson Dunn on the EU AI Act Omnibus;
// Schmid et al., Software Architecture Meets LLMs, arXiv 2505.16697; He et al., Does AI-Assisted Coding Deliver?, arXiv 2511.04427 (MSR 2026). Legal topics are orientation only, not legal advice.
// Cases marked "Illustrative" are invented; every count, date and amount in a case is a placeholder, use your own.
export default [
{
  n: 13, title: 'Sustainability as a measured quality',
  lead: 'Energy and carbon are quality goals like any other: they need a unit, a measurement and a threshold. You will choose a functional unit, read the Software Carbon Intensity formula, and set one target across a portfolio.',
  slides: [
    ['Choose a unit of work', 'Pick the unit that your software actually delivers.',
      'A carbon figure without a unit of work cannot be compared or improved.',
      'The Software Carbon Intensity specification expresses emissions as a rate per functional unit, such as per user, per transaction or per API call, not as a total (Green Software Foundation, read 2026-11-29). A rate lets a growing system show that it got more efficient.',
      'Name one functional unit for each system, for example per order or per assistant answer.',
      'What is the functional unit of your busiest system?'],
    ['Read the formula', 'Know the four terms of the score.',
      'The score is energy times carbon intensity, plus embodied emissions, per functional unit.',
      'The specification gives SCI = (E × I + M) per R, where E is energy used, I is the carbon intensity of that energy (it varies by place and time), M is the emissions from making the hardware, amortised over its life, and R is the functional unit. It is published as ISO/IEC 21031:2024 and does not rely on offsets.',
      'For each system, note which of E, I and M you can already estimate, and which you cannot.',
      'Which term of the formula do you control least?'],
    ['Where architecture decides', 'Find the choices that move the score.',
      'Most of the score is set by architecture, before anyone tunes code.',
      'Choices that move E and I include where workloads run, when batch jobs run, how much is cached, how often an assistant is called, and which model size is used. Choices that move M include how long hardware or instances are kept and how much idle capacity exists. Level 4, lesson 12 counted the cost of agent calls; here the same calls are also energy.',
      'List the three architecture choices with the largest effect on your score.',
      'Which batch job could run at a different time or place without harm?'],
    ['Set one portfolio target', 'Treat the score as a fitness function.',
      'A target with an owner and a trend is a quality goal; a statement of intent is not.',
      'Set a target as a rate, for example grams per order, check it on the cadence of lesson 3, and review the trend, not a single month. Keep it honest: an estimate with a stated method is worth more than a precise figure nobody can explain.',
      'Write a target, a method, an owner and a review date.',
      'Who would own the score if it went up 20 percent?']
  ],
  guide: [
    'Start with an estimate. You can estimate energy from cloud usage reports or from instance size and hours, take carbon intensity from your provider or grid data, and treat embodied emissions as a fixed share. State the method in one paragraph so the next person can repeat it. The point of the first pass is to find the two or three largest sources, not to publish a number.',
    'Sustainability competes with other qualities. A multi-region design may raise availability and raise energy. Say so in the decision record, with the trade-off, as in Level 3. The iSAQB list of advanced modules includes a sustainability module (read 2026-11-28); this lesson covers the portfolio-level decision, not that curriculum.'
  ],
  case: 'Illustrative case. Doubles-to-Go chooses the unit "per completed order". The platform lead estimates, for a typical week, 4,200 kWh across three systems, a grid intensity from the provider report, and a fixed embodied share, and gets a rough score per order. The biggest source is the order-issue assistant, called on every order page. The team decides to call it only when a customer opens a problem, which cuts calls by about 70 percent (placeholder) and keeps answers the same. The target becomes a 15 percent fall in score per order over a year, with a quarterly review and a note that availability work in the same period may raise it.',
  lab: {
    title: 'Set a sustainability target',
    intro: 'Use your three systems. You will choose units, estimate the score terms, find the biggest sources and set one portfolio target.',
    tasks: [
      'Choose one functional unit for each of your three systems and say why it fits.',
      'Estimate or list how you would estimate E, I and M for each system, and note what is missing.',
      'Name the three architecture choices with the largest effect, with a number where you can.',
      'Write one portfolio target with a method, an owner and a review date.'
    ],
    evidence: 'Units for three systems, a method for each term, three named sources with numbers, and a target with owner and review date.',
    model: '**Units.** Orders: per completed order. Payouts: per vendor payout. Assist: per answered question.\n**Method.** E from instance hours and the provider usage report (4,200 kWh in a typical week across the three systems). I from the provider grid figure, 0.30 kg per kWh (placeholder). M taken as 12 percent of the total, a stated assumption. Missing: end-user device energy, which we leave out and say so.\n**Largest sources.** (1) Assist called on every order page, about 55 percent of E. (2) A nightly payouts job running at peak grid hours, about 15 percent. (3) Two idle staging environments, about 10 percent.\n**Target.** Cut the score per completed order by 15 percent by 2027-12-31, by calling Assist only on problems, moving the nightly job to the off-peak window and switching staging off outside working hours. OWNER: platform lead. REVIEW: 2027-03-31, then every quarter, trend not month. The decision record for any extra region will state its effect on the score.'
  },
  rubric: [
    ['Units', 'No unit, or a total only', 'A unit for one system', 'A fitting unit for each system'],
    ['Method', 'No method', 'A figure with no method', 'A stated method for each term and the gaps named'],
    ['Sources', 'No sources named', 'Sources without numbers', 'Three named sources with numbers'],
    ['Target', 'No target', 'A target without an owner or date', 'A rate target with method, owner and review date']
  ],
  quiz: [
    ['Why express software carbon as a rate per functional unit?', ['A growing system can still show it became more efficient.', 'Totals cannot be compared across companies of different sizes.', 'A rate always shows a smaller number than the total does.', 'Regulations require a rate in place of a total.'], 0, 'A rate lets you compare systems and track efficiency while usage changes. It is not always smaller and it is not a legal requirement.'],
    ['In the software carbon intensity formula, what does the M term stand for?', ['Monthly energy use of the servers that run the software.', 'Embodied emissions from making the hardware, shared over its life.', 'Model size, when the software contains a machine learning model.', 'Maintenance activity needed to keep the software running.'], 1, 'M is the emissions from manufacturing the hardware the software runs on, spread over the hardware\'s life. Energy use is a separate term.'],
    ['Where is most of a system\'s carbon score usually set?', ['In the programming language the team chose at the start.', 'In the efficiency of the individual functions in the code.', 'In architecture choices such as where and when work runs.', 'In the carbon factor the cloud provider publishes each year.'], 2, 'Placement, timing, caching and call frequency decide most of it. Language, micro-efficiency and the published factor matter less than what work is done and where.']
  ],
  sources: [
    'Green Software Foundation, Software Carbon Intensity specification, SCI = (E × I + M) per R, published as ISO/IEC 21031:2024. greensoftware.foundation/standards/sci. Read 2026-11-29.',
    'iSAQB, CPSA-A module list, which includes a sustainability module. isaqb.org/certifications/level-overview/cpsa-advanced-level. Read 2026-11-28.',
    'Intellica Level 3 lessons on quality scenarios and trade-offs, and Level 4 lesson 12 on cost budgets for agents.'
  ]
},
{
  n: 14, title: 'Reporting clocks: designing to detect, decide and tell',
  lead: 'Some laws now start a clock when you learn of an incident or an exploited vulnerability. You will design the detection, the decision and the message path, so that a 24-hour or 72-hour duty can be met by people on a bad day.',
  slides: [
    ['A clock starts when you become aware', 'Find the duties that run on a timer.',
      'A reporting duty is an architecture requirement: the system must let a person notice, decide and send in time.',
      'The Cyber Resilience Act reporting duties for manufacturers of products with digital elements began on 11 September 2026: an early warning within 24 hours and a fuller notification within 72 hours of becoming aware of an actively exploited vulnerability or a severe incident, then a final report; the full set of duties applies from 11 December 2027 (European Commission, read 2026-11-28). Check your own scope with a qualified person.',
      'List which of your products or services may carry a duty with a clock.',
      'Which of your systems might be a product in the legal sense?'],
    ['Detect', 'Make awareness possible.',
      'You cannot start a response to something you cannot see.',
      'Awareness comes from logs, alerts, vulnerability intake and reports from users or researchers. Decide who reads each channel, how often, and what counts as becoming aware. A security contact address that nobody reads is a gap, as is a log that is kept for seven days when you need thirty.',
      'Write down each channel, its reader and the time to first look.',
      'Who reads the security contact mailbox on a Saturday?'],
    ['Decide', 'Keep the decision path short.',
      'The people who can decide that something is reportable must be reachable and know they can.',
      'Name a decision owner and a deputy, a rule for what is severe, and the facts needed for a first report. Prepare the report template in advance. Link this to the incident review in lesson 12: the same facts feed both the report and the learning.',
      'Write the severity rule, the owner, the deputy and the first-report template.',
      'What if the owner is on a flight?'],
    ['Rehearse', 'Test the path before you need it.',
      'An unrehearsed path usually fails at the first handoff.',
      'Run a table-top exercise once a year with a made-up exploited vulnerability, and time each step against 24 and 72 hours. Record what failed in the decision log and fix it as a debt item with an owner.',
      'Schedule one rehearsal and name its success measure.',
      'Which step would take longest in your team?']
  ],
  guide: [
    'This lesson is about architecture and process, not legal interpretation. Whether a duty applies depends on what you make, where you sell and how the law is transposed or applied. Use the lesson to be ready, and ask a qualified person to confirm scope. Several other laws also set short clocks for incidents, and the right design is one path that can serve all of them.',
    'Think of the path as a pipeline with owners: intake, triage, decision, notification, learning. Each stage needs a person, a tool, a time limit and a fallback. Short logs, unowned mailboxes and unclear severity rules are the usual failures, and they are cheap to fix before an incident.'
  ],
  case: 'Illustrative case. Doubles-to-Go sells a small device app that vendors use at the counter. The platform lead maps one duty clock to the device app. Intake is a security address read by one person and a vulnerability form that nobody watches. Logs are kept for 7 days. The new path puts the address and form into one queue with a weekday and weekend reader, keeps logs for 30 days, names the platform lead as decision owner with the orders lead as deputy, and adds a one-page first-report template. A table-top exercise with a made-up exploited vulnerability takes 31 hours to reach a decision the first time (placeholder), because the deputy did not know she could decide. The deputy rule is written into the pack, and the second exercise takes 6 hours.',
  lab: {
    title: 'Design the reporting path',
    intro: 'Pick the system most likely to carry a duty with a clock. You will map intake, decision and first report, and plan a rehearsal.',
    tasks: [
      'Name the system and the duty you believe may apply, and who you would ask to confirm it.',
      'List every intake channel, its reader, its cover at weekends and how long logs are kept.',
      'Write the severity rule, the decision owner, the deputy and the first-report fields.',
      'Plan one rehearsal with a date and the times you will measure against 24 and 72 hours.'
    ],
    evidence: 'A named system and duty, a channel table with readers and log retention, a severity rule with owner and deputy, and a dated rehearsal plan.',
    model: '**System and duty.** Vendor device app; possible product duty with 24-hour and 72-hour clocks. To confirm scope: our external legal adviser by 2027-01-31.\n**Intake.** Security address (read by platform lead, deputy on weekends), vulnerability form (same queue), provider alerts (platform lead), user reports via support (support lead, forwards within 2 hours). Logs kept 30 days, up from 7.\n**Decision.** Severe means a vulnerability being used against real users, or an incident that stops vendor payouts for over 4 hours. Owner: platform lead. Deputy: orders lead, who may decide alone. First report fields: product, version, what we know, what we do not know, who is affected, first action, contact.\n**Rehearsal.** 2027-03-15, made-up exploited vulnerability. Measure: time to awareness, time to decision (target under 4 hours), time to first-report draft (target under 12 hours). Failures go into the decision log and the debt list.'
  },
  rubric: [
    ['Scope', 'Not stated', 'A duty named without a way to confirm it', 'A named system, duty and who confirms scope'],
    ['Intake', 'No channels listed', 'Channels without readers or cover', 'Every channel with a reader, cover and log retention'],
    ['Decision path', 'No owner', 'An owner without a deputy or rule', 'A severity rule, owner, deputy and first-report fields'],
    ['Rehearsal', 'None planned', 'Planned without measures', 'A dated rehearsal with time measures']
  ],
  quiz: [
    ['When did Cyber Resilience Act reporting duties begin?', ['11 December 2027, together with the full set of obligations.', '1 January 2025, when the Act came into force.', 'They apply only after a product has been on sale in the EU for a year.', '11 September 2026, for actively exploited vulnerabilities and severe incidents.'], 3, 'Reporting began on 11 September 2026, with full duties following on 11 December 2027. The other options give the wrong date or an invented condition.'],
    ['What are the two main clocks in the reporting path?', ['72 hours for an early warning and 14 days for a fuller notification.', '24 hours for an early warning and 72 hours for a fuller notification.', '24 hours for a fuller notification and 7 days for a final report.', '1 hour to contain the issue and 24 hours to notify customers.'], 1, 'The path has an early warning, a fuller notification and a final report, with the first two on 24-hour and 72-hour clocks. The others swap or invent the intervals.'],
    ['Why name a deputy who may decide alone?', ['So that two people share the blame if a deadline is missed.', 'Because the regulation requires every role to have a named deputy.', 'So that decisions are reviewed by someone senior before they are sent.', 'So that an absent owner does not stop the clock.'], 3, 'A decision path that depends on one person fails at weekends and on flights. The point is continuity, not blame, a legal rule or a second review that adds delay.']
  ],
  sources: [
    'European Commission, news item on Cyber Resilience Act reporting obligations from 11 September 2026. commission.europa.eu. Read 2026-11-28. Check the current text for your product.',
    'Google, Site Reliability Engineering book, Postmortem Culture: Learning from Failure. sre.google. Read 2026-11-28.',
    'Intellica Level 5, lesson 12, incidents and what they teach, and lesson 11, auditability and records.'
  ]
},
{
  n: 15, title: 'Deadlines that move: managing regulatory change',
  lead: 'Rules and their dates change while you build. You will keep a regulatory watch list as a register of dated assumptions, tie each to a design decision, and decide what to do now and what to wait for.',
  slides: [
    ['Dates are assumptions', 'Write every deadline as an assumption with a source and a date read.',
      'A deadline you read last year may not be the deadline today.',
      'The EU AI Act Omnibus entered into force on 27 July 2026 and moved the start of the high-risk obligations: Annex III systems to 2 December 2027 and Annex I product-embedded systems to 2 August 2028 (Future of Privacy Forum and Gibson Dunn, read 2026-11-28 and 2026-11-29). A plan built on the old dates would have started work, or stopped it, for the wrong reasons.',
      'Record each deadline with its source, date read and a review date.',
      'Which date in your plans did you last check more than six months ago?'],
    ['Separate no-regret work', 'Do now what is useful in every version of the rules.',
      'Inventories, logs, owners and decision records help whichever date holds.',
      'Sort the work: no-regret items (an inventory of AI uses, risk classification notes, logging, human oversight design) from timing-sensitive items (certification, vendor contracts). Start the first group now. The second waits for the dates to settle, with a named trigger.',
      'Split your regulatory work into no-regret and timing-sensitive.',
      'What is in your no-regret group today?'],
    ['Link rules to design', 'Tie each rule to the system that it touches.',
      'A rule that is not linked to a system and an owner will be forgotten.',
      'For each rule, name the systems, the owner and the decision record or check that answers it. Use the risk register of lesson 9 for rules that could change the architecture, with a signal such as a published guideline or a vote. Mark rules you could not confirm as open questions for a qualified adviser.',
      'Add a row for each rule: system, owner, decision or check, signal.',
      'Which rule has no owner?'],
    ['Watch on a rhythm', 'Review the list on a schedule, not on news.',
      'A fixed review date beats reacting to every headline.',
      'Review the list quarterly, and after any publication that your signals name. Keep the last two versions so you can show what you believed when. This is the same supersession habit as for decisions in lesson 2.',
      'Set a review date and keep the previous version.',
      'What would make you review earlier than planned?']
  ],
  guide: [
    'Do not turn this lesson into legal advice. The aim is a habit: write each rule as an assumption with a source, a date read, a link to a system and a review date. Laws are also applied differently from place to place, and some texts are still moving, so the habit protects you whichever way the date goes.',
    'A good watch list is short. List the five to eight rules that could change your architecture, not every rule that exists. For each, ask what you would do if the date moved a year earlier, and a year later. If the answer is the same, the work is no-regret.'
  ],
  case: 'Illustrative case. Doubles-to-Go keeps a watch list of six rules. Before July the list said a high-risk date of August 2026 for its refund assistant, and the team had scheduled a costly assessment for spring. When the Omnibus text became law on 27 July, the platform lead reads the new dates (Annex III on 2 December 2027), moves the assessment into a timing-sensitive group with a trigger, and keeps the no-regret work: the inventory of AI uses, the logging in Level 4 and the oversight design. One rule, the device reporting clock, stays on the list as an open question for the legal adviser. The list is reviewed on the first Monday of each quarter, and the previous version is kept.',
  lab: {
    title: 'Build a regulatory watch list',
    intro: 'Choose five or six rules that could change your architecture. You will record each as a dated assumption, sort the work, and link it to systems.',
    tasks: [
      'List five rules with the source, the date you read it and the date or deadline you believe applies.',
      'Sort the work for each rule into no-regret and timing-sensitive, with a trigger for the second group.',
      'Link each rule to a system, an owner and a decision record or check.',
      'Set the review rhythm, the signals that cause an earlier review, and how you keep old versions.'
    ],
    evidence: 'Five dated rules, work sorted into two groups with triggers, links to systems and owners, and a review rhythm.',
    model: '- RULE-1: EU AI Act high-risk obligations, Annex III. Source: Future of Privacy Forum, read 2026-11-28. Believed date: 2027-12-02. No-regret: AI use inventory, logging, oversight design. Timing-sensitive: assessment; trigger: guidance on assessment scope. System: Assist. Owner: Assist lead. Link: ADR-0047.\n- RULE-2: Cyber Resilience Act reporting. Source: European Commission, read 2026-11-28. Date: reporting from 2026-09-11, full duties 2027-12-11. No-regret: intake and decision path (lesson 14). Timing-sensitive: product documentation; trigger: legal adviser confirms scope. System: vendor device app. Owner: platform lead.\n- RULE-3: EU Data Act cloud switching. Source: DLA Piper summary, read 2026-11-28. No-regret: yearly export rehearsal. System: all three. Owner: platform lead. Link: ADR-0039.\n- RULE-4: Payment card data rules. Source: provider notice, read 2026-10-02. No-regret: keep card data off our systems. Owner: Orders lead.\n- RULE-5: Open question: data protection duty for assistant logs. To confirm with adviser by 2027-01-31. Owner: Assist lead.\n**Rhythm.** First Monday of each quarter, and earlier if a signal fires: a published guideline, a vote, or a notice from a provider. The last two versions are kept in the repository. OWNER of the list: platform lead.'
  },
  rubric: [
    ['Dated assumptions', 'Rules without sources', 'Sources without dates read', 'Source, date read and believed date for each rule'],
    ['Sorting', 'One undivided list', 'Work sorted without triggers', 'No-regret and timing-sensitive work with triggers'],
    ['Links', 'None', 'Systems without owners', 'System, owner and decision or check for each rule'],
    ['Rhythm', 'None', 'A review date only', 'A rhythm, signals and kept versions']
  ],
  quiz: [
    ['What did the EU AI Act Omnibus do to the high-risk dates?', ['Moved Annex III systems to 2 December 2027 and Annex I systems to 2 August 2028.', 'Brought the dates forward so high-risk duties start in 2026.', 'Removed the high-risk dates and left each member state to set its own.', 'Kept the original dates but added a year of grace for small companies.'], 0, 'The Omnibus, in force from 27 July 2026, set later start dates for high-risk obligations. The other options describe earlier, national or partial changes that did not happen.'],
    ['What is no-regret work?', ['Work that is postponed until the rules are final and the dates are certain.', 'Work that regulators have confirmed will satisfy the final obligations.', 'Work that is useful whichever date or version of the rules applies, such as inventories and logging.', 'Work with a fixed cost that a sponsor has approved in advance.'], 2, 'No-regret work pays off under every version of the rules. Waiting for certainty is the opposite, and regulators do not pre-approve work in this way.'],
    ['How should you record a deadline you read in a source?', ['As a fact, with a link to the page it came from.', 'As a calendar entry for the owner, with the deadline in the title.', 'As an assumption with its source, the date read and a review date.', 'As a note in the risk register, with a rating of likelihood.'], 2, 'Dates move, so each is recorded as a reviewed assumption. A fact with a link, a calendar entry or a risk rating does not say when to check it again.']
  ],
  sources: [
    'Future of Privacy Forum, The AI Act implementation timeline: what changes under the AI Omnibus. fpf.org. Read 2026-11-28. Check the published text before relying on a date.',
    'Gibson Dunn, EU AI Act omnibus agreement: postponed high-risk deadlines and other key changes. gibsondunn.com. Read 2026-11-28.',
    'DLA Piper, cloud exit under the EU Data Act (2026), read 2026-11-28; and Intellica Level 5 lessons 2, 9 and 10.'
  ]
},
{
  n: 16, title: 'Architecture records with AI assistance',
  lead: 'AI can draft options, decision records and summaries quickly, and can make them wrong just as quickly. You will set rules for when an assistant may draft, who verifies, and how you keep records trustworthy.',
  slides: [
    ['What the research shows so far', 'Know what is and is not established.',
      'Evidence for AI in architecture work is early, mostly on narrow tasks.',
      'A literature review of 18 papers found large language models used to classify design decisions, detect patterns and generate designs, mostly with simple prompting, and listed checking architectural conformance among open gaps (Schmid and colleagues, arXiv 2505.16697, read 2026-11-28). A study of 806 repositories that adopted an AI coding tool found a short rise in code added, then about 30 percent more static-analysis warnings and higher complexity that persisted (arXiv 2511.04427, MSR 2026, open-source projects only).',
      'Write one sentence on what your assistant has been shown to do and what it has not.',
      'Which claim about AI and architecture do you repeat without a source?'],
    ['Draft, do not decide', 'Limit the assistant to preparing, not accepting.',
      'A person owns every decision record; the assistant may only draft it.',
      'Allow drafting of options, summaries, consequences and diagrams from material you supply. Do not let it set a status, accept a record or mark a risk closed. Keep the human name on the record, and mark drafted text so reviewers know to look harder.',
      'Write the list of things the assistant may and may not do to records.',
      'Who is the named owner of a record that an assistant drafted?'],
    ['Verify against the system', 'Check claims against code, configuration and evidence.',
      'Drafted text sounds sure whether or not it is right.',
      'Check every fact that a record cites: component names, versions, numbers, links, dates. Prefer checks a script can run, such as that every cited file exists. Add a reviewer for any record that changes a principle. Level 4 covered agent evaluation; the same habit applies to your own records.',
      'List the five facts a reviewer must verify in any drafted record.',
      'What could a script verify automatically in your records?'],
    ['Keep records trustworthy', 'Protect the log from drift and noise.',
      'More records are not better; accurate records are.',
      'Set limits: a cap on drafts per week, a rule that superseded records link both ways, and a quarterly sample audit of 10 records for errors. Track the error rate you find. If it is high, narrow the assistant’s role.',
      'Set a sample audit and a rule for what you do if errors exceed a threshold.',
      'What error rate would make you stop using drafts?']
  ],
  guide: [
    'The risk is not that an assistant writes bad English. It is that it writes plausible, confident records that nobody reads closely. A log full of such records is worse than a short log, because people rely on it. The remedy is the same as for code: small changes, named owners, checks that run, and a sample audit.',
    'The Foundation syllabus draft for 2027 adds a chapter on use and risks of AI in architecture work (release candidate read 2026-11-28; not final). This lesson applies those ideas to records. Whatever the syllabus finally says, keep the rule that a person is accountable for each decision.'
  ],
  case: 'Illustrative case. Doubles-to-Go lets an assistant draft decision records from a discussion summary. In a first month the team accepts 14 drafted records. A sample audit of 5 finds 2 that cite a component name that does not exist and 1 that cites a number from an older version (placeholders). The platform lead adds a script that checks that every cited file and component exists, requires a named reviewer for records that touch a principle, and caps drafts at 8 a week. The second audit finds 1 problem in 5. The team keeps the assistant for drafting options and consequences only, and sets a rule: if more than 1 in 5 sampled records has a factual error, drafting is paused for a month.',
  lab: {
    title: 'Write the rules for assisted records',
    intro: 'Decide how an assistant may be used for your decision records and other architecture documents.',
    tasks: [
      'Write what the assistant may draft and what only a person may do to a record.',
      'List the facts a reviewer must verify and the checks a script can run.',
      'Set the cap on drafts, the sample audit and the error threshold that pauses drafting.',
      'Say how drafted text is marked and who is the named owner.'
    ],
    evidence: 'A may and may-not list, a verification list with script checks, an audit plan with a threshold, and a marking and ownership rule.',
    model: '**May draft.** Options, consequences, summaries and diagrams from material we supply. **Only a person.** Setting a status, accepting or rejecting, superseding, closing a risk, changing a principle.\n**Verify.** Component names, versions, numbers, links, dates. Script checks: every cited file or service exists in the repository or service list; every superseded record links both ways (lesson 2 checker).\n**Limits.** At most 8 drafted records a week. Sample audit of 10 records each quarter by the platform lead, starting 2027-03-31. If more than 2 of 10 have a factual error, drafting is paused for 30 days and the cause goes into the debt list.\n**Marking and ownership.** A line "Drafted with assistance" in the record, and the named owner is the person who accepts it, who must have read it in full. REVIEWED_BY a second person for any record that touches a principle.'
  },
  rubric: [
    ['Boundaries', 'No limits', 'Limits stated vaguely', 'A clear may and may-not list'],
    ['Verification', 'None', 'Manual checks only', 'Named facts and script checks'],
    ['Audit', 'None', 'An audit without a threshold', 'A dated audit, sample size and pause threshold'],
    ['Ownership', 'Unclear', 'An owner without marking', 'Marking and a named owner who has read it']
  ],
  quiz: [
    ['What should an AI assistant not be allowed to do to a decision record?', ['Set its status to accepted.', 'Draft the consequences section from the discussion notes.', 'Summarise the discussion that led to the decision.', 'Suggest options that the team has not yet considered.'], 0, 'Accepting, superseding and closing are decisions, and a person owns them. Drafting, summarising and suggesting are preparation a person can check.'],
    ['What did the study of 806 repositories find after adoption of an AI coding tool?', ['A lasting rise in code added, with warnings and complexity unchanged.', 'No measurable change in code added, warnings or complexity.', 'A fall in warnings and complexity after the first month of use.', 'A short rise in code added, followed by more warnings and complexity that persisted.'], 3, 'The speed-up was brief, and quality measures worsened and persisted in that sample. The other options describe results the study did not report.'],
    ['Why sample-audit AI-drafted records?', ['To discourage authors from relying on the assistant for drafts.', 'To measure the real error rate and decide whether drafting is safe to continue.', 'To reduce the number of records that need human review to zero.', 'To meet a legal duty to audit every AI-assisted document.'], 1, 'A sample audit turns a feeling into a number and sets a stop rule. Discouragement, removing review and a legal duty are not what it is for.']
  ],
  sources: [
    'Schmid, Hey, Armbruster, Corallo, Fuchß, Keim, Liu and Koziolek, Software Architecture Meets LLMs: A Systematic Literature Review, arXiv 2505.16697, May 2025. Read 2026-11-28. Eighteen papers, early evidence.',
    'He and colleagues, Does AI-Assisted Coding Deliver? A Difference-in-Differences Study of Cursor’s Impact on Software Projects, arXiv 2511.04427, MSR 2026. Read 2026-11-29. Open-source projects; quality measured by static analysis proxies.',
    'iSAQB, CPSA-F Foundation curriculum 2027.1 release candidate, chapter on use and risks of AI. isaqb.org. Read 2026-11-28; not final.'
  ]
}
];
