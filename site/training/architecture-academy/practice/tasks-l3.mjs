// Level 3 do-it-now tasks: one short auto-checked task for each of the 20 lessons of Quality, Decisions and Evaluation, in the running case ClinicBook.
// Same engine and shape as Level 1 and 2. The 25-minute lab in each lesson stays; these tasks come first.
const Y = (t, why) => ({ t, yes: true, why }), N = (t, why) => ({ t, yes: false, why });
const M = (t, a, why) => ({ t, a, why });
const spot = (ask, change, pool, yes = [2, 3], no = [2, 3]) => ({ kind: 'spot', ask, change, pool, pick: { yes, no } });
const match = (ask, change, options, pool, pick = 6) => ({ kind: 'match', ask, change, options, pool, pick });
const lint = (ask, change, rules, sources, minWords) => ({ kind: 'lint', ask, change, rules, sources, minWords });
const order = (ask, change, steps, why) => ({ kind: 'order', ask, change, steps, why });
const opt = (id, label, v) => ({ id, label, v });
const choose = (ask, change, variants) => ({ kind: 'choose', ask, change, variants });
const R = (id, label, re) => ({ id, label, re });
const MIN = (key, min, label) => ({ key, min, label }), MAX = (key, max, label) => ({ key, max, label });
const CHEAP = { key: 'cost', mode: 'min', label: 'It is the cheapest option that meets every limit' };
const T = (id, lesson, title, account, hints, rounds) => ({ id, level: 3, lesson, title, account, hints, rounds });

export const TASKS_L3 = [
  T('3-1', 1, 'Sort goals into a quality tree', 'In two sentences: which goal was hardest to place, and what did you decide?',
    ['A quality tree groups goals under a few qualities such as performance, availability, security, cost and modifiability.', 'Ask which quality gets worse first if this goal fails.', 'A goal with a number belongs at a leaf; a group name does not.'], [
    match('Place each ClinicBook goal under its quality.', null, ['Performance', 'Availability', 'Security', 'Cost', 'Modifiability'], [
      M('Confirmation appears within 2 seconds', 'Performance', 'Speed.'), M('Booking works during opening hours with at most 30 minutes down a month', 'Availability', 'Uptime.'),
      M('A clinic never sees another clinic’s records', 'Security', 'Access.'), M('Running cost stays under US$400 a month', 'Cost', 'Money.'),
      M('A new clinic can be added in under a day without code changes', 'Modifiability', 'Ease of change.'), M('The calendar page loads in under 1 second', 'Performance', 'Speed.'),
    ]),
    spot('Tick each tree node that is a measurable leaf, not just a group name.', 'Change: the team reviews its first tree.', [
      Y('Confirmation within 2 seconds for 95% of requests', 'A number.'), Y('At most 30 minutes of downtime per month', 'A number.'), Y('Refuse 100% of cross-clinic reads in tests', 'A number.'),
      N('Performance', 'A group name.'), N('Security', 'A group name.'), N('Reliability', 'A group name.'),
    ])]),
  T('3-2', 2, 'Write a quality scenario', 'In two sentences: what is the measure in your scenario, and how would you test it?',
    ['A scenario has a source, a stimulus, an environment, a response and a response measure.', 'Put a number and a unit on the measure.', 'Avoid fast, secure, reliable and always: they cannot fail a test.'], [
    lint('Rewrite as one quality scenario.', null, ['actor', 'condition', 'number', 'unit', 'noVague'], [
      { bad: 'Searching the calendar should be fast.', keep: ['calendar', 'search', 'slot'], model: 'When a receptionist searches free slots for a day during opening hours, the system lists them within 1 second for 95% of searches.' },
      { bad: 'The system must handle busy mornings well.', keep: ['booking', 'morning', 'system'], model: 'When 60 bookings arrive in one minute on a Monday morning, the system confirms each within 3 seconds and refuses none.' },
      { bad: 'Reminders should be dependable.', keep: ['reminder'], model: 'When the messaging provider fails, the system retries each reminder 3 times within 15 minutes.' }], 14),
    lint('Rewrite for security.', 'Change: the same skill for another quality.', ['actor', 'condition', 'number', 'unit', 'noVague'], [
      { bad: 'Patient data should be protected.', keep: ['patient', 'record', 'clinic'], model: 'When a user from one clinic requests a record of another clinic, the system refuses it and logs the attempt within 1 second in 100% of tests.' },
      { bad: 'Only the right people see appointments.', keep: ['appointment', 'staff', 'clinic'], model: 'When a staff member without the receptionist role opens the day’s appointments, the system refuses access in 100% of tests.' }], 14)]),
  T('3-3', 3, 'Spend a latency budget', 'In two sentences: which step would you cut first if the budget shrank again, and why?',
    ['Add up the time of every step on the path. The total must stay inside the budget.', 'Pick the cheapest design that fits.', 'When the budget shrinks, re-add the numbers: an option that fitted may not.'], [
    choose('Choose a design for “confirm a booking”.', null, [
      { scenario: 'The budget is 2000 ms. Each option shows its total path time in ms and its cost in points.', goal: CHEAP, constraints: [MAX('ms', 2000, 'The path is at most 2000 ms'), MAX('cost', 60, 'Cost is at most 60 points')],
        options: [opt('a', 'Everything in one request, no cache', { ms: 2600, cost: 20 }), opt('b', 'Cache calendar slots for 30 seconds', { ms: 1500, cost: 35 }), opt('c', 'Cache, plus a second database replica', { ms: 900, cost: 70 }), opt('d', 'Move the calendar to its own service', { ms: 1800, cost: 55 })], why: 'Option b is the cheapest that fits.' },
      { scenario: 'The budget is 2500 ms and cost is at most 50 points.', goal: CHEAP, constraints: [MAX('ms', 2500, 'The path is at most 2500 ms'), MAX('cost', 50, 'Cost is at most 50 points')],
        options: [opt('a', 'Everything in one request, no cache', { ms: 2900, cost: 15 }), opt('b', 'Cache calendar slots for 30 seconds', { ms: 1600, cost: 30 }), opt('c', 'Cache plus replica', { ms: 800, cost: 65 }), opt('d', 'Own calendar service', { ms: 2100, cost: 45 })], why: 'Option b.' }]),
    choose('The desk now needs an answer within 1200 ms. Choose again.', 'Change: the budget shrinks to 1200 ms.', [
      { scenario: 'The budget is 1200 ms and cost is at most 90 points.', goal: CHEAP, constraints: [MAX('ms', 1200, 'The path is at most 1200 ms'), MAX('cost', 90, 'Cost is at most 90 points')],
        options: [opt('b', 'Cache calendar slots for 30 seconds', { ms: 1500, cost: 35 }), opt('c', 'Cache, plus a second database replica', { ms: 900, cost: 70 }), opt('d', 'Own calendar service', { ms: 1800, cost: 55 }), opt('e', 'Cache, replica and a precomputed day view', { ms: 400, cost: 95 })], why: 'Only the cache plus replica fits both limits.' }])]),
  T('3-4', 4, 'Pick an availability target you can afford', 'In two sentences: how many minutes of downtime does your target allow in a month?',
    ['A 99.9% target allows about 43 minutes of downtime in a 30-day month; 99.95% about 22 minutes.', 'More availability costs more. Choose the lowest target that meets the need.', 'When the need rises, check each option again.'], [
    choose('Choose a design for the booking service.', null, [
      { scenario: 'The need is at most 45 minutes of downtime a month, within a cost of 60 points.', goal: CHEAP, constraints: [MAX('down', 45, 'At most 45 minutes of downtime'), MAX('cost', 60, 'Cost is at most 60 points')],
        options: [opt('a', 'One server', { down: 300, cost: 10 }), opt('b', 'Two servers, one zone', { down: 90, cost: 25 }), opt('c', 'Two servers, two zones', { down: 40, cost: 45 }), opt('d', 'Three zones with automatic failover', { down: 10, cost: 95 })], why: 'Two zones is the cheapest that meets the target.' },
      { scenario: 'The need is at most 60 minutes of downtime, within 40 points.', goal: CHEAP, constraints: [MAX('down', 60, 'At most 60 minutes of downtime'), MAX('cost', 40, 'Cost is at most 40 points')],
        options: [opt('a', 'One server', { down: 300, cost: 8 }), opt('b', 'Two servers, one zone', { down: 55, cost: 22 }), opt('c', 'Two servers, two zones', { down: 35, cost: 42 }), opt('d', 'Three zones with failover', { down: 8, cost: 90 })], why: 'Two servers in one zone.' }]),
    choose('The owner now wants at most 20 minutes a month. Choose again.', 'Change: the target tightens.', [
      { scenario: 'The need is at most 20 minutes of downtime, within 100 points.', goal: CHEAP, constraints: [MAX('down', 20, 'At most 20 minutes of downtime'), MAX('cost', 100, 'Cost is at most 100 points')],
        options: [opt('b', 'Two servers, one zone', { down: 90, cost: 25 }), opt('c', 'Two servers, two zones', { down: 40, cost: 45 }), opt('d', 'Three zones with automatic failover', { down: 10, cost: 95 }), opt('e', 'Three regions, active-active', { down: 2, cost: 190 })], why: 'Only three zones with failover fits both.' }])]),
  T('3-5', 5, 'Make cost and security measurable', 'In two sentences: which statement was easiest to hide behind a vague word, and what did you replace it with?',
    ['A cost goal needs a number and a period. A security goal needs a test that can fail.', 'A rule such as “be secure” cannot be checked.', 'Say what is refused, to whom, and how you will know.'], [
    spot('Tick each statement that can be checked as written.', null, [
      Y('Running cost stays under US$400 a month, checked on the monthly bill.', 'A number and a check.'), Y('A request for another clinic’s record is refused in 100% of tests.', 'A test that can fail.'), Y('Passwords are never logged, checked by a scan of the logs each release.', 'A check.'),
      N('The system should be cost effective.', 'No number.'), N('The system must be secure.', 'No test.'), N('Data should be properly protected.', 'No test.'),
    ], [2, 3], [2, 3]),
    lint('Write a measurable security scenario for the admin pages.', 'Change: a new region adds admins.', ['actor', 'condition', 'number', 'unit', 'noVague'], [
      { bad: 'Admin pages must be locked down.', keep: ['admin', 'page'], model: 'When a user without the admin role opens an admin page, the system refuses access and logs it within 1 second in 100% of tests.' }], 14)]),
  T('3-6', 6, 'When qualities conflict', 'In two sentences: which quality did you give up, and what did you get for it?',
    ['A tactic that helps one quality often costs another. Name both.', 'When goals conflict, the ranked goals decide.', 'Write down what was given up, so nobody is surprised later.'], [
    match('Match each tactic to what it improves and what it costs.', null, ['Faster, but answers can be stale', 'Safer, but slower', 'More available, but costs more', 'Easier to change, but more to run'], [
      M('Cache the calendar for 30 seconds', 'Faster, but answers can be stale', 'Speed against freshness.'), M('Check access on every call', 'Safer, but slower', 'Safety against speed.'),
      M('Run a second zone', 'More available, but costs more', 'Uptime against money.'), M('Split Payments into its own service', 'Easier to change, but more to run', 'Change against effort.')], 4),
    choose('Quality goals ranked: 1 no double booking, 2 confirmation within 2 s, 3 low cost. Choose.', 'Change: the goals are ranked, so the ranking decides.', [
      { scenario: 'Must meet: no double booking (score 1 or more) and confirmation within 2000 ms.', goal: CHEAP, constraints: [MIN('nodouble', 1, 'No double booking'), MAX('ms', 2000, 'Confirmation within 2000 ms')],
        options: [opt('a', 'Cache slots for 5 minutes, no hold', { nodouble: 0, ms: 600, cost: 20 }), opt('b', 'Cache slots for 30 seconds and hold the slot on request', { nodouble: 1, ms: 1400, cost: 35 }), opt('c', 'No cache, lock the whole day while booking', { nodouble: 1, ms: 2600, cost: 15 }), opt('d', 'Hold, cache and a replica', { nodouble: 1, ms: 900, cost: 70 })], why: 'Goal 3 is last, so it only breaks ties.' }])]),
  T('3-7', 7, 'Decision drivers and constraints', 'In two sentences: which driver mattered most for your decision?',
    ['A driver is a force the decision must answer. A constraint is a limit. An option is a candidate.', 'A decision with no drivers cannot be reviewed.', 'List drivers before options.'], [
    match('Place each item.', null, ['Driver', 'Constraint', 'Option'], [
      M('Confirmation must be within 2 seconds at the desk', 'Driver', 'A force.'), M('Patient data stays in the country', 'Constraint', 'A limit.'), M('Use an external payment provider', 'Option', 'A candidate.'),
      M('The team has four developers', 'Constraint', 'A limit.'), M('Clinics will grow from 2 to 20 in a year', 'Driver', 'A force.'), M('Build our own card handling', 'Option', 'A candidate.')]),
    spot('Tick each statement that is a decision driver.', 'Change: the team writes the drivers for the database decision.', [
      Y('Two clinics must never see each other’s data.', 'A force.'), Y('Backups must finish in under 1 hour.', 'A force.'), Y('Adding a clinic must take under a day.', 'A force.'),
      N('Use PostgreSQL.', 'An option.'), N('One database per clinic.', 'An option.'), N('Shared database with a clinic id.', 'An option.')], [2, 3], [2, 3])]),
  T('3-8', 8, 'Compare options with weighted criteria', 'In two sentences: which weight changed the winner, and what does that tell you?',
    ['Score each option on each criterion, multiply by the weight and add up.', 'Reject any option that fails a hard limit before you score.', 'If a small change in a weight flips the winner, the options are close: say so.'], [
    choose('Choose the best option by weighted score.', null, [
      { scenario: 'Limit: cost at most 60 points. Weights: speed 3, change 2. The score is speed × 3 plus change × 2, shown for each option.', goal: { key: 'score', mode: 'max', label: 'It has the highest score within the limit' }, constraints: [MAX('cost', 60, 'Cost is at most 60 points')],
        options: [opt('a', 'Modular monolith', { cost: 30, score: 3 * 8 + 2 * 7 }), opt('b', 'Services per block', { cost: 80, score: 3 * 7 + 2 * 9 }), opt('c', 'Monolith with Payments split out', { cost: 50, score: 3 * 7 + 2 * 8 }), opt('d', 'One big application', { cost: 20, score: 3 * 8 + 2 * 3 })], why: 'Option b is out on cost. Option a scores 38 against 37 and 30.' }]),
    choose('Change is now twice as important. Choose again.', 'Change: the weights become speed 2, change 4.', [
      { scenario: 'Limit: cost at most 60 points. Weights: speed 2, change 4.', goal: { key: 'score', mode: 'max', label: 'It has the highest score within the limit' }, constraints: [MAX('cost', 60, 'Cost is at most 60 points')],
        options: [opt('a', 'Modular monolith', { cost: 30, score: 2 * 8 + 4 * 7 }), opt('b', 'Services per block', { cost: 80, score: 2 * 7 + 4 * 9 }), opt('c', 'Monolith with Payments split out', { cost: 50, score: 2 * 7 + 4 * 9 }), opt('d', 'One big application', { cost: 20, score: 2 * 8 + 4 * 3 })], why: 'Option c now wins within the limit.' }])]),
  T('3-9', 9, 'Spot a weak decision record', 'In two sentences: which part of the record would a new developer miss most?',
    ['A useful record has context, decision, alternatives, consequences and a status.', 'A record that only says what was chosen cannot be reviewed.', 'The cost belongs in the consequences.'], [
    spot('Tick each defect in these decision records.', null, [
      Y('“We use an external payment provider.” with no reason.', 'No context.'), Y('A record that lists only the benefits of the choice.', 'No cost.'), Y('A record with no alternatives.', 'It cannot be reviewed.'), Y('A record with no status, so nobody knows if it still holds.', 'No status.'),
      N('A record that lists two alternatives and why they were rejected.', 'Good.'), N('A record that names the cost of the choice.', 'Good.'), N('A record with a date and a status of accepted.', 'Good.')], [2, 3], [2, 3]),
    lint('Write a record for using a queue for reminders.', 'Change: write it down with a status.', [R('context', 'Has a Context part', 'context'), R('decision', 'Has a Decision part', 'decision'), R('alt', 'Has an Alternatives part', 'alternativ'), R('cons', 'Has a Consequences part', 'consequence'), R('status', 'Has a Status', 'status')], [
      { bad: 'We use a queue.', keep: ['queue', 'reminder'], model: 'Status: accepted. Context: reminders must survive a provider outage. Decision: put reminders in a queue and retry. Alternatives: send directly, or poll a table. Consequences: no reminder is lost in a short outage, and the team runs one more component.' }], 18)]),
  T('3-10', 10, 'Choose a spike', 'In two sentences: what question did your spike answer, and what would you do if the answer were no?',
    ['A spike is a small, time-boxed experiment that answers one question.', 'Choose the cheapest spike that is strong enough to settle the question.', 'Write the question and the pass mark first.'], [
    choose('Choose a spike for “does the provider hold a slot for 10 minutes?”.', null, [
      { scenario: 'Effort at most 4 hours and confidence at least 70 points.', goal: CHEAP, constraints: [MAX('cost', 4, 'Effort is at most 4 hours'), MIN('conf', 70, 'Confidence is at least 70 points')],
        options: [opt('a', 'Read the provider documentation', { cost: 0.5, conf: 40 }), opt('b', 'Call the provider’s test service and wait 10 minutes', { cost: 2, conf: 85 }), opt('c', 'Build the full booking flow', { cost: 30, conf: 95 }), opt('d', 'Ask a colleague', { cost: 0.2, conf: 20 })], why: 'A short real call settles it.' }]),
    spot('Tick each spike question that a spike can answer.', 'Change: the team lists questions for spikes.', [
      Y('Can the messaging provider deliver 100 messages in one minute?', 'A testable number.'), Y('Does the cache return a slot in under 50 ms?', 'A testable number.'), Y('Does the provider keep a hold for 10 minutes?', 'Testable.'),
      N('Will the product succeed?', 'Not testable.'), N('Is the design good?', 'No pass mark.'), N('Will users like it?', 'Needs users, not a spike.')], [2, 3], [2, 3])]),
  T('3-11', 11, 'Reversible or not?', 'In two sentences: which decision did you decide first, and why?',
    ['A reversible decision can be changed cheaply; an irreversible one cannot.', 'Decide the costly ones with evidence, and the cheap ones quickly.', 'Data you have stored and interfaces others use are hard to reverse.'], [
    match('Place each decision.', null, ['Cheap to reverse', 'Costly to reverse'], [
      M('The colour of the Confirm button', 'Cheap to reverse', 'One place.'), M('The format in which patient records are stored', 'Costly to reverse', 'Migrate every record.'), M('The published interface of Booking used by three teams', 'Costly to reverse', 'Others depend on it.'),
      M('The page size of the list', 'Cheap to reverse', 'One place.'), M('Which provider holds card data', 'Costly to reverse', 'Contracts and migrations.'), M('The wording of a reminder', 'Cheap to reverse', 'One place.')]),
    spot('Tick each decision that has become costly to reverse.', 'Change: a year later, with 5000 patients and three integrations.', [
      Y('The record format', 'Thousands of records depend on it.'), Y('The Booking interface', 'Three integrations call it.'), Y('The choice of payment provider', 'Contracts and stored references.'),
      N('The list page size', 'Still one place.'), N('The reminder wording', 'Still one place.'), N('The colour of the footer', 'Still one place.')], [2, 3], [2, 3])]),
  T('3-12', 12, 'Draw a boundary that holds', 'In two sentences: which shared thing was hardest to give an owner?',
    ['A boundary holds when each block owns its data and others use it only through the interface.', 'Shared tables are the usual crack.', 'Introduce a boundary in small steps and check after each.'], [
    spot('Tick each boundary defect.', null, [
      Y('Reminders reads the Booking tables directly.', 'Bypasses the interface.'), Y('Two blocks write the same table.', 'No single owner.'), Y('Admin calls Calendar’s internal functions.', 'Reaches inside.'), Y('A block imports another block’s database model.', 'Shared internals.'),
      N('Reminders asks Booking for appointments through its interface.', 'Holds.'), N('Each block owns its own tables.', 'Holds.'), N('Blocks share only the published interface types.', 'Holds.')], [2, 3], [2, 3]),
    order('Put the steps of introducing a boundary in order.', 'Change: the team separates Reminders from Booking.', [
      'Name what Reminders needs from Booking', 'Write that as an interface with tests', 'Move the calls in Reminders to the interface', 'Stop Reminders reading Booking tables', 'Add a check that fails the build on direct access'], 'Need, interface, move, stop, guard.')]),
  T('3-13', 13, 'What belongs in a contract test', 'In two sentences: what does a contract test protect that a unit test does not?',
    ['A contract test checks what a caller relies on at the interface.', 'It should not check internals the caller cannot see.', 'A change that breaks a contract test breaks callers.'], [
    spot('Tick each check that belongs in a contract test of Calendar.freeSlots.', null, [
      Y('It returns slot ids and times for the requested clinic and date.', 'Caller relies on it.'), Y('It returns an empty list when nothing is free.', 'Caller relies on it.'), Y('It rejects a missing clinic id with a named error.', 'Caller relies on it.'),
      N('It uses a hash map inside.', 'Internal.'), N('It calls the database 3 times.', 'Internal.'), N('It takes under 4 ms on the test laptop.', 'Not a stable promise.')], [2, 3], [2, 3]),
    spot('Tick each change that a contract test should catch.', 'Change: the team plans the next version.', [
      Y('Rename a field callers read.', 'Breaks callers.'), Y('Change times from local time to UTC.', 'Meaning changes.'), Y('Make an optional field required.', 'Breaks callers.'),
      N('Make the function faster with the same results.', 'Invisible.'), N('Add an optional room field.', 'Safe.'), N('Change an internal variable name.', 'Invisible.')], [2, 3], [2, 3])]),
  T('3-14', 14, 'Who owns the data, and how fresh?', 'In two sentences: which data had two owners, and how did you settle it?',
    ['Each piece of data has one owner that writes it. Others read it through the interface or keep a copy.', 'A copy can be stale. Say how stale is allowed.', 'Strong consistency costs speed and money.'], [
    match('Match each data item to its owner.', null, ['Booking', 'Calendar', 'Payments', 'Reminders', 'Accounts'], [
      M('The appointment and its status', 'Booking', 'Owner.'), M('Free and held slots', 'Calendar', 'Owner.'), M('Deposit results', 'Payments', 'Owner.'), M('Reminder schedule and delivery state', 'Reminders', 'Owner.'), M('Staff users and roles', 'Accounts', 'Owner.')], 5),
    choose('Choose how Reminders sees appointments.', 'Change: Reminders needs appointment times.', [
      { scenario: 'A copy may be at most 60 seconds stale, and cost is at most 50 points.', goal: CHEAP, constraints: [MAX('stale', 60, 'At most 60 seconds stale'), MAX('cost', 50, 'Cost is at most 50 points'), MIN('bounds', 1, 'Reminders does not read the Booking tables')],
        options: [opt('a', 'Read the Booking tables directly', { stale: 0, cost: 10, bounds: 0 }), opt('b', 'Ask Booking through the interface each time', { stale: 0, cost: 40, bounds: 1 }), opt('c', 'Keep a copy updated by change events', { stale: 5, cost: 45, bounds: 1 }), opt('d', 'Nightly export', { stale: 86400, cost: 15, bounds: 1 })], why: 'Reading the tables breaks the boundary. Of the rest, asking Booking each time is the cheapest that meets the limits.' }])]),
  T('3-15', 15, 'Turn a decision into a check', 'In two sentences: which decision was hardest to turn into a check, and why?',
    ['A fitness function is an automatic check of a decision, run on every change.', 'It must be able to fail and must run fast.', 'A rule nobody can check is a wish.'], [
    spot('Tick each decision that can become an automatic check.', null, [
      Y('Reminders never reads Booking tables.', 'A dependency rule.'), Y('No module cycles.', 'A graph check.'), Y('The calendar page loads in under 1 second in the test run.', 'A measured limit.'), Y('No file imports the payment provider directly except the gateway.', 'A dependency rule.'),
      N('The code should be clean.', 'Cannot fail.'), N('Developers should talk to each other.', 'Cannot fail.'), N('The design should feel simple.', 'Cannot fail.')], [2, 3], [2, 3]),
    spot('Tick each check that is a poor fitness function.', 'Change: the team reviews its checks after a month.', [
      Y('A timing check that fails one run in five for no reason.', 'Flaky: people will ignore it.'), Y('A check that runs for 40 minutes on every change.', 'Too slow.'), Y('A check nobody can explain.', 'Cannot be acted on.'),
      N('A dependency check that takes 10 seconds.', 'Good.'), N('A test that fails when a cycle appears.', 'Good.'), N('A check with a message naming the rule it enforces.', 'Good.')], [2, 3], [2, 3])]),
  T('3-16', 16, 'Run a risk storm', 'In two sentences: which risk would you work on first, and why?',
    ['Risk storming: everyone marks where they see risk on the diagram, then the group compares.', 'Rate each risk by how likely and how costly.', 'Work on the biggest first and write an owner next to it.'], [
    order('Put the steps of a risk storm in order.', null, ['Show the architecture diagram', 'Each person marks the risks they see alone', 'Compare the marks and discuss differences', 'Rate each risk by likelihood and cost', 'Choose the biggest risks and give each an owner and an action'], 'Alone first, then together, then rank.'),
    spot('Tick each well-formed risk statement.', 'Change: the group writes its risks.', [
      Y('If the payment provider is down for 10 minutes, deposits cannot be taken and receptionists book on paper. Owner: team lead.', 'Cause, effect, owner.'), Y('If both web nodes share one zone and it is lost, booking stops until restored. Action: add a second zone.', 'Cause, effect, action.'), Y('If the only developer of Payments leaves, changes to it stall for months. Action: pair a second developer.', 'Cause, effect, action.'),
      N('Payments might be a problem.', 'No cause, no effect.'), N('Security risk.', 'A label.'), N('Things could go wrong.', 'Empty.')], [2, 3], [2, 3])]),
  T('3-17', 17, 'Choose what to review', 'In two sentences: which scenario did you leave out of the review, and why?',
    ['You cannot review everything. Review the scenarios with the biggest risk first.', 'Count the hours against the budget.', 'Leave the cheapest, safest scenarios for last.'], [
    choose('Choose a review plan.', null, [
      { scenario: 'You have 8 hours. Each plan shows its hours and the risk it covers.', goal: { key: 'covered', mode: 'max', label: 'It covers the most risk within the hours' }, constraints: [MAX('hours', 8, 'It fits in 8 hours')],
        options: [opt('a', 'Review the 3 highest-risk scenarios', { hours: 6, covered: 70 }), opt('b', 'Review all 8 scenarios', { hours: 16, covered: 95 }), opt('c', 'Review the 5 easiest scenarios', { hours: 5, covered: 30 }), opt('d', 'Review 4 scenarios, risky ones first', { hours: 8, covered: 80 })], why: 'Option d covers the most within the hours.' }]),
    choose('Your time halves. Choose again.', 'Change: only 4 hours remain.', [
      { scenario: 'You have 4 hours.', goal: { key: 'covered', mode: 'max', label: 'It covers the most risk within the hours' }, constraints: [MAX('hours', 4, 'It fits in 4 hours')],
        options: [opt('a', 'Review the 3 highest-risk scenarios', { hours: 6, covered: 70 }), opt('c', 'Review the 5 easiest scenarios', { hours: 5, covered: 30 }), opt('e', 'Review the 2 highest-risk scenarios', { hours: 4, covered: 55 }), opt('f', 'Skim all scenarios', { hours: 3, covered: 25 })], why: 'The two highest-risk scenarios.' }])]),
  T('3-18', 18, 'Pay, plan or accept', 'In two sentences: which debt would you pay first, and what does it cost you each week?',
    ['Pay debt that costs you each week and is cheap to fix. Plan the big ones. Accept the small ones.', 'Interest is what the debt costs each week.', 'Do not pay debt in code nobody changes.'], [
    match('Place each item.', null, ['Pay now', 'Plan it', 'Accept it'], [
      M('A missing test in the reminder job that costs two hours a week and takes half a day to fix', 'Pay now', 'High interest, cheap fix.'), M('A rewrite of the data model that would take three months', 'Plan it', 'Big.'), M('An ugly function in a page nobody changes', 'Accept it', 'No interest.'),
      M('A duplicated rule that causes a bug every month and takes a day to remove', 'Pay now', 'High interest, cheap fix.'), M('Moving to a new database version in a year', 'Plan it', 'Big but not urgent.'), M('A long file name', 'Accept it', 'No interest.')]),
    choose('Choose the repayment that relieves most within 10 hours.', 'Change: only 10 hours this month.', [
      { scenario: 'Limit: 10 hours. Relief is hours saved per week.', goal: { key: 'relief', mode: 'max', label: 'It relieves the most within the hours' }, constraints: [MAX('hours', 10, 'It fits in 10 hours')],
        options: [opt('a', 'Test the reminder job', { hours: 4, relief: 2 }), opt('b', 'Remove the duplicated rule', { hours: 8, relief: 3 }), opt('c', 'Do both', { hours: 12, relief: 5 }), opt('d', 'Tidy file names', { hours: 3, relief: 0 })], why: 'Both do not fit; the duplicated rule relieves most.' }])]),
  T('3-19', 19, 'Check an LLM-drafted option analysis', 'In two sentences: which number in the draft would you have trusted by mistake?',
    ['An LLM draft is a proposal. Check each number and claim against a source.', 'Invented numbers sound exact.', 'The cheapest strong check is a table of claims against sources.'], [
    spot('Source facts: the provider’s fee is 2.9% per payment; the hold lasts 10 minutes; ClinicBook has five clinics. Tick each claim in the AI-drafted option analysis that the sources do NOT support.', null, [
      Y('The provider’s fee is 1.5% per payment.', 'Source says 2.9%.'), Y('The provider holds a slot for 30 minutes.', 'Source says 10.'), Y('ClinicBook has twelve clinics.', 'Source says five.'), Y('Building our own card handling takes one week.', 'No source.'),
      N('The provider charges 2.9% per payment.', 'Supported.'), N('A hold lasts 10 minutes.', 'Supported.'), N('ClinicBook has five clinics.', 'Supported.')], [2, 3], [2, 3]),
    choose('Choose how to check the draft.', 'Change: the draft has 30 claims and a decision is due.', [
      { scenario: 'You have 3 hours and need confidence of at least 75 points.', goal: CHEAP, constraints: [MAX('cost', 3, 'Effort is at most 3 hours'), MIN('conf', 75, 'Confidence is at least 75 points')],
        options: [opt('a', 'Trust it', { cost: 0, conf: 10 }), opt('b', 'Check every claim that carries a number against its source', { cost: 2, conf: 80 }), opt('c', 'Ask the model to double-check itself', { cost: 0.2, conf: 25 }), opt('d', 'Redo the analysis by hand', { cost: 10, conf: 90 })], why: 'Checking the numeric claims against sources.' }])]),
  T('3-20', 20, 'Write a decision an agent can follow', 'In two sentences: how would a build tell whether the rule was kept?',
    ['An agent can only follow a rule it can read and a build can check.', 'Say what is forbidden or required, where, and how it is checked.', 'Avoid words such as should and properly.'], [
    spot('Tick each line of a decision record that an agent could act on and a build could check.', null, [
      Y('Booking must not import from the Reminders module; the dependency check fails the build.', 'Where, what, how.'), Y('Every new endpoint needs an access test; the test runner fails without it.', 'Checkable.'), Y('Times are stored in UTC; the lint rule rejects local time fields.', 'Checkable.'),
      N('Keep the code clean.', 'Cannot be checked.'), N('Be careful with payments.', 'Cannot be checked.'), N('Follow good practice.', 'Cannot be checked.')], [2, 3], [2, 3]),
    lint('Rewrite as a rule an agent can follow.', 'Change: write the rule so a build can check it.', [R('rule', 'States what is required or forbidden (must, must not, never, do not)', '\\b(must|must not|never|do not|may not)\\b'), R('where', 'Says where it applies (in, from, within, for)', '\\b(in|from|within|for|between)\\b'), R('check', 'Says how it is checked (test, check, lint, fails the build)', '\\b(test|check|lint|fails? the build|build)\\b')], [
      { bad: 'Payments code should be handled carefully.', keep: ['payment'], model: 'Code in the booking module must not call the payment provider, only the payments gateway may; the dependency check fails the build.' }], 14)]),
];
