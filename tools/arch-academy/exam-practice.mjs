// Exam practice data for the Software Architecture Academy (cp55). All cases and questions are original Intellica work.
// Shape facts were read on 2026-11-29 (docs/CP55-EXAM-AND-COMPETITOR-REGISTER.md): the iSAQB advanced exam is a written assignment plus an oral defence,
// not multiple choice; the TOGAF Practitioner exam uses gradient-scored scenarios (5, 3, 1, 0 points). No real exam task or question is reproduced.
export const AREAS = ['Methodical', 'Technological', 'Communicative'];

export const SUBTASKS = [
  ['Quality requirements', 'Write the five most important quality goals and a measurable scenario for each (source, stimulus, environment, artefact, response, response measure).'],
  ['Solution strategy', 'In about one page, state the main decisions and approaches that shape the solution and which quality goal each serves.'],
  ['Context and building blocks', 'Show the system in its context (neighbours, interfaces) and decompose it into building blocks with one-line responsibilities.'],
  ['Runtime and cross-cutting', 'Describe one critical runtime scenario and the concepts used across blocks (for example security, persistence, error handling).'],
  ['Technology decisions', 'Record three technology decisions with options, criteria and consequences, marking assumptions.'],
  ['Evaluation', 'Check the design against the scenarios from subtask 1: where does it meet them, where is the risk, and what would you measure?']
];

export const TASKS = [
  { id: 'tool-library', kind: 'Information system', title: 'Tool Library',
    case: 'Illustrative case. A community tool library lends drills, ladders and sewing machines to 2,400 members from one depot. Members reserve tools online or at the desk, collect them, return them and sometimes pay late fees. Volunteers run the desk on rotating shifts. A grant requires the library to report loans by neighbourhood each quarter.',
    inputs: ['Business goal: double the number of loans in two years without more paid staff.', 'Stakeholders: members, desk volunteers, the manager, the grant funder, a local council that owns the depot.', 'Constraint: budget for hosting and tools is about 400 per month; two volunteer developers, evenings only.', 'Constraint: member data must stay in the country and be deleted two years after membership ends.', 'Risk: volunteers turn over every six months; knowledge is lost.', 'Interview note (manager): "On Saturday mornings the desk has a queue of 20 people and the screen takes ten seconds to load."', 'Missing on purpose: expected peak number of simultaneous desk users, and whether tools can be reserved for more than a week.'],
    strong: ['Quality scenarios include desk response time at peak (for example a search result within 2 seconds for 10 simultaneous desk users), volunteer learnability (a new volunteer completes a loan unaided in 15 minutes) and data deletion (all personal data removed within 30 days of the deadline).', 'The strategy chooses simple, well-known technology the volunteers can maintain, and says what it gives up.', 'The missing inputs are listed as assumptions with a sensible value each, and the assumptions agree with each other.', 'The evaluation names the weakest scenario and how it would be tested before launch.'] },
  { id: 'harbour-tickets', kind: 'Web system', title: 'Harbour Tickets',
    case: 'Illustrative case. A ferry operator sells tickets on a website and mobile browser. Most days about 500 tickets are sold; on four holiday mornings a year, a sale opens and 30,000 people arrive within ten minutes. Payment is through an external provider. Tickets are scanned at the quay by staff phones, sometimes without a signal.',
    inputs: ['Business goal: no oversold sailings and no double charging.', 'Stakeholders: passengers, quay staff, the finance team, the operator’s board, the payment provider.', 'Constraint: the payment provider limits the operator to 50 requests per second.', 'Constraint: card data must never be stored by the operator.', 'Risk: social media posts about failed sales cause reputational harm within minutes.', 'Interview note (operations): "Last year the site fell over after two minutes and we had to refund 600 customers by hand."', 'Missing on purpose: the number of seats per sailing, and how long a held seat may be reserved during payment.'],
    strong: ['Scenarios give numbers for peak load, consistency (no seat sold twice) and offline scanning, with response measures.', 'The strategy separates the queueing of arrivals from the booking core and explains how the 50-per-second limit shapes the design.', 'Decisions cover seat holding with an expiry, idempotent payments and offline ticket validation, each with options and consequences.', 'The evaluation identifies the provider limit as a risk and proposes a load test with the expected peak.'] },
  { id: 'coldchain-logger', kind: 'Embedded system', title: 'ColdChain Logger',
    case: 'Illustrative case. A small manufacturer builds a battery-powered temperature logger for vaccine fridges in rural clinics. The logger measures every minute, stores readings, shows a red light when the temperature leaves 2 to 8 degrees Celsius, and sends data to a gateway when a mobile signal exists. Nurses read the light; district managers read weekly reports.',
    inputs: ['Business goal: reduce spoiled vaccine stock by half in two years.', 'Stakeholders: nurses, district managers, the manufacturer, a regulator that audits records, a technician who replaces batteries.', 'Constraint: the battery must last at least 12 months in normal use.', 'Constraint: readings must be tamper-evident for audit.', 'Risk: signal is absent for days at some clinics.', 'Interview note (nurse): "I only trust the light if it is right every time. If it is wrong once, I stop looking at it."', 'Missing on purpose: how long readings must be kept, and the acceptable gap between reading and alert.'],
    strong: ['Scenarios give measures for battery life, alert delay (for example light within 2 minutes of a breach), data retention and loss of connectivity.', 'The strategy trades power use against alert speed explicitly, and chooses store-and-forward for data.', 'Decisions cover the firmware update approach, how timestamps are trusted without a network, and how tamper evidence is achieved, each with options.', 'The evaluation flags battery life and clock drift as risks and says how each would be measured on a prototype.'] }
];

// Rubric: three competence areas, each with three indicators; mark 0 (missing), 1 (partial) or 2 (strong).
export const RUBRIC = {
  Methodical: [
    ['Quality scenarios are measurable', 'Goals are adjectives with no numbers', 'Some scenarios have numbers', 'Each has source, stimulus, response and a response measure'],
    ['Decisions trace to goals', 'Decisions appear without reasons', 'Reasons given for some', 'Each decision names the goal, the options and the cost'],
    ['Assumptions are explicit', 'Missing inputs are ignored', 'Some assumptions are stated', 'All missing inputs are stated as assumptions that agree with each other']
  ],
  Technological: [
    ['Structure fits the goals', 'Blocks do not relate to the goals', 'Blocks cover the functions only', 'Blocks and interfaces visibly serve the hardest scenarios'],
    ['Technology choices are justified', 'Names of products only', 'A reason for some', 'Options, criteria, consequences and a fallback for each'],
    ['Evaluation finds real risk', 'Claims the design is fine', 'Lists generic risks', 'Names the weakest scenario and how to test it']
  ],
  Communicative: [
    ['Structure follows the subtasks', 'Hard to find the answers', 'Mostly follows them', 'One section per subtask, so a reader can compare with the task'],
    ['Diagrams explain', 'Diagrams without explanation', 'Diagrams and some text', 'Each diagram has a purpose line and is explained in text'],
    ['Right size for the reader', 'Padding or fragments', 'Uneven depth', 'Short, precise, with detail where the risk is']
  ]
};

// Oral defence practice: what a strong answer covers. Say your answer aloud for 90 seconds, then compare.
export const DEFENCE = [
  ['Methodical', 'Which quality goal drove your solution strategy most, and what did you give up for it?', 'Names one goal, names the specific decision it caused, and states a real cost (for example complexity, money or time to market).'],
  ['Methodical', 'You assumed a peak load. What if it is ten times higher?', 'Shows which scenarios break first, which decision to revisit, and how it would be detected early.'],
  ['Methodical', 'Which input in the task was missing, and how did you handle it?', 'Names the gap, the assumption, why that value is sensible and what would change if wrong.'],
  ['Methodical', 'Show me how one scenario leads to one decision.', 'Traces scenario, then approach, then building block, then evaluation, without jumping.'],
  ['Methodical', 'Which decision would you reverse first, and what would trigger that?', 'Names a decision, a measurable trigger and the cost of reversing.'],
  ['Methodical', 'How did you decide what to leave out?', 'Explains the prioritisation by risk and quality goal, and that omissions are recorded.'],
  ['Methodical', 'What did you validate and what only assume?', 'Separates evidence (tests, measures, documents) from judgement and says how to close the gap.'],
  ['Methodical', 'How would your approach change if the team doubled in size?', 'Discusses ownership, interfaces and decision rights, not only technology.'],
  ['Methodical', 'Where is your solution most likely to be wrong?', 'Honest, specific, and linked to a test or experiment.'],
  ['Methodical', 'How does the evaluation protect you from your own bias?', 'Uses the scenarios written before the design, and looks for disconfirming evidence.'],
  ['Technological', 'Why this decomposition and not a different one?', 'Compares at least one alternative on coupling, change and the key scenarios.'],
  ['Technological', 'What happens when the external service you depend on is unavailable?', 'Describes behaviour, timeouts, retries, and what the user sees.'],
  ['Technological', 'How does data flow and where is it stored, and who may see it?', 'Names stores, owners, retention and access rules; links to constraints.'],
  ['Technological', 'Which interface is most likely to change, and what protects you?', 'Names the interface, a versioning or isolation approach, and a test.'],
  ['Technological', 'How is your solution deployed and how is a faulty release undone?', 'Describes environments, release steps and a tested rollback.'],
  ['Technological', 'What is your single point of failure?', 'Identifies it honestly and states the mitigation or the accepted risk.'],
  ['Technological', 'Why did you choose this technology over the alternative?', 'Criteria, not preference: skills, cost, risk, fit to the scenarios, exit.'],
  ['Technological', 'How would you test your riskiest scenario before launch?', 'Specific load, fault or usability test with a pass threshold.'],
  ['Technological', 'Where could security fail in your design?', 'Names a trust boundary, a threat and a control, not a general statement.'],
  ['Technological', 'How will operations know it is unhealthy?', 'Names signals, thresholds and who is alerted.'],
  ['Communicative', 'Explain your solution to the manager in two minutes.', 'Starts with the problem and the decision, uses plain words, ends with the main risk and the ask.'],
  ['Communicative', 'Explain the same design to a new developer.', 'Uses building blocks and responsibilities; shows where to start reading and where change is dangerous.'],
  ['Communicative', 'Which diagram matters most and why?', 'Chooses one, says who it is for and what decision it supports.'],
  ['Communicative', 'I disagree with your decision. Convince me.', 'Listens, restates the concern, answers with evidence and conditions, concedes where fair.'],
  ['Communicative', 'What would you tell the funder about the biggest risk?', 'Plain consequence, likelihood, what you will do, and the date you will know.'],
  ['Communicative', 'How would you keep this documentation useful for a year?', 'Owner, review rhythm, small size, links to decisions.'],
  ['Communicative', 'Which part of your paper would a reader find hardest, and why?', 'Self-aware, with a fix such as a clearer structure or a glossary.'],
  ['Communicative', 'How do you handle a stakeholder who asks for something that conflicts with a quality goal?', 'Interests before positions, options, a trade-off recorded, a no with an alternative.'],
  ['Communicative', 'What did you learn while writing this that changed your design?', 'A concrete change and what prompted it.'],
  ['Communicative', 'If you had one more week, what would you add?', 'A prioritised, risk-based answer rather than more diagrams.']
];

// Gradient-scored enterprise scenarios. Options are listed best, second, third, worst (5, 3, 1, 0 points). The page shows them in a fixed rotated order.
export const SCENARIOS = [
  { id: 'E01', topic: 'Strategy', stem: 'Your organisation has grown by acquisition and now runs three order systems. The executive team asks for an architecture strategy. Which opening move is best?', options: [
    ['Write a one-paragraph diagnosis of the core problem with one number, then a guiding policy that rules something out.', 'A diagnosis and a policy are the core of a strategy; the number makes it checkable.'],
    ['List the target technologies for the next three years.', 'A technology list is an output, not a strategy; it names no problem and no choice.'],
    ['Survey every team about what they want from architecture.', 'Useful input, but it collects wishes and does not choose anything.'],
    ['Ask each system owner to write their own roadmap and merge them.', 'It produces a bundle of local plans with no shared choice, and the clash is left for later.']] },
  { id: 'E02', topic: 'Business case', stem: 'You propose a shared payments service. The finance director says, "Give me one number for the saving." What is the best response?', options: [
    ['Give a range with the three assumptions that move it most, and compare with doing nothing.', 'A range with visible assumptions and a baseline is honest and testable.'],
    ['Give your best single estimate and offer to refine it later.', 'A single number invites false precision, though it is at least a number.'],
    ['Explain that architecture benefits cannot be quantified.', 'It is unhelpful: some benefits can be bounded, and the case then relies on trust.'],
    ['Quote a saving percentage from a vendor brochure.', 'It uses someone else’s selling figure that does not describe your systems.']] },
  { id: 'E03', topic: 'Roadmap', stem: 'A product lead asks you to promise delivery dates for all nine roadmap items. What is the best approach?', options: [
    ['Commit dates only for the items in now, show next and later as options with triggers, and say how items move.', 'Certainty falls with distance, so detail should too.'],
    ['Give dates for the first three items and say the rest are not planned.', 'It is close, but it leaves the rest with no trigger or reason to keep.'],
    ['Give dates for all nine, with a note that they may change.', 'The note is ignored; dates become promises.'],
    ['Decline to show a roadmap at all.', 'It hides the plan, and the executives lose their view of order and trade-offs.']] },
  { id: 'E04', topic: 'Stakeholders', stem: 'The vendor-onboarding lead refuses to use the shared notification service because a past shared service slowed her releases. What should you do first?', options: [
    ['Ask what she needs to protect, then offer options such as a pilot with a service level and a named reviewer role.', 'Interests come before positions; options can meet both sides.'],
    ['Escalate to the CTO to require compliance.', 'It may win the decision and lose the relationship; escalate only after trying options and telling her first.'],
    ['Explain the benefits of the shared service in a presentation.', 'It argues your position without hearing hers.'],
    ['Exempt her team permanently.', 'It ends the conflict by giving up the policy, and it sets a precedent.']] },
  { id: 'E05', topic: 'Sourcing', stem: 'Teams want to build their own identity service. Identity is a common, widely sold capability. What is the best advice?', options: [
    ['Lean to buy, count five-year cost including the cost of leaving, and record an exit plan.', 'Common capabilities are usually better bought, with the exit planned before signing.'],
    ['Allow it if the team believes it can build it quickly.', 'Belief is not evidence, and the running cost continues after the build.'],
    ['Buy the cheapest option on the market.', 'Price alone ignores integration, control and the way out.'],
    ['Build it, since control is always better.', 'Control has a price and is not always needed; you spend your best people on a commodity.']] },
  { id: 'E06', topic: 'Risk appetite', stem: 'Six risks across five systems share one payment provider. The risk registers list them separately. What is the most useful action?', options: [
    ['Group them by cause, treat the provider as one large risk, and compare it with the stated appetite.', 'Shared causes are one risk; comparing with the appetite gives a decision.'],
    ['Reduce each risk separately in its own system.', 'It spends effort six times on one cause.'],
    ['Accept all six because each has a low score.', 'Low scores in separate registers hide a high combined risk.'],
    ['Remove the risks from the registers to avoid confusion.', 'It hides the problem from decision makers.']] },
  { id: 'E07', topic: 'Regulation', stem: 'A regulation date moves by a year. What is the best response from the architecture group?', options: [
    ['Update the regulatory map, the roadmap and the board report, and record the change and the reason.', 'A moved date touches several plans, and the record shows why.'],
    ['Ignore the change until a lawyer confirms the new date.', 'Waiting for certainty leaves the plans out of date in the meantime; mark it to confirm and update.'],
    ['Relax all compliance work to the new date.', 'Some capabilities serve several duties and the cheap work is still worth doing.'],
    ['Cancel the compliance projects.', 'It confuses a delay with a removal.']] },
  { id: 'E08', topic: 'AI evidence', stem: 'The CTO wants to roll an AI coding tool out to all 40 engineers after reading a vendor claim of large time savings. What is the best advice?', options: [
    ['Run a time-boxed pilot with two teams, a baseline, speed and quality measures and a stop rule, and compare the results with your own data.', 'Results vary by setting, so local evidence matters.'],
    ['Approve the rollout and measure later.', 'Without a baseline there is nothing to compare with.'],
    ['Reject the tool because studies show it slows people down.', 'Studies are small and context specific, so a flat rejection is also a claim without local evidence.'],
    ['Let each engineer decide and report their impressions.', 'Impressions are weak evidence; in one trial, developers believed they were faster when they were not.']] },
  { id: 'E09', topic: 'Agent operations', stem: 'Two agents share a single service key, and one of them takes an action that cannot be traced. What should be done?', options: [
    ['Give each agent its own identity with short-lived credentials and least access, and name an accountable owner.', 'Identity and ownership make actions attributable and limited.'],
    ['Add a log line to both agents.', 'A log without separate identities still cannot say who acted.'],
    ['Ask the agents to report their own actions.', 'It relies on the system under review to audit itself.'],
    ['Rotate the shared key weekly.', 'It limits exposure but leaves attribution broken.']] },
  { id: 'E10', topic: 'Reviews', stem: 'Teams complain that every change gets the same long architecture review. What is the best change?', options: [
    ['Match the review depth to risk factors such as data, cost, regulation and reversibility, and publish the rule.', 'Proportionate review saves time and still catches risk.'],
    ['Drop reviews for teams with a good record.', 'Reasonable, but risk should decide, not reputation alone.'],
    ['Shorten all reviews to 15 minutes.', 'It shortens high risk reviews that need depth.'],
    ['Keep the process and ask teams to be patient.', 'It ignores the feedback that the process is not working.']] },
  { id: 'E11', topic: 'Measures', stem: 'Two quarters after introducing a paved road, weeks to add a payment method fell from 10 to 8. The head of product asks if the road caused it. What is the best answer?', options: [
    ['Say the trend is encouraging, set out what else changed, and compare teams on and off the road before claiming a cause.', 'Honest about what the data cannot show.'],
    ['Say yes, the road caused it.', 'It claims a cause from two quarters of data.'],
    ['Say that architecture cannot be measured.', 'It dismisses evidence that is available.'],
    ['Change the measure to something that looks better.', 'It games the measure.']] },
  { id: 'E12', topic: 'Acquisition', stem: 'Your company buys a small rival. On day one the integration lead wants to connect all systems at once. What should you advise?', options: [
    ['Secure identity and access and set data rules first, then choose absorb, coexist or replace per capability.', 'Day one must be safe; integration can be staged.'],
    ['Connect everything quickly so the savings start sooner.', 'Connecting before access and data rules spreads risk.'],
    ['Leave the systems entirely separate for two years.', 'It avoids risk, but loses integration and savings with no plan.'],
    ['Replace all of the target’s systems with yours immediately.', 'It disrupts the business and ignores what the target does better.']] },
  { id: 'E13', topic: 'Continuity', stem: 'Ordering, notifications and the refund assistant all rely on one cloud region and one identity provider. What is the most valuable first step?', options: [
    ['Set recovery targets by capability from business cost, then plan and rehearse the way through for the shared failure points.', 'Targets come from the business and rehearsals find gaps.'],
    ['Buy more servers in the same region.', 'It adds capacity but not independence.'],
    ['Write a long disaster plan and file it.', 'An untested plan is a hope.'],
    ['Accept the risk without telling anyone.', 'The board should decide to accept a risk like this.']] },
  { id: 'E14', topic: 'Platform adoption', stem: 'Only two of six teams use the new paved road. The platform lead wants to mandate it. What is the best advice?', options: [
    ['Interview the other teams, find what slows them, fix the road and measure adoption by choice before considering a mandate.', 'Adoption by mandate is not proof of value.'],
    ['Mandate it with a deadline, since consistency matters.', 'Compliance without value breeds workarounds.'],
    ['Publish a league table of teams by adoption.', 'It shames teams and teaches nothing.'],
    ['Stop investing in the road.', 'It gives up without learning why teams avoid it.']] },
  { id: 'E15', topic: 'Communication', stem: 'You must brief the board on a delay in the main programme. What is the best opening?', options: [
    ['State the delay, its effect, what you are doing about it, and the decision you need.', 'Boards remember surprises; lead with the ask and the plan.'],
    ['Open with the history of the programme and the reasons for the delay.', 'It buries the point and invites defence.'],
    ['Report only the parts that are on track.', 'It hides bad news and costs trust later.'],
    ['Send the technical status report without comment.', 'The board needs consequences and a decision, not component details.']] },
  { id: 'E16', topic: 'Practice', stem: 'The architecture practice has a weekly forum that nobody finds useful. What should the lead architect do?', options: [
    ['Ask what it is for, set a purpose and a measure such as decisions made, and close it if it does not earn its time.', 'Every forum costs many people’s time.'],
    ['Keep it as it is, since consistency builds habit.', 'Habit is not value.'],
    ['Make attendance mandatory.', 'It treats the symptom and adds more wasted time.'],
    ['Replace it with a daily meeting.', 'It makes the problem seven times larger.']] }
];
export const SCENARIO_RULES = { perMock: 8, minutes: 90, points: [5, 3, 1, 0], pass: 0.6 };
