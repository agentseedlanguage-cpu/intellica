// Level 5, lessons 9-12: Risk and compliance. Same compact format as part1.mjs.
// Read on their own pages on 2026-11-28: Google SRE book, Postmortem Culture: Learning from Failure (sre.google); AWS Prescriptive Guidance, ADR process;
// Harmel-Law (martinfowler.com, 2021); DLA Piper, Cloud exit under the EU Data Act (2026). Legal topics are orientation only, not legal advice.
// Cases marked "Illustrative" are invented; every count, date and amount in a case is a placeholder, use your own.
export default [
{
  n: 9, title: 'Risk registers that get used',
  lead: 'A risk register that nobody reads is paperwork. You will write risks as statements with a cause, an event and an effect, give each an owner and a review date, link them to decisions and checks, and keep the list short enough to review monthly.',
  slides: [
    ['A risk is a sentence with three parts', 'Write a risk with a cause, an event and an effect.',
      'A usable risk says what could happen, why it might, and what it would cost: because of this cause, this event may happen, leading to this effect.',
      'Compare “the payouts batch is fragile” with “because one person understands the payouts batch, an absence over three days may stop vendor payouts, leading to late payments to about 300 vendors” (Illustrative). The second can be rated, owned and tested. Level 3, lesson 18 separated risks from debt for one team. Here the register covers the portfolio.',
      'Write every risk in the three-part form before you rate it.',
      'Rewrite “we depend too much on one cloud provider” as a three-part risk.'],
    ['Rate, own and date', 'Give every risk a rating, an owner, a response and a review date.',
      'A risk without an owner and a date will not be looked at again.',
      'Rate likelihood and impact on a simple scale with written meanings, for example impact high means over a day of lost orders or a legal breach. Choose a response: reduce, accept, transfer or avoid. Name one owner who can act, and a review date. Keep the list to the top ten or so and review it monthly; move the rest to a watch list.',
      'Use the line format RISK-n with OWNER and REVIEW, so a script can check that none is missing.',
      'What would you do with a risk whose owner cannot act on it?'],
    ['Link risks to decisions and checks', 'Connect each risk to the decision that accepts it or the check that detects it.',
      'Every risk should point to what you decided about it and how you would notice it getting worse.',
      'Link a risk to a decision record (we accepted it, or we reduced it by this change) and to a check from lesson 3 (the signal that it is rising). arc42 has a section for risks and technical debt in the architecture documentation, where this list belongs (docs.arc42.org, not re-read in this edition). A risk with no signal is discovered by the incident.',
      'Add two fields to each risk: DECISION and SIGNAL.',
      'What signal would show that the risk of an absent maintainer is rising?'],
    ['Portfolio risks, counted once', 'Handle risks that span systems.',
      'A shared cause should be one risk with one owner, not three copies in three team lists.',
      'When one provider, one person or one data store sits behind several systems, write one portfolio risk and list the systems it touches. Escalate by rule: for example, any risk rated high impact and likely goes to the forum and to the person who owns the budget. Close a risk by recording the decision, not by deleting it.',
      'Mark each risk as team or portfolio level, and escalate by a written rule.',
      'Which of your risks appears in more than one team’s list?']
  ],
  guide: [
    'The register is a conversation tool. A monthly review of ten well-written risks takes half an hour and keeps the right people aware. A register of hundreds takes days, and gets reviewed once a year. Be willing to accept, and to say so. An accepted risk with an owner and a date is a decision; an unlisted risk is a surprise.',
    'Link the register to the rest of the pack. Principles from lesson 1 show which risks matter, checks from lesson 3 give signals, debts from lesson 6 explain causes, dependency findings from lesson 7 give portfolio risks, and incidents from lesson 12 show which risks became real. Keeping those links means the register changes when the system does.'
  ],
  case: 'Illustrative case. The Doubles-to-Go register had 63 entries, most written as one-line worries and none with an owner. The platform lead rewrites the top ten as three-part risks, gives each an owner and a review date and moves 41 low-rated items to a watch list. The risk of the payouts batch, written with its cause and effect, is rated high and assigned to Finance Tech with a decision to add a second maintainer and a signal: any absence over two days. The cloud host risk is a single portfolio entry covering all three systems, with the yearly export rehearsal as its response. Monthly reviews take 30 minutes. In the first quarter two risks are closed with a recorded decision and one new risk is added from an incident.',
  lab: {
    title: 'Write the risk register',
    intro: 'Use your three systems and the earlier labs. You will write the top risks as structured lines and link them to decisions, signals and an escalation rule.',
    tasks: [
      'Write at least five risks as lines RISK-1 to RISK-5 in the form cause, event, effect, with likelihood and impact.',
      'Give every risk an OWNER, a RESPONSE (reduce, accept, transfer or avoid) and a REVIEW date.',
      'Add a DECISION link and a SIGNAL to every risk, and mark each risk as team or portfolio level.',
      'Write the escalation rule and how often the register is reviewed.'
    ],
    evidence: 'At least five structured risk lines, each with owner, review date, decision link and signal, and a written escalation rule.',
    model: '- RISK-1: Because one person understands the payouts batch, an absence over three days may stop vendor payouts, leading to late payments to about 300 vendors. Likelihood medium, impact high. RESPONSE: reduce. OWNER: Finance Tech lead. REVIEW: 2027-01-15. DECISION: ADR-0044 second maintainer. SIGNAL: any absence over 2 days. Level: team.\n- RISK-2: Because the cloud host sits behind all three systems, a regional outage may stop all orders, leading to lost orders and vendor complaints. Likelihood low, impact high. RESPONSE: reduce by a yearly export rehearsal. OWNER: platform lead. REVIEW: 2027-01-15. DECISION: ADR-0039. SIGNAL: provider status incidents per quarter. Level: portfolio.\n- RISK-3: Because a hosted model can change behaviour, a new version may make refund suggestions worse, leading to wrong refunds. Likelihood medium, impact medium. RESPONSE: reduce with the 120-case evaluation set before upgrades. OWNER: Assist lead. REVIEW: 2027-02-01. DECISION: ADR-0047. SIGNAL: evaluation pass rate. Level: team.\n- RISK-4: Because refund rules have no tests, a change may break them unseen, leading to refunds above policy. Likelihood medium, impact medium. RESPONSE: reduce. OWNER: Assist lead. REVIEW: 2027-02-01. DECISION: debt list item 3. SIGNAL: failed refund policy checks. Level: team.\n- RISK-5: Because the payment provider contract ends 2027-10-01, renewal terms may rise, leading to higher cost. Likelihood medium, impact low. RESPONSE: accept. OWNER: Orders lead. REVIEW: 2027-07-01. DECISION: ADR-0041. SIGNAL: renewal notice. Level: team.\n\n**Escalation.** Any risk rated high impact and medium or high likelihood goes to the weekly forum within a week and to the budget owner. **Review.** The platform lead runs a 30-minute review on the first working Monday of each month.'
  },
  rubric: [
    ['Risk statements', 'One-line worries', 'Events without causes or effects', 'Cause, event and effect in each risk'],
    ['Ownership', 'No owner', 'Owners without dates', 'Owner, response and review date for every risk'],
    ['Links', 'None', 'Decision or signal for some', 'A decision link and a signal for every risk'],
    ['Escalation', 'Not defined', 'Mentioned in general', 'A written rule and a review rhythm']
  ],
  quiz: [
    ['What three parts does a usable risk statement have?', ['Cause, event and effect.', 'Likelihood, severity and priority.', 'Owner, budget and review date.', 'Threat, control and residual score.'], 0, 'Cause, event and effect make a risk specific enough to rate, own and test. The other sets are ratings and management details that come after the risk is stated.'],
    ['How should you close a risk?', ['Delete the entry once its score has fallen below the reporting line.', 'Record the decision that closed or accepted it, with the date.', 'Move it to an archive list when the owner leaves the company.', 'Wait until its review date and drop it if nothing has happened.'], 1, 'Closing by decision keeps the history and shows why the risk stopped mattering. Deleting, archiving by accident and dropping by inaction lose that reasoning.'],
    ['Three teams each list the same cloud provider risk. What should you do?', ['Keep all three entries so each team keeps its own view of impact.', 'Keep the highest-rated entry and delete the other two as duplicates.', 'Write one portfolio risk with one owner, and list the affected systems.', 'Ask each team to lower its rating, since the others also cover it.'], 2, 'A shared cause should be owned once, with the affected systems listed. Three copies, deleting two and lowering ratings all hide the size of the single risk.']
  ],
  sources: [
    'arc42 documentation, section 11, Risks and technical debt. docs.arc42.org/section-11/ (not re-read in this edition)',
    'Level 3, lesson 18, Risks and technical debt (Intellica). Risk versus debt for one team',
    'Harmel-Law, Scaling the Practice of Architecture, Conversationally (martinfowler.com, 15 December 2021). martinfowler.com/articles/scaling-architecture-conversationally.html (read 2026-11-28; decision records link to advice and principles)'
  ]
},
{
  n: 10, title: 'Mapping architecture to compliance needs',
  lead: 'Compliance asks what your architecture must do and what you can show. You will map each obligation to an architectural control and to evidence, write controls as checkable rules, and keep the map current when a law or a contract changes.',
  slides: [
    ['Obligation, control, evidence', 'Map an obligation to a control and to evidence.',
      'A compliance map has three columns: the obligation (with its source), the architectural control that meets it, and the evidence that shows the control works.',
      'Take an obligation such as the switching rights in the EU Data Act for cloud services (DLA Piper, 2026): notice of up to two months and export of data on exit. The control is an export function and a tested exit plan from lesson 7. The evidence is the dated export rehearsal result. If you cannot name the evidence, you have a hope rather than a control. Legal topics here are orientation, not legal advice: involve a qualified person.',
      'Write each obligation in the words of its source, with its date and version, before you write a control.',
      'What evidence would show the control for a data export obligation really works?'],
    ['Read the obligation carefully', 'Work out what an obligation requires and which systems it touches.',
      'Do not paraphrase the law into what you would like it to say. Quote the source, name the systems in scope and note what is unclear.',
      'Obligations come from law (for example data protection rules such as Article 25 of the EU General Data Protection Regulation, which asks for data protection by design and by default; not re-read in this edition), from contracts with customers and from your own policies. They differ by place and by sector, and some apply only above a size or for certain data. Mark each as law, contract or policy, record the scope, and list open questions for counsel.',
      'Add a type, a scope and an open-questions column to the map.',
      'Which of your obligations come from contracts rather than from law?'],
    ['Controls as checkable rules', 'Write a control as a rule with a named check.',
      'A control that is a rule with a check can be shown to an auditor on any day; a control that is a sentence in a policy cannot.',
      'Use the rule form from Level 4 and lesson 1: statement, reason, named check or reviewer. Illustrative example: “Personal data of customers is stored only in the primary region. Reason: data location obligation. TEST: weekly scan of storage locations. Evidence: scan report, kept 24 months.” Have the check produce the evidence automatically where you can.',
      'For each control write the rule, the check and where the evidence is stored and for how long.',
      'Which of your controls would you find hardest to evidence automatically, and why?'],
    ['Keep the map alive', 'Review the map when obligations or systems change.',
      'A compliance map goes out of date when a law, a contract or a system changes, so review is triggered by those events.',
      'Give each obligation an owner and a review trigger: a new version of the source, a contract renewal, a new data class, a new system. Store the map in version control next to the decisions, and link controls to the decision records that created them. Report coverage: how many obligations have a control, a check and fresh evidence.',
      'Add owner, review trigger and last evidence date to each row, and report coverage each quarter.',
      'What event would make you review the map this week?']
  ],
  guide: [
    'Start small. Choose the three obligations that would hurt most if missed, map them fully, and prove the route from obligation to evidence. Then extend. A shallow map of everything is less useful than a deep map of the obligations that carry real risk.',
    'Keep the roles clear. Lawyers and compliance staff decide what an obligation means. Architects decide what control meets it and how to evidence it. When you are unsure what a clause requires, record the question and ask, rather than guess in the design. Record the answer in a decision so that the reasoning survives the person who got it.'
  ],
  case: 'Illustrative case. Doubles-to-Go maps four obligations: a customer contract that requires customer data to stay in one region, the data protection rules on privacy by design, the switching rights for its cloud services, and its own policy on secrets. Each gets a control written as a rule with a check. The region rule has a weekly scan and a report kept for 24 months. The switching rule points to the lesson 7 export rehearsal and its dated result. During the first review, the policy on secrets turns out to have a control but no evidence: the secret scanner runs but its results are not stored. The team stores them and the row turns complete. Coverage on the first page reads: 4 obligations, 4 controls, 3 with fresh evidence.',
  lab: {
    title: 'Write the compliance map',
    intro: 'Choose three to four obligations that apply to your portfolio. You will map each to a control and evidence, and note what needs a qualified person.',
    tasks: [
      'List three or four obligations with their source, type (law, contract or policy), date and the systems in scope.',
      'For each write the control as a rule with a reason and a named check or reviewer.',
      'For each state the evidence, where it is stored, how long it is kept and who owns it.',
      'List open questions for a qualified person and the event that triggers the next review of each row.'
    ],
    evidence: 'A table of three or four obligations with control, check, evidence, owner and review trigger, plus open questions.',
    model: '| Obligation (source, type, date) | Scope | Control (rule and check) | Evidence | Owner | Review trigger |\n|---|---|---|---|---|---|\n| Customer data stays in one region (customer contract clause 7, contract, 2026-03) | ordering app, assistant | Personal data is stored only in the primary region. Reason: contract. TEST: weekly storage location scan | Scan report, kept 24 months | platform lead | contract renewal |\n| Data protection by design and by default (EU General Data Protection Regulation, Article 25, law) | all | New features that handle personal data need a privacy review in the decision record. Reason: legal duty. REVIEWED_BY: privacy officer in pull request | Decision records with the review noted | privacy officer | new data class |\n| Switching rights for cloud services (EU Data Act, switching rules, law, 2026) | all on the cloud host | Exit plan tested yearly. Reason: exit rights. TEST: export rehearsal | Dated rehearsal result | platform lead | new provider or contract |\n| No secrets in code (internal policy, 2026-01) | all | Secret scanner in every build. Reason: leak risk. TEST: build step | Scan results kept 12 months | security lead | policy change |\n\n**Open questions for counsel.** Whether the assistant’s use of a hosted model for customer messages needs a separate privacy assessment; which switching terms apply to our contract.'
  },
  rubric: [
    ['Obligations', 'A paraphrase without a source', 'A source named, no type or scope', 'Source, type, date and scope for each'],
    ['Controls', 'A policy sentence', 'A rule without a check', 'A rule with a reason and a named check or reviewer'],
    ['Evidence', 'None', 'Evidence named but not stored', 'Evidence, location, retention and owner for each'],
    ['Maintenance', 'No review', 'Reviewed on a calendar only', 'A review trigger per row and open questions listed']
  ],
  quiz: [
    ['What are the three columns of a basic compliance map?', ['Risk, owner and status.', 'Law, tool and vendor.', 'Control, cost and date.', 'Obligation, control and evidence.'], 3, 'Each obligation needs a control and evidence that the control works. The other sets track risks or purchases, not whether you can show compliance.'],
    ['Who decides what an obligation means?', ['The architect, because the control depends on how the rule is read.', 'A qualified person such as counsel or compliance; the architect designs the control once it is clear.', 'The vendor, whose product claims to meet the rule.', 'The regulator\'s published summary, read by the team lead.'], 1, 'Architects should not guess at legal meaning. A vendor claim is not an interpretation of your obligation, and a summary read without advice can mislead.'],
    ['What should trigger a review of the compliance map?', ['The yearly audit date and nothing else.', 'A change of auditor or of the compliance owner.', 'A new member joining the architecture team.', 'A change in the source text, a contract, a data class or a system.'], 3, 'The map goes out of date when obligations or systems change, not on a calendar. A new auditor or team member changes nothing about what the map says.']
  ],
  sources: [
    'DLA Piper, Cloud exit under the EU Data Act (2026). dlapiper.com/en/insights/publications/law-in-tech/2026/cloud-exit-under-the-eu-data-act (read 2026-11-28; orientation, not legal advice)',
    'Regulation (EU) 2016/679 (General Data Protection Regulation), Article 25, data protection by design and by default (not re-read in this edition; check your own jurisdiction)',
    'Level 4, lesson 7 and lesson 15 (Intellica). Rules with a named check, and governance records for agent systems'
  ]
},
{
  n: 11, title: 'Auditability and records',
  lead: 'An audit asks what was decided, by whom, on what advice and evidence, and whether it was followed. You will keep records that answer those questions, make them hard to alter unnoticed, set retention on purpose and rehearse an audit trace.',
  slides: [
    ['What an auditor asks', 'List the questions an audit puts to an architecture.',
      'Auditors ask five things: what was decided, by whom, when, on what advice and evidence, and whether the system follows it.',
      'The decision records from lesson 2 already hold most of the answers: the decision, the owner, the date, the advice with names, and the status history. The AWS guidance describes records that are not edited after acceptance and a log that shows context and design detail. What is often missing is the trace to the code and to the evidence that it is followed.',
      'Pick three decisions and check you can answer all five questions for each, with links.',
      'Which of the five questions is hardest to answer for your oldest decision?'],
    ['Records that survive', 'Keep records durable, linked and hard to alter unnoticed.',
      'Keep records in version control, link them both ways to code and checks, and make changes show up.',
      'A repository gives history, authorship and review for free. Protect the main branch so changes need review, and keep records in text so differences are readable. For stronger tamper evidence, sign commits or publish a periodic fingerprint of the log somewhere you do not control; the choice depends on the obligation, so decide it as a decision. Do not rely on a wiki page that anyone can edit without history.',
      'Choose where records live, who can change them, how changes are reviewed and what shows tampering.',
      'What would show that a record had been changed after acceptance?'],
    ['Retention and privacy', 'Set retention on purpose and avoid keeping personal data without need.',
      'Keep evidence for as long as the obligation requires, and no longer than needed, especially where it holds personal data.',
      'For each type of record and evidence, write the retention period and its source: a law, a contract or a policy. Logs and reports can contain personal data, so state what is kept, who can read it and when it is deleted. Illustrative example: scan reports are kept 24 months because a customer contract asks for two years of evidence; decision records are kept for the life of the system plus 7 years by policy.',
      'Write a retention table for each record and evidence type with the reason for the period.',
      'What would you remove from an evidence log before keeping it for two years?'],
    ['Rehearse the audit trace', 'Test your records by tracing a sample before someone else does.',
      'Pick a sample and trace each item from obligation to decision to code to evidence in under an hour.',
      'Choose three items: one obligation, one decision and one incident action. For each, follow the links in both directions, and note every gap: a decision with no link to code, a check with no stored result, an action with no owner. Fix the gaps and write the findings as a short report with dates. Repeat each half year.',
      'Run the trace on three items, record the time it took and the gaps, and fix them.',
      'If a trace takes a day rather than an hour, what does that tell you?']
  ],
  guide: [
    'Auditability is mostly good housekeeping done on purpose. Records with owners and dates, links between decisions, code and checks, and evidence that is produced automatically are useful for the team long before anyone audits. The audit trace turns this into something you can measure: how long it takes to answer the five questions for a sample.',
    'Be careful with what you keep. Evidence helps, but logs and reports can hold personal or sensitive data. Decide what is kept, for how long and who may read it, and write that down. If a retention period comes from a contract or a law, name it; if it is a policy, say so, so that a later change is a conscious decision.'
  ],
  case: 'Illustrative case. A Doubles-to-Go customer asks for evidence that its data stays in one region. The platform lead runs the audit trace on the obligation. It leads to the decision record, the weekly scan and the scan reports, and she finds the trail in 25 minutes. A second item, the choice of the payment provider, leads to a decision record with advice noted, but its link to the exit plan is missing. A third, the action from the last incident, has no owner recorded. She fixes the two gaps, adds a link check to the build and writes the findings in a one-page report. At the next half-yearly trace, all three items take under 20 minutes.',
  lab: {
    title: 'Define records, retention and an audit trace',
    intro: 'Use your portfolio. You will decide how records are kept and protected, set retention and rehearse a trace on three items.',
    tasks: [
      'Write where records live, who may change them, how changes are reviewed and what shows tampering.',
      'Write a retention table for at least four record or evidence types, with the period and its source.',
      'Trace three items (an obligation, a decision and an incident action) and record the links found and the gaps.',
      'Write the fixes, the time the trace took and when you will repeat it.'
    ],
    evidence: 'A records policy, a retention table with sources, a trace of three items with gaps and fixes, and the repeat date.',
    model: '**Records policy.** Decision records and the compliance map live in each system’s repository under docs/decisions and docs/compliance. The main branch requires one review. Only owners change a status. Every change is a commit with an author, and the weekly job publishes a fingerprint of the records folder to a separate store owned by the security lead, so a changed record shows as a different fingerprint.\n\n| Record or evidence | Retention | Source |\n|---|---|---|\n| Decision records | life of system plus 7 years | internal policy |\n| Scan reports | 24 months | customer contract |\n| Export rehearsal results | 36 months | internal policy |\n| Incident reports | 5 years | internal policy |\n\n**Trace.** Obligation (region): decision, scan and reports found in 25 minutes, no gaps. Decision (payment provider): record and advice found, link to exit plan missing. Incident action (late payouts): action found, owner missing.\n\n**Fixes.** Add the exit plan link; assign the owner; add a link check to the build. Trace time 55 minutes in total. Repeat: 2027-06-01.'
  },
  rubric: [
    ['Records policy', 'No policy', 'Location named without protection', 'Location, change control, review and tamper evidence'],
    ['Retention', 'Not set', 'Periods without sources', 'Periods with sources for each type'],
    ['Trace', 'Not done', 'Done on one item', 'Three items traced in both directions with gaps found'],
    ['Follow-up', 'No fixes', 'Fixes without dates', 'Fixes, time taken and a repeat date']
  ],
  quiz: [
    ['An auditor asks why a design choice was made two years ago. What makes a good answer possible?', ['A dated record of the decision with its context, options and who decided.', 'The commit history of the code that implemented the choice.', 'The memory of the architect who was on the team at that time.', 'The current architecture diagram with its annotations.'], 0, 'A decision record preserves the reasoning at the time. Commits show what changed, memory is not evidence and a current diagram shows today\'s state, not past reasons.'],
    ['Why set a retention period on evidence?', ['To save storage costs, since evidence has no value after a year.', 'To ensure old evidence is deleted before any audit can ask for it.', 'To keep it as long as an obligation requires and no longer, especially with personal data.', 'To let every tool use its own default period and avoid configuration.'], 2, 'Keeping evidence too long adds privacy risk and too short breaks obligations. A fixed year, deleting ahead of audits and tool defaults all ignore what the obligation requires.'],
    ['What does an audit trace test?', ['How many records exist for each obligation in the register.', 'Whether the evidence files are stored in the approved location.', 'How fast the build pipeline produces the evidence reports.', 'Whether you can follow an item from obligation to decision to code to evidence quickly.'], 3, 'The trace shows whether the links and evidence exist when someone asks. Counting records, storage location and pipeline speed do not show the chain is complete.']
  ],
  sources: [
    'AWS Prescriptive Guidance, Architectural decision records, ADR process. docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html (read 2026-11-28)',
    'Harmel-Law, Scaling the Practice of Architecture, Conversationally (martinfowler.com, 15 December 2021). martinfowler.com/articles/scaling-architecture-conversationally.html (read 2026-11-28)',
    'Level 5, lessons 2 and 10 (Intellica). Records, supersession and the compliance map this lesson relies on'
  ]
},
{
  n: 12, title: 'Incidents and what they teach',
  lead: 'An incident is evidence about your architecture. You will run a blameless review, read the incident as a failure of a decision, assumption, check or boundary, make actions that get done, and feed the lessons back into the principles and the register.',
  slides: [
    ['Blameless and prepared', 'Describe a blameless review and set its triggers in advance.',
      'A blameless review looks at what contributed to an incident, not at who to blame, and its triggers are agreed before the incident.',
      'The Google site reliability engineering book (Postmortem Culture) says blameless reviews assume everyone acted with good intentions and the best information they had, so the aim is to fix systems and processes. It lists triggers to define in advance, such as user-visible downtime above a threshold, any data loss, an on-call intervention such as a rollback, a resolution time above a limit, or a monitoring failure where the incident was found by hand.',
      'Write your triggers, who leads the review and how soon it must be held.',
      'Which of those triggers would have fired for your last bad incident?'],
    ['Read it as architecture', 'Ask which decision, assumption, check or boundary failed.',
      'Beyond the immediate cause, ask which architectural decision, assumption, check or boundary let the incident happen or spread.',
      'For each incident answer four questions. Which decision record covered this, and was its assumption wrong? Which check should have noticed, and did it exist? Which boundary should have contained it, and did it? Which risk in the register did this become? Link the review to those records. Illustrative example: an outage spread to all three systems because they shared one database host, which an old decision had accepted as a risk.',
      'Add an “architecture reading” section to the review with the four questions and links.',
      'For your last incident, which decision or assumption would you point to?'],
    ['Actions that get done', 'Turn findings into tracked actions with owners and dates.',
      'Findings change nothing until they become actions with an owner, a date and a place where progress is visible.',
      'The same chapter says follow-up work should be prioritised and tracked so preventive fixes get done, that reviews should be shared in a searchable place, and that an unreviewed postmortem might as well never have existed. Choose few, specific actions; mark each as prevent, detect or contain; and review the open actions at the forum. Changes to a decision become a new, superseding record.',
      'Write each action with an owner, a date and a type, and track the open ones at the weekly forum.',
      'Which actions from your last review are still open, and who owns them?'],
    ['Learn across incidents', 'Look across incidents for patterns that should change your principles.',
      'One incident is a story; several are a pattern, and the pattern should change the governance.',
      'Each quarter review all incidents together. Count how often the same decision, boundary or check appears. Update the principles from lesson 1, the checks from lesson 3, the risk register from lesson 9 and the debt list from lesson 6 on that evidence, and record each change as a decision. Report what changed because of incidents, not only how many occurred.',
      'Hold a quarterly review of incidents and list the governance changes it caused.',
      'What would you change in your principles if three incidents involved the same shared database?']
  ],
  guide: [
    'Incidents are expensive evidence, and a review is how you collect it. Keep it blameless so that people tell you what really happened. Keep it architectural so that you fix causes, not just symptoms. Keep it tracked so that actions finish. These three habits make incidents the strongest feedback loop in your governance.',
    'The loop closes in the pack. A review can supersede a decision, add a check, move a risk up, reveal a debt, change a dependency exit or correct a compliance control. Treat those as normal outputs of a review, and link them, so that someone reading the pack a year later can see why it changed.'
  ],
  case: 'Illustrative case. A Doubles-to-Go outage stops orders for 70 minutes. The trigger list says any outage over 30 minutes needs a review within five working days. The review is blameless. Its architecture reading finds that a decision accepted one shared database host for all three systems; the risk register listed it as low likelihood; no check watched its disk space. The review sets four actions: a disk space check (detect, owner platform lead, due in two weeks), a split of the payouts tables onto its own host (contain, planned in the migration), a change to the risk rating, and a superseding decision record. At the quarterly review, two other incidents also involved the shared host, and the team adds a principle that no system shares a data store with another without a decision record.',
  lab: {
    title: 'Run an incident review and feed the pack',
    intro: 'Use a real or invented incident in your portfolio. You will set triggers, write the architecture reading, create actions and record the governance changes that follow.',
    tasks: [
      'Write the triggers for a review, who leads it and the time limit for holding it.',
      'For one incident write a short timeline and the architecture reading: decision, assumption, check and boundary, with links.',
      'Write at least three actions with an owner, a date and a type (prevent, detect or contain).',
      'List the changes the review causes to principles, checks, risks, debts, dependencies or compliance, each as a recorded decision.'
    ],
    evidence: 'Triggers, a timeline and architecture reading, three actions with owners and dates, and the governance changes with decision links.',
    model: '**Triggers.** Any outage over 30 minutes; any data loss; any rollback in production; any incident found by a person rather than by monitoring. Lead: the on-call engineer’s manager. Review held within 5 working days.\n\n**Incident.** Orders were down 70 minutes on 2026-10-14. 09:12 alerts missing; 09:40 a person noticed; 10:22 recovered after freeing disk space on the shared database host.\n\n**Architecture reading.** Decision: ADR-0012 accepted one shared host for all systems. Assumption: disk growth is slow. Check: none on disk space. Boundary: no isolation between the three systems’ data. Risk: RISK-2 had low likelihood for the host.\n\n| Action | Type | Owner | Due |\n|---|---|---|---|\n| Add a disk space alert at 80 percent | detect | platform lead | 2026-11-12 |\n| Move payouts tables to their own host | contain | Finance Tech lead | 2027-03-01 |\n| Raise likelihood of RISK-2 to medium | prevent | platform lead | 2026-10-21 |\n\n**Governance changes.** New record ADR-0052 supersedes ADR-0012. New principle P-6: no data store is shared between systems without a decision record. Migration plan updated with the data split.'
  },
  rubric: [
    ['Triggers', 'None', 'Triggers without a time limit', 'Triggers, a leader and a time limit'],
    ['Architecture reading', 'Only the immediate cause', 'Decision or check named', 'Decision, assumption, check and boundary linked'],
    ['Actions', 'Vague intentions', 'Actions without dates', 'Owner, date and type for each action'],
    ['Feedback', 'No governance change', 'Changes listed without records', 'Changes recorded as decisions and linked']
  ],
  quiz: [
    ['What does a blameless review assume?', ['Nobody made any mistake, so no corrective action is needed.', 'The tool or process alone is at fault, so people are not discussed.', 'People acted with good intent and the best information they had at the time.', 'Managers decide fault privately after the review has finished.'], 2, 'It focuses on fixing systems and processes, which people will report honestly about. It does not claim there were no mistakes or move blame elsewhere.'],
    ['Why read an incident as an architecture question?', ['To locate the engineer whose change triggered the failure.', 'To find which decision, assumption, check or boundary failed.', 'To shorten the report by leaving out people and tickets.', 'To avoid actions that would change how teams are organised.'], 1, 'Fixing the decision or the check prevents the whole class of incident. Finding who caused it, shortening the report or avoiding change prevents nothing.'],
    ['What makes a review action likely to be completed?', ['An owner, a date and a place where progress is tracked.', 'A detailed description of exactly how the fix should be built.', 'A sponsor from senior management who attended the review.', 'A recorded commitment from the whole team in the meeting.'], 0, 'Actions without owners and dates drift and are never finished. Detail, a sponsor\'s presence and a group promise do not make one person answerable.']
  ],
  sources: [
    'Google, Site Reliability Engineering, Postmortem Culture: Learning from Failure. sre.google/sre-book/postmortem-culture/ (read 2026-11-28)',
    'Level 5, lessons 3, 6 and 9 (Intellica). The checks, debt list and risk register that an incident review updates',
    'Harmel-Law, Scaling the Practice of Architecture, Conversationally (martinfowler.com, 15 December 2021). martinfowler.com/articles/scaling-architecture-conversationally.html (read 2026-11-28; the advisory forum revisits decisions)'
  ]
}
];
