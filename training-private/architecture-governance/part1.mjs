// Level 5, lessons 1-4: Governance that teams accept. Compact format, same as training-private/agentic-architecture/part1.mjs:
// slides are [title, objective, principle, evidence, response, check]; the lab model uses the line formats the health check reads.
// Read on their own pages on 2026-11-28: Harmel-Law, Scaling the Practice of Architecture, Conversationally (martinfowler.com, 15 Dec 2021);
// AWS Prescriptive Guidance, ADR process; MADR (adr.github.io/madr); Nayebi et al., arXiv 1811.12904; Thoughtworks Radar vol. 35 as cited in Level 4.
// Sources marked "not re-read" are cited from the author's knowledge and must be rechecked before a public claim.
// Cases marked "Illustrative" are invented. The running portfolio is Doubles-to-Go: an ordering app, a vendor payouts batch and the order-issue assistant from Level 4.
export default [
{
  n: 1, title: 'Principles and guardrails',
  lead: 'Governance starts with a few statements that a team could break and a way to notice. You will learn to tell principles, rules and guardrails apart, write principles that can fail, and keep the set short enough to be read.',
  slides: [
    ['Principle, rule, guardrail', 'Tell a principle, a rule and a guardrail apart.',
      'A principle says what you value and why, a rule says what is forbidden or required, and a guardrail is built into the way people work so that the safe path is the easy one.',
      'Harmel-Law (Thoughtworks, 2021) asks that principles be specific, measurable, achievable, realistic and testable, and says they are not practices or general software sayings. A template repository that already has approved logging and sign-in set up is a guardrail: teams may leave it, but they must write down why.',
      'For each statement your organisation calls a principle, ask whether a team could break it and whether anyone would notice. If not, it is a slogan.',
      'Is “we favour simple designs” a principle by that test? Why or why not?'],
    ['Write a principle that can fail', 'Write a principle with a reason and a test.',
      'A usable principle has four parts: the statement, the reason, the check that would show it broken, and the person who may grant an exception.',
      'Illustrative example for the Doubles-to-Go portfolio: “Customer data leaves a system only through a documented interface. Reason: keeps privacy review possible. Test: a weekly scan lists outbound connections and fails on any not on the interface list. Exceptions: the platform lead, in writing, for 90 days.” The Level 4 rules checker uses the same structure: statement, reason, named check.',
      'Write each principle in those four parts. If a machine cannot check it, name the role that reviews it.',
      'Which part of the example would you cut if the principle felt too heavy, and what would you lose?'],
    ['Guardrails over gates', 'Choose a guardrail where a gate would slow teams.',
      'Prefer a default that makes the right choice easy over an approval step that makes teams wait.',
      'A gate asks a person to approve every case. A guardrail records the answer once, as a template, a library or an automatic check. Keep gates for rare, costly or hard-to-undo decisions, such as a new class of personal data or a new external provider. Lesson 2 shows how teams can decide inside the guardrails and still get advice.',
      'Mark each principle as a default, an automatic check or a person review, and keep gates for the few that need them.',
      'Which approval in your organisation could be replaced by a template or an automatic check?'],
    ['Few, owned and reviewed', 'Keep the set short and alive.',
      'Five to eight principles for a portfolio is enough. Every one needs an owner and a review date.',
      'Principles go stale as technology, law and the business change. Keep them in version control with a date, review the set once or twice a year, and retire a principle by recording the decision, not by ignoring it. Harmel-Law says overriding a principle should take a clearly argued decision record. Count the exceptions: many exceptions to one principle mean the principle is wrong or the guardrail is missing.',
      'Give each principle an owner and a next review date, and report the number of exceptions at each review.',
      'What would a pile of exceptions to one principle tell you?']
  ],
  guide: [
    'Teams accept governance when it saves them work. A principle that nobody can test is read once and forgotten. A principle with a named check becomes part of the build, and a guardrail becomes part of the template, so teams meet it as help rather than as a meeting. Start with the pain your teams already feel: surprise outages, repeated debates, audit findings. Each good principle answers one of them.',
    'Resist writing principles you hope are true. Write the ones you will notice breaking. If you cannot say how you would find out, either find a check or name a reviewer. Treat the first version as a draft: after a quarter, look at which principles were checked, which were ignored and which caused exceptions, and change the set on that evidence.'
  ],
  case: 'Illustrative case. Doubles-to-Go has three systems and three teams: the ordering app, the vendor payouts batch and the order-issue assistant. Each team had its own habits, and an audit found that the payouts batch sent files to an outside address that nobody had recorded. The platform lead writes five principles. The first says customer and vendor data leaves a system only through a documented interface, with a weekly scan of outbound connections as the test. The scan finds two more undocumented connections in the first week. Both are documented or removed within a month, and the platform lead grants one exception for 90 days with a written reason.',
  lab: {
    title: 'Write five principles with a test for each',
    intro: 'Choose a portfolio of three systems you know, or use Doubles-to-Go. You will describe the portfolio and write five principles that each name how a breach would be noticed.',
    tasks: [
      'Describe your three systems in two lines each: the team, the age and the main external dependency.',
      'Write five principles as lines starting P-1 to P-5, each with a reason, a TEST or REVIEWED_BY, an OWNER and a REVIEW date.',
      'Mark each principle as a default (guardrail), an automatic check or a person review, and say why a gate is not needed.',
      'Write who may grant an exception, for how long, and where exceptions are recorded.'
    ],
    evidence: 'Three system descriptions, five principle lines each with a test or reviewer, owner and review date, the type of each, and the exception rule.',
    model: '**Portfolio.** Ordering app: team Orders, three years old, depends on a payment provider. Payouts batch: team Finance Tech, nine years old, nightly job, one maintainer, sends files to a bank. Order-issue assistant: team Assist, six months old, depends on a hosted language model.\n\n- P-1: Customer and vendor data leaves a system only through a documented interface. Reason: keeps privacy review possible. TEST: weekly scan of outbound connections against the interface list. OWNER: platform lead. REVIEW: 2027-06-01. Type: automatic check.\n- P-2: Every external provider has a named owner and an exit note. Reason: dependencies must be leavable. TEST: a script fails when a provider entry lacks both. OWNER: platform lead. REVIEW: 2027-06-01. Type: automatic check.\n- P-3: A change to a public interface needs a decision record before release. Reason: other teams build on it. REVIEWED_BY: the consuming team lead in pull request review. OWNER: Orders lead. REVIEW: 2027-06-01. Type: person review.\n- P-4: New services start from the approved template with logging and sign-in. Reason: removes repeated setup mistakes. TEST: template version check in the build. OWNER: platform lead. REVIEW: 2027-06-01. Type: default.\n- P-5: No production secret lives in source code. Reason: leaks are expensive to undo. TEST: secret scanner in the build. OWNER: security lead. REVIEW: 2027-06-01. Type: automatic check.\n\n**Exceptions.** The platform lead may grant one for up to 90 days, in writing, in the decision log, with the date it ends.'
  },
  rubric: [
    ['Testability', 'Principles are slogans', 'Some principles name a check', 'Every principle names a test or a reviewer'],
    ['Reasons', 'No reasons', 'Reasons for some', 'A reason for each that names what it protects'],
    ['Ownership', 'No owner or date', 'Owners without review dates', 'Owner and review date on every principle'],
    ['Exceptions', 'Not addressed', 'Who may grant, but no limit', 'Who, how long and where recorded']
  ],
  quiz: [
    ['Which statement is a usable architecture principle rather than a slogan?', ['We build for the future and always put the customer first.', 'Customer data is stored in one approved region unless the data protection lead signs an exception.', 'Our systems are simple, scalable and secure by design.', 'Teams are empowered to make the best technical choices.'], 1, 'A usable principle is specific enough that a breach can be seen and someone would act. The other three cannot be broken in any way anyone could notice.'],
    ['A team proposes an approval step for every change to every service. What is the better design?', ['Keep the gate on every change until the team has shown a clean record for a year.', 'Replace the gate with a written policy that teams confirm they have read.', 'Move the gate to the end of the release so one reviewer sees the finished work.', 'Keep a gate for rare, costly or hard-to-undo decisions and guide or automate the rest.'], 3, 'Gates cost waiting time, so they belong on the few decisions that justify it. A year-long universal gate, a policy nobody checks and a late gate all fail to match the effort to the risk.'],
    ['Teams keep asking for exceptions to the same principle. What is the most useful reading?', ['The principle may be wrong for this context, or the compliant path lacks a guardrail that makes it easy.', 'Teams do not understand the principle and need a refresher briefing on it.', 'The principle is working, because teams ask before they break it.', 'The exception process is too slow and should be made easier to pass.'], 0, 'Frequent exceptions are evidence about the principle or the path. Treating them as ignorance, success or a paperwork problem leaves the cause in place.']
  ],
  sources: [
    'Harmel-Law, Scaling the Practice of Architecture, Conversationally (martinfowler.com, 15 December 2021). martinfowler.com/articles/scaling-architecture-conversationally.html (read 2026-11-28)',
    'Level 4, lesson 7, one rule, one check (Intellica). Same structure applied to a portfolio',
    'Ford, Parsons and Kua, Building Evolutionary Architectures (O’Reilly). On guarding architectural properties with automated checks (not re-read in this edition)'
  ]
},
{
  n: 2, title: 'Decision review without a bottleneck',
  lead: 'A review board that approves every decision becomes the slowest part of delivery. You will learn the advice process, an open forum that advises rather than approves, and how decision records are proposed, accepted and superseded.',
  slides: [
    ['The advice process', 'Describe how teams decide while still taking advice.',
      'Anyone may make an architectural decision, but before deciding they must seek advice from the people affected and from people with expertise, and record what they heard.',
      'Harmel-Law (2021) calls this the advice process. The decision-taker need not follow the advice, but must ask for it, listen and write it down. The aim is a wide range of input, not agreement, and the author recommends seeking out people likely to disagree. Decisions stay with the people closest to the work.',
      'Write down who must be asked for each kind of decision, for example the security lead for data flows and consuming team leads for interface changes.',
      'Who would you have to ask before changing the payouts file format, and who might disagree?'],
    ['A forum that advises', 'Run a forum that speeds decisions instead of approving them.',
      'A regular open meeting where teams bring proposals for advice replaces a board that must approve every one.',
      'In the same article the Architecture Advisory Forum is weekly, about an hour, open to anyone, with a standing agenda: new spikes, proposed decisions, timeboxed revisits of earlier decisions, key measures and cloud spend. Decisions remain with their originators, and attendees may only advise or suggest others to consult. Named risks are a small group dominating, decisions made off the record, and architects drifting back into a shadow architecture.',
      'Keep the forum open, timeboxed and advisory. Measure how long a proposal waits and how many significant decisions have a record.',
      'What would show that your forum had become an approval board in practice?'],
    ['Records: propose, accept, supersede', 'Handle a change of mind as a new record, not an edit.',
      'A decision record is not edited after it is accepted. A change of mind is a new record that supersedes the old one.',
      'The AWS Prescriptive Guidance process has the owner propose a record, the team review it, and the owner set the state to accepted, rejected or needs rework. After acceptance the record is not edited: a change is a new record, and when it is approved the old one is marked superseded and stays in the log as history. The MADR template shows supersession as a status such as “superseded by ADR-0123”. Neither source fixes a link format, so choose one and link both ways.',
      'Give every record a status, a date and a link to the record it replaces or is replaced by. Check the links automatically.',
      'Why is editing an accepted record a worse habit than superseding it?'],
    ['Keep it honest', 'Spot signs that review has gone wrong.',
      'Review fails when decisions go around it, when advice is not recorded, or when the same few voices dominate.',
      'Look for decisions that appear in code but not in the log, records with no advice section, and forums where the same three people speak. Measure two things: time from proposal to decision, and the share of significant decisions with a record. Change the process when a measure moves the wrong way, and say so in the log.',
      'Sample five recent significant changes each quarter and trace each back to a record with advice noted. Report what you find.',
      'If three of five sampled changes had no record, what would you change first?']
  ],
  guide: [
    'A board that approves decisions has to read everything, so it either becomes a queue or approves without reading. The advice process moves the decision to the people who know the code and who will live with the result, and keeps wide input by making the asking compulsory. The forum gives teams a regular place to ask, and the records give everyone a place to look.',
    'Supersession needs care at portfolio scale. When a decision in one system affects others, the new record should link to the records it changes in every affected system. A link check in the build catches a record that says “superseded” with nothing replacing it, two records that both claim to be current, and a replacement that points at nothing.'
  ],
  case: 'Illustrative case. The Doubles-to-Go architecture board met monthly and approved or rejected every proposal. Teams waited an average of 19 days for a decision. The platform lead replaces it with an open weekly forum and the advice process. In the first quarter the average wait falls to 4 days, and 11 of 14 significant decisions have a record with advice named. Three decisions were made without a record. At the quarterly review the team traces them to the same cause: the template for records was in a wiki nobody opened. The template moves into each repository.',
  lab: {
    title: 'Define the review path for a decision',
    intro: 'Use your three systems. You will write how a significant decision is made, advised, recorded and later replaced, without a board approving it.',
    tasks: [
      'List four kinds of significant decision in your portfolio and, for each, who must be asked before it is taken.',
      'Write the agenda and rules of a weekly advisory forum, including who may attend and what it may not do.',
      'Write the lifecycle of a record (statuses and who changes them) and a rule for linking a record to the one it replaces.',
      'Choose two measures of the process and a threshold at which you would change it.'
    ],
    evidence: 'Four decision kinds with advisers, forum rules, a status lifecycle with a link rule, and two measures with thresholds.',
    model: '**Decisions and advice.** New external provider: security lead and finance. Public interface change: every consuming team lead. New class of personal data: privacy officer and security lead. Change to a nightly batch: Finance Tech and the bank liaison.\n\n**Forum.** Weekly, 45 minutes, open to anyone. Agenda: proposals for advice, revisits due, measures, cloud spend. The forum advises only. The proposer decides and records the advice with names and dates.\n\n**Records.** Statuses: proposed, accepted, rejected, superseded. Only the owner changes a status. A new record states “Supersedes ADR-0012” and the old record is changed to “Superseded by ADR-0031”. A build check fails if either half of a link is missing.\n\n**Measures.** Median days from proposal to decision: change the process above 7 days. Share of significant decisions with a record and advice named, from a quarterly sample of five: change the process below 80 percent.'
  },
  rubric: [
    ['Advice', 'Approval by a board', 'Advisers named for some decisions', 'Advisers named per kind of decision, recorded with names and dates'],
    ['Forum', 'A decision-making committee', 'Open meeting with unclear rules', 'Open, timeboxed, advisory, with a standing agenda'],
    ['Supersession', 'Records are edited', 'Statuses without links', 'Statuses and two-way links with an automatic check'],
    ['Measures', 'None', 'Measures without thresholds', 'Two measures each with a threshold for action']
  ],
  quiz: [
    ['In the advice process, what must the decision-taker do with the advice they receive?', ['Follow the advice that most advisers agree on, and record the vote.', 'Pass the decision to a board whenever advisers disagree with each other.', 'Seek it from affected people and experts, consider it, and record what was said and decided.', 'Collect the advice but keep it private to avoid anchoring later decisions.'], 2, 'The decision-taker keeps the decision but must ask, listen and write it down. Voting turns advice into a committee decision, escalating on every disagreement recreates the bottleneck, and secret advice cannot be learned from.'],
    ['An accepted decision record turns out to be wrong. What should you do?', ['Edit the old record to show the new decision, so readers only find the current one.', 'Delete the old record to avoid confusion, since its content is no longer true.', 'Write a new record that supersedes it, and mark the old one superseded with a link.', 'Leave the record as it is and correct the code, because code is the source of truth.'], 2, 'Keeping the old record as history shows why the change was made. Editing or deleting erases that history, and fixing only the code leaves the record misleading.'],
    ['Which measure best shows that a review forum has become a bottleneck?', ['The elapsed days from proposal to decision keep rising.', 'The number of people attending each forum meeting keeps rising.', 'The share of proposals the forum approves unchanged keeps rising.', 'The length of each forum meeting keeps falling.'], 0, 'A rising wait for decisions is the direct sign that review slows delivery. Attendance, approval rate and meeting length can all move for other reasons without anyone waiting longer.']
  ],
  sources: [
    'Harmel-Law, Scaling the Practice of Architecture, Conversationally (martinfowler.com, 15 December 2021). martinfowler.com/articles/scaling-architecture-conversationally.html (read 2026-11-28)',
    'AWS Prescriptive Guidance, Architectural decision records, ADR process. docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html (read 2026-11-28)',
    'MADR, Markdown Any Decision Records, adr.github.io/madr (read 2026-11-28; the page lists example statuses and shows supersession as “superseded by ADR-nnnn”, release 4.0.0 of 2024-09-17)'
  ]
},
{
  n: 3, title: 'Fitness functions: checks that run automatically',
  lead: 'A single team can write checks for its own decisions. A portfolio needs a different choice: which few properties to measure across several systems, at what threshold, and what happens when a number turns red. This lesson is about that choice.',
  slides: [
    ['From team checks to portfolio checks', 'Separate what a team checks from what the portfolio measures.',
      'A team checks its own decisions in its own build. The portfolio measures a few properties across all systems so that someone can see where risk is growing.',
      'You already know how to write one check (Level 3, lesson 15) and how to put checks in a pipeline so coding agents cannot merge breaking changes (Level 4, lesson 10). Do not repeat that here. The new question is which properties deserve a number on a shared page, because every number costs someone effort to produce and read.',
      'List the properties your principles and quality goals say matter most, then keep the few you would act on if they went red.',
      'Which property in your portfolio would you act on within a week if it went red?'],
    ['Choose, set and own', 'Define each portfolio check with a source, a threshold and an owner.',
      'Each portfolio check needs a data source, a threshold with a reason, a named owner and a response time.',
      'The term fitness function comes from evolutionary architecture (Ford, Parsons and Kua). For a portfolio, seven or fewer checks is a practical limit, because each one needs a responder. Illustrative example: “Payouts batch: no failed nightly run goes unresolved for more than 24 hours. Source: job log. Owner: Finance Tech lead. Red means page the owner.”',
      'Write each check as: property, source, threshold, reason for the threshold, owner, response time.',
      'What would you ask about a threshold that nobody can explain?'],
    ['What happens when it is red', 'Decide the response before the number turns red.',
      'A red check with no agreed response is noise. Decide in advance who acts, by when, and how a waiver works.',
      'Write a response rule for each check: who is told, how long they have, and what a waiver needs. A waiver should name a reason, an owner and an end date, and be recorded as a decision. A check waived forever has been deleted without a record, which Level 3 warned about.',
      'Give every check a response rule and review all waivers each month.',
      'How would you stop waivers from piling up?'],
    ['Targets get gamed', 'Guard against measures that people learn to satisfy without improving the system.',
      'When a number becomes a target, people find cheap ways to meet it. Pair each measure with a second one that would reveal gaming.',
      'A rule of thumb often attributed to Goodhart says a measure stops being a good measure once it becomes a target (not re-read in this edition). If teams must keep test coverage above a figure, they may write empty tests. Pair coverage with a measure of escaped faults, and review thresholds when behaviour shifts.',
      'For each check, write how it could be met without improving anything, and add a companion measure that would show it.',
      'How could a team keep the “no dependency cycles” check green while the design gets worse?']
  ],
  guide: [
    'Think of the portfolio page as a small set of instruments, not a dashboard of everything. Each instrument is there because someone will act on it. Start from your principles from lesson 1 and your quality goals, pick the properties that matter across systems (for example, time to fix a failed nightly job, share of services on the approved template, count of undocumented outbound connections), and add a number only when you can name its owner.',
    'Expect the first run to look bad. Old systems will fail checks written for new ones. Set thresholds that start at today’s level and tighten with a date, and keep a baseline so that the trend, not a single red day, drives the conversation. The page is owned by one person, who is also responsible for retiring checks that nobody acts on.'
  ],
  case: 'Illustrative case. The Doubles-to-Go platform lead picks five portfolio checks: unresolved failed nightly runs, services on the approved template, undocumented outbound connections, provider entries without an exit note, and the median age of open high-severity vulnerabilities. The first run shows 3 of 5 red. Rather than paint everything red, the lead sets each threshold at the current value and tightens it by a set amount every quarter. After two quarters, undocumented connections fall from 6 to 1 and the median vulnerability age from 41 to 18 days. The vulnerability age improves, but a companion measure, reopened findings, rises from 2 to 9: a team had been closing findings without fixing them. The lead adds the companion measure to the page.',
  lab: {
    title: 'Write the portfolio checks and their responses',
    intro: 'Use the principles from lesson 1. You will choose up to five portfolio checks and decide in advance what happens when each is red.',
    tasks: [
      'Choose up to five properties to measure across the three systems, each linked to a principle or quality goal.',
      'For each write the source of the data, the starting threshold, the date it tightens and the reason for it.',
      'For each write the owner, the response time and how a waiver works, including its end date.',
      'For each write one way it could be gamed and the companion measure that would show it.'
    ],
    evidence: 'Up to five checks with source, threshold and tightening date, owner, response time, waiver rule and a companion measure.',
    model: '| Check | Source | Threshold now, then | Owner | Response | Companion |\n|---|---|---|---|---|---|\n| Failed nightly runs unresolved | job logs | over 24 h is red, from 2027-03-01 over 12 h | Finance Tech lead | page owner within 1 h | repeat failures per month |\n| Services on approved template | template version in build | at least 60 percent, 80 percent by 2027-09-01 | platform lead | plan within 14 days | exceptions granted |\n| Undocumented outbound connections | weekly scan | 6 today, 0 by 2027-06-01 | security lead | fix or document in 30 days | scan coverage of systems |\n| Provider entries without exit note | provider list | 0 | platform lead | fix in 30 days | exit notes older than 12 months |\n| Median age of open high-severity vulnerabilities | scanner | 41 days now, 14 by 2027-06-01 | each system owner | plan in 7 days | reopened findings |\n\n**Waivers.** A waiver names the reason, the owner and an end date of at most 90 days, and is recorded as a decision. The platform lead reviews all waivers on the first of each month.'
  },
  rubric: [
    ['Selection', 'Many checks, no links', 'A few checks, loosely linked', 'Five or fewer, each tied to a principle or quality goal'],
    ['Thresholds', 'No numbers', 'Numbers without reasons', 'Numbers with reasons and a tightening date'],
    ['Response', 'None', 'An owner but no response time', 'Owner, response time and waiver rule with an end date'],
    ['Gaming', 'Not considered', 'Mentioned in general', 'A specific way to game each check and a companion measure']
  ],
  quiz: [
    ['What is the main question when choosing which portfolio checks to automate?', ['Which checks can the available tools produce with the least setup effort?', 'Which checks do comparable companies publish on their public dashboards?', 'Which checks cover the largest number of services in the portfolio?', 'Which few properties would you act on if the check went red?'], 3, 'Each measure costs effort to build and attention to read, so measure only what someone will act on. Ease, imitation and coverage do not say whether a result would change a decision.'],
    ['Old systems fail a new check on day one. What is a sensible approach?', ['Mark the old systems exempt until they are rebuilt, then apply the check.', 'Start the threshold at today\'s level and tighten it on a set schedule.', 'Delay the check until most systems pass, so the dashboard looks healthy.', 'Apply the final threshold now so teams feel the gap and fix it quickly.'], 1, 'A tightening threshold shows progress and keeps the check meaningful. Permanent exemption, delay and an impossible threshold either hide the problem or train teams to ignore the check.'],
    ['Why pair a measure with a companion measure?', ['To give auditors two numbers to reconcile, which raises their confidence.', 'To average two noisy numbers into one steadier figure for the dashboard.', 'To make sure every team reports the same number of measures.', 'To reveal when a target has been met without improving the system.'], 3, 'People can meet a target cheaply, and a second measure shows when they have. Reconciliation, averaging and uniform counts do nothing to expose gaming.']
  ],
  sources: [
    'Ford, Parsons and Kua, Building Evolutionary Architectures (O’Reilly), chapter 2 on fitness functions. oreilly.com/library/view/building-evolutionary-architectures/9781491986356/ch02.html (not re-read in this edition)',
    'Level 3, lesson 15 and Level 4, lesson 10 (Intellica). Writing one check, and running checks in the pipeline',
    'Goodhart’s law as commonly stated by Strathern (1997): a measure that becomes a target ceases to be a good measure (not re-read in this edition)'
  ]
},
{
  n: 4, title: 'Measuring architectural health',
  lead: 'Health is not one score. You will combine structure measures, delivery measures and the architecture’s own goals into a short report, learn what research can and cannot tell you, and handle the burst of violations that coding agents and first scans produce.',
  slides: [
    ['Health in three families', 'Choose measures from structure, delivery and goals.',
      'Use three families together: structure (cycles, coupling, rule violations), delivery (how fast and safely change reaches users) and the architecture’s own goals (the scenarios from your quality goals).',
      'Structure measures point to causes, delivery measures show effects, and goal measures show whether the system does what it is for. A rising number of dependency cycles with unchanged lead time is a warning to watch. A longer lead time with stable structure points elsewhere. The DORA research programme popularised delivery measures such as lead time and change failure rate (not re-read in this edition).',
      'Pick two or three measures from each family and write what a change in each would make you do.',
      'Which family would show first that the payouts batch is becoming harder to change?'],
    ['What research can tell you', 'Use evidence from a case study with its limits in view.',
      'Published studies show how architectural debt can be found and what it cost in one place. They are methods to copy, not benchmarks to quote.',
      'Nayebi and colleagues (arXiv 1811.12904) followed one company’s refactoring of a Java platform. After a three-month refactoring, the number of flaws such as cycles and unstable interfaces fell, churn per bug fell from about 102 to 34 lines, and average bug-fixing time fell from about 10.7 to 7.3 days, using 106 change requests and about 564 person-hours. The authors state limits: a single case, other changes at the same time, four interviewees and short observation windows, so causation cannot be claimed.',
      'Copy the method: choose a structure measure and a cost measure, record both before and after a change, and keep your own limits next to the result.',
      'Why can you not quote “fixing time fell by a third” as what refactoring achieves?'],
    ['Agent-era drift and the ratchet', 'Handle a flood of violations from a first scan or from coding agents.',
      'A first architecture scan of an older codebase finds many violations. Do not fail the build on all of them. Fail only on new ones, and let the allowed number fall over time.',
      'The Thoughtworks Technology Radar (volume 35, April 2026, Assess ring), as cited in Level 4, describes pairing deterministic tools such as ArchUnit with model-based triage to reduce architecture drift, and notes that coding agents can speed drift up. A ratchet works: record today’s count as a baseline, fail any increase, and lower the allowance when it improves.',
      'Baseline every structure check, fail only on increases, and have a person triage the top violations by risk.',
      'What would happen to your build if you failed it on every old violation?'],
    ['One page, each quarter', 'Report health in a way that leads to a decision.',
      'A health report is one page: five to seven measures, their trend, and the decision you are asking for.',
      'Show each measure with last quarter’s value, this quarter’s value and the threshold. Add a short line for what changed and why. End with the decision requested, such as funding a migration or retiring a principle. A report that asks for no decision will not be read.',
      'Write the page once as a template, fill it quarterly and keep every past page in version control.',
      'What decision would the first page you write ask for?']
  ],
  guide: [
    'Measures are tools for conversations about trade-offs, not grades. A good report lets a manager see that change is getting slower, an architect see which structural problem is the likely cause, and a team see what to fix first. Keep the number of measures small, name the source and the owner of each, and write down what each one would make you do.',
    'Be modest about evidence. The research on architectural debt is growing, but most studies are single cases in particular technologies. Use them to learn which measures to try and how to record before and after, and treat your own data as the evidence for your own decisions. When coding agents change code quickly, measure structure more often, and let the ratchet stop the worst of it while people triage the rest.'
  ],
  case: 'Illustrative case. Doubles-to-Go’s first structure scan of the ordering app finds 212 dependency-rule violations. The platform lead does not fail the build on them. She sets the baseline at 212, fails any increase, and asks the team to triage the ten that touch payment code. Over a quarter the count falls to 171 and a coding agent adds 9 new violations, which the build rejects. The one-page report shows three structure measures, three delivery measures (lead time, change failure rate, time to restore) and two goal measures from the quality scenarios, with the decision requested: two weeks of capacity to break the largest cycle between orders and payments.',
  lab: {
    title: 'Define architectural health measures and a report',
    intro: 'Use the three systems. You will choose measures from the three families, set baselines with a ratchet, and draft the one-page report.',
    tasks: [
      'Choose two measures from each of the three families for one system and say what a change in each would make you do.',
      'Record a baseline value for each (a real value or a labelled estimate) and write the ratchet rule for the structure measures.',
      'Write how you would find the likely cost of a structural problem, copying the before and after method, and the limits of that evidence.',
      'Draft the one-page quarterly report with trend, threshold and the decision requested.'
    ],
    evidence: 'Six measures with actions, baselines and a ratchet rule, a cost method with its limits, and a one-page report draft.',
    model: '**Ordering app.** Structure: dependency-rule violations (baseline 212), dependency cycles between modules (baseline 7). Delivery: lead time from merge to production (baseline 5 days), change failure rate (baseline 14 percent). Goals: confirmation within 2 seconds at the 95th percentile (baseline 1.7 s), orders lost per month (baseline 3).\n\n**Ratchet.** Fail the build on any increase in violations or cycles. Lower the allowance each quarter by the improvement achieved.\n\n**Cost method.** For the largest cycle, record churn per bug and days to fix for files in the cycle for 3 months before and 3 months after the change. Limits: one case, other changes in the period, small sample.\n\n**Report.** Violations 212 to 171 (threshold 150 by 2027-06-01); cycles 7 to 7; lead time 5 to 4 days; change failure 14 to 12 percent; confirmation 1.7 to 1.8 s; lost orders 3 to 1. Decision requested: two weeks of capacity to break the orders-payments cycle.'
  },
  rubric: [
    ['Families', 'One kind of measure', 'Two families', 'Structure, delivery and goals all represented'],
    ['Baseline and ratchet', 'No baseline', 'Baselines without a ratchet', 'Baselines and a rule that fails increases'],
    ['Evidence', 'Claims quoted as general', 'Method named, no limits', 'Method copied with limits stated'],
    ['Report', 'A list of numbers', 'Trends without a decision', 'Trends, thresholds and a decision requested']
  ],
  quiz: [
    ['Why combine structure, delivery and goal measures?', ['Three families give a score that auditors accept more readily than one.', 'Combining measures cancels the noise in each single measure over time.', 'Structure shows causes, delivery shows effects and goals show why it matters.', 'Each team can then pick the family where its own results look best.'], 2, 'Each family answers a different question, so together they show what is wrong and why it matters. The other options are about appearance, noise or choosing flattering numbers.'],
    ['A first scan finds hundreds of violations. What does a ratchet do?', ['Fails the build on all of them until the team has cleared the backlog.', 'Records the baseline and fails the build only on new violations.', 'Hides existing violations from reports so the dashboard stays readable.', 'Relaxes the rule by a fixed amount each quarter until the build passes.'], 1, 'A ratchet stops things getting worse without demanding an impossible clean-up on day one. Failing on everything blocks delivery, hiding violations loses the evidence, and relaxing the rule abandons it.'],
    ['A published case study reports large savings from a refactoring programme. How should you use it?', ['As a method you can copy and measure yourself, within its stated limits.', 'As a benchmark to promise your own sponsors for a similar programme.', 'As proof that refactoring causes savings in systems like yours.', 'As marketing, since one company\'s result says nothing about another\'s.'], 0, 'A single case shows how to measure, not what your result will be. Promising its figure or treating it as proof overreaches; dismissing it wastes a usable method.']
  ],
  sources: [
    'Nayebi, Cai, Kazman, Ruhe, Feng, Carlson and Chew, A longitudinal study of identifying and paying down architectural debt, arXiv 1811.12904 (read 2026-11-28; single case study, limits stated by the authors)',
    'Thoughtworks Technology Radar vol. 35, Architecture drift reduction with LLMs (April 2026, Assess). thoughtworks.com/radar/techniques/architecture-drift-reduction-with-llms (read 2026-11-27, as cited in Level 4 lesson 10)',
    'DORA research programme, delivery measures such as lead time and change failure rate. dora.dev (not re-read in this edition)'
  ]
}
];
