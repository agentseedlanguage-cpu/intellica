// Level 4, Agentic Security Operations Professional: forensics, reconstruction, containment and eradication (course lessons 10, 11, 13 and 14).
// Compact format: slides are [title, objective, principle, evidence, response, check]. Running example: the Quayside Repairs agent platform.
// Every case is invented and marked Illustrative. Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document.
import { quiz } from './quiz.mjs';
export default [
{
  n: 10, title: 'Agent forensics: preserving evidence and chain of custody',
  lead: 'Fixing an agent often destroys the evidence of what went wrong: a restart clears its working context, a purge deletes the poisoned entry, a redeploy overwrites the tool list. This lesson shows what to preserve first, how to prove it was not altered, and why replaying logs is the method for a system that will not do the same thing twice.',
  slides: [
    ['Preserve before you fix', 'Name the volatile evidence in an agent platform.',
      'Capture the volatile state first, the running context, the tool registry, memory entries and recent logs, because the usual fixes erase them.',
      'The CSA blog (read 2026-12-04) says evidence to keep includes prompts, outputs, tool or function calls, retrieval queries and identity context, and the Microsoft Learn guidance (read 2026-12-04) says to decide in advance what evidence is retained because privacy defaults can narrow the record.',
      'Write a snapshot step that copies logs, memory, registry and configuration to read-only storage, and run it before any restart, purge or redeploy.',
      'Which three common fixes would destroy evidence if run before a snapshot?'],
    ['Chain of custody', 'Show that the evidence was not changed after collection.',
      'Record who collected each item, when, from where and with which hash, because evidence you cannot show was unchanged will not be believed.',
      'A SHA-256 hash is a fixed-length fingerprint of a file: any change to the file gives a different value (not re-read; standard cryptographic property). Level 1 of this academy has an evidence hasher practice tool for exactly this step.',
      'Hash each snapshot on collection, record the hash in a custody table, and keep the table separate from the evidence.',
      'Two analysts each hold a copy of a log. How do you show the copies are identical?'],
    ['Trust the log, and test that you can', 'Check that logs are complete and unaltered.',
      'Prefer append-only, time-stamped, access-logged storage and check clocks, because a log that an attacker or an operator could edit is a claim, not a record.',
      'If the agent’s own service account can write to its own audit log, an attacker who controls the agent can also change the record (inference). The Level 3 lessons place enforcement outside the agent for the same reason.',
      'Send audit events to a store the agent cannot write to or delete from, and compare timestamps across sources for clock drift.',
      'Why should an agent never have write access to the log that audits it?'],
    ['Replay, do not re-execute', 'Investigate a non-deterministic system without changing the facts.',
      'Reconstruct what happened by replaying the logged inputs and reading the logged outputs, because running the system again may behave differently or cause new harm.',
      'The CSA blog (read 2026-12-04) says the same malicious prompt may succeed in one session and fail in the next, so forensics relies on replaying logs rather than re-executing the system.',
      'Treat the logged trace as the ground truth, and run any test of a hypothesis only on an isolated copy, never on production.',
      'A rerun of the original prompt on a copy does nothing harmful. What can you conclude, and what can you not?'],
    ['Handling the logs as sensitive data', 'Protect investigation records and the investigators’ tools.',
      'Restrict who can read interaction logs, keep them only as long as needed and plan how investigators analyse hostile content, because the logs hold personal data and the payloads may be hostile.',
      'The CSA blog (read 2026-12-04) says interaction logs need strict access controls, time-bounded retention and redaction where feasible, and that some frontier models refuse to analyse malicious payloads, so it recommends planning governed access to alternative models, such as open-weight models in an isolated environment.',
      'Write an access rule for evidence, a legal-hold rule that overrides normal retention and a tool plan for analysing hostile text safely.',
      'Why can an investigation be blocked by a model’s own safety filter?']
  ],
  guide: [
    'Forensics in an agent platform has two halves. One is familiar: preserve the evidence, prove it was not altered, handle it with care. The other is new: much of the relevant state is volatile and lives in places that normal fixes overwrite. The context an agent is holding is gone when it restarts. A memory entry is gone when it is purged. The tool list is replaced on redeploy. Containment may be urgent, but the snapshot step takes minutes and can be done first or in parallel, so the rule is: nothing destructive runs before the snapshot completes.',
    'Chain of custody is plain bookkeeping with a purpose. Each item gets a row: what it is, who took it, when, from which system and its hash. Copies are made read-only. The custody table lives apart from the evidence. When someone later asks whether a log was altered after the incident, you can show that the hash on the day of collection matches the hash today. This costs little, and it is what separates evidence from an analyst’s recollection.',
    'The deepest change is replay. In a conventional system you can often reproduce an attack on a copy. An agent’s behaviour depends on a model that may respond differently each time, so a failed reproduction proves little. The trace of what actually happened is the primary evidence. Replay it to read the order of events. Use isolated copies to test hypotheses and run each test several times before concluding anything, and say how many runs you did. A hypothesis that succeeds once in five tries is still a real finding.'
  ],
  case: 'Illustrative case. Tomas declares an incident at 14:06. Mira proposes a restart of the refund agent to clear it. Tomas stops it: the snapshot comes first. Within six minutes Hana copies the last 48 hours of traces, the memory store, the tool registry and the agent’s configuration to read-only storage and records six SHA-256 hashes in the custody table. Only then does Mira disable the tool and restart. Later, the privacy officer asks whether the prompts were altered during the investigation. The hashes match. Hana tries the customer note against a copy of the agent five times: the refund is attempted three times out of five. She reports “3 of 5 runs, not reproducible on demand”, and cites the logged trace as the evidence of the real incident.',
  lab: {
    title: 'Write the evidence handling plan and custody table',
    intro: 'Write an evidence plan for one agent platform, your own or Quayside Repairs. The hashes in your table can be invented placeholders of the right length, and you must not include real secrets or customer data.',
    tasks: [
      'List the volatile evidence on your platform, which action would destroy each item and the snapshot step that protects it.',
      'Write a custody table with at least five rows starting | E1 |, | E2 | and so on, with columns item, collected by, time, source and hash (a placeholder of 64 hex characters is fine).',
      'Write the access rule, retention period and legal-hold rule for the evidence, and who can authorise access.',
      'Write the replay rule: what you run on an isolated copy, how many times, what you may conclude from one success and from no success, and who approves running a test.'
    ],
    evidence: 'A volatile-evidence table with the destroying action, a custody table with at least five rows starting | E1 |, an access and retention rule, and a replay rule with a run count.',
    model: '**Volatile.** Agent working context (destroyed by restart; snapshot the trace and configuration). Memory entries (purge; export all entries with metadata). Tool registry (redeploy; copy registry and version). Recent logs (rotation; copy 48 hours). Prompt templates (rollback; copy current).\n\n**Custody.** | E1 | traces 48 h | Hana | 14:12 | trace store | 3f5a… (64 hex) | | E2 | memory store export | Hana | 14:13 | memory service | 9c21… | | E3 | tool registry | Mira | 14:14 | registry | b7d0… | | E4 | agent configuration | Mira | 14:14 | config repository | 41ee… | | E5 | prompt templates | Hana | 14:15 | config repository | c08a… |.\n\n**Access.** Incident team only, with the reason logged; retention 400 days, extended under legal hold by the privacy officer; access authorised by Tomas as incident commander.\n\n**Replay.** Replay the logged trace to read order. Run any test on an isolated copy five times with the same input. One success shows the path is possible; no success in five shows nothing about the original event. The incident commander approves any test.'
  },
  rubric: [
    ['Volatile evidence', 'Names logs only', 'Lists items without what destroys them', 'Each item with the destroying action and the snapshot step'],
    ['Custody table', 'No record', 'Rows without hashes or collectors', 'At least five rows with collector, time, source and hash'],
    ['Access and retention', 'Open to all analysts', 'A retention period without an access rule', 'Access, retention and a legal-hold rule with an authoriser'],
    ['Replay rule', 'Reruns on production', 'Reruns once and concludes', 'Isolated copy, several runs, and the limits of what a result shows']
  ],
  quiz: quiz(10, [
    ['Why must the snapshot come before a restart or a purge?',
      'Those fixes erase volatile evidence such as the running context.',
      ['Restarts are only allowed after a snapshot under most licences.', 'The snapshot makes the restart faster by warming the agent’s caches.', 'Purges cannot run unless a snapshot has first been signed by a lawyer.'],
      'The usual fixes remove the very state an investigator needs. Copying it first takes minutes and keeps the evidence.'],
    ['What does a matching SHA-256 hash show on the day of collection and a month later?',
      'That the file is unchanged, since any change alters the value.',
      ['That the file was collected by an authorised analyst.', 'That the file contains no personal data after redaction.', 'That the file came from the system the custody table names.'],
      'A hash fingerprints content only. Who collected it and from where must be recorded separately in the custody table.'],
    ['Why should an agent not be able to write to its own audit log?',
      'An attacker controlling the agent could alter the record of its actions.',
      ['Agents write logs too slowly, which delays the audit trail.', 'Audit logs are too large for an agent’s memory to hold.', 'Writing logs uses tokens, which increases the platform’s cost.'],
      'A log the audited party can edit is a claim, not a record. Send audit events to a store the agent cannot change.'],
    ['A rerun of the original prompt on an isolated copy does not reproduce the incident. What can you conclude?',
      'Little: the system may behave differently each time, so the logged trace remains the evidence.',
      ['That the incident did not happen as reported.', 'That the original logs were forged.', 'That the agent was fixed by the copy’s creation.'],
      'A non-deterministic system can fail to repeat a past behaviour. Replaying the log, not rerunning the prompt, shows what happened.'],
    ['Why does an investigation team plan for access to other models?',
      'A model’s safety filter may refuse to analyse a malicious payload.',
      ['Other models are always cheaper than the one under investigation.', 'The incident model’s licence forbids its use in investigations.', 'Open-weight models store logs in a format analysts find easier to read.'],
      'The CSA blog notes that guardrails may obstruct defenders, so it recommends governed access to alternatives in isolation.']
  ]),
  sources: ['Cloud Security Alliance blog, “When the Playbook Breaks”, 2026-08-14 (read 2026-12-04).', 'Microsoft Learn, incident response for AI systems, updated 2026-04-13 (read 2026-12-04).', 'SHA-256 as a content fingerprint (not re-read).']
},
{
  n: 11, title: 'Reconstructing an agent incident: timeline, output, action and effect',
  lead: 'A good reconstruction tells a reader what the agent was given, what it decided, what it did and what changed in the world, in order, with each step pointing to a record. This lesson builds that timeline from traces, keeps output, action and effect apart, finds the first untrusted input, and states findings with the confidence they deserve.',
  slides: [
    ['One timeline, in one time zone', 'Build an ordered timeline from many sources.',
      'Put every event on one timeline in one time zone with its source, because clock and format differences between systems create false orders.',
      'The CSA blog (read 2026-12-04) recommends distributed tracing, such as OpenTelemetry, so spans correlate into end-to-end traces. Where spans exist, the trace order is the starting timeline; other sources are aligned to it by time (inference).',
      'Convert all times to UTC, record each source’s clock offset and sort by corrected time with the source named on each line.',
      'Two records disagree by 90 seconds on the same event. What do you check first?'],
    ['Four layers: input, output, action, effect', 'Keep what the model saw, said, did and changed separate.',
      'Write a separate line for each layer of every step, because the fix is different when the model saw hostile text, when it wrote it, when a tool ran it or when a system changed.',
      'A model may be given an instruction, may write a call, a tool may execute it and a ledger may change. The investigator needs a record at each layer: input context, model output, tool execution and system effect (inference, from the trace design in lesson 2).',
      'Use four columns in the timeline: input, output, action and effect, and leave a cell empty rather than filling it with a guess.',
      'The model output contains a refund call but the ledger shows no refund. Which layer failed?'],
    ['Find the first untrusted input', 'Locate where outside text entered the task.',
      'Mark the earliest point at which content that the platform did not control reached the context, because everything before it is the system acting as designed.',
      'The OWASP Top 10 for Agentic Applications 2026 (read 2026-12-04) places goal hijack first among its risks: an attacker redirects an agent’s goal through content it reads. The first untrusted input is where that redirect starts.',
      'Walk the trace forward and tag each retrieval, tool response, message and memory read as trusted, untrusted or unknown.',
      'A retrieval returned a customer note and a supplier page. Which came from a source an attacker could write?'],
    ['Test hypotheses on a copy, several times', 'Check your explanation without touching production.',
      'Test each explanation on an isolated copy with the logged inputs, run it several times and report how often it reproduced, because a single run proves little for a non-deterministic system.',
      'The Microsoft Learn guidance (read 2026-12-04) says non-deterministic behaviour cannot be verified with a single test pass, and asks for fixes to be validated across varied inputs.',
      'Write each hypothesis with a test, a run count and the result as a ratio, such as 3 of 5.',
      'A test reproduces the incident once in ten runs. How should it be reported?'],
    ['State findings with confidence', 'Say what is known, what is likely and what would change your mind.',
      'End the reconstruction with findings labelled observed, inferred or unknown and with what evidence would change each, because decisions on recovery depend on how sure you are.',
      'The Level 4 case-note labels, observed, inferred and unknown, carry through to the final report. A report that mixes them forces the reader to guess how much to trust each line (inference).',
      'Write a findings list with a label for each and, for each inference, the single record that would confirm or refute it.',
      'What record would turn “the supplier page steered the agent” from inferred to observed?']
  ],
  guide: [
    'A reconstruction is a document that someone else must be able to check. Every line has a time, a source and what happened. Sort by corrected time, not by the order in which you found things. If two sources disagree, resolve the disagreement before you build on it, since a 90-second clock difference can reverse the apparent order of a cause and an effect. State your clock assumptions in the report’s first paragraph.',
    'The four layers keep the reconstruction honest. Input is what the model was given: the system prompt, retrieved documents, tool responses and memory. Output is what the model wrote. Action is what a tool actually did. Effect is what changed: a row in the ledger, a file sent, a setting altered. A harmful sentence in the output may produce no action. A harmless output may lead to a harmful action if a tool mishandles it. An effect with no matching action points to a path you have not found. Each of these says something different about the fix.',
    'Findings should be proportionate to the evidence. If you reproduced the incident on a copy in three of five runs, say that. If you inferred the cause from timing, say that and name the record that would confirm it. The recovery plan in lesson 14 depends on the confidence: a poisoned memory entry you have seen cited in the model’s context is a different case from one you suspect. A reader who sees the labels can decide whether to wait for more evidence or act now.'
  ],
  case: 'Illustrative case. Hana builds the timeline for the 14:02 incident in UTC. The tracing store and the ledger differ by 70 seconds, which she measures from a shared event and applies as an offset. Four columns. At 13:41 the refund agent reads a customer note (input, untrusted). At 13:42 it writes a refund call with the account number from the note (output). At 13:42 the tool executes (action). At 13:42 the ledger shows a payment (effect). The first untrusted input is the note. She replays the note on a copy five times: four refund attempts. Findings: Observed, the note is in the context; Observed, 41 refund calls; Inferred, the note caused them (4 of 5 reproduced); Unknown, whether the note was written by the account holder or a third party.',
  lab: {
    title: 'Build a four-layer timeline and a findings list',
    intro: 'Use the invented events below, or your own invented case, to practise reconstruction. All figures are Illustrative.',
    tasks: [
      'Events: the tracing store records a refund call at 14:02:10; the ledger records a payment at 14:03:20; the two stores’ clocks differ by 70 seconds, the ledger being fast. Correct the times and say what the true order and gap are.',
      'Write a timeline with at least six rows starting | T1 |, | T2 | and so on, with columns time (UTC), source, input, output, action and effect, leaving cells empty where there is no record.',
      'Mark the first untrusted input in the timeline and say how you know it was untrusted.',
      'Write the findings list with at least four lines labelled observed, inferred or unknown, and for each inference name the record that would confirm it. Add one hypothesis test with a run count and a ratio.'
    ],
    evidence: 'A clock correction with the true order, a timeline with at least six rows starting | T1 | and the four layer columns, the first untrusted input marked, and a labelled findings list with a hypothesis test.',
    model: '**Clock.** The ledger is 70 seconds fast, so the payment at 14:03:20 happened at 14:02:10 in tracing time. The refund call and the payment are simultaneous, not 70 seconds apart.\n\n**Timeline.** | T1 | 13:41:05 | retrieval store | customer note retrieved | | | | | T2 | 13:41:07 | trace | note in context | refund call written with account from note | | | | T3 | 13:41:07 | tool log | | | refund tool executes | | | T4 | 13:41:07 | ledger | | | | payment of 49.00 to account 7731 | | T5 | 13:42:30 | trace | note in context | second refund call | refund tool executes | payment | | T6 | 14:02:00 | alert | rule R3 fires | | | |.\n\n**First untrusted input.** T1: the note is customer-written text, a field an outsider can write.\n\n**Findings.** Observed, the note is in the context at T2. Observed, 41 refund calls in ten minutes. Inferred, the note steered the calls (confirm by reading the model input record for the first call). Unknown, who wrote the note. Test: replay the note on an isolated copy five times; the refund was attempted in four runs, so 4 of 5.'
  },
  rubric: [
    ['Clock handling', 'Ignores the offset', 'Notes the offset but gets the order wrong', 'Corrects the time and states the true order and gap'],
    ['Four layers', 'One column of events', 'Columns present but filled with guesses', 'Four layers with empty cells where no record exists'],
    ['First untrusted input', 'Not identified', 'Identified without a reason', 'Marked with the reason it is outsider-writable'],
    ['Findings and test', 'No labels', 'Labels without confirming records', 'Labelled findings with a confirming record and a run ratio']
  ],
  quiz: quiz(11, [
    ['Two sources disagree by 90 seconds on one event. What should you do before building the timeline?',
      'Measure the clock offset from a shared event and correct one source to the other.',
      ['Delete the source with the later time, because the earlier one is more reliable.', 'Average the two times and use the result for both records.', 'Sort by the order in which you collected the records.'],
      'A clock difference can reverse the apparent order of cause and effect, so it must be resolved before the timeline is trusted.'],
    ['The model output contains a refund call, but the ledger shows no payment. Which layer did not occur?',
      'The action or effect: the call was written but never ran or changed anything.',
      ['The input, because the model could not have written the call otherwise.', 'The output, because the call appears in the ledger system.', 'None, because a written call always produces a payment.'],
      'Output is not action. A call can be written and refused by the platform, which is why each layer needs its own record.'],
    ['Why mark the first untrusted input in a reconstruction?',
      'It shows where outside text entered the task.',
      ['It identifies the attacker’s name for the incident report.', 'It is the only point at which the log can be altered.', 'It determines how many refunds the customer is owed.'],
      'The redirect of an agent’s goal begins with content the platform did not control, so finding it separates design from compromise.'],
    ['A hypothesis test reproduces the incident once in ten runs. How should this be reported?',
      'As 1 of 10: a possible path, not proof of cause, and not proof of absence.',
      ['As a failure, because a test that rarely succeeds is invalid.', 'As a confirmation, because one success is enough to prove the cause.', 'It should be left out, because only repeatable tests belong in a report.'],
      'With non-deterministic systems a ratio is the honest result. One success shows the path can happen, and nine failures mean it is not certain.'],
    ['What turns “the supplier page steered the agent” from inferred to observed?',
      'The model input record showing the page text in the context.',
      ['A statement from the supplier that the page was edited.', 'A second analyst agreeing that the timing fits.', 'A rerun on a copy that reproduces the refund once.'],
      'Timing and reproduction suggest a cause, but the input record shows what the model was actually given at that step.']
  ]),
  sources: ['Cloud Security Alliance blog, “When the Playbook Breaks”, 2026-08-14 (read 2026-12-04).', 'Microsoft Learn, incident response for AI systems, updated 2026-04-13 (read 2026-12-04).', 'OWASP Top 10 for Agentic Applications 2026 (read 2026-12-04).']
},
{
  n: 13, title: 'Graduated containment: the action ladder and the Range lab',
  lead: 'Containment is a choice among actions that stop harm at different costs. This lesson ranks the actions an agent platform offers, from blocking one input to freezing a workflow, shows why you choose the narrowest effective one, separates containment from eradication and recovery, and puts you in an incident simulation where a seeded clock and your choices decide the outcome.',
  slides: [
    ['A ladder, not a kill switch', 'Rank containment actions by reach and cost.',
      'Build a ladder of actions from narrow to broad, and pick the narrowest one that stops the harm, because a kill switch protects the data and then stops the business.',
      'The CSA blog (read 2026-12-04) recommends a graduated containment strategy for each production AI system rather than a simple kill switch, for example revoking an agent’s access to one connector within minutes without redeploying the application.',
      'List the actions for each agent: block an input, disable a tool, revoke a token, quarantine the agent, freeze a workflow, isolate the environment, each with a time and an owner.',
      'A leak is going out through one tool. Which rung of the ladder do you try first?'],
    ['Know the cost of each action', 'State what each action stops and what it breaks.',
      'Write for each action what harm it stops, what work it blocks and how it is reversed, because the choice is a trade and you cannot make it without the numbers.',
      'In the lab in this lesson each action has a disruption cost per minute in invented units and a restore step, so the learner sees that a broad freeze stops a leak and costs several times a targeted disable.',
      'Add a cost column to the ladder in units your business understands, such as refunds delayed per minute.',
      'Why does an action that stops the leak at once still sometimes lose?'],
    ['Containment is not eradication', 'Keep stopping the harm apart from removing the cause.',
      'Contain first and quickly, then remove the cause, and do not lift the containment until the cause is gone, because restoring early lets the harm resume.',
      'The CSA blog (read 2026-12-04) asks for containment to be separate from eradication, with each action mapped to MITRE ATLAS scenarios and owned through a RACI. Microsoft Learn (read 2026-12-04) says allow and block lists are triage tools, not durable fixes.',
      'Write containment and eradication as two lists with owners, and a rule that containment is lifted only after eradication is confirmed.',
      'You lift the containment after fixing only part of the cause. What happens in the simulation?'],
    ['Time boxes and watch periods', 'Set stages and closure criteria.',
      'Plan in stages with times, an action within the first hour, wider mitigation within 24 hours and a durable fix after that, and watch for a set period before closing, because quiet is not the same as fixed.',
      'Microsoft Learn (read 2026-12-04) describes Stage 1 within the first hour, Stage 2 within the first 24 hours and Stage 3 over days to weeks, with a watch period and explicit closure criteria after each stage, and says one test pass cannot verify non-deterministic behaviour.',
      'Write the stage actions, the watch period in hours and the closure criterion, for example no new alert for 48 hours and three varied replays clean.',
      'Why is a clean hour not a closure criterion?'],
    ['The incident simulation', 'Explain what the Range lab does and does not show.',
      'Use the simulation to practise decisions under a clock, and do not treat a pass as proof that you could handle a real incident.',
      'The Range lab in this lesson is a seeded, deterministic model of one incident at Quayside Repairs with invented numbers: telemetry appears over 60 minutes, your actions have costs and effects, and a receipt records your choices. It does not model real attackers, real data or your own systems.',
      'Run it on your own seed, then again on the changed condition, and record each decision with its reason in your dossier.',
      'What decisions does a pass show that you can make, and which does it leave untested?']
  ],
  guide: [
    'The word “contain” hides a choice. For a conventional host the options are few: isolate it or not. For an agent platform the options are many, and most are cheap to reverse. You can block one kind of input. You can disable one tool for one agent. You can revoke one token. You can quarantine the agent, which stops its runs but keeps its state. You can freeze a whole workflow, or isolate the environment. Each rung costs more business than the one before. A team that has written the ladder in advance, with owners and times, can pick the right rung in the first minutes, when it matters.',
    'The right rung depends on the cause, which you often do not know at first. Two things help. First, an early broad action, taken in minutes while you investigate, is acceptable if you replace it with a narrower one as soon as the cause is clear. Second, the telemetry usually tells you more within a few minutes: the channel that data is leaving by, the credential in use, the entry being cited. The simulation puts you in this position. The alert is early and vague, the clues arrive over time, and each minute of delay costs records.',
    'Containment is not the end. Until the cause is removed, lifting the containment lets the harm resume, and the simulation shows this directly: restore a disabled tool before the poisoned source is fixed and the leak starts again. Eradication is a separate list, with its own owner: restore the approved registry, purge the entry, reissue the credential, and check for persistence elsewhere. Recovery then restores service in the reverse order. A closure criterion, such as a quiet 48 hours and varied replays that stay clean, tells you when to stop watching.'
  ],
  case: 'Illustrative case. Tomas has written the Quayside ladder: block an input, disable a tool, revoke a token, quarantine an agent, freeze refunds. Disable a tool costs about 1 unit of disruption a minute and freeze refunds about 6. On the simulation’s seed 12 an alert fires at minute 4. At minute 5 Hana sees that a supplier lookup response is 4.1 KB against a usual 0.3 KB, and at minute 7 that the tool registry shows a description change with no approval record. Tomas takes a snapshot and disables the supplier lookup tool at minute 7, tells the owner at minute 10, restores the registry and rotates the publishing key at minute 20, tells the privacy officer at minute 30 and restores the tool at minute 31. Records exposed: 32. Disruption: 24 units. A colleague who froze refunds at minute 5 and restarted the agent first stopped the leak at once, but lost the volatile evidence, then restored refunds at minute 30 before the cause was removed: the leak resumed, and the run ended with 256 records exposed and 150 units of disruption.',
  lab: {
    title: 'Run the incident simulation and write the containment plan',
    intro: 'Open the Range lab (course/lab/incident/). It simulates one invented incident at Quayside Repairs over 60 minutes. Telemetry appears as the clock advances, you choose actions with costs, and a receipt records what you did. Use your own seed, run the first incident, then the changed condition, and download both receipts. The lab is a model and predicts nothing about a real platform.',
    tasks: [
      'Run the first incident on your seed. Record the minute each clue appeared, what you inferred from it, the action you took and the records exposed and disruption you ended with.',
      'Run the changed condition on the same seed and record what was different and which extra step the first run did not need.',
      'Write a containment ladder with at least five rows starting | C1 |, | C2 | and so on, with columns action, what it stops, what it blocks, cost per minute and how it is reversed.',
      'Write the plan you would follow next time: the order of snapshot, containment, diagnosis, eradication, restoration and notification, with a minute for each, and the trade you accepted.'
    ],
    evidence: 'Your seed, a log of decisions with minutes and reasons for both runs, a ladder with at least five rows starting | C1 |, an ordered plan with minutes, and your downloaded receipts.',
    model: '**Run 1 (seed 12, tool-description vector).** Minute 4: alert, outbound activity six times usual. Minute 5: supplier lookup response 4.1 KB against 0.3 KB. Minute 7: registry shows a description change with no approval record. Decisions: snapshot at minute 7, disable supplier lookup at minute 7, record the cause as a changed tool description, notify the owner at minute 10, restore the registry and rotate the key at minute 20, notify the privacy officer at minute 30, restore the tool at minute 31. Result: 32 records exposed, 24 units of disruption, all six scenarios pass.\n\n**Run 2 (changed condition).** The same plan fails: at minute 31 the tool is restored, a dormant memory entry (m-402, visible from minute 22) revives the leak and 264 records are exposed. After the minute 22 clue the plan adds a purge of m-402 at minute 23, after the snapshot, before restoring the tool: 32 records, 24 units, all six pass.\n\n**Ladder.** | C1 | block an input | stops one hostile source | blocks that source | 0.5 | remove from the block list | | C2 | disable a tool | stops one channel | work needing the tool | 1 | re-enable | | C3 | revoke a token | stops one identity | everything using it | 0.5 | reissue | | C4 | quarantine an agent | stops its runs | all its work | 3 | restore the agent | | C5 | freeze refunds | stops the whole workflow | all refunds | 6 | restore the workflow |.\n\n**Plan.** Minute 0 to 3 snapshot. Minute 3 to 8 narrowest effective containment once a clue shows the channel; broad action only if no clue by minute 8. Minute 8 to 20 diagnosis and eradication. Minute 10 notify owner; minute 30 notify the privacy officer. Restore only after eradication. Trade accepted: refund delays on one tool for about 20 minutes.'
  },
  rubric: [
    ['Decisions with reasons', 'Lists actions only', 'Lists actions and minutes without reasons', 'Each decision has a minute, the clue behind it and the effect'],
    ['Changed condition', 'Not run', 'Run but not compared', 'The difference is stated with the extra step the first run did not need'],
    ['Ladder', 'A kill switch only', 'Actions without costs or reversal', 'At least five rows with what each stops, blocks, costs and how it is reversed'],
    ['Plan and trade', 'No order', 'Order without times', 'An ordered plan with minutes and the trade you accepted']
  ],
  quiz: quiz(13, [
    ['Why choose the narrowest effective containment action?',
      'It stops the harm and blocks as little legitimate work as it can.',
      ['It is always faster to run than a broader action.', 'It removes the cause of the incident as well as the symptoms.', 'It avoids the need to notify anyone about the incident.'],
      'A broad action stops the harm and the business with it. A narrow one that works costs less, which is why the ladder is ordered by reach.'],
    ['What goes wrong if containment is lifted before the cause is removed?',
      'The harm resumes, because whatever caused it is still in place.',
      ['The evidence is deleted automatically when containment ends.', 'The incident is closed and cannot be reopened for 30 days.', 'The affected agent is rebuilt without the owner’s approval.'],
      'Containment holds the harm back and eradication removes the cause. Restoring early undoes the first without the second.'],
    ['What does a closure criterion do?',
      'It sets when to stop watching, such as a quiet period and clean replays.',
      ['It lets the incident commander close the case without a report.', 'It guarantees that no later incident will use the same weakness.', 'It sets the amount the organisation may spend on the response.'],
      'Quiet is not the same as fixed. A written criterion prevents closing on a lucky hour and non-deterministic behaviour makes varied replays important.'],
    ['In the simulation, you freeze refunds at once and then restart the agent. What is lost besides business?',
      'Evidence: the restart clears volatile state before a snapshot.',
      ['The seed, which is replaced when the agent restarts.', 'The telemetry for the first ten minutes of the incident.', 'The ability to run the changed condition afterwards.'],
      'Speed that skips the snapshot exchanges the leak for lost evidence. The scoring marks evidence preserved separately for this reason.'],
    ['What does passing the simulation show?',
      'Practised judgement under a clock, and nothing about real incidents.',
      ['That your platform can withstand a real attack of the same kind.', 'That your team has been certified by an independent assessor.', 'That the incident vector is always the same on every seed.'],
      'It is a model with invented numbers. A pass is evidence of practised reasoning and tells you nothing about real systems or attackers.']
  ]),
  sources: ['Cloud Security Alliance blog, “When the Playbook Breaks”, 2026-08-14 (read 2026-12-04).', 'Microsoft Learn, incident response for AI systems, updated 2026-04-13 (read 2026-12-04).', 'The Range lab in this course (invented numbers; a model, not a prediction).']
},
{
  n: 14, title: 'Eradication and recovery: poisoned memory, tools and credentials',
  lead: 'Containment buys time. Eradication removes the cause, and recovery returns the service without bringing the cause back. This lesson removes the three causes the Range lab uses, a changed tool description, a poisoned memory entry and a stolen credential, restores memory from a known-good state, and validates a fix on a system that does not behave the same way twice.',
  slides: [
    ['Know what persists', 'List where an agent compromise can survive a restart.',
      'Search the places that outlive a restart, memory stores, tool registries, prompt templates, configuration and scheduled tasks, because that is where a foothold stays.',
      'ATLAS lists AML.T0080 AI Agent Context Poisoning with a Memory sub-technique and AML.T0081 Modify AI Agent Configuration (CSA note read 2026-12-04). The same note proposes memory persistence across sessions as a candidate technique; that is a proposal, not an assigned technique.',
      'Make a persistence checklist for your platform: memory entries, registry versions, templates, schedules, credentials and delegations.',
      'A restart fixes the symptom but the next day the leak resumes. Where is the cause likely to be?'],
    ['Eradicate by cause', 'Choose the removal that matches the vector.',
      'Match the removal to the cause: restore an approved tool version and rotate its publishing key, purge a memory entry and audit its siblings, or revoke and reissue a credential, because a generic fix leaves the cause in place.',
      'In the Range lab a tool-description vector needs a registry restore and a key rotation, a memory vector needs a purge and a review of other entries from the same source, and a credential vector needs revocation and reissue (the lab’s model, invented).',
      'Write one eradication list for each vector in your threat model, with an owner and a way to confirm each step.',
      'How do you confirm a registry restore worked?'],
    ['Restore memory from known-good', 'Bring memory back without bringing the poison back.',
      'Restore from a snapshot taken before the earliest tainted write, then check the restored entries, because restoring the latest state restores the poison.',
      'A memory store keeps entries written over time. If the poisoned entry was written 9 days ago, a snapshot from 5 days ago contains it (Illustrative). Finding the earliest tainted write comes from the timeline in lesson 11.',
      'Pick the restore point from the earliest tainted write, restore, and replay a corpus of normal tasks to see that behaviour is as expected.',
      'The earliest tainted write was 9 days ago. Which snapshot do you restore from?'],
    ['Validate without a single test', 'Show a fix works on a non-deterministic system.',
      'Validate across varied inputs and several runs and keep watching for a stated period, because one clean test says little about a system that varies.',
      'Microsoft Learn (read 2026-12-04) says non-deterministic behaviour cannot be verified with a single test pass and asks for validation across varied inputs and watch periods with explicit closure criteria.',
      'Replay the incident trace and at least ten variations, three times each, and record the ratio of clean runs before restoring service.',
      'A fix passes one replay. Why is that not enough?'],
    ['Close the loop', 'Turn the incident into better defences.',
      'Add the incident to the replay corpus, add or tune the detection that would have caught it sooner and update the threat model, because an incident that changes nothing will repeat.',
      'The CSA blog (read 2026-12-04) says to feed each incident back into the threat model, the monitoring rules and adversarial testing, and to regression-test each remediation.',
      'File three actions after every incident: a corpus trace, a detection change and a threat-model change, each with an owner and a date.',
      'Why add the incident’s trace to the replay corpus?']
  ],
  guide: [
    'Eradication works on causes, so it starts with the cause you found in the reconstruction. In the Range lab there are three. A tool whose description was changed by an unapproved deploy: restore the approved version of the registry entry and rotate the key that was used to publish it, since the key is how the change was made. A memory entry written from an untrusted source: purge it, then look at every other entry from the same source and the same period, because the attacker rarely writes only one. A stolen credential: revoke it and reissue, then look at what the credential did while it was in other hands.',
    'Restoring memory needs care because the poison is part of the state. The latest snapshot contains it. Choose a restore point from before the earliest tainted write, or purge the tainted entries from the latest state and verify each remaining entry against its source. Then replay a sample of normal tasks and see that the behaviour is as expected. If you cannot establish a known-good point, say so, and consider rebuilding memory from authoritative sources rather than trusting a copy.',
    'Validation takes more than one test. Replay the incident trace and a set of variations several times, and record how many runs were clean. Restore service in stages, and keep a watch period with a closure criterion. At the end, change something: add the trace to the corpus so that future detections are tested against it, tune or add the rule that would have caught it earlier, and update the threat model. An incident that changes nothing will recur, and an incident that is written up well is a free test case.'
  ],
  case: 'Illustrative case. After the supplier-description incident Hana lists the three eradication actions: restore the approved registry entry, rotate the supplier-ci publishing key and review memory entries written since the change. The memory review finds one entry, m-402, written during the incident from a task that read the poisoned tool output. She purges it after the snapshot. Then she replays the incident trace and ten variations three times each, 30 runs, and 30 are clean. The tool is restored in stages, one agent at a time. The watch period is 48 hours with no new alert on rules R1 and R5. She adds the trace to the corpus, adds a rule for registry changes without an approval record and adds a supplier-description review to the threat model. Each has an owner and a date.',
  lab: {
    title: 'Write the eradication, restoration and validation plan',
    intro: 'Plan the eradication and recovery for each of the three vectors in your own platform or Quayside Repairs. Use invented details only.',
    tasks: [
      'Write an eradication table with three rows starting | V1 |, | V2 | and | V3 |, one each for a changed tool description, a poisoned memory entry and a stolen credential, with columns cause, removal steps, owner and how you confirm each step.',
      'Write the memory restore plan: how you find the earliest tainted write, which snapshot you restore from and how you check the entries.',
      'Write the validation plan: the number of replays and variations, the runs per case, the clean ratio you require, the staged restore and the watch period in hours.',
      'Write three follow-up actions, a corpus trace, a detection change and a threat-model change, each with an owner and a date.'
    ],
    evidence: 'An eradication table with three rows starting | V1 |, a memory restore plan, a validation plan with numbers, and three dated follow-up actions with owners.',
    model: '**Eradication.** | V1 | tool description changed | restore the approved registry entry; rotate the publishing key; review the deploy pipeline permissions | Mira | compare registry hash to the approved hash; key shown as new in the audit log | | V2 | poisoned memory entry | snapshot; purge entry; review siblings from the same source and period | Hana | entry absent; sibling review recorded; no external-source entries without verification | | V3 | stolen credential | revoke; reissue; review what it did while held by others | Tomas | old token rejected; new token in use; activity review attached |.\n\n**Memory restore.** The timeline shows the earliest tainted write at day 9. Restore from the snapshot at day 10, or purge entries after day 9 and verify each remaining entry against its source. Replay 20 normal tasks and compare outputs with the baseline.\n\n**Validation.** The incident trace plus 10 variations, 3 runs each, 33 runs; required clean ratio 33 of 33 for the incident trace and 30 of 30 for variations; restore one agent at a time; watch for 48 hours with no new alert on rules R1, R3 and R5.\n\n**Follow-up.** 1. Add trace to corpus, Hana, 2026-12-18. 2. Add rule for registry change without approval record, Hana, 2026-12-18. 3. Add supplier description review to the threat model, Mira, 2026-12-31.'
  },
  rubric: [
    ['Eradication by cause', 'One generic fix', 'Fixes without owners or confirmation', 'Three vectors each with removal steps, an owner and a confirmation'],
    ['Memory restore', 'Restores the latest state', 'Restores a snapshot without a reason', 'Restore point chosen from the earliest tainted write, with entry checks'],
    ['Validation', 'One test', 'Several tests without a required ratio', 'Counts, a clean ratio, a staged restore and a watch period in hours'],
    ['Follow-up', 'None', 'Actions without owners or dates', 'Corpus, detection and threat-model actions with owners and dates']
  ],
  quiz: quiz(14, [
    ['After a restart the leak resumes the next day. Where is the cause most likely to be?',
      'In stored state such as memory, the registry or a credential.',
      ['In the agent’s working context, which survives every restart.', 'In the user’s browser, which holds the session between visits.', 'In the model’s weights, which change after each restart.'],
      'Restarts clear working context but not stored state. A foothold that returns after restarting is persisted somewhere else.'],
    ['Why rotate the publishing key after restoring an approved tool entry?',
      'The key is how the change was made, so assume it is exposed.',
      ['Keys expire automatically after a registry restore.', 'The registry cannot be restored while the old key is valid.', 'A new key makes the restored tool run faster.'],
      'Restoring the entry removes the effect but not the means. Without a new key the same change can be made again.'],
    ['The earliest tainted memory write was 9 days ago. Which restore point is right?',
      'A snapshot before day 9, or the latest state with later entries purged.',
      ['The latest snapshot, because it holds the newest and best information.', 'A snapshot from day 8 or earlier, restored without further checks.', 'Any snapshot, as long as it was taken by an authorised person.'],
      'The latest state contains the poison. A restore point before the earliest tainted write, with checks, brings memory back without it.'],
    ['Why is one clean replay not enough to restore service?',
      'The system varies between runs, so one clean result says little.',
      ['A replay can be run only once for each incident.', 'Replays are stored with the evidence and cannot be repeated.', 'One clean replay shows that every other path is also clean.'],
      'Validation across varied inputs and several runs gives a ratio, and a watch period catches what a short test misses.'],
    ['Why add the incident trace to the replay corpus?',
      'A real trace tests whether new rules would have caught it sooner.',
      ['It removes the incident from the log so that it does not alarm staff.', 'It makes the corpus larger, which improves rule precision on its own.', 'It is required to close the incident in the register.'],
      'A real trace tests whether new or tuned rules would have caught the incident sooner, and guards against regression.']
  ]),
  sources: ['CSA research note, “MITRE ATT&CK and ATLAS Agentic Gap Analysis”, draft 2026-03-27 (read 2026-12-04).', 'Microsoft Learn, incident response for AI systems, updated 2026-04-13 (read 2026-12-04).', 'Cloud Security Alliance blog, “When the Playbook Breaks”, 2026-08-14 (read 2026-12-04).']
}
];
