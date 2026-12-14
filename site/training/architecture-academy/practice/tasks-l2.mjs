// Level 2 do-it-now tasks: one short auto-checked task for each section lesson of the arc42 course (Mastering arc42), in the same running case, ClinicBook.
// Lesson numbers follow the Level 2 lesson order of the academy (see tools/arch-academy/curriculum-map.mjs). The 25-minute lab in the course stays; these tasks come first.
const Y = (t, why) => ({ t, yes: true, why }), N = (t, why) => ({ t, yes: false, why });
const M = (t, a, why) => ({ t, a, why });
const spot = (ask, change, pool, yes = [2, 3], no = [2, 3]) => ({ kind: 'spot', ask, change, pool, pick: { yes, no } });
const match = (ask, change, options, pool, pick = 6) => ({ kind: 'match', ask, change, options, pool, pick });
const lint = (ask, change, rules, sources, minWords) => ({ kind: 'lint', ask, change, rules, sources, minWords });
const order = (ask, change, steps, why) => ({ kind: 'order', ask, change, steps, why });
const opt = (id, label, v) => ({ id, label, v });
const choose = (ask, change, variants) => ({ kind: 'choose', ask, change, variants });
const R = (id, label, re) => ({ id, label, re });

export const TASKS_L2 = [
  { id: '2-3', level: 2, lesson: 3, title: 'Section 1: what belongs in goals?',
    account: 'In two sentences: which stakeholder would be hurt most if the goals were left out, and why?',
    hints: ['Section 1 holds the task description, the top quality goals and the stakeholders. It does not hold how the system works inside.', 'Ask: would a reader who has not seen the code need this to understand why the system exists?', 'A stakeholder is a person or group with an expectation. Match each to the expectation that matters most to them.'],
    rounds: [
      spot('Tick each statement that belongs in Section 1, Introduction and goals.', null, [
        Y('ClinicBook lets patients of small clinics book, change and cancel appointments.', 'The task description.'),
        Y('The top quality goal is a confirmation within 2 seconds at the desk.', 'A top quality goal.'),
        Y('Receptionists, clinic owners and patients are the main stakeholders.', 'Stakeholders.'),
        Y('Patient data of one clinic must never be visible to another clinic.', 'A top quality goal with a clear meaning.'),
        N('Booking calls Calendar through a published interface.', 'Structure: Section 5.'),
        N('The database runs in two zones.', 'Deployment: Section 7.'),
        N('The reminder job runs every minute.', 'A runtime detail: Section 6.'),
        N('Times are stored in UTC.', 'A concept used by many blocks: Section 8.'),
      ]),
      match('Match each stakeholder to what they expect.', 'Change: the team starts a stakeholder table.', ['Fast calendar at the desk', 'Records handed over on request', 'A reminder before the visit', 'Proof of who changed what'], [
        M('Receptionist', 'Fast calendar at the desk', 'Works with patients waiting.'),
        M('Patient', 'A reminder before the visit', 'Wants not to forget.'),
        M('Regulator', 'Records handed over on request', 'Sets the export rule.'),
        M('Auditor', 'Proof of who changed what', 'Checks the trail.'),
      ], 4),
    ] },
  { id: '2-4', level: 2, lesson: 4, title: 'Section 2: constraints',
    account: 'In two sentences: why is a constraint different from a decision the team made?',
    hints: ['A constraint is set from outside the team. A decision is chosen and can be revisited.', 'Technical constraints come from technology, organisational ones from the company, conventions from agreed standards.', 'Ask who could change it. If only someone outside, it is a constraint.'],
    rounds: [
      match('Place each statement in a kind of constraint, or mark it as a decision.', null, ['Technical', 'Organisational', 'Convention', 'A decision, not a constraint'], [
        M('The hosting provider offers no servers outside the region.', 'Technical', 'Set by the provider.'),
        M('The team of four cannot run its own data centre.', 'Organisational', 'Set by the organisation.'),
        M('All documentation follows the arc42 template.', 'Convention', 'An agreed standard.'),
        M('We chose a modular monolith.', 'A decision, not a constraint', 'The team chose and can change it.'),
        M('Patient data stays in the country by clinic contract.', 'Organisational', 'Set by a contract.'),
        M('We chose an external payment provider.', 'A decision, not a constraint', 'The team chose it.'),
        M('Code is reviewed by a second person before release.', 'Convention', 'An agreed working rule.'),
        M('The messaging provider allows 10 messages per second.', 'Technical', 'A limit set outside.'),
      ]),
      spot('A new region joins. Tick each statement that is a constraint.', 'Change: a second region with its own rules.', [
        Y('Records of the new region must be deleted after its retention period, by law.', 'Set by law.'),
        Y('The new region’s clinics require a local language on receipts.', 'Set by the customer.'),
        Y('The cloud provider has no zone in the new region.', 'A technical limit.'),
        N('We will store the new region’s data in a separate database.', 'A decision.'),
        N('We will translate receipts with a library.', 'A decision.'),
        N('We prefer to deploy on Fridays.', 'A preference.'),
      ], [2, 3], [2, 3]),
    ] },
  { id: '2-5', level: 2, lesson: 5, title: 'Section 3: context and scope',
    account: 'In two sentences: what would go wrong if a neighbour were missing from the context view?',
    hints: ['The context view shows the system as one box and everything outside it that exchanges data with it.', 'Each neighbour needs a label for what crosses the line.', 'Things inside the system, such as the Calendar block, do not belong in the context view.'],
    rounds: [
      spot('Tick each element that belongs on the context view of ClinicBook.', null, [
        Y('Patient (books and cancels)', 'An outside person.'),
        Y('Receptionist (manages the day)', 'An outside person.'),
        Y('Payment provider (takes deposits)', 'An outside system.'),
        Y('Messaging provider (delivers reminders)', 'An outside system.'),
        N('Calendar block', 'Inside the system.'),
        N('Booking database', 'Inside the system.'),
        N('The reminder queue', 'Inside the system.'),
      ], [3, 4], [2, 3]),
      spot('Tick each defect in this context view.', 'Change: the team reviews its first context view.', [
        Y('The payment provider is missing, though deposits are taken.', 'A missing neighbour.'),
        Y('Arrows have no labels, so nobody can say what crosses.', 'Unlabelled interfaces.'),
        Y('Calendar and Reminders are drawn as neighbours.', 'They are inside the system.'),
        N('Each neighbour has a one-line description.', 'Good practice.'),
        N('The boundary says what is out of scope.', 'Good practice.'),
        N('Arrows show the direction of the data.', 'Good practice.'),
      ], [2, 3], [2, 3]),
    ] },
  { id: '2-6', level: 2, lesson: 6, title: 'Section 4: solution strategy',
    account: 'In two sentences: which strategy was hardest to link to a quality goal, and what did you decide?',
    hints: ['The solution strategy lists the few big choices and says which quality goal each serves.', 'A strategy with no goal behind it is a habit, not a strategy.', 'Match each goal to the choice that serves it most directly.'],
    rounds: [
      match('Match each quality goal to the strategy that serves it.', null, ['Cache today’s calendar slots', 'Queue reminders and retry', 'Clinic id on every record, checked in one place', 'Hold a slot while the deposit is pending', 'Use the payment provider’s hosted form'], [
        M('A confirmation within 2 seconds at the desk', 'Cache today’s calendar slots', 'Fewer reads on the slow path.'),
        M('Reminders still go out after a provider outage', 'Queue reminders and retry', 'Keeps and resends.'),
        M('One clinic never sees another clinic’s data', 'Clinic id on every record, checked in one place', 'A rule decided once.'),
        M('No double booking while a payment is slow', 'Hold a slot while the deposit is pending', 'Protects the slot.'),
        M('ClinicBook never holds card data', 'Use the payment provider’s hosted form', 'Keeps card data outside.'),
      ], 5),
      spot('Tick each strategy line that has no quality goal behind it.', 'Change: the team reviews its strategy table.', [
        Y('We use the latest framework version.', 'No goal.'),
        Y('We prefer a layered folder structure.', 'No goal.'),
        Y('We like short functions.', 'A coding habit, no goal.'),
        N('A queue holds reminders so a provider outage loses none (goal: delivery).', 'Linked to a goal.'),
        N('A cache holds slots for 30 seconds (goal: confirmation within 2 seconds).', 'Linked to a goal.'),
        N('One check of the clinic id (goal: separation of clinics).', 'Linked to a goal.'),
      ], [2, 3], [2, 3]),
    ] },
  { id: '2-8', level: 2, lesson: 8, title: 'Section 5: describe a building block',
    account: 'In two sentences: what is the one thing a reader needs to know about a block before they can use it?',
    hints: ['A block description says what the block is responsible for, how others reach it and what it does not do.', 'Avoid words such as stuff and things; say what the block owns.', 'One short paragraph is enough for each block.'],
    rounds: [
      lint('Rewrite the one-line description of the Booking block so a new developer can use it.', null, [R('resp', 'Says what the block is responsible for (owns, is responsible for, handles)', '\\b(owns?|is responsible for|responsible for|handles?)\\b'), R('iface', 'Says how others reach it (interface, calls, called by)', '\\b(interface|calls?|called by|through)\\b'), R('limit', 'Says what it does not do (does not, never, only)', '\\b(does not|never|only|not)\\b'), R('stuff', 'Avoids empty words (stuff, things, various, etc)', '^(?!.*\\b(stuff|things?|various|etc)\\b)')], [
        { bad: 'Booking: the booking stuff.', keep: ['booking'], model: 'Booking owns the creation, change and cancellation of appointments. Other blocks reach it through its published interface. It does not store card data and does not send messages.' },
        { bad: 'Reminders: various things around messages.', keep: ['reminder'], model: 'Reminders owns the schedule and sending of reminders. Booking calls it through its published interface when an appointment changes. It does not decide appointment times and does not store patient records.' },
      ], 14),
      order('Put the steps of the Level 1 refinement of Booking in order.', 'Change: Booking grows too large and the team refines it.', [
        'Name the responsibilities Booking has today',
        'Group the responsibilities that change together',
        'Name a child block for each group with one sentence of responsibility',
        'Define the interface between the child blocks',
        'Check that every requirement for Booking still has exactly one owner',
      ], 'Responsibilities first, then groups, then names, then the interface, then a check.'),
    ] },
  { id: '2-9', level: 2, lesson: 9, title: 'Section 6: the runtime view',
    account: 'In two sentences: where in the flow did you decide to show a failure, and why there?',
    hints: ['A runtime view follows one scenario through the blocks in time order.', 'Show at least one failure path for the most important flow.', 'Name who calls whom at each step.'],
    rounds: [
      order('Put the steps of “confirm a booking” in order.', null, [
        'The receptionist presses Confirm in the web page',
        'Booking asks Calendar to hold the slot',
        'Booking asks Payments to take the deposit',
        'Payments answers with the result',
        'Booking confirms the appointment and releases the hold',
        'Reminders is told to schedule the reminder',
      ], 'The request, the hold, the deposit, its result, the confirmation, then the reminder.'),
      spot('The deposit times out. Tick each statement a good runtime view of this failure would show.', 'Change: the same flow, now with a payment provider that does not answer.', [
        Y('Booking waits at most 3 seconds, then keeps the hold.', 'A time limit.'),
        Y('The receptionist sees that the deposit is pending.', 'What the user sees.'),
        Y('A retry uses the same request key, so a deposit is charged once.', 'A safe retry.'),
        N('The system shows a technical error code.', 'Nobody can act on it.'),
        N('The hold is released immediately, and the slot may go to someone else.', 'Loses the slot.'),
        N('Booking waits until the provider answers, however long.', 'No limit.'),
      ], [3, 3], [2, 3]),
    ] },
  { id: '2-10', level: 2, lesson: 10, title: 'Section 7: the deployment view',
    account: 'In two sentences: what does your deployment view show that the building-block view cannot?',
    hints: ['Deployment shows where each block runs, not what it does.', 'Put blocks on nodes and name the zones.', 'Check what a lost node or a lost zone would take with it.'],
    rounds: [
      match('Place each part of ClinicBook where it runs.', null, ['Web nodes in two zones', 'Managed database with a standby', 'Outside provider, not ours', 'Scheduled job node'], [
        M('Booking, Calendar and Accounts', 'Web nodes in two zones', 'The application blocks.'),
        M('Patient records', 'Managed database with a standby', 'Stored data.'),
        M('Payment provider', 'Outside provider, not ours', 'Outside.'),
        M('Messaging provider', 'Outside provider, not ours', 'Outside.'),
        M('The 24-hour reminder job', 'Scheduled job node', 'A timed job.'),
      ], 5),
      spot('Tick each risk a deployment view should make visible.', 'Change: the team reviews its first deployment view.', [
        Y('Both web nodes are in the same zone.', 'One zone loss stops both.'),
        Y('The standby database is in the same zone as the main one.', 'Same loss.'),
        Y('The scheduled job runs on one node only.', 'A single point of failure.'),
        N('The Confirm button is blue.', 'Not deployment.'),
        N('The reminder wording says Hello.', 'Not deployment.'),
        N('Calendar uses a cache for today’s slots.', 'A structure and strategy matter.'),
      ], [2, 3], [2, 3]),
    ] },
  { id: '2-11', level: 2, lesson: 11, title: 'Section 8: cross-cutting concepts',
    account: 'In two sentences: which concept would have been written twice without this section?',
    hints: ['A concept belongs in Section 8 when two or more blocks use it.', 'If only one block uses it, describe it with that block.', 'Write the rule once and point to it from the blocks.'],
    rounds: [
      spot('Tick each topic that deserves a concept in Section 8.', null, [
        Y('How times and time zones are stored and shown.', 'Used by Booking, Calendar and Reminders.'),
        Y('Who may see which clinic’s data.', 'Every block.'),
        Y('How a failed call is retried and logged.', 'Every block that calls out.'),
        Y('The format of log lines.', 'Every block.'),
        N('The order of fields on the booking form.', 'One block.'),
        N('How Calendar caches today’s slots.', 'One block.'),
        N('The wording of the reminder message.', 'One block.'),
        N('The receipt template.', 'One block.'),
      ]),
      match('For each concept, name the blocks that must follow it.', 'Change: the team writes the first concepts down.', ['Every block', 'Booking and Calendar', 'Reminders only'], [
        M('Access check by clinic id', 'Every block', 'Used everywhere.'),
        M('How a slot is held and released', 'Booking and Calendar', 'Two blocks.'),
        M('The reminder retry schedule', 'Reminders only', 'One block.'),
        M('Log format', 'Every block', 'Used everywhere.'),
      ], 4),
    ] },
  { id: '2-13', level: 2, lesson: 13, title: 'Section 9: write the decision',
    account: 'In two sentences: what would make you revisit this decision?',
    hints: ['A decision record has context, decision, alternatives and consequences.', 'Add what would make you revisit the decision, so it does not outlive its reasons.', 'Name the cost in the consequences, not only the benefit.'],
    rounds: [
      lint('Write a decision record for keeping all clinics in one database.', null, [R('context', 'Has a Context part', 'context'), R('decision', 'Has a Decision part', 'decision'), R('alt', 'Has an Alternatives part', 'alternativ'), R('cons', 'Has a Consequences part', 'consequence'), R('revisit', 'Says what would make you revisit it', 'revisit|reconsider|review (it )?when|until')], [
        { bad: 'We use one database for all clinics.', keep: ['database', 'clinic'], model: 'Context: ClinicBook has five clinics and a small team. Decision: keep all clinics in one database, with a clinic id on every record. Alternatives: one database per clinic, or one per region. Consequences: one place to back up and change, and a mistake in the clinic id check would expose data. Revisit when a clinic needs its data in another country, or when there are 50 clinics.' },
      ], 18),
      spot('Tick each statement that should have a decision record.', 'Change: the team decides which choices to record.', [
        Y('Payments go through an external provider.', 'Costly to reverse and shapes many parts.'),
        Y('Reminders are queued and retried.', 'Shapes behaviour under failure.'),
        Y('Clinics share one database.', 'Where data lives.'),
        N('The Confirm button is blue.', 'Cheap to change.'),
        N('A helper trims spaces from names.', 'Code detail.'),
        N('The list shows ten rows per page.', 'Cheap to change.'),
      ], [2, 3], [2, 3]),
    ] },
  { id: '2-14', level: 2, lesson: 14, title: 'Section 10: quality requirements you can test',
    account: 'In two sentences: which of your scenarios would be hardest to test, and what would you add?',
    hints: ['A quality scenario names a stimulus, a response and a measure.', 'If you cannot imagine a test with a pass or a fail, there is no measure yet.', 'Say who does what, within how long.'],
    rounds: [
      spot('Tick each quality statement that can be tested as written.', null, [
        Y('When a receptionist confirms a booking, the confirmation appears within 2 seconds for 95% of requests.', 'A stimulus, a response and a measure.'),
        Y('When a provider outage ends, queued reminders are sent within 30 minutes.', 'Measurable.'),
        Y('A request for another clinic’s record is refused in 100% of tests.', 'Measurable.'),
        N('The system should be fast.', 'No measure.'),
        N('The system should be secure.', 'No measure.'),
        N('The calendar should feel responsive.', 'No measure.'),
      ], [2, 3], [2, 3]),
      lint('Write one quality scenario for exporting a patient’s records.', 'Change: a new region adds an export deadline.', [R('act', 'Says who or what triggers it (when a...)', '\\bwhen (a|an|the)\\b'), R('num', 'Has a number', '\\d'), R('unit', 'Gives the number a unit', '\\b(seconds?|minutes?|hours?|days?|percent|records?)\\b|%'), R('vague', 'Avoids vague words (fast, secure, reliable, always...)', '^(?!.*\\b(fast|quick(ly)?|secure|reliabl\\w+|always|easy|good)\\b)')], [
        { bad: 'Export should be quick and complete.', keep: ['export', 'record'], model: 'When a clinic administrator requests an export of a patient’s records, the system delivers every record within 24 hours for 100% of requests.' },
      ], 14),
    ] },
  { id: '2-15', level: 2, lesson: 15, title: 'Sections 11 and 12: risks and terms',
    account: 'In two sentences: which risk would you do something about first, and what?',
    hints: ['A risk can still happen. Technical debt has already happened and is paid with time.', 'A glossary entry fixes one meaning for a term the readers might read in two ways.', 'A risk statement has a cause, an effect and an action with an owner.'],
    rounds: [
      match('Place each item in Risks, Technical debt or Glossary.', null, ['Risk', 'Technical debt', 'Glossary'], [
        M('The payment provider may raise its fees next year.', 'Risk', 'It may happen.'),
        M('The reminder job has no tests and nobody dares to change it.', 'Technical debt', 'Already a cost today.'),
        M('“Slot” means a bookable time on one clinician’s calendar.', 'Glossary', 'Fixes a meaning.'),
        M('The only developer who knows Payments may leave.', 'Risk', 'May happen.'),
        M('Two blocks both write the reminder time, and we keep fixing the mismatch.', 'Technical debt', 'A known flaw with a running cost.'),
        M('“Hold” means a slot kept for a patient for 10 minutes.', 'Glossary', 'Fixes a meaning.'),
      ]),
      lint('Write the payment-provider risk with a cause, an effect and an action.', 'Change: a risk has to be written so someone can own it.', [R('cause', 'Says the cause (because, if)', '\\b(because|if|when|since)\\b'), R('effect', 'Says the effect (then, could, would, result)', '\\b(then|could|would|result|lead)\\b'), R('act', 'Names an action or an owner (action, owner, we will, mitigat)', '\\b(action|owner|we will|will|mitigat\\w+)\\b')], [
        { bad: 'Payment provider risk.', keep: ['payment', 'provider'], model: 'If the payment provider is unavailable for more than 10 minutes, then deposits cannot be taken and receptionists book on paper. Action: the team lead will add a pending-deposit state by the end of March.' },
      ], 14),
    ] },
  { id: '2-16', level: 2, lesson: 16, title: 'Check an AI-drafted section',
    account: 'In two sentences: which unsupported claim would a busy reader have believed, and what stopped you?',
    hints: ['An AI draft is a proposal. Check each claim against the source, not against how it sounds.', 'Numbers, names and “always” are where drafts go wrong.', 'The cheapest check that is strong enough is best: a search in the code or the decision records.'],
    rounds: [
      spot('Source facts: Booking, Calendar, Payments, Reminders, Accounts and Admin are the six blocks. Reminders is called by Booking. Deposits go through an external provider. One database. Tick each claim in the AI-drafted Section 5 that the source does NOT support.', null, [
        Y('Reminders reads the Booking tables directly.', 'The source says Booking calls Reminders.'),
        Y('Payments stores card numbers.', 'The source says an external provider takes deposits.'),
        Y('Each clinic has its own database.', 'The source says one database.'),
        Y('There is a seventh block called Analytics.', 'The source lists six.'),
        N('Booking calls Reminders when an appointment changes.', 'Supported.'),
        N('Accounts and Admin are separate blocks.', 'Supported.'),
        N('An external provider takes the deposits.', 'Supported.'),
      ], [2, 3], [2, 3]),
      choose('Choose how to check a 20-page AI-drafted architecture document before release.', 'Change: the draft is long and a release is due.', [
        { scenario: 'You have 4 hours at most and need confidence of at least 70 points.', goal: { key: 'cost', mode: 'min', label: 'It is the cheapest check that meets every limit' }, constraints: [{ key: 'cost', max: 4, label: 'Effort is at most 4 hours' }, { key: 'conf', min: 70, label: 'Confidence is at least 70 points' }],
          options: [opt('skim', 'Skim it and trust the tone', { cost: 0.5, conf: 20 }), opt('claims', 'Check each numbered claim against the code and records, with a second reader on the risky ones', { cost: 3, conf: 80 }), opt('rewrite', 'Rewrite it by hand', { cost: 12, conf: 90 }), opt('ask', 'Ask the AI if it is sure', { cost: 0.2, conf: 15 })],
          why: 'Claim-by-claim checking is the cheapest check that is strong enough.' },
      ]),
    ] },
  { id: '2-17', level: 2, lesson: 17, title: 'Agent instruction files: what earns a line',
    account: 'In two sentences: which line did you almost keep, and what would it have cost?',
    hints: ['Published results suggest instruction files help on non-standard practice and not on general overviews, and they add cost. So every line must earn its place.', 'Keep what an agent could not discover by reading the code: unusual commands, rules, traps.', 'Drop overviews of the repository and advice any model already follows.'],
    rounds: [
      spot('Tick each line of an agent instruction file for ClinicBook that earns its place.', null, [
        Y('Run the tests with the repo’s own script, not the default runner; the default skips the contract tests.', 'Non-standard command the agent cannot guess.'),
        Y('Never change files in the migrations folder after release; add a new migration.', 'A rule that is easy to break.'),
        Y('Times are stored in UTC; convert only at the edge.', 'A project rule.'),
        Y('Do not call the payment provider from tests; use the stub in the test folder.', 'A trap.'),
        N('ClinicBook is a booking system with six blocks, described in the docs folder.', 'A repository overview the agent can read.'),
        N('Write clean, readable code and good names.', 'Generic advice.'),
        N('The project uses a modular monolith.', 'Readable from the code.'),
        N('Be careful and think step by step.', 'Generic.'),
      ], [3, 4], [3, 4]),
      spot('The code has changed since the file was written. Tick each line that is now stale and must be fixed or removed.', 'Change: three months later, the team changes some tools and rules.', [
        Y('“Run tests with script/test”, but that script was replaced by make test.', 'A command that no longer exists.'),
        Y('“Times are stored in UTC”, but clinics now store local time.', 'A rule that changed.'),
        Y('“Use the payment stub in tests/stub”, but the folder was moved.', 'A path that no longer exists.'),
        N('“Never edit released migrations; add a new one.”, and this is still true.', 'Still valid.'),
        N('“Do not log patient names.”, and this is still true.', 'Still valid.'),
        N('“Every new endpoint needs an access test.”, and this is still true.', 'Still valid.'),
      ], [2, 3], [2, 3]),
    ] },
];
