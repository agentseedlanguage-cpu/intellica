// Level 6, Principal Agentic Security and Governance Professional: assurance, crisis leadership, resilience and capstone preparation (course lessons 18 to 21).
// Compact format: slides are [title, objective, principle, evidence, response, check]. Running example: Asterion Group (Doubles-to-Go and ClinicBook). Every case is invented and marked Illustrative.
// Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document. This is training, not legal advice.
import { quiz } from './quiz.mjs';
export default [
{
  n: 18, title: 'Audit, independent assurance and certification scheme design',
  lead: 'Saying a control exists is not the same as showing that it works. This lesson designs tests that tell a written control from one that is in place and from one that operates, samples evidence fairly and words an assurance claim so that it says no more than the tests show.',
  slides: [
    ['Three questions about a control', 'Separate design, implementation and operation.',
      'Ask whether a control is well designed, whether it was put in place and whether it operated over the period, because each answer needs different evidence.',
      'Assurance practice distinguishes the design of a control from its operating effectiveness over a period (general practice; the ISAE 3000 (Revised) standard for assurance engagements is not re-read).',
      'Write the three questions for each control you test.',
      'A policy exists. Which of the three questions does that answer?'],
    ['Test types', 'Choose a test that fits the claim.',
      'Use inquiry, observation, inspection of records and reperformance, and prefer reperformance and inspection for important controls, because asking someone is the weakest evidence.',
      'Audit guidance such as ISO 19011:2018 for management-system audits (not re-read) describes evidence gathering, sampling and audit conclusions.',
      'For each control choose the strongest test that you can afford.',
      'Which test shows that an access review actually removed an account?'],
    ['Sampling fairly', 'Pick samples that can support a conclusion.',
      'Define the population, the period and the selection method, use a random or risk-based selection that the controlled team cannot influence, and record how many items you tested and how many failed.',
      'A sample chosen by the team being audited is likely to be the best-looking items (inference).',
      'Write the population count, the sample size and the method for each test.',
      'The team offers ten good examples. What do you do?'],
    ['Independence', 'Protect the auditor’s objectivity.',
      'Make sure the auditor does not report to the person audited, has not designed or run the control and can report to the board without interference.',
      'The Three Lines Model (not re-read) places internal audit in the third line for this reason.',
      'Write the independence rules and what you do when you cannot meet them.',
      'The security lead audits the controls the security lead built. What do you record?'],
    ['Bounded claims', 'Word the conclusion to match the work.',
      'State what was tested, over what period, by whom, with what sample and what was not tested, and use words such as “in the sample tested” rather than “secure”.',
      'The 2026-12-13 curriculum research requires learners to identify which claims have evidence and which remain assumptions (spec v3, section 11.3; as supplied).',
      'Write three assurance statements, each with scope, period, sample and limits.',
      'Is “the controls are effective” a bounded claim?']
  ],
  guide: [
    'Auditors ask three questions. Is the control designed to do what it is meant to do? Was it put in place? Did it operate throughout the period? A written policy answers none of these by itself. A configuration screenshot may answer the second. A sample of records, reperformed by the auditor, can answer the third. Different questions need different evidence, and a report that blurs them overstates what was shown.',
    'Sampling is where many tests go wrong. If the team offers examples, you will receive the best ones. Define the population, say how many items it holds, choose the sample by a method the team cannot steer and record the result as counts. Ten of ten sounds good; ten of ten from a population of 4,000 chosen by the owner is weak evidence. Twenty-five of 4,000 chosen at random with two failures tells you something real.',
    'Independence and wording complete the picture. If the person who built the control tests it, the finding is weaker, and the report should say so. If the sample was small, the conclusion should be small. “In the 25 items tested between 1 October and 30 November, 23 operated as designed” is a claim that someone can check. “Controls are effective” is not. Intellica’s own certificates and any external credential are a different matter; this lesson is about the evidence behind an organisation’s own assurance claims.'
  ],
  case: 'Illustrative case. Marcus’s team audits the access review for agent service accounts. The policy says every account is reviewed every quarter. The team asks three questions. Design: the review list comes from the identity provider and includes all service principals; fine. Implementation: reviews are scheduled and owners are named; fine. Operation: from 4,200 review items in the quarter they select 40 at random and reperform each. Thirty-four were reviewed by the owner within 30 days, three were reviewed late and three were approved by someone other than the owner. In the same sample, two accounts that should have been removed are still active. The report states: “In the 40 items tested between 1 September and 30 November, 34 operated as designed; we did not test accounts created after 15 November.” The security lead helped design the control; the report notes that the audit team reperformed independently, and an outside reviewer checks the audit’s own work once a year.',
  lab: {
    title: 'Design six control tests and write bounded assurance statements',
    intro: 'Continue your governance file. Use controls from your own matrix or invent plausible ones for Asterion. Use invented results and mark them Illustrative.',
    tasks: [
      'Choose six controls and, for each, write the claim, the test type, the population count, the sample size and the selection method.',
      'For each control say what evidence shows design, what shows implementation and what shows operation over the period.',
      'Run the tests on invented results: record items tested, passed, failed and the main reason for each failure, and compute the failure rate.',
      'Write three bounded assurance statements with scope, period, sample and what you did not test, and state how independence was kept.'
    ],
    evidence: 'Six tests with counts and methods, design, implementation and operation evidence, invented results with failure rates, and three bounded statements.',
    model: '**Tests (sample).** 1) Quarterly review of agent service accounts: reperformance; population 4,200; sample 40 at random with a seed recorded. 2) Approval gate for refunds above 50 units: inspection of records and reperformance; population 1,800 approvals; sample 30 chosen by a random draw plus the 10 with the shortest review time. 3) Regression run before model change: inspection; population 6 changes; test all 6. 4) Deletion of expired traces: reperformance; population 90 daily jobs; sample 15. 5) Supplier intake gate: inspection; population 22 dependencies; sample 12. 6) Emergency stop: observation of a live test; population 1; test 1 at an unannounced time.\n\n**Three kinds of evidence (control 1).** Design: the review list is generated from the identity provider and covers all service principals. Implementation: owners are named and tasks are scheduled. Operation: completed reviews, with dates and removals, over 1 September to 30 November.\n\n**Results (Illustrative).** 1) 40 tested, 34 passed, 6 failed (3 late, 3 wrong approver): 15 percent. 2) 40 tested, 36 passed, 4 failed (no reason recorded): 10 percent. 3) 6 tested, 5 passed, 1 failed (suite not run): 17 percent. 4) 15 tested, 15 passed: 0 percent. 5) 12 tested, 9 passed, 3 failed (no permission review): 25 percent. 6) 1 tested, 1 passed in 4 minutes.\n\n**Statements.** “In the 40 service-account review items tested between 1 September and 30 November, 34 operated as designed; accounts created after 15 November were not tested.” “In the sample of 40 refund approvals tested for the same period, 36 had a recorded reason; the sample was drawn by the audit team.” “The emergency stop worked in one unannounced test on 5 December; one test cannot show reliability.” Independence: the audit team did not design the controls; an outside reviewer checks the audit team’s own area annually.'
  },
  rubric: [
    ['Test design', 'Ask the control owner', 'Tests without counts', 'Six tests with claim, type, population, sample and method'],
    ['Three kinds', 'Policy exists', 'Design shown only', 'Design, implementation and operation evidence for each'],
    ['Results', 'All controls pass', 'Results without failure reasons', 'Counts, failure rates and reasons for each test'],
    ['Claims', 'Controls are effective', 'Scope but no limits', 'Three statements with scope, period, sample and limits, and independence noted']
  ],
  quiz: quiz(18, [
    ['A written policy says access is reviewed every quarter. What does this show about the control?',
      'Only that it is designed; implementation and operation need their own evidence.',
      ['That the control operated throughout the whole quarter exactly as it was written down.', 'That the control has been independently tested and passed.', 'That the control is the strongest available option.'],
      'A policy states intent. Whether the review was put in place and whether it happened over the period are separate questions.'],
    ['Which test gives the strongest evidence that an access review removes accounts?',
      'Reperforming the review on a random sample and checking the accounts.',
      ['Asking the owner whether accounts are removed after each review.', 'Reading the policy that describes the removal step.', 'Counting the number of reviews that were scheduled in the calendar.'],
      'Reperformance and inspection show what happened. Inquiry and reading a policy are the weakest forms of evidence.'],
    ['The team offers ten examples of the control working. What should the auditor do?',
      'Select a sample independently from the full population.',
      ['Accept the ten as representative since the team knows the control best.', 'Test the ten and report the result as the overall rate.', 'Ask for twenty examples to make the sample larger.'],
      'A sample chosen by the team is likely to be the best items. A selection method outside their control is needed.'],
    ['Which statement is a bounded assurance claim?',
      'In the 40 items tested between 1 September and 30 November, 34 operated as designed.',
      ['The organisation’s controls over agents are effective and secure.', 'No material weaknesses were found anywhere in the environment.', 'The audit confirms that the whole system complies with all applicable rules and laws.'],
      'A bounded claim states the sample, the period and the result, and leaves the reader able to check what was and was not tested.'],
    ['The security lead designed a control and is asked to test it. What is the best handling?',
      'Have someone independent test it, or record the loss of independence and add an outside check.',
      ['Let the lead test it, since nobody understands it better.', 'Skip the test altogether, because a tester who designed a control is always biased in its favour.', 'Ask the control’s vendor to certify that it works.'],
      'Independence protects the conclusion. When it cannot be had, the weakness is stated and compensated for.']
  ]),
  sources: ['ISO 19011:2018, Guidelines for auditing management systems (not re-read).', 'IAASB, ISAE 3000 (Revised), Assurance Engagements Other than Audits or Reviews of Historical Financial Information (not re-read).', 'Intellica cyber academy upgrade specification v3, section 11.4, lab L6-R4 (13 December 2026, as supplied; not re-read). All results in this lesson are Illustrative.']
},
{
  n: 19, title: 'Crisis leadership and enterprise incident governance',
  lead: 'In a serious incident the technical problem is only part of the job. This lesson sets the roles, the rhythm and the decision log for a crisis, shows how to decide with uncertain facts, and lists the notification clocks that start while the investigation is still going on.',
  slides: [
    ['Roles before the crisis', 'Name who does what.',
      'Fix the roles in advance: a commander who decides, a technical lead who investigates, a scribe who records, legal and communications leads, and an executive sponsor who clears resources.',
      'Incident handling guidance such as NIST SP 800-61 Rev. 3 (2025, not re-read) places preparation and roles before detection and response.',
      'Write the roles with a deputy for each and the contact path at 03:00.',
      'Who decides when the technical lead and the lawyer disagree?'],
    ['A rhythm', 'Run the crisis on a clock.',
      'Hold short briefings at fixed intervals, with the same four items each time: what we know, what we do not, what we decided and what we need, so that the pace is steady and the record is clean.',
      'People under pressure forget to share what they do not know; a fixed format makes the gap visible (inference).',
      'Set the interval, the format and who attends.',
      'What goes in the “do not know” column at hour two?'],
    ['Decide under uncertainty', 'Act without full facts.',
      'Record each decision with the facts relied on, their confidence, the options considered, the deadline by which more facts would arrive and the person who decided.',
      'Waiting for certainty can cost more than a reversible action taken early (inference); an irreversible action deserves more evidence.',
      'Write the decision-log fields and mark each option as reversible or not.',
      'Is shutting down the booking service reversible?'],
    ['Notification clocks', 'Know the deadlines that start early.',
      'List the duties that may apply, such as data protection notices, sector reports and market disclosures, with who judges whether each is triggered and when its clock starts.',
      'Examples to confirm with counsel: under the EU GDPR notice to the authority is due within 72 hours of becoming aware of a personal data breach; NIS2 asks for an early warning within 24 hours and a notification within 72 hours; the US SEC rule asks for a disclosure within four business days of a materiality decision (all not re-read; not legal advice).',
      'Write a clock table and give counsel the facts early.',
      'When does the 72-hour clock start?'],
    ['One voice', 'Control what is said outside.',
      'Give one person the authority to speak, prepare holding statements in advance, say only what is known and avoid naming a cause before it is confirmed.',
      'Early statements that later prove wrong damage trust and may carry legal weight (inference).',
      'Draft a holding statement with placeholders and who approves it.',
      'A reporter calls the receptionist. What is the rule?']
  ],
  guide: [
    'A crisis is a decision-making problem under time pressure. The technical team will be absorbed by logs and hosts. Someone has to keep the wider picture: what has the business lost, who must be told, what does the law require, what can we say and what do we need next. That person is the commander. The job is easier with written roles, a rhythm for briefings and a record of decisions, all set up before the incident.',
    'Uncertainty is normal. At hour two you will not know how the attacker got in, how far they went or what they took. Say so. Record what you believe, how sure you are, what would change your mind and by when you expect to know. Prefer reversible actions when evidence is weak and be ready to justify irreversible ones. The decision log is the evidence of the quality of your reasoning when people review it later.',
    'Legal clocks may start before you understand the incident. Some start when the organisation becomes aware, some after a materiality decision, some when a service is affected. Counsel decides which apply. Your part is to make the facts available quickly and to keep the clock table in the playbook. This lesson is not legal advice and the rules differ by country and sector.'
  ],
  case: 'Illustrative case. At 02:10 on a Sunday, an alert shows that the refund agent’s identity is being used from an unknown address and that 3,100 customer order summaries were read in 20 minutes. Priya takes the commander role. Hour 1: known, the identity is misused; unknown, how the key leaked and whether other agents are affected. Decision 1: revoke the key (reversible, taken at 02:25). Hour 2: the summaries include names and phone numbers. Leah starts the notification clock table: facts shared at 03:40, a judgement that local rules may apply and that the supplier’s contract requires notice within 24 hours. Decision 2: suspend the refund agent for customers (reversible, business cost of an estimated 3,000 dollars an hour at peak; approved by the executive sponsor). By hour 6 the team knows the key leaked through a skill with a hidden call. The holding statement says that an incident has been contained, no payment data was involved, and an investigation is under way; it does not name the cause. The log records 9 decisions, each with confidence and an owner.',
  lab: {
    title: 'Run a board-level incident wargame and keep the decision log',
    intro: 'Continue your governance file. Work through the injects below on paper. Use invented facts; do not copy real incidents or real notification texts.',
    tasks: [
      'Write the crisis roles with deputies, the briefing rhythm (interval and format) and the 03:00 contact path.',
      'For six injects over the first 8 hours (key misuse, data read, supplier notice, press enquiry, a second agent affected, a recovery option), write a decision-log row each: facts relied on, confidence in percent, options, reversible or not, decision, owner and deadline.',
      'Write the notification clock table with each duty, who judges it, when the clock starts and the hour at which it falls due in your scenario.',
      'Write the holding statement and say who approves it, then list three things it must not say.'
    ],
    evidence: 'Roles and rhythm, six decision-log rows with confidence and reversibility, a clock table with due hours, and a holding statement with three exclusions.',
    model: '**Roles.** Commander: Priya (deputy: platform lead). Technical lead: platform lead (deputy: senior engineer). Scribe: risk analyst. Legal: Leah (deputy: external counsel). Communications: head of marketing. Executive sponsor: group chief executive. Contact path at 03:00: on-call phone to commander, who calls the sponsor within 30 minutes. **Rhythm.** Every 45 minutes for the first 6 hours, 10 minutes each: known, not known, decided, needed.\n\n**Decision log (sample).** 1) 02:25 key misuse: facts, alert and address; confidence 90; options revoke or watch; reversible; revoke; Priya; done by 02:30. 2) 03:10 data read: 3,100 summaries; confidence 80; options suspend agent or limit; reversible; suspend for customers; sponsor; by 03:30. 3) 04:00 supplier notice: terms say 24 hours; confidence 100; send notice; Dana; by 06:00. 4) 05:30 press enquiry: no facts shared; holding statement; Leah approves; by 06:00. 5) 06:15 second agent: promotions agent holds the same skill; confidence 60; options quarantine now or wait for confirmation; reversible; quarantine; platform lead; by 06:30. 6) 07:30 recovery: restore from a known-good build; confidence 70; options restore at 09:00 or wait for forensic copy; irreversible if the copy is not taken first; take the copy first; Priya; 08:30.\n\n**Clocks (Illustrative, for counsel to confirm).** Data protection notice: starts at 03:40 when awareness is judged; due at hour 72, 03:40 on Wednesday; judged by Leah. Supplier contract notice: starts 02:10; due in 24 hours. Sector or market disclosure: judged by counsel and the chief risk officer; not triggered unless a materiality decision is made.\n\n**Holding statement.** “We detected unusual activity affecting one of our ordering systems early on Sunday. We acted at once to contain it. We are investigating with specialists and will update customers as facts are confirmed.” Approved by Leah and the chief executive. It must not name a cause, state numbers of people affected or say that no data was taken.'
  },
  rubric: [
    ['Roles', 'The security team', 'Roles without deputies', 'Roles, deputies, rhythm and the 03:00 path'],
    ['Decision log', 'Notes in a chat', 'Decisions without confidence', 'Six rows with facts, confidence, reversibility, owner and deadline'],
    ['Clocks', 'We will check', 'Duties listed without clocks', 'Each duty with judge, start and due hour in the scenario'],
    ['Communication', 'Say as little as possible', 'Statement without approver', 'Approved holding statement with three exclusions']
  ],
  quiz: quiz(19, [
    ['Why fix crisis roles before an incident?',
      'During an incident people are busy and unsure, and written roles remove delay and argument.',
      ['It reduces the number of people the company needs to employ.', 'It allows the technical team to avoid reporting to management.', 'Regulators issue fines if a role chart does not exist.'],
      'Pressure makes roles hard to settle. Naming them and their deputies in advance saves time and avoids gaps.'],
    ['What should each decision-log entry record?',
      'The facts relied on, their confidence, the options, whether the action is reversible and who decided.',
      ['Only the final decision and the time at which it was announced.', 'A summary of what the technical team believes happened.', 'The cost of each action, in order of the size of the spend.'],
      'The log shows the quality of reasoning. It needs the facts, the uncertainty, the choices and the owner.'],
    ['Evidence is weak and an action is irreversible. What is the sensible stance?',
      'Prefer reversible steps first and require stronger evidence for the irreversible one.',
      ['Act at once to show that the team is in control.', 'Wait until every fact has been confirmed by the investigators before doing anything at all.', 'Delegate the choice to the supplier’s support team.'],
      'Reversible actions allow progress with little regret. Irreversible ones, such as wiping a system before a forensic copy, deserve more evidence.'],
    ['A holding statement should say which of the following?',
      'What was detected and done, and that the investigation is continuing, without naming an unconfirmed cause.',
      ['The attacker’s identity and how they gained access to the system.', 'That no data of any kind was taken, to reassure customers.', 'The exact number of people affected, as soon as the first count is available.'],
      'Early claims that prove wrong damage trust. State what is known and avoid causes, counts and denials that are not yet confirmed.'],
    ['Who decides whether a legal notification clock has started?',
      'Counsel, using the facts that the incident team supplies quickly.',
      ['The technical lead, because the technical facts decide the question.', 'The supplier, because it knows how the breach occurred.', 'The commander alone, on the basis of the media coverage.'],
      'Whether a duty applies and when its clock starts are legal judgements. The team’s job is to deliver the facts early.']
  ]),
  sources: ['NIST SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management, 2025 (not re-read).', 'Regulation (EU) 2016/679 Article 33; Directive (EU) 2022/2555 (NIS2) Article 23; US SEC cybersecurity disclosure rules of 2023 (all not re-read; not legal advice, confirm with counsel).', 'Intellica cyber academy upgrade specification v3, section 11.4, lab L6-R5 (13 December 2026, as supplied; not re-read). All figures in this lesson are Illustrative.']
},
{
  n: 20, title: 'Strategic resilience, scenario planning and stress testing',
  lead: 'Resilience is what is left when a dependency fails. This lesson maps what the organisation relies on, finds the single points of failure, stress-tests recovery against stated targets and validates that restoring from a known-good state works in the order the business needs.',
  slides: [
    ['Map the dependencies', 'Find what everything else relies on.',
      'List the services, identities, suppliers, regions and people that critical processes depend on, and draw which depends on which, so that a single failure can be traced to its effects.',
      'Identity providers, model providers, cloud regions and backup systems are shared by many functions at once (inference), which makes them systemic.',
      'Draw a dependency map for three critical processes.',
      'If the identity provider fails, what stops?'],
    ['Targets', 'Set recovery targets in numbers.',
      'Set for each critical process how long it can be down and how much data it can lose, and write those as recovery time and recovery point targets with an owner.',
      'Targets come from the appetite statement and from what the business can tolerate, not from what the technology happens to deliver (inference).',
      'Write a table of process, recovery time, recovery point and owner.',
      'How much booking data can ClinicBook lose?'],
    ['Stress scenarios', 'Test the plan against hard cases.',
      'Choose scenarios such as a provider outage of 24 hours, loss of the identity provider, a poisoned backup, a compromised signing key and a ransomware event, and walk each against the targets.',
      'The 2026-12-13 curriculum research highlights ransomware and data-theft extortion and the need for immutable backups and restoration validation (spec v3, section 4.2; as supplied).',
      'Write five scenarios with the first failure, the dependencies hit and the expected downtime.',
      'Which scenario breaks every target at once?'],
    ['Restore from known-good', 'Prove that backups work and are clean.',
      'Restore to an isolated environment from a copy made before the compromise, check integrity, and rebuild identity and secrets before reconnecting.',
      'Restoring an infected state restores the attacker (inference); a backup that has never been restored has not been tested.',
      'Run one restore and record the time, the checks and the result.',
      'How do you know the backup predates the intrusion?'],
    ['Sequence and fallback', 'Bring things back in the right order.',
      'Write the recovery order by dependency, starting with identity and logging, and keep a degraded mode, such as manual ordering, that the business can run while systems return.',
      'Recovery that restores applications before identity or monitoring cannot be controlled (inference).',
      'Write the order and the degraded mode for each process with a time limit.',
      'What does Doubles-to-Go do for orders while the platform is down?']
  ],
  guide: [
    'Resilience planning begins with an honest map. Many organisations believe their critical process depends on one system and find it depends on twelve: the identity provider, a payments gateway, a model API, a cloud region, a certificate authority, a backup service and a few people. A stress test is a way to find out, with a plan, before an incident does it for you.',
    'Targets give the exercise its meaning. If ordering may be down for 4 hours and the restore takes 9, there is a gap that needs money, redesign or a tolerance decision. If bookings can lose 15 minutes of data and backups run hourly, there is another. Write the targets down, measure the real figures in tests and show the difference to the board. The appetite statement from an earlier lesson is the source of the targets.',
    'Recovery order matters as much as recovery time. Restoring an application before identity and logging means nobody can control it or see what it does. Restoring from a backup made after the attacker arrived brings them back. A good plan names the known-good point, the checks, the order and the degraded mode that keeps the business serving customers while systems come back. Test each piece at least once, and time it.'
  ],
  case: 'Illustrative case. Priya maps three processes: ordering at Doubles-to-Go, booking at ClinicBook and refunds. She finds that all three depend on one identity provider and one cloud region, and that backups are in the same region. Targets: ordering 4 hours and 15 minutes of data loss, booking 8 hours and 15 minutes, refunds 24 hours and 1 hour. Five stress scenarios give these results: a 24-hour provider outage breaks the refund target but not ordering because there is a manual process; loss of the identity provider breaks all three for an estimated 6 hours; a poisoned backup is found when the restore test of the booking system shows the last 3 days of backups contain the malicious skill. The test restore of ordering takes 5 hours against a target of 4. The board funds a second-region backup and a fallback identity path, and the next test shows ordering restored in 3 hours 20 minutes.',
  lab: {
    title: 'Stress-test the Asterion recovery plan against stated targets',
    intro: 'Continue your governance file. All numbers are assumptions you set; mark them so. Do not use real outage records or real provider names.',
    tasks: [
      'Draw or list the dependencies of three critical processes and mark every single point of failure.',
      'Write recovery time and recovery point targets for each process, with an owner and the source in the appetite statement.',
      'Write five stress scenarios; for each give the first failure, the targets it breaks, the expected downtime in hours and the fix you propose.',
      'Write one restore test: the known-good point, the integrity checks, the order of recovery, the time taken in hours against the target and the degraded mode.'
    ],
    evidence: 'A dependency list with single points of failure, a targets table with numbers, five scenarios with downtime hours, and a timed restore test with a degraded mode.',
    model: '**Dependencies.** Ordering: identity provider, cloud region A, payments gateway, model API, backup service. Booking: identity provider, region A, message gateway, backup service. Refunds: identity provider, ledger, model API. Single points of failure: identity provider (all three), region A (ordering and booking), the backup service in region A.\n\n**Targets.** Ordering: 4 hours, 15 minutes; owner head of Doubles-to-Go. Booking: 8 hours, 15 minutes; owner head of ClinicBook. Refunds: 24 hours, 1 hour; owner head of Doubles-to-Go. Source: appetite limit of 4 hours of ordering downtime a month.\n\n**Scenarios.** 1) Provider outage of 24 hours: model API down; refunds break the 24-hour target at the limit; ordering continues with a manual process; downtime 24 hours; fix a second model route. 2) Identity provider loss: all three break; downtime 6 hours; fix a fallback identity path and break-glass accounts. 3) Poisoned backup: restore brings back the malicious skill; booking downtime 11 hours against 8; fix immutable backups and earlier restore points. 4) Compromised signing key: releases blocked and trust lost; downtime 10 hours; fix rotate and rebuild pipeline. 5) Ransomware in region A: ordering 7 hours, booking 12 hours; fix second region and tested restore.\n\n**Restore test.** Known-good point: backup of 28 November, before the first alert on 1 December. Checks: hash comparison of the build against the registry and a scan of the restored volumes. Order: identity and logging first, then the database, then the application, then the agents, with secrets rotated before reconnection. Time: 5 hours against 4 (1 hour over). Degraded mode: orders taken by phone and recorded on paper for up to 6 hours.'
  },
  rubric: [
    ['Dependencies', 'Application list', 'Dependencies without single points', 'Three processes with shared failure points marked'],
    ['Targets', 'As fast as possible', 'Targets without owners', 'Recovery time and point in numbers with owners and sources'],
    ['Scenarios', 'Generic outage', 'Scenarios without downtime', 'Five scenarios with failure, broken targets, hours and fixes'],
    ['Restore', 'Backups run daily', 'Restore without time', 'Known-good point, checks, order, time against target and degraded mode']
  ],
  quiz: quiz(20, [
    ['Why map dependencies before stress testing?',
      'A failure in one shared component can break several processes, and the map shows which.',
      ['The map is required before any backup system can be purchased.', 'It shows which supplier has the lowest price for each component.', 'It lets the team list every employee’s tasks for the year.'],
      'Systemic failures come from shared dependencies such as identity, region or backup service. The map makes them visible.'],
    ['Where should recovery targets come from?',
      'From what the business can tolerate, set in the appetite statement and owned by the process owner.',
      ['From what the vendor’s backup product happens to deliver by default.', 'From the average of the targets published by other companies.', 'From the amount of money left in the security budget.'],
      'Targets express tolerance. The technology is then shown to meet them or not.'],
    ['A restore test of a system takes 5 hours against a 4-hour target. What does this show?',
      'A gap of 1 hour that needs a fix, a redesign or a formal tolerance decision.',
      ['That the target should be raised until the test passes.', 'That the test was unnecessary in the end, since the system did restore without trouble.', 'That the business will accept any restore time under a day.'],
      'The test measured a real figure against a target. Changing the target to fit is a decision with an owner, not a quiet adjustment.'],
    ['Why must a restored backup be checked before reconnecting it?',
      'It may have been taken after the intrusion and so carry the attacker’s changes.',
      ['Backups are always encrypted, which makes them unreadable to the people who need them.', 'Checking the backup is the only way to measure its size.', 'Reconnection requires the approval of the backup vendor.'],
      'Restoring an infected state restores the attacker. Pick a point before the compromise and verify integrity and secrets first.'],
    ['What is a degraded mode?',
      'A prepared way to keep serving customers manually or partially while systems are restored.',
      ['A setting that lowers the quality of the model’s answers to save cost on each request the system sends.', 'A state in which an agent refuses every request until it is retrained.', 'A report on how much the service was degraded by the outage.'],
      'A degraded mode is a fallback, such as taking orders by phone, that the business can run for a limited time during recovery.']
  ]),
  sources: ['NIST SP 800-34 Rev. 1, Contingency Planning Guide for Federal Information Systems (not re-read).', 'ISO 22301:2019, Business continuity management systems (not re-read).', 'Intellica cyber academy upgrade specification v3, section 4.2 and section 11.4, lab L6-R7 (13 December 2026, as supplied; not re-read). All figures in this lesson are Illustrative.']
},
{
  n: 21, title: 'Master capstone preparation: evidence synthesis and the oral defence',
  lead: 'The capstone asks you to defend a programme, not recite it. This lesson turns your governance file into a claim-and-evidence map, finds the weakest claims before an examiner does and prepares a timed oral defence from your own material.',
  slides: [
    ['Claims and evidence', 'Turn the file into claims you can defend.',
      'List the claims your programme makes, such as “every agent has an owner”, and tie each to the evidence, the date, the test and your confidence, so that nothing in the defence rests on assertion.',
      'A written claim is not proof; assurance needs observable evidence, negative tests and a retest (spec v3, section 2; as supplied).',
      'Write at least ten claims and the evidence for each.',
      'Which of your claims has no evidence yet?'],
    ['Find the weak points first', 'Attack your own file.',
      'Rank claims by importance and by weakness of evidence, and for the weakest important ones either gather evidence, narrow the claim or state the gap plainly.',
      'Examiners and auditors go to the thinnest evidence first (inference).',
      'Score each claim 1 to 5 for importance and for evidence strength, and list those with importance 4 or more and strength 2 or less.',
      'What do you do with a key claim that you cannot support?'],
    ['The questions you will get', 'Generate hard questions from your own material.',
      'Write the questions that your own evidence invites: why this limit, what would change your mind, what did you not test, who accepted this risk, and what happens if the supplier fails.',
      'The curriculum specification calls for oral-defence questions drawn from the learner’s own evidence and not from a generic bank (spec v3, section 11.5; as supplied).',
      'Write ten questions on your own file with a three-sentence answer for each.',
      'What is the hardest question about your appetite limits?'],
    ['Structure the defence', 'Plan a talk that fits the time.',
      'Open with the decision you ask the audience to accept, show the three strongest pieces of evidence, name the three largest residual risks and leave most of the time for questions.',
      'People remember a few clear points; a defence that tries to cover everything covers nothing (inference).',
      'Time each part, aiming for 10 minutes of presentation and 20 of questions in a 30-minute slot.',
      'What do you cut if you are at 14 minutes?'],
    ['Answer honestly', 'Handle what you do not know.',
      'Answer the question you were asked, say when you do not know, say what you would do to find out and avoid defending a weak point with confidence you do not have.',
      'Overstated answers are easy to catch and cost credibility on everything else (inference).',
      'Practise three ways of saying “I did not test that, and this is how I would”.',
      'What do you say when asked about a gap you already listed?']
  ],
  guide: [
    'The capstone of this academy is a defence of work, not a test of memory. You have built a governance file across twenty sections: an inventory, an operating model, an appetite statement, a crosswalk, supplier decisions, a registry, change rules, a board page, role designs, audit tests, a crisis log and a stress test. The last step is to read it as an outsider would. What does it claim? How do you know? What would a hard reader attack first?',
    'A claim-and-evidence map does most of the work. List the statements your programme makes about itself. Next to each, write where the evidence is, how recent it is, how it was tested and how sure you are. Then look at the weak ones. Some can be strengthened this week by running the test. Some should be narrowed: “every agent has an owner” may become “every agent in the inventory of 1 December has an owner; discovery sources may find more”. Some should be listed as gaps. A gap you named is a strength in an oral defence; a gap an examiner finds is not.',
    'Practise out loud. Ask a colleague, or record yourself, answering the ten hardest questions about your file in three sentences each. Time a ten-minute opening. Rehearse the sentence you will use when you do not know an answer. The aim is calm, honest and specific: the examiner should hear someone who understands where the programme is strong, where it is thin and what they would do next.'
  ],
  case: 'Illustrative case. Before her own capstone, Priya builds a map of 14 claims. Eight have strong evidence, four medium and two weak. The two weak claims are important: “supplier changes are always tested before release”, supported by only one change in the log, and “approvals are real oversight”, supported by a sample of 12 reviews. She runs the regression suite on two further supplier changes and takes a sample of 40 approvals. The first claim becomes “three of three supplier changes since October were tested before release”. The second changes: 36 of 40 approvals had a recorded reason, and she lists approval fatigue as a residual risk with the new limit as the treatment. In her practice defence she is asked “what would change your mind about the 4-hour ordering limit?”, and answers in three sentences that cite the restore test and the board decision. She spends 9 minutes presenting and 21 on questions.',
  lab: {
    title: 'Build the claim-and-evidence map and rehearse the defence',
    intro: 'Continue your governance file. Work from the sections you have already written. This lab prepares the capstone in the next lesson; it is not an examination.',
    tasks: [
      'Write at least ten claims about your programme, each with the evidence location, its date, the test that supports it, a confidence level of high, medium or low and the section of your file where it appears.',
      'Score each claim 1 to 5 for importance and for evidence strength; list those with importance 4 or more and strength 2 or less and say what you will do about each: strengthen, narrow or list as a gap.',
      'Write the ten hardest questions an examiner could ask about your own file, and a three-sentence answer to each.',
      'Plan a 30-minute defence with timings, the three strongest evidence items, the three largest residual risks and the sentence you will use when you do not know.'
    ],
    evidence: 'A claims table with ten rows and scores, a list of weak important claims with actions, ten questions with answers, and a timed defence plan.',
    model: '**Claims (sample).** 1) Every agent in the inventory has an owner; inventory export of 1 December; test: owner field not empty, 14 of 14; confidence high; section 5. 2) Risk appetite limits are in force; signed 10 November; confidence high; section 6. 3) Control crosswalk is version-pinned and tested; crosswalk of 13 December; 4 covered of 10 sampled rows; confidence medium; section 7. 4) Supplier changes are tested before release; 3 of 3 changes since October; confidence medium; section 15. 5) Approvals are real oversight; 36 of 40 sampled approvals had a recorded reason; confidence medium; section 17. 6) Recovery meets targets; ordering restored in 3 hours 20 minutes against 4; booking not yet retested; confidence medium; section 20. Others follow the same form for privacy, supply chain, board reporting and crisis.\n\n**Scores.** Claim 5: importance 5, strength 3. Claim 6 booking: importance 5, strength 2; action: retest booking restore by 31 January and until then narrow the claim to ordering. Claim 3: importance 4, strength 2; action: test the remaining 6 rows and list the untested ones as gaps.\n\n**Questions (sample).** Why 4 hours for ordering? (It comes from the appetite statement; the restore test shows 3 hours 20 minutes; I would revisit if the test exceeded 4 in two consecutive runs.) What would change your mind about approvals? (A sample with more than 10 percent of approvals lacking a reason in two months.) What did you not test? (The provider’s API; accepted by the head of Doubles-to-Go until the renewal.) Seven more follow the same form.\n\n**Defence plan.** 2 minutes: the decision requested; 5 minutes: three strongest items (inventory, restore test, approval sample); 3 minutes: three residual risks (API assurance gap, approval fatigue, booking restore untested); 20 minutes: questions. If at 14 minutes, cut the crosswalk detail. Sentence: “I did not test that; this is how I would, and I have listed it as a gap.”'
  },
  rubric: [
    ['Claims', 'Statements of intent', 'Claims without evidence dates', 'Ten claims with location, date, test and confidence'],
    ['Weak points', 'None found', 'Weak points listed', 'Weak important claims scored and given an action'],
    ['Questions', 'Generic questions', 'Questions without answers', 'Ten questions on your own file with three-sentence answers'],
    ['Defence plan', 'Slides for everything', 'Plan without timings', 'Timed plan, three strengths, three residual risks and a ready sentence']
  ],
  quiz: quiz(21, [
    ['What is a claim-and-evidence map for?',
      'To show what each statement about the programme rests on, and how strong that support is.',
      ['To list all the people who contributed to the programme.', 'To summarise the course content for the examiner.', 'To replace the need for an oral defence altogether.'],
      'The map ties each statement to evidence and confidence, so that weak points are found by you before they are found by an examiner.'],
    ['Which claims should you work on first?',
      'The ones that are very important and weakly supported.',
      ['The ones that are easiest to support, to make the file look good.', 'The ones that appear first in the file, in order.', 'The ones that the examiner has not asked about before.'],
      'Examiners go to thin evidence on important points. Strengthen, narrow or list as a gap those first.'],
    ['What is the best way to handle a claim you cannot support before the defence?',
      'Narrow it to what you can show or state it plainly as a gap with a plan.',
      ['Keep it as it is and hope the examiner does not ask.', 'Remove it from the file and avoid mentioning it.', 'Support it with a vendor brochure that makes the same claim about the system.'],
      'A narrowed claim or a named gap is honest and defensible. An unsupported claim is easy to catch.'],
    ['In a 30-minute defence, how should the time be split?',
      'A short presentation of about 10 minutes and most of the time for questions.',
      ['A 30-minute presentation covering everything, with no time for questions.', 'A one-minute introduction and 29 minutes of silence.', 'Two-thirds of the time on the title slide and the agenda.'],
      'The aim is to show understanding under challenge. A short opening and long questions give examiners what they need.'],
    ['You are asked about a gap that you listed in your file. What is a strong answer?',
      'Confirm it, give the reason, the risk it carries and what you would do and by when.',
      ['Say that you hope that nobody will notice it in practice.', 'Say that it is the supplier’s responsibility and not yours.', 'Change the subject to one of your strengths.'],
      'A gap you named shows that you know the edges of your work. Explaining its risk and your plan is what examiners look for.']
  ]),
  sources: ['Intellica cyber academy upgrade specification v3, section 2 (design rules), section 11.4, lab L6-R8 and section 11.5 on the oral-defence question bank (13 December 2026, as supplied; not re-read). All figures in this lesson are Illustrative.', 'ISO 19011:2018, Guidelines for auditing management systems, on evidence and conclusions (not re-read).']
}
];
