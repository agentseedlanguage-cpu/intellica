// Level 1 do-it-now tasks: one short, auto-checked task for each of the 14 lessons of Software Architecture Foundations, set in the course's running case, ClinicBook.
// Each task has two rounds: the task, then the same skill under a changed condition. Cases are drawn from pools by the learner's seed.
// The 25-minute lab at the end of each lesson stays; these tasks are the quick check before it. Nothing here is a Range lab.
const Y = (t, why) => ({ t, yes: true, why }), N = (t, why) => ({ t, yes: false, why });
const M = (t, a, why) => ({ t, a, why });
const spot = (ask, change, pool, yes = [2, 3], no = [3, 3]) => ({ kind: 'spot', ask, change, pool, pick: { yes, no } });
const match = (ask, change, options, pool, pick = 5) => ({ kind: 'match', ask, change, options, pool, pick });
const lint = (ask, change, rules, sources, minWords) => ({ kind: 'lint', ask, change, rules, sources, minWords });
const order = (ask, change, steps, why) => ({ kind: 'order', ask, change, steps, why });
const opt = (id, label, v) => ({ id, label, v });
const choose = (ask, change, variants) => ({ kind: 'choose', ask, change, variants });

export const TASKS_L1 = [
  { id: '1-1', level: 1, lesson: 1, title: 'Is it architecture or detail?',
    account: 'In two sentences: what question did you use to tell an architecture decision from a detail?',
    hints: ['Ask two things: how costly is it to change later, and how many parts of the system does it touch?', 'A colour or a variable name changes in minutes. A rule between blocks, or where data lives, changes many things at once.', 'Look for statements about structure, who talks to whom, and what the system depends on.'],
    rounds: [
      spot('ClinicBook is one web application for two clinics. Tick each statement that is an architecture decision (hard to change later, and it shapes many parts).', null, [
        Y('Booking and Reminders talk only through a published interface. Neither reads the other’s tables.', 'A rule between blocks: it shapes every later change.'),
        Y('Deposits are taken by an external payment provider, so ClinicBook keeps no card data.', 'It sets what the system depends on and what it must protect.'),
        Y('One database holds every clinic’s data, with a clinic id on every record.', 'It decides where data lives and how clinics are kept apart.'),
        Y('Reminders are sent through an external messaging provider, called without making the patient wait.', 'It sets a dependency and how the parts interact.'),
        Y('The system is split into six blocks: Booking, Calendar, Payments, Reminders, Accounts and Admin.', 'The block structure is the core of an architecture.'),
        N('The Confirm button on the booking page is blue.', 'A detail: changing it touches one place and takes minutes.'),
        N('A developer names the variable that holds the slot length slotMinutes.', 'A detail inside one block.'),
        N('The appointment list shows ten rows per page.', 'Easy to change and affects one screen.'),
        N('The footer shows the clinic’s phone number.', 'Content on one page, not a structural choice.'),
        N('A helper function trims spaces from the patient’s name.', 'Code inside one block.'),
        N('The reminder email greeting says “Hello” instead of “Hi”.', 'Wording only.'),
      ]),
      spot('ClinicBook now has five clinics in three time zones. Tick each statement that has become an architecture decision.', 'Change: the system grew from two clinics in one city to five clinics in three time zones.', [
        Y('Times are stored in UTC together with the clinic’s time zone name.', 'Many blocks read and write times: a change later is costly.'),
        Y('Reminders are sent in the clinic’s local time, decided by one block.', 'It shapes who owns the time zone data.'),
        Y('All clinics share one database, even across regions.', 'Where data lives is now a question of delay and law.'),
        Y('A clinic’s opening hours are owned by the Calendar block only.', 'Ownership of data other blocks depend on.'),
        N('The booking page title says “Book your visit”.', 'Wording on one page.'),
        N('The calendar grid uses light grey lines.', 'Styling only.'),
        N('The name of the function that formats a date for display.', 'A detail inside one block.'),
        N('Receipts are printed in a smaller font.', 'Styling only.'),
      ]),
    ] },

  { id: '1-2', level: 1, lesson: 2, title: 'Which kind of statement is it?',
    account: 'In two sentences: which statement was hardest to place, and what made you decide?',
    hints: ['A requirement says what the system must do or how well. A constraint is imposed from outside and cannot be negotiated away.', 'A decision is something the team chose and can change. An assumption is something believed but not checked. A preference is a wish.', 'Ask: who set it, and can the team change it?'],
    rounds: [
      match('Place each ClinicBook statement in one of the five kinds.', null, ['Requirement', 'Constraint', 'Decision', 'Assumption', 'Preference'], [
        M('Patients can cancel an appointment up to 2 hours before it starts.', 'Requirement', 'It states what the system must do.'),
        M('Records must be exported within 30 days of a patient’s request, by law.', 'Constraint', 'Set by law, not by the team.'),
        M('We will use an external provider for deposits.', 'Decision', 'The team chose it and can revisit it.'),
        M('We expect no more than 20 clinics in the first year.', 'Assumption', 'Believed, not checked.'),
        M('The owner would like the app to feel modern.', 'Preference', 'A wish with no test.'),
        M('Patient data must stay in the country, by clinic contract.', 'Constraint', 'Set by a contract.'),
        M('The calendar will be a separate block with its own interface.', 'Decision', 'The team chose it.'),
        M('Receptionists need to see a day’s bookings in under 2 seconds.', 'Requirement', 'A quality requirement with a number.'),
        M('We assume the messaging provider’s limit stays at 10 messages per second.', 'Assumption', 'Not checked with the provider.'),
        M('Some clinics prefer reminders at 8 in the morning.', 'Preference', 'A wish, not yet a requirement.'),
      ]),
      match('A new region joins. Place each statement.', 'Change: two weeks before launch in a new region, the team learns of rules nobody had listed.', ['Requirement', 'Constraint', 'Decision', 'Assumption', 'Preference'], [
        M('The clinic in the new region must export every patient’s records on request within the legal deadline.', 'Constraint', 'Set by law.'),
        M('Records must be deleted after the retention period.', 'Constraint', 'Set by law.'),
        M('The product owner assumed export would never be needed.', 'Assumption', 'Never checked, and it was wrong.'),
        M('We will add export as a separate block.', 'Decision', 'The team chose it.'),
        M('Patients should be able to download their own records.', 'Requirement', 'What the system must do.'),
        M('The regional manager would like the export button on the home page.', 'Preference', 'A wish with no test.'),
      ], 5),
    ] },

  { id: '1-3', level: 1, lesson: 3, title: 'Make it measurable',
    account: 'In two sentences: which part of your rewrite was the measure, and how would you test it?',
    hints: ['A usable scenario says who or what causes it, what happens, when, which part is affected, how it should respond and how you will measure it.', 'Replace words like fast or reliable with a number and a unit, for example 2 seconds for 95% of requests.', 'Start from “When a patient ...” or “When the provider ...” and end with the measurable response.'],
    rounds: [
      lint('Rewrite the vague statement as one measurable quality scenario.', null, ['actor', 'condition', 'number', 'unit', 'noVague'], [
        { bad: 'Booking must be fast and always available.', keep: ['book', 'appointment', 'confirm'], model: 'When a patient confirms a booking during clinic opening hours, the system shows the confirmation within 2 seconds for 95% of requests, with at most 30 minutes of downtime per month.' },
        { bad: 'The app should be secure and protect patient data.', keep: ['appointment', 'clinic', 'patient', 'record'], model: 'When a receptionist from one clinic requests an appointment that belongs to another clinic, the system refuses the request and records the attempt within 1 second, in 100% of checked cases.' },
        { bad: 'Reminders should be sent reliably and quickly.', keep: ['reminder'], model: 'When an appointment is 24 hours away, the system sends the reminder within 5 minutes for 99% of appointments, and retries a failed send up to 3 times.' },
      ], 14),
      lint('The payment provider can fail. Rewrite this as a measurable scenario.', 'Change: a dependency fails, so the scenario must say what the system does and how long it takes.', ['actor', 'condition', 'number', 'unit', 'noVague'], [
        { bad: 'Bookings should still work if payments fail.', keep: ['book', 'slot', 'deposit', 'payment'], model: 'When the payment provider does not answer within 3 seconds, the system holds the slot for 10 minutes and tells the receptionist that the deposit is pending.' },
        { bad: 'Handle messaging provider outages gracefully.', keep: ['reminder', 'messag', 'provider'], model: 'When the messaging provider is unavailable for more than 5 minutes, the system keeps the reminders and sends them within 30 minutes after it recovers.' },
        { bad: 'The system must be highly available.', keep: ['book', 'server', 'system'], model: 'When one application server fails during clinic opening hours, the system continues to accept bookings with an interruption of no more than 10 seconds.' },
      ], 14),
    ] },

  { id: '1-4', level: 1, lesson: 4, title: 'From requirements to blocks',
    account: 'In two sentences: how would you find a requirement that no block owns?',
    hints: ['Top-down design starts from the context, then the hardest requirements, then blocks.', 'The table that matches each hard requirement to one block is the check: an empty cell or two owners is a finding.', 'Do small steps and feed back what you learn.'],
    rounds: [
      order('Put the steps of a top-down design in order.', null, [
        'Draw the context: the people and systems that interact with the system',
        'List the hardest requirements and constraints',
        'Split the system into first-level building blocks with a one-sentence responsibility each',
        'Match each hard requirement to the block that owns it',
        'Check the table for gaps, overlaps and risky blocks',
        'Refine one block in a small step and check again',
      ], 'Context first, then what is hard, then structure, then a check that every hard requirement has exactly one owner.'),
      spot('Here is a requirements-to-blocks table. Tick each row that shows a gap or an overlap.', 'Change: the team has drawn six blocks and filled in the table.', [
        Y('No double booking. Owner: none listed.', 'A gap: nobody owns it.'),
        Y('Reminders at local time. Owner: Reminders and Booking both write the reminder time.', 'An overlap: two owners will disagree.'),
        Y('Export of patient records. Owner: Admin. Admin has no access to patient records.', 'A gap hidden in the owner: it cannot do the job.'),
        N('Take deposits. Owner: Payments. Booking asks Payments to take a deposit through its interface.', 'One clear owner and an interface.'),
        N('Show a day’s calendar in under 2 seconds. Owner: Calendar.', 'One owner.'),
        N('Staff accounts and roles. Owner: Accounts.', 'One owner.'),
        N('Send messages through the provider. Owner: Reminders.', 'One owner.'),
      ], [1, 2], [3, 4]),
    ] },

  { id: '1-5', level: 1, lesson: 5, title: 'Choose a structure and show the cost',
    account: 'In two sentences: which requirement decided your choice, and what did it cost?',
    hints: ['Pick the cheapest option that meets every constraint. Do not pay for flexibility nothing asks for.', 'Check each constraint against the numbers on the option, one by one.', 'When a new requirement arrives, re-check every option against it.'],
    rounds: [
      choose('Choose a structure for ClinicBook.', null, [
        { scenario: 'Four developers. Nothing yet needs any block to be deployed on its own. Constraints: build and run effort at most 60 points, and module boundaries enforced (a score of 1 or more).', goal: { key: 'effort', mode: 'min', label: 'It is the cheapest option that meets every constraint' }, constraints: [{ key: 'effort', max: 60, label: 'Build and run effort is at most 60 points' }, { key: 'bounds', min: 1, label: 'Module boundaries are enforced' }],
          options: [opt('mono', 'Modular monolith with enforced module interfaces', { effort: 20, bounds: 1, indep: 0 }), opt('six', 'Six separate services', { effort: 90, bounds: 1, indep: 1 }), opt('twelve', 'Twelve separate services', { effort: 170, bounds: 1, indep: 1 }), opt('big', 'One application with no module rules', { effort: 15, bounds: 0, indep: 0 })],
          why: 'The plain application is cheapest but has no boundaries. The modular monolith is the cheapest that meets both constraints.' },
        { scenario: 'Three developers. Constraints: build and run effort at most 45 points, and module boundaries enforced (1 or more).', goal: { key: 'effort', mode: 'min', label: 'It is the cheapest option that meets every constraint' }, constraints: [{ key: 'effort', max: 45, label: 'Build and run effort is at most 45 points' }, { key: 'bounds', min: 1, label: 'Module boundaries are enforced' }],
          options: [opt('mono', 'Modular monolith with enforced module interfaces', { effort: 25, bounds: 1, indep: 0 }), opt('three', 'Three services', { effort: 60, bounds: 1, indep: 1 }), opt('six', 'Six separate services', { effort: 100, bounds: 1, indep: 1 }), opt('big', 'One application with no module rules', { effort: 18, bounds: 0, indep: 0 })],
          why: 'Only the modular monolith meets both constraints.' },
      ]),
      choose('Payments now must deploy on its own, because the provider contract changes often. Choose again.', 'Change: a new requirement arrives: Payments must be deployed independently (a score of 1 or more).', [
        { scenario: 'Constraints: effort at most 70 points, boundaries enforced, and independent deployment of Payments.', goal: { key: 'effort', mode: 'min', label: 'It is the cheapest option that meets every constraint' }, constraints: [{ key: 'effort', max: 70, label: 'Build and run effort is at most 70 points' }, { key: 'bounds', min: 1, label: 'Module boundaries are enforced' }, { key: 'indep', min: 1, label: 'Payments deploys independently' }],
          options: [opt('mono', 'Modular monolith with enforced module interfaces', { effort: 20, bounds: 1, indep: 0 }), opt('two', 'Modular monolith plus Payments as its own service', { effort: 40, bounds: 1, indep: 1 }), opt('six', 'Six separate services', { effort: 90, bounds: 1, indep: 1 }), opt('big', 'One application with no module rules', { effort: 15, bounds: 0, indep: 0 })],
          why: 'Splitting out only the block that needs it costs less than splitting everything.' },
      ]),
    ] },

  { id: '1-6', level: 1, lesson: 6, title: 'Spot a bad interface',
    account: 'In two sentences: what makes a change to an interface a breaking change?',
    hints: ['A good interface says what it needs, what it returns and what can go wrong, and hides how it works inside.', 'A change is breaking if a caller that worked yesterday can fail today without any change on its side.', 'Adding an optional field is usually safe. Removing, renaming or changing meaning is not.'],
    rounds: [
      spot('Tick each defect in these ClinicBook interface descriptions.', null, [
        Y('Calendar lets Booking read its slot table directly.', 'It exposes how the block stores things.'),
        Y('createBooking returns “error” with no reason or code.', 'The caller cannot tell what went wrong.'),
        Y('Payments.take() charges the card again if called twice with the same request.', 'Not safe to repeat: a retry double charges.'),
        Y('Reminders needs the caller to know which messaging provider is in use.', 'It leaks an internal choice.'),
        N('createBooking(clinicId, slotId, patientId, requestKey) returns a booking id or one of three named errors.', 'Clear inputs, outputs and failures.'),
        N('Calendar.freeSlots(clinicId, date) returns a list of slot ids and times.', 'Says what it needs and returns.'),
        N('Payments.take() with the same request key returns the earlier result.', 'Safe to repeat.'),
        N('Accounts.canDo(userId, action) returns yes or no.', 'Small and clear.'),
      ], [2, 3], [2, 3]),
      spot('Tick each change that is a breaking change for callers.', 'Change: the team plans the next version of the Calendar interface.', [
        Y('Rename freeSlots to availableSlots.', 'Existing callers fail.'),
        Y('Change slot times from local time to UTC without telling callers.', 'Meaning changed.'),
        Y('Remove the slot length field.', 'Callers that read it fail.'),
        Y('Make the clinic id required where it was optional.', 'Callers that omitted it fail.'),
        N('Add an optional room field to each slot.', 'Existing callers can ignore it.'),
        N('Make freeSlots faster without changing results.', 'Nothing visible changes.'),
        N('Add a new function, nextFreeSlot.', 'Existing callers are unaffected.'),
      ], [2, 3], [2, 2]),
    ] },

  { id: '1-7', level: 1, lesson: 7, title: 'Plan for failure',
    account: 'In two sentences: why does a retry need a request key?',
    hints: ['A failure scenario says what fails, what the system does, and what the person sees, with a time.', 'Say how long to wait before giving up, and what is kept meanwhile.', 'A retry must be safe: send the same request key so the second attempt is recognised.'],
    rounds: [
      lint('Rewrite this as a failure scenario with a time and a response.', null, ['actor', 'condition', 'number', 'unit', 'noVague'], [
        { bad: 'Payments might fail, so we handle errors.', keep: ['payment', 'deposit', 'slot'], model: 'When the payment provider does not answer within 3 seconds, the system holds the slot for 10 minutes and tells the receptionist that the deposit is pending.' },
        { bad: 'If the calendar is down, bookings are affected.', keep: ['calendar', 'book'], model: 'When the calendar block does not answer within 2 seconds, the system shows the receptionist an error and keeps the booking request for 5 minutes for a retry.' },
      ], 14),
      lint('Now describe the retry so that a patient is not charged twice.', 'Change: the receptionist presses Confirm again after a time-out.', [{ id: 'key', label: 'Mentions a request key (or the same request) so the retry is recognised', re: '\\b(request key|same request|same key|idempotenc\\w*|unique key)\\b' }, 'actor', 'number', 'unit', 'noVague'], [
        { bad: 'Retries should not charge twice.', keep: ['charge', 'deposit', 'payment'], model: 'When a receptionist presses Confirm again within 10 minutes, the system reuses the same request key, so the deposit is charged once and the second attempt returns the first result.' },
      ], 14),
    ] },

  { id: '1-8', level: 1, lesson: 8, title: 'Find the single points of failure',
    account: 'In two sentences: what is the cheapest fix you would make first, and why?',
    hints: ['A single point of failure is one thing whose loss stops everything that matters.', 'Ask of each part: if this stops, what stops with it, and is there a second one?', 'A zone loss takes out everything in one place at once.'],
    rounds: [
      spot('Tick each part that is a single point of failure for booking.', null, [
        Y('One application server runs all booking requests.', 'If it stops, booking stops.'),
        Y('One database server, no copy.', 'If it stops, all data is unavailable.'),
        Y('Only one person holds the payment provider credentials.', 'A people single point.'),
        Y('One network link joins the server to the internet.', 'One cable fault ends service.'),
        N('Three application servers behind a balancer, in two zones.', 'Others take over.'),
        N('A database with a standby copy that takes over within 60 seconds.', 'A second copy exists.'),
        N('Two administrators hold the credentials.', 'A second person exists.'),
        N('Reminders are queued and resent after an outage.', 'A short outage loses nothing.'),
      ], [2, 3], [2, 3]),
      spot('A whole zone is lost. Tick each part that stops working.', 'Change: the cloud zone that holds both application servers is lost.', [
        Y('Both application servers, which sit in the same zone.', 'Same zone, lost together.'),
        Y('The database, whose standby is in the same zone.', 'Both copies lost.'),
        Y('The balancer, which runs in that zone.', 'Lost with the zone.'),
        N('The payment provider, which is outside our zone.', 'Not ours, unaffected.'),
        N('The messaging provider, which is outside our zone.', 'Not ours, unaffected.'),
        N('Backups copied each night to another region.', 'Elsewhere, still available.'),
      ], [3, 3], [2, 3]),
    ] },

  { id: '1-9', level: 1, lesson: 9, title: 'Decide it once',
    account: 'In two sentences: which concern did you almost solve in several places, and where should it live?',
    hints: ['Cross-cutting concerns such as logging, access checks and time handling should be decided once and used everywhere.', 'If every block implements its own version, they will drift apart.', 'Look for the words “each block” or “each team” doing the same job.'],
    rounds: [
      match('Match each need to the rule or block that should own it.', null, ['One shared rule', 'Local to a block'], [
        M('Who is allowed to see which clinic’s data.', 'One shared rule', 'Every block must agree.'),
        M('How times are stored and shown.', 'One shared rule', 'Every block reads time.'),
        M('The format of log lines and the patient id masking.', 'One shared rule', 'Logs must be searchable together.'),
        M('How a failed call is retried.', 'One shared rule', 'Same behaviour everywhere.'),
        M('The order of fields on the booking form.', 'Local to a block', 'Only Booking cares.'),
        M('How Calendar caches today’s slots.', 'Local to a block', 'Hidden inside one block.'),
        M('The wording of the reminder message.', 'Local to a block', 'Only Reminders cares.'),
        M('Which receipt template Payments uses.', 'Local to a block', 'Only Payments cares.'),
      ], 6),
      spot('Tick each statement that decides a cross-cutting matter once, in one place.', 'Change: the team writes down its rules.', [
        Y('All blocks call the one access service to check who may see a record.', 'Decided once.'),
        Y('A single time library formats all times.', 'Decided once.'),
        Y('The platform writes every log line in one format.', 'Decided once.'),
        N('Each block checks access in its own way.', 'Decided many times.'),
        N('Each team picks its own date format.', 'Decided many times.'),
        N('Every block decides for itself how long to wait before it retries.', 'Decided many times.'),
      ], [3, 3], [2, 3]),
    ] },

  { id: '1-10', level: 1, lesson: 10, title: 'Pick the view, write the decision',
    account: 'In two sentences: which view would you show the clinic owner, and why?',
    hints: ['Each view answers one question for one reader. Pick the view by the question.', 'A decision record has four parts: context, decision, alternatives and consequences.', 'Name the cost of the decision, not only the benefit.'],
    rounds: [
      match('Match each question to the view that answers it.', null, ['Context view', 'Building blocks', 'Runtime view', 'Deployment view'], [
        M('Who and what does ClinicBook talk to?', 'Context view', 'It shows people and outside systems.'),
        M('What are the main parts and what is each responsible for?', 'Building blocks', 'It shows structure.'),
        M('What happens, step by step, when a patient confirms a booking?', 'Runtime view', 'It shows behaviour over time.'),
        M('Which servers does each block run on, and in which zone?', 'Deployment view', 'It shows where things run.'),
        M('Which outside systems do we depend on?', 'Context view', 'It shows outside systems.'),
        M('How does a reminder travel from the calendar to the patient’s phone?', 'Runtime view', 'A flow over time.'),
      ], 6),
      lint('Write a decision record for using an external payment provider.', 'Change: write it down so the next developer understands why.', [{ id: 'context', label: 'Has a Context part', re: 'context' }, { id: 'decision', label: 'Has a Decision part', re: 'decision' }, { id: 'alt', label: 'Has an Alternatives part', re: 'alternativ' }, { id: 'cons', label: 'Has a Consequences part', re: 'consequence' }], [
        { bad: 'We use an external payment provider.', keep: ['payment', 'provider'], model: 'Context: ClinicBook must take deposits without storing card data. Decision: use an external payment provider. Alternatives: build our own card handling, or take no deposits. Consequences: we depend on the provider, and we pay a fee per payment.' },
      ], 14),
    ] },

  { id: '1-11', level: 1, lesson: 11, title: 'Choose the right evidence',
    account: 'In two sentences: why was your choice better than the most thorough option?',
    hints: ['Choose the cheapest evidence that is strong enough to settle the question.', 'Check cost and confidence against the limits given.', 'A bigger test is not better if the question is small.'],
    rounds: [
      choose('Choose how to check that the calendar answers in under 2 seconds.', null, [
        { scenario: 'You have one day and 8 hours of effort at most. You need confidence of at least 70 points.', goal: { key: 'cost', mode: 'min', label: 'It is the cheapest option that meets every limit' }, constraints: [{ key: 'cost', max: 8, label: 'Effort is at most 8 hours' }, { key: 'conf', min: 70, label: 'Confidence is at least 70 points' }],
          options: [opt('read', 'Read the code and guess', { cost: 1, conf: 30 }), opt('bench', 'A small repeatable timing test with realistic data', { cost: 4, conf: 75 }), opt('full', 'A full load test with a copy of production', { cost: 30, conf: 95 }), opt('ask', 'Ask the developer', { cost: 0.5, conf: 20 })],
          why: 'The timing test is the cheapest that is strong enough.' },
        { scenario: 'You have 6 hours at most, and need confidence of at least 60 points.', goal: { key: 'cost', mode: 'min', label: 'It is the cheapest option that meets every limit' }, constraints: [{ key: 'cost', max: 6, label: 'Effort is at most 6 hours' }, { key: 'conf', min: 60, label: 'Confidence is at least 60 points' }],
          options: [opt('read', 'Read the code and guess', { cost: 1, conf: 30 }), opt('bench', 'A small repeatable timing test with realistic data', { cost: 3, conf: 70 }), opt('full', 'A full load test with a copy of production', { cost: 25, conf: 95 }), opt('ask', 'Ask the developer', { cost: 0.5, conf: 20 })],
          why: 'The timing test.' },
      ]),
      choose('The question is now bigger: will it hold with ten clinics on one morning?', 'Change: the confidence limit rises and more effort is allowed.', [
        { scenario: 'You have 40 hours at most and need confidence of at least 90 points.', goal: { key: 'cost', mode: 'min', label: 'It is the cheapest option that meets every limit' }, constraints: [{ key: 'cost', max: 40, label: 'Effort is at most 40 hours' }, { key: 'conf', min: 90, label: 'Confidence is at least 90 points' }],
          options: [opt('read', 'Read the code and guess', { cost: 1, conf: 30 }), opt('bench', 'A small repeatable timing test with realistic data', { cost: 4, conf: 75 }), opt('full', 'A full load test with a copy of production', { cost: 30, conf: 95 }), opt('two', 'Two load tests plus a review', { cost: 55, conf: 98 })],
          why: 'Only the full load test is strong enough within the effort limit.' },
      ]),
    ] },

  { id: '1-12', level: 1, lesson: 12, title: 'Follow the trace',
    account: 'In two sentences: which link in the chain was missing, and what could go wrong because of it?',
    hints: ['A trace links a requirement to a decision, a block, a test and a result.', 'A broken chain is a requirement with no test, or a test with no requirement.', 'Read each chain from left to right and stop where a link is missing.'],
    rounds: [
      order('Put the trace chain for “no double booking” in order.', null, [
        'Requirement: two patients cannot hold the same slot',
        'Decision: Calendar owns slots and holds them with a time limit',
        'Block: Calendar',
        'Test: two requests for one slot, only one succeeds',
        'Result: the test passed on the last build',
      ], 'From the need, to the choice, to who owns it, to the test, to the proof.'),
      spot('Tick each chain that is broken.', 'Change: the team reviews six chains.', [
        Y('Requirement: reminders 24 hours before. Decision: Reminders block. Test: none.', 'No test.'),
        Y('Test: export finishes in 30 days. Requirement: none listed.', 'A test for nothing.'),
        Y('Requirement: staff roles. Decision: Accounts block. Result: none recorded.', 'No result.'),
        N('Requirement: no double booking. Decision: Calendar holds slots. Test: two requests. Result: pass.', 'Complete.'),
        N('Requirement: deposits. Decision: external provider. Test: refund works. Result: pass.', 'Complete.'),
        N('Requirement: calendar in 2 seconds. Decision: cache today’s slots. Test: timing. Result: 1.4 seconds.', 'Complete.'),
      ], [3, 3], [2, 3]),
    ] },

  { id: '1-13', level: 1, lesson: 13, title: 'Check an AI draft against the source',
    account: 'In two sentences: which claim in the draft would have been easiest to believe by mistake, and why?',
    hints: ['A claim is supported only if the source says it. Look in the source, not in what sounds right.', 'Numbers, names and “always” are where drafts go wrong.', 'If the source does not say it, it is unsupported, even if it is plausible.'],
    rounds: [
      spot('Source facts: ClinicBook has six blocks. Reminders go out 24 hours before. Deposits are taken by an external provider. Data is stored in one database. Tick each claim in the AI draft that the source does NOT support.', null, [
        Y('ClinicBook has eight blocks.', 'The source says six.'),
        Y('Reminders go out 48 hours before.', 'The source says 24.'),
        Y('Card data is stored in the ClinicBook database.', 'The source says deposits go through an external provider.'),
        Y('Each clinic has its own database.', 'The source says one database.'),
        Y('ClinicBook never fails during an outage.', 'The source makes no such claim.'),
        N('ClinicBook is split into six blocks.', 'Supported.'),
        N('Reminders are sent a day before the appointment.', 'Supported.'),
        N('An outside provider takes the deposits.', 'Supported.'),
        N('All clinic data is held in one database.', 'Supported.'),
      ], [2, 3], [2, 3]),
      spot('The diagram says Reminders reads the Booking table. The code shows Reminders calling the Booking interface. Tick each statement that is true.', 'Change: the diagram and the code disagree.', [
        Y('The diagram and the code disagree.', 'It reads a table, versus a call.'),
        Y('The code is the better evidence of what the system does today.', 'It runs.'),
        Y('The diagram should be corrected, or the code changed on purpose.', 'One of them must change.'),
        N('The disagreement does not matter.', 'It misleads the next reader.'),
        N('The diagram is right because it was drawn first.', 'Age is not evidence.'),
      ], [3, 3], [1, 2]),
    ] },

  { id: '1-14', level: 1, lesson: 14, title: 'Plan your study',
    account: 'In two sentences: what did you leave out of your plan, and why?',
    hints: ['Spend hours where the gain is biggest per hour.', 'Check the total hours against the limit first.', 'When time shrinks, drop the lowest gain per hour, not the hardest topic.'],
    rounds: [
      choose('Choose the study plan with the biggest gain that fits the hours.', null, [
        { scenario: 'You have 20 hours before the exam.', goal: { key: 'gain', mode: 'max', label: 'It gives the biggest gain within the hours' }, constraints: [{ key: 'hours', max: 20, label: 'It fits in 20 hours' }],
          options: [opt('a', 'Read everything once', { hours: 30, gain: 40 }), opt('b', 'Practice questions on the weak areas, then review', { hours: 18, gain: 55 }), opt('c', 'Practice questions on every area equally', { hours: 20, gain: 45 }), opt('d', 'Only watch the summary videos', { hours: 6, gain: 20 })],
          why: 'The weak-area plan has the biggest gain within the hours.' },
      ]),
      choose('Your time drops. Choose again.', 'Change: you now have only 10 hours.', [
        { scenario: 'You have 10 hours before the exam.', goal: { key: 'gain', mode: 'max', label: 'It gives the biggest gain within the hours' }, constraints: [{ key: 'hours', max: 10, label: 'It fits in 10 hours' }],
          options: [opt('a', 'Read everything once', { hours: 30, gain: 40 }), opt('b', 'Practice questions on the weak areas only', { hours: 9, gain: 35 }), opt('c', 'Practice questions on every area equally', { hours: 20, gain: 45 }), opt('d', 'Only watch the summary videos', { hours: 6, gain: 20 })],
          why: 'The weak-area plan is the biggest gain that still fits.' },
      ]),
    ] },
];
