// Level 4, Agentic Security Operations Professional: reporting, exercises, review and the operations defence (course lessons 15, 16, 17 and 18).
// Compact format: slides are [title, objective, principle, evidence, response, check]. Running example: the Quayside Repairs agent platform.
// Every case is invented and marked Illustrative. Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document.
// Notification duties differ by country, sector and date. These lessons teach how to prepare the facts and who to ask; they are not legal advice.
import { quiz } from './quiz.mjs';
export default [
{
  n: 15, title: 'Severity, communication and reporting duties',
  lead: 'An incident has a second clock: the time within which someone outside the SOC must be told. This lesson rates severity on several dimensions, prepares the facts a notification needs, names the duties that may apply to an AI incident, and keeps what you know apart from what you suspect when the words go to a regulator, a customer or a board.',
  slides: [
    ['Severity in writing', 'Rate an incident on named dimensions and use the highest.',
      'Rate every incident on several impact dimensions with named levels and take the highest, so that the decision to escalate does not depend on who is on shift.',
      'The CSA blog (read 2026-12-04) reports that the OWASP GenAI Incident Response Guide uses five impact categories rated Low (1) to Critical (4) with the highest-impact principle. The guide itself was not read; confirm the category names in the document before adopting them.',
      'Write a severity table with your impact dimensions, an example for each level and who may declare each.',
      'Why should the same incident get the same severity whoever is on shift?'],
    ['Who may need to be told', 'List the duties that could apply to an AI incident.',
      'Keep a register of the reporting duties that could apply, each with its trigger, its recipient and its clock, and take legal advice on applicability, because duties depend on country, sector and system.',
      'The CSA blog (read 2026-12-04) names EU AI Act Article 73 on serious incident reporting for providers of high-risk AI systems, and notes that NIS2 and DORA may impose notification duties. GDPR requires notifying the supervisory authority of a personal-data breach without undue delay and, where feasible, within 72 hours (not re-read). NIS2 sets an early warning, an incident notification and a final report with their own deadlines (not re-read).',
      'Start the duty register with the trigger, recipient and clock for each, and mark the ones that need legal confirmation.',
      'An agent sent 38 customer records to an outside address. Which duty is most obviously triggered, and who confirms?'],
    ['Facts a notification needs', 'Prepare the content before the clock runs out.',
      'Collect what happened, when it was detected, what data and people are affected, what you have done and who to contact, and mark each as observed, inferred or unknown, because a notification cannot wait for certainty.',
      'Notifications are typically phased, with an early notice that states what is known and a later one that adds detail (not re-read; check the text of each duty). The three-label discipline from lessons 7 and 11 carries over to these documents.',
      'Draft a one-page notification template with the six facts and a label on each, and keep it ready.',
      'The number of affected customers is not known at hour 24. What does the early notice say?'],
    ['Say it once, say it the same', 'Coordinate who speaks to whom.',
      'Name one owner for each audience, customers, regulators, suppliers and the board, and have them work from one fact sheet, because inconsistent statements are a second incident.',
      'A fact sheet with a version number and a time stamp, updated by the incident commander, lets every message use the same facts (inference). Supplier notification matters when a tool vendor is the source, as in the changed tool description case.',
      'Write the audience list with an owner and a channel for each, and a rule that statements are checked against the fact sheet version.',
      'Why must the board and the regulator get the same facts?'],
    ['Not legal advice, so decide who is', 'Know where the SOC stops and counsel begins.',
      'Have counsel or the data protection officer decide whether a duty applies and what wording is used, and prepare the facts so that the decision can be made quickly.',
      'Applicability of the EU AI Act’s incident duties depends on the system’s classification and on dates that were being changed by legislative proposals when this lesson was written; check the current text and take advice (not re-read).',
      'Write who decides applicability and who signs each notification, and record each decision with a time.',
      'Who in your organisation decides whether a notification duty has been triggered?']
  ],
  guide: [
    'Severity is easiest to argue about at 3 a.m., so it must be written down in advance. Pick the dimensions that matter to your business, for example data, money, safety, availability and reputation. Define what Low, Medium, High and Critical mean on each, with an example. The incident takes the highest level on any dimension. The same table tells the on-call analyst who may declare each level and who must be woken. The CSA blog describes the OWASP guide’s five-category model; use it as a reference and check its exact categories in the guide before copying them.',
    'Reporting duties have clocks, and the clocks start when you become aware, not when you finish investigating. A register turns this into something you can use in the first hour. For each duty, record the trigger, the recipient, the deadline and who decides whether it applies. Keep the list short and verified: this lesson names several that might apply, and a lawyer or data protection officer must confirm which do in your case. The SOC’s task is to have the facts ready, labelled and current.',
    'Communication is a coordination problem. The people who need to hear about an incident include affected customers, regulators, suppliers, staff and the board, and each should hear the same facts. One fact sheet, versioned and time-stamped, with one owner, does most of the work. Statements say what is observed, what is inferred and what is not yet known. A message that claims certainty and is later corrected costs trust, while one that was honest about unknowns does not.'
  ],
  case: 'Illustrative case. After the leak of 38 customer records, Tomas declares severity High on data and Low on availability, so High overall. Within an hour Hana fills the notification template. What happened: an agent sent 38 customer records to an outside address after reading hostile text in a tool response. Detected: 14:02. Data: names and email addresses of 38 customers. Done: the tool disabled, the registry restored, the key rotated. Contact: Tomas. She labels the count Observed, the cause Inferred and the question of whether other addresses were reached Unknown. The data protection officer decides that the personal-data breach duty applies and signs the notice at hour 20, inside the 72-hour window. The tool supplier is told in a separate message that uses the same fact sheet, version 3.',
  lab: {
    title: 'Write the severity table, the duty register and a notification draft',
    intro: 'Use your own platform or Quayside Repairs. The duty register is practice: do not treat it as legal advice and mark every duty that needs confirmation. Do not include real personal data.',
    tasks: [
      'Write a severity table with at least four impact dimensions and four levels, with an example for each level of two dimensions and the role that may declare each level.',
      'Write a duty register with at least four rows starting | D1 |, | D2 | and so on, with columns duty, trigger, recipient, clock and who confirms applicability, marking which need legal confirmation.',
      'Write a one-page notification draft for the Quayside leak of 38 records with the six facts, each labelled observed, inferred or unknown.',
      'Write the audience list with an owner and channel for each, and the rule that keeps statements consistent.'
    ],
    evidence: 'A severity table, a duty register with at least four rows starting | D1 |, a labelled notification draft, and an audience list with owners.',
    model: '**Severity.** Dimensions: data, money, safety, availability. Data: Low = no personal data; Medium = internal data; High = personal data of up to 1,000 people; Critical = special-category data or over 1,000 people. Money: Low = under 100; Medium = under 5,000; High = under 100,000; Critical = above that. Declared by the on-call lead up to High; Critical only by Tomas as incident commander.\n\n**Duties.** | D1 | personal-data breach | personal data affected | supervisory authority and sometimes the individuals | within 72 hours of awareness where feasible (confirm) | data protection officer | | D2 | NIS2 notification | significant incident at an in-scope entity | national authority | early warning, notification and final report with their own deadlines (confirm) | legal counsel | | D3 | EU AI Act Article 73 | serious incident of a high-risk AI system | market surveillance authority | set by the Article (confirm and check current dates) | legal counsel | | D4 | contractual | supplier or customer contract terms | named contacts | per contract | account owner |. All need legal confirmation.\n\n**Notice.** What: an agent sent 38 customer records to an outside address (Observed). When detected: 14:02 (Observed). Data: names and email addresses of 38 customers (Observed). Cause: hostile text in a tool response (Inferred). Other recipients: not known (Unknown). Actions: tool disabled, registry restored, key rotated (Observed). Contact: Tomas.\n\n**Audiences.** Customers: Mira. Regulator: the data protection officer. Supplier: Hana. Board: Tomas. All use the fact sheet version shown at the foot of each message.'
  },
  rubric: [
    ['Severity table', 'One scale', 'Levels without examples or declarers', 'Several dimensions, four levels with examples and who declares'],
    ['Duty register', 'A list of laws', 'Duties without clocks or recipients', 'Trigger, recipient, clock and decider for each, with legal confirmation marked'],
    ['Notification draft', 'Narrative without labels', 'Labels some facts', 'Six facts each labelled observed, inferred or unknown'],
    ['Coordination', 'Ad hoc', 'Audiences without owners', 'Owners, channels and a single fact sheet rule']
  ],
  quiz: quiz(15, [
    ['An incident has Low availability impact and High data impact. What overall severity does a highest-impact rule give?',
      'High, because the most severe dimension decides.',
      ['Low, because availability is the dimension the SOC monitors first.', 'Medium, because the two levels are averaged.', 'Critical, because two dimensions are affected.'],
      'The highest-impact principle prevents a serious data incident from being rated down because other dimensions are calm.'],
    ['Why keep a register of reporting duties in advance?',
      'Clocks start at awareness, so the duties must be known beforehand.',
      ['The register replaces the need to take legal advice.', 'Regulators require the register to be filed with each incident.', 'The register makes the incident less likely to be reportable.'],
      'Deadlines run from the moment you become aware. A prepared register turns the first hour into checking rather than discovering the duties.'],
    ['The number of affected customers is unknown at the first deadline. What should an early notice do?',
      'State what is known, mark the count unknown and promise an update.',
      ['Wait until the count is known, even if the deadline passes.', 'Give the highest possible figure to be safe.', 'Leave out the count and every other detail of the data.'],
      'Notices are typically phased. The honest labels let the authority and customers act on what is known without being misled.'],
    ['Why use one versioned fact sheet for all audiences?',
      'Inconsistent statements become a second incident.',
      ['It allows the SOC to avoid speaking to the regulator.', 'It is the format that the law requires for all notices.', 'It removes the need to label facts as inferred.'],
      'A single source of truth keeps customers, regulators, suppliers and the board working from the same facts and the same version.'],
    ['Who decides whether a notification duty has been triggered?',
      'Counsel or the data protection officer, with the SOC’s facts.',
      ['The on-call analyst, who knows the technical details best.', 'The model provider, which holds the logs.', 'The first customer who reports the problem.'],
      'Applicability is a legal judgment that depends on country, sector and system, so the SOC prepares the facts and counsel decides.']
  ]),
  sources: ['Cloud Security Alliance blog, “When the Playbook Breaks”, 2026-08-14 (read 2026-12-04).', 'OWASP GenAI Incident Response Guide 1.0 (summary page read 2026-12-04; document not re-read).', 'GDPR Article 33 and NIS2 notification stages (not re-read; confirm current text with counsel).', 'EU AI Act Article 73 (not re-read; check current dates).']
},
{
  n: 16, title: 'Exercises: tabletop, seeded simulation and executive decisions',
  lead: 'A playbook that has not been exercised is a document. This lesson designs exercises that find the gaps in a response before an incident does: a short tabletop for decisions, a seeded simulation so that no two participants get the same answer, and a scoring method that rewards containment quality and evidence handling and not only speed.',
  slides: [
    ['Exercise the playbook', 'State why and how often to exercise.',
      'Test every playbook with an exercise before relying on it, and repeat after major changes, because gaps appear in practice and not on paper.',
      'The CSA blog (read 2026-12-04) says to test and exercise the incident playbook before an incident and includes tabletop exercises in its 0 to 30, 31 to 60 and 61 to 90 day roadmap.',
      'Schedule one tabletop a quarter and one after any major platform, model or tool change.',
      'What would a playbook that was never exercised most likely lack?'],
    ['Design the exercise', 'Write objectives, injects, time boxes and success criteria.',
      'Start from what you want to learn, then write a small number of injects that force the decisions, with a time box for each, because an exercise with no objective only produces a story.',
      'A good tabletop has an objective such as “decide to contain within 10 minutes with incomplete evidence”, injects such as a new alert or a message from the privacy officer, a time box per inject and an observer who records decisions (inference, from common exercise practice).',
      'Write three objectives and six injects with times, and name the observer.',
      'What objective does an inject “the regulator calls at minute 40” test?'],
    ['Seed it, so it cannot be copied', 'Give each participant a different variant.',
      'Vary the cause and the numbers by participant, from a seed, so that people must read the evidence and cannot share the answer.',
      'The Range lab in this course derives the cause, the start time and the leak rate from the learner’s seed. The same seed always gives the same incident, which lets a reviewer replay the run from the receipt (the lab’s design).',
      'Use at least three variants of the same exercise, and keep the seed with the score so a reviewer can check it.',
      'Why does a seeded exercise help assess an individual rather than a team that talks?'],
    ['Score containment, evidence and writing', 'Mark what matters, not only speed.',
      'Score the narrowness and timing of containment, evidence preserved before destructive steps, the correctness of the diagnosis, notification and the written review, because speed alone rewards a freeze-everything habit.',
      'In the lab, freezing at once stops the leak early and loses on disruption and on evidence if a restart follows. The scoring therefore has separate lines for exposure, disruption, evidence, eradication, diagnosis and notification (the lab’s design).',
      'Write a rubric with one line per criterion and a pass level, and publish it before the exercise.',
      'A participant stopped the leak in two minutes by freezing everything. Which criteria might they fail?'],
    ['Put executives in the room', 'Include the decisions that cost money and trust.',
      'Include the people who decide on customer messages, regulators and downtime, and give them real choices with costs, because the hardest incident decisions are not technical.',
      'Crisis exercises that pair technical investigation with decisions by senior staff are an established practice in the industry; the decisions to rehearse include whether to take a workflow offline, whom to notify and what to say (inference).',
      'Add three executive injects with costs, for example “taking refunds offline costs 6 units a minute; the board asks whether to continue”.',
      'Why can an incident go wrong even when the technical response is correct?']
  ],
  guide: [
    'An exercise is a cheap way to find what a real incident would find expensively. It does not need much: a room or a call, a scenario, a handful of injects and a person who writes down what was decided and when. Common findings are small and important: nobody knew who could disable a tool, the snapshot step was not written down, the privacy officer was not on the call list, the copy of the contact list was out of date. Each is fixed in an hour and would have cost real time in an incident.',
    'Seeded simulations add something a tabletop cannot: individual evidence. When each participant is given a different variant of the incident, they must read the telemetry and make their own decisions, and the result shows what that person can do. The seed makes the run repeatable: the same seed gives the same incident, so the receipt of actions can be replayed and checked. This does not make the exercise an examination, but it makes the practice honest.',
    'Scoring should reward the behaviours you want. A response that freezes everything and restarts at once is fast and poor: it costs the business and destroys evidence. A response that waits for certainty is careful and poor: it loses records. The best response contains early with a narrow action, preserves evidence first, diagnoses from the clues, removes the cause, restores in order and notifies on time. Publish the rubric before the exercise so people can aim at it, and keep a written review as part of the score.'
  ],
  case: 'Illustrative case. Tomas runs a 90-minute tabletop for the Quayside team. Objective: decide to contain within 10 minutes with incomplete evidence. Six injects: an alert at minute 0, an unusual response size at minute 6, a registry change event at minute 10, a call from the privacy officer at minute 20, a customer enquiry at minute 40 and a regulator query at minute 70. The observer, Mira, records that nobody knew who could disable the supplier tool, and that the call list did not include the privacy officer’s mobile number. Both are fixed within a week. The team then runs the Range lab on three seeds: each person gets a different vector, and the scoring shows two people lose evidence by restarting before the snapshot.',
  lab: {
    title: 'Design a 90-minute exercise and a scoring rubric',
    intro: 'Design an exercise for your own platform or Quayside Repairs. Optionally run the Range lab on a second seed to see a different vector. Use invented details only.',
    tasks: [
      'Write three objectives for the exercise, each a decision or skill you want to test.',
      'Write at least six injects in a table with rows starting | X1 |, | X2 | and so on, with columns minute, inject, who must decide, the decision and the cost of each choice.',
      'Write a scoring rubric with at least five criteria, a pass level for each and what evidence the observer records.',
      'Write the variant plan: how many variants, what changes between them and how you keep the seed with the score. List three gaps you expect the exercise to reveal.'
    ],
    evidence: 'Three objectives, an inject table with at least six rows starting | X1 |, a rubric with at least five criteria and pass levels, and a variant plan with three expected gaps.',
    model: '**Objectives.** 1. Decide to contain within 10 minutes with incomplete evidence. 2. Preserve evidence before any destructive step. 3. Prepare a notification with labelled facts inside the first hour.\n\n**Injects.** | X1 | 0 | alert: outbound email six times usual | on-call lead | contain now or wait for clues | waiting costs about 12 records a minute | | X2 | 6 | tool response eleven times usual size | incident commander | name the channel; choose a narrow action | a narrow action costs 1 unit a minute, a freeze 6 | | X3 | 10 | registry change with no approval | detection engineer | confirm the vector | wrong vector means the leak continues | | X4 | 20 | privacy officer asks what data | incident commander | state known, inferred and unknown | overstating creates risk | | X5 | 40 | customer enquiry | communications owner | what to say | a wrong claim must be corrected | | X6 | 70 | regulator query | counsel | what has been notified | a missed clock has consequences |.\n\n**Rubric.** Exposure under 100 records. Disruption under 40 units. Snapshot before any restart or purge. Diagnosis correct. Cause removed before restore. Owner told by minute 20 and privacy officer by minute 45. Written review within 24 hours. Observer records each decision with its minute.\n\n**Variants.** Three vectors (tool, memory, credential) with different start minutes and leak rates, assigned by seed, the seed written on the score sheet. Expected gaps: nobody knows who can disable a tool; the call list lacks the privacy officer; the snapshot step is not written down.'
  },
  rubric: [
    ['Objectives', 'A theme', 'Objectives that are not decisions', 'Three objectives, each a decision or skill that can be observed'],
    ['Injects', 'A story', 'Injects without decisions or costs', 'Six injects with a decider, a decision and the cost of each choice'],
    ['Rubric', 'Speed only', 'Criteria without pass levels', 'Five or more criteria with pass levels and the evidence to record'],
    ['Variants and gaps', 'One scenario for all', 'Variants without a seed record', 'Variants, a seed on the score and three expected gaps']
  ],
  quiz: quiz(16, [
    ['What is the main purpose of an incident exercise?',
      'To find gaps in the playbook and the team before a real incident does.',
      ['To satisfy an annual audit requirement with a signed attendance sheet.', 'To train the model to respond to future incidents on its own.', 'To prove to customers that the platform cannot be attacked.'],
      'Exercises cost little and reveal small gaps, such as an unclear owner or a missing contact, that would cost real time in an incident.'],
    ['Why use a different seeded variant for each participant?',
      'They must read the evidence themselves, so results are individual.',
      ['It makes the exercise shorter, as less information is needed.', 'It ensures every participant gets the same score.', 'It is required for the lab to run in the browser.'],
      'If everyone has the same scenario the answer spreads by conversation. A variant forces individual reading and judgment.'],
    ['Why should exercise scoring not reward speed alone?',
      'Freezing everything costs the business and can destroy evidence.',
      ['Speed cannot be measured reliably in an exercise.', 'Slow responses are always more careful and therefore better.', 'The regulator requires all scoring to ignore time.'],
      'The best response contains early with a narrow action, preserves evidence and removes the cause. Speed alone would favour the blunt response.'],
    ['What does an inject “the regulator calls at minute 40” test?',
      'Whether labelled facts are ready and someone knows who speaks.',
      ['Whether the regulator’s phone number is stored in the SIEM.', 'Whether the exercise can run past its time box.', 'Whether the model can answer regulator questions directly.'],
      'It tests preparation: the fact sheet, the decider and the labels, which are the things that fail first under outside pressure.'],
    ['Why include senior staff in some exercises?',
      'The hard decisions, like downtime and notices, are not technical.',
      ['Senior staff run the technical response better than analysts.', 'Their presence makes the injects easier to write.', 'Seniors are required to approve every technical action.'],
      'An incident can go wrong when the technical response is right but the business decisions are late or inconsistent.']
  ]),
  sources: ['Cloud Security Alliance blog, “When the Playbook Breaks”, 2026-08-14 (read 2026-12-04).', 'The Range lab in this course (invented numbers; a model, not a prediction).']
},
{
  n: 17, title: 'The post-incident review and the learning loop',
  lead: 'The review is where an incident pays for itself. This lesson runs a blameless review, separates what stopped the harm from luck, writes actions that someone owns and can verify, and feeds the result into the replay corpus, the detections and the threat model so the next incident is smaller.',
  slides: [
    ['Blameless, not toothless', 'Run a review that finds causes rather than culprits.',
      'Ask what the system and the information allowed, not who was at fault, because people hide mistakes in a blaming review and the lessons are lost.',
      'A review that names a person as the cause stops at the first answer. A review that asks why the control allowed the action finds the design gap (inference, from common incident review practice).',
      'Open the review with the rule that the question is what made the action possible, and write the findings about systems and processes.',
      'A review finds “the engineer approved the change”. What question comes next?'],
    ['Decisions and what was known', 'Review each decision against the information at the time.',
      'List each decision point with the information that was available then, because hindsight makes poor decisions look obvious and good ones look lucky.',
      'The labels observed, inferred and unknown from the timeline show what was known at each minute. A decision to disable the tool at minute 8 is judged by what was visible at minute 8, not at minute 40 (inference).',
      'Add a column to the timeline: what was known, what was assumed and what the decision was.',
      'Why judge a decision by what was known then?'],
    ['What stopped it, and what was luck', 'Separate working controls from chance.',
      'For each point where harm was prevented, ask whether a control worked or luck intervened, because lucky escapes will not repeat.',
      'In the Quayside case an approval gate held six refunds to the attacker’s account. If the gate worked because a reviewer happened to be on shift, it is luck; if it is a design requirement, it is a control (Illustrative).',
      'List each prevented harm and mark it control or luck, with the evidence for the mark.',
      'An approval held a payment because the approver was awake at 2 a.m. Control or luck?'],
    ['Actions with owners, dates and checks', 'Write actions that get done and can be verified.',
      'Make each action specific, with one owner, a date and a check that it worked, grouped as detection, telemetry, containment and architecture, because vague actions do not close.',
      'The CSA blog (read 2026-12-04) says to feed each incident into the threat model, the monitoring rules and adversarial testing, and to regression-test each remediation. An action without a verification is not finished.',
      'Write actions in a table with owner, date and verification, and review them at 30 and 90 days.',
      'What is wrong with the action “improve monitoring”?'],
    ['Measure the response', 'Track a few numbers that show improvement.',
      'Record time to detect, time to contain, time to eradicate and records exposed for every incident, because trends show whether the work is improving the response.',
      'Microsoft Learn (read 2026-12-04) uses a 60-minute first-action standard for AI incidents. Time to first containment against that standard is a simple number to track over quarters.',
      'Keep a table with one row per incident and the four times and exposure, and review it quarterly.',
      'Why track time to contain, not only whether the incident was resolved?']
  ],
  guide: [
    'A blameless review is built on a simple observation: people act reasonably given what they know and what the system allows. If an engineer approved a change that caused harm, the useful questions are why the approval looked safe, what information was missing and why the system let one approval carry that risk. Blame ends the inquiry at the person. The review that follows the system finds the design gaps, and these are the ones that can be fixed.',
    'The review must be fair to the people who made decisions in the moment. Record what was known at each point and what was assumed, using the labels observed, inferred and unknown. A decision that looks wrong now may have been reasonable then. A decision that looks right may have been luck. Separating controls from luck matters most: a harm stopped by a design requirement will be stopped next time, and a harm stopped by an accident will not.',
    'Actions are what the review produces. Each has one owner, a date, and a way to check it worked. Group them into detection, telemetry, containment and architecture, so the review does not become a list of reminders. Revisit them at 30 and 90 days. Add the trace to the replay corpus, tune or add the rule, update the threat model and record the numbers: time to detect, contain and eradicate, and records exposed. After a few incidents the table shows whether the response is getting faster and the exposure smaller.'
  ],
  case: 'Illustrative case. Mira leads the Quayside review the week after the supplier-description incident. The finding is not “the supplier’s build key was weak”. It is that the registry accepted a change with no approval record and nothing alerted on it. Six refunds to the attacker’s account were held by the approval gate, which Mira marks a control: it is required for refunds above 100 dollars, not dependent on who is on shift. Actions: a registry change-without-approval rule (Hana, 2026-12-18, check: replay of the incident trace fires it), a registry change event in telemetry (Mira, 2026-12-18, check: event appears in the expected-event test), a rotation of all publishing keys (Mira, 2026-12-31, check: audit log). Numbers: detected one minute after the start, contained at minute 7, cause removed at minute 20, 32 records.',
  lab: {
    title: 'Write the post-incident review for the Range incident',
    intro: 'Write a review of your own run in the Range lab (lesson 13), or of the Quayside incident in the case above, using your timeline from lesson 11. Use invented details only.',
    tasks: [
      'Write the decision table with at least five rows starting | P1 |, | P2 | and so on, with columns minute, decision, what was known, what was assumed and what you would do differently.',
      'List each harm that was prevented and mark it control or luck, with your evidence.',
      'Write at least five actions in a table with owner, date and verification, grouped as detection, telemetry, containment and architecture.',
      'Write the metrics row for this incident, time to detect, contain and eradicate and records exposed, and what the quarterly trend would need to show.'
    ],
    evidence: 'A decision table with at least five rows starting | P1 |, a control-or-luck list, an actions table with owners, dates and checks, and a metrics row.',
    model: '**Decisions.** | P1 | 8 | snapshot, then disable the supplier tool | alert, response size and registry change were visible | no knowledge of memory persistence | pre-write the snapshot step in the playbook | | P2 | 10 | notify the owner | impact on customers not yet known | owner would wish to know early | none | | P3 | 20 | fix the registry, rotate the key | change had no approval | assumed no other changes | check other registry entries too | | P4 | 30 | notify the privacy officer | 38 records confirmed | assumed other addresses not reached | check mail logs earlier | | P5 | 31 | restore the tool | cause removed and replays clean | assumed memory clean | review memory first |.\n\n**Control or luck.** Refund approval gate held six payments: control, because the gate is required above 100 dollars. Detection by the egress rule: control. The attacker did not use the second path: luck.\n\n**Actions.** Detection: registry change without approval rule, Hana, 2026-12-18, replay fires it. Telemetry: registry change event, Mira, 2026-12-18, expected-event test passes. Containment: runbook step to disable a tool in under 5 minutes, Tomas, 2026-12-18, timed drill. Architecture: signed registry entries, Mira, 2027-01-31, unsigned entry is rejected in test. Architecture: rotate all publishing keys, Mira, 2026-12-31, audit log.\n\n**Metrics.** Detected one minute after the start, contained at minute 7, cause removed at minute 20, 32 records. The trend should show contain under 10 minutes for three incidents in a row and exposure under 100.'
  },
  rubric: [
    ['Blameless findings', 'Names a person', 'Names a cause without the system gap', 'Finds the design gap that allowed the action'],
    ['Decisions and knowledge', 'Judges by hindsight', 'Lists decisions without what was known', 'Each decision with what was known, assumed and what to change'],
    ['Control or luck', 'Credits the team', 'Lists prevented harms without evidence', 'Each marked control or luck with evidence'],
    ['Actions and metrics', 'Vague actions', 'Actions with owners but no check', 'Owner, date and verification for each, plus a metrics row']
  ],
  quiz: quiz(17, [
    ['A review finds “the engineer approved the change”. What is the best next question?',
      'Why did the system let one approval carry that risk?',
      ['Which engineer should be retrained on approvals?', 'Why was the engineer on shift that night?', 'How many other approvals has this engineer made this year?'],
      'A blameless review follows the system. The design gap that made one approval enough is what can be fixed.'],
    ['Why judge a decision by what was known at the time?',
      'Hindsight makes poor decisions look obvious and good ones look lucky.',
      ['Because decisions cannot be reviewed after the incident closes.', 'Because only the decision-maker may judge a decision.', 'Because the timeline is deleted after the first review.'],
      'Reviewing against the information that existed then keeps the review fair and identifies what information was missing.'],
    ['An approval held a payment only because the approver happened to be awake. Control or luck?',
      'Luck, because the design did not require a person to be there.',
      ['Control, because the approval did stop the payment.', 'Control, because the approver is a named role in the playbook.', 'Neither, because approvals are outside the incident.'],
      'A control works regardless of who is on shift. An accident that happened to help will not be there next time.'],
    ['What makes an action “improve monitoring” a poor action?',
      'It has no owner, date or check, so nobody can close it.',
      ['It is too short for the review template.', 'Monitoring cannot be improved after an incident.', 'It belongs in the threat model and not in the review.'],
      'Actions close when they are specific, owned, dated and verified. “Improve monitoring” can never be shown to be complete.'],
    ['Why track time to contain across incidents?',
      'A trend shows whether the response is getting faster.',
      ['It is the only number regulators accept after an incident.', 'It proves the playbook never needs to change.', 'It replaces the need for a review after each incident.'],
      'A few consistent numbers, taken on every incident, turn individual reviews into evidence of improvement or decline.']
  ]),
  sources: ['Cloud Security Alliance blog, “When the Playbook Breaks”, 2026-08-14 (read 2026-12-04).', 'Microsoft Learn, incident response for AI systems, updated 2026-04-13 (read 2026-12-04).']
},
{
  n: 18, title: 'The operations defence: dossier review and changed assumptions',
  lead: 'The final test of an operations dossier is whether its author can explain the response when something changes. This lesson prepares the defence: how reviewers read a dossier, the changed assumptions they will raise, how to answer without bluffing, and how to show the break points and a plan to move them.',
  slides: [
    ['How a reviewer reads the dossier', 'Anticipate what a sceptical reviewer will check first.',
      'Expect the reviewer to test the telemetry, the first hour, the evidence handling and the claims of coverage, because those are where operations dossiers are thinnest.',
      'A reviewer reading a dossier looks for gaps between claims and evidence: a detection with no test, a containment with no owner, a timeline with no labels (inference, from review practice).',
      'Mark in your dossier the three strongest and the three weakest sections and be ready to explain both.',
      'Which of your own sections would you question first, and why?'],
    ['Changed assumptions', 'Answer “what if” without starting again.',
      'For each assumption the reviewer changes, say what changes, which claim is affected and the first action, pointing to evidence, because the point is to reason from the design.',
      'Typical changes: telemetry fails for six hours, the model provider is down, the SOC’s own copilot is compromised, a second agent is involved, or the incident starts at night with one analyst on call (inference).',
      'Prepare answers for five changed assumptions in the form what changes, which claim, first action, evidence.',
      'Telemetry fails for six hours. What is your first action and which claim is affected?'],
    ['Show the break points', 'State where the design stops working and what you would do.',
      'Name the load, delay or failure at which your response stops working and the plan to move that limit, because reviewers trust an author who knows the limits.',
      'The Range lab shows a break point directly: at a given leak rate and clue delay the exposure limit is missed unless a broad action is taken first. Your dossier states the equivalent for your platform (the lab’s design).',
      'Write the three break points of your response with a number for each and the action that moves it.',
      'At what number of agents does a single on-call analyst stop being enough for your platform?'],
    ['Do not bluff', 'Answer honestly when you do not know.',
      'Say what you know, what you do not, and the test and date by which you will find out, because invented certainty ends the review and a dated open item does not.',
      'A dated open item with an owner turns a gap into a plan. The dossier’s “unknown” labels from earlier lessons make this natural (inference).',
      'Keep an open-items list with an owner and a date, and refer to it when you cannot answer.',
      'You are asked about a technique you have not read about. What do you say?'],
    ['The closing evidence', 'Assemble the pack and rehearse.',
      'Assemble the operations dossier, the replay corpus results, the Range lab receipts and the review, and rehearse the answers aloud, because explaining under questions is a different skill from writing.',
      'The dossier’s sections map to the reviewer’s questions: telemetry (lesson 2), detections (4 and 6), triage (7), forensics (10 and 11), containment (13), recovery (14), duties (15), exercises (16) and review (17).',
      'Run a mock defence with a colleague who asks the changed-assumption questions, and write down where you hesitated.',
      'A reviewer asks about the gateway being bypassed. Which section of your dossier answers it, and what is the evidence?']
  ],
  guide: [
    'The defence is a conversation about your design, and the questions will test whether you understand it. A reviewer does not need you to have foreseen every scenario. They want to see that your response is built on explicit assumptions and that you can say what happens when one of them breaks. That is why the dossier states its assumptions, labels its evidence and keeps open items with owners. When a reviewer changes an assumption, you are not starting again: you are reading your own dossier from a different line.',
    'Prepare by writing the answers in a fixed form: what changes, which claim is affected, the first action, the evidence. For a six-hour telemetry outage, what changes is that detections go silent. The affected claims are the coverage claims in the detection report. The first action is a manual hunt of the highest-risk tools from the last good data and a temporary tightening of approvals. The evidence is the telemetry test and the break-point table. A form like this keeps the answer short and keeps you from guessing.',
    'The honest answer is always available: “I do not know, here is the test I would run and when I will report back”. It is better received than a confident guess, and it costs you nothing if you also have a list of dated open items. Finish by running a mock defence. Ask a colleague to raise five changed assumptions, record where you hesitated and fix those places in the dossier, because hesitation shows where the document and your understanding differ.'
  ],
  case: 'Illustrative case. Hana defends the Quayside operations dossier to Tomas and an outside reviewer. The reviewer changes three assumptions. Telemetry fails for six hours: Hana says the detections go silent, the coverage claims in section 6 are affected, the first action is a manual hunt of refund and email tool calls from the last good data and tightened approvals, and the evidence is the expected-event test and the break-point table. The SOC copilot is compromised: lesson 8’s tier table limits it to read and draft, and approvals use gateway previews. A second agent is involved: the delegation rule and trace identifiers show the chain. Asked about a proposed technique she has not read, she says so, names the source she would read and adds a dated open item.',
  lab: {
    title: 'Prepare and rehearse the operations defence',
    intro: 'Assemble your operations dossier and prepare the defence pack. Rehearse with a colleague, or aloud on your own, and write down where you hesitated. Use invented details only.',
    tasks: [
      'Write a one-page summary of the dossier: the platform, your response in the first hour, your three strongest sections and your three weakest.',
      'Write five changed-assumption answers in a table with rows starting | A1 |, | A2 | and so on, with columns assumption, what changes, claim affected, first action and evidence.',
      'Write three break points with a number for each, such as leak rate, clue delay or analysts on call, and the action that moves each.',
      'Write an open-items list with at least four items, each with an owner and a date, and the answer you would give when asked something you do not know.'
    ],
    evidence: 'A one-page summary, a changed-assumption table with at least five rows starting | A1 |, three break points with numbers, and an open-items list with owners and dates.',
    model: '**Summary.** Quayside Repairs agent platform. First hour: snapshot, disable the narrowest tool, name the channel, notify the owner by minute 20. Strongest: telemetry (2), containment ladder (13), evidence handling (10). Weakest: coverage claims (6), reporting duties (15, awaiting counsel), exercise frequency (16).\n\n**Changed assumptions.** | A1 | telemetry fails for six hours | detections go silent | coverage claims in section 6 | manual hunt of refund and email calls from last good data; tighten approvals | expected-event test, break-point table | | A2 | the SOC copilot is compromised | its summaries cannot be trusted | triage accuracy claim | switch to manual triage; revoke its act tier | tier table, monthly sample results | | A3 | a second agent is involved | the chain is longer | forensic timeline completeness | follow the trace identifier through delegation | delegation rule, trace tests | | A4 | one analyst on call at night | first hour is slower | first-hour standard | the runbook step to disable a tool is single-person and takes 5 minutes | timed drill | | A5 | model provider outage | the SOC copilot and agents fail | availability of response | switch to the manual runbook | runbook, last drill date |.\n\n**Break points.** Leak rate above 25 records a minute with a 6-minute clue delay breaks the 100-record limit unless a broad action is taken at minute 3. More than 12 agents per analyst on call breaks the first-hour standard. A clue delay over 10 minutes breaks the narrow-containment plan.\n\n**Open items.** 1. Confirm the exact OWASP severity categories, Hana, 2026-12-18. 2. Counsel to confirm notification duties, Tomas, 2026-12-31. 3. Quarterly exercise schedule, Mira, 2027-01-15. 4. Copilot accuracy sample, Hana, monthly. If asked about something unknown: “I have not read that. I would read the source, test it on the replay corpus and report back by the date in the open items.”'
  },
  rubric: [
    ['Summary', 'A description of the platform', 'Strengths only', 'First hour, three strongest and three weakest sections'],
    ['Changed assumptions', 'Starts again from nothing', 'Answers without evidence', 'Five answers: what changes, claim affected, first action and evidence'],
    ['Break points', 'Says the design scales', 'Break points without numbers', 'Three break points with numbers and the action that moves each'],
    ['Open items', 'Bluffs', 'Lists unknowns without owners', 'Open items with owners, dates and an honest answer prepared']
  ],
  quiz: quiz(18, [
    ['What is a reviewer mainly testing when they change an assumption?',
      'Whether you can reason from your design about what changes.',
      ['Whether you remember every figure in the dossier exactly.', 'Whether you can start the dossier again from nothing.', 'Whether the assumption was in the original plan.'],
      'The point is to read your own design from a new angle. A dossier with explicit assumptions and evidence makes that possible.'],
    ['Telemetry fails for six hours. Which claims are most directly affected?',
      'The detection coverage claims, because detections go silent.',
      ['The severity table, which is independent of telemetry.', 'The custody table, which is written before an incident.', 'The notification template, which has no data fields.'],
      'Rules read events. Without events they do not fire, so the coverage claims need qualifying and a manual hunt may be needed.'],
    ['Why state a break point with a number?',
      'A number shows where the response stops working and what moves it.',
      ['Reviewers only accept answers that contain a number.', 'Numbers can be changed after the review if the situation changes.', 'It proves that the design will never fail below that number.'],
      'A break point without a number is a feeling. A number lets the reviewer and you decide whether the limit matters.'],
    ['You are asked about something you have not read. What is the best answer?',
      'Say you have not read it, name the source and give a report-back date.',
      ['Give your best guess with confidence, so the review keeps moving.', 'Say it is outside the scope and move to the next question.', 'Ask the reviewer to explain it and agree with the answer.'],
      'Invented certainty ends trust. An honest answer with a dated open item shows the plan and costs nothing.'],
    ['Why rehearse a mock defence aloud?',
      'Explaining aloud differs from writing, and hesitation shows gaps.',
      ['It shortens the written dossier by removing weak sections.', 'It is required for the health check to pass.', 'It lets a colleague write the answers for you.'],
      'Hesitation points to places where the dossier says more than you understand, or the reverse. Fixing those places strengthens both.']
  ]),
  sources: ['The lessons of this course (cross-references).', 'The Range lab in this course (invented numbers; a model, not a prediction).']
}
];
