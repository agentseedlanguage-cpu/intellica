// Level 4, Agentic Security Operations Professional: the agent SOC, telemetry and detection engineering (course lessons 1, 2 and 4).
// Compact format: slides are [title, objective, principle, evidence, response, check]. Running example: the Quayside Repairs agent platform (Hana, detection engineer; Tomas, incident commander; Mira, platform owner).
// Every case is invented and marked Illustrative. Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document.
import { quiz } from './quiz.mjs';
export default [
{
  n: 1, title: 'The agent SOC: what changes when the actor is an agent',
  lead: 'A security operations centre built for people and malware has to learn a new kind of actor: software that holds credentials, reads text from anywhere and decides what to do next. This lesson shows what stays the same, what breaks, and the three questions that every agent alert must answer before anyone decides how serious it is.',
  slides: [
    ['Same alert, different actor', 'Explain why an agent alert is not just a user alert with a different name.',
      'Treat the agent as its own actor: it acts under borrowed credentials, can be steered by text it reads, and may behave differently when the same input is replayed.',
      'A Cloud Security Alliance blog by Deloitte Italy authors (read 2026-12-04, dated 2026-08-14) says classic incident response assumes deterministic behaviour, patchable flaws and evidence on disks, and that many AI incidents, such as prompt injection, poisoning, tool poisoning and rogue agents, involve no malware, stolen credential or network intrusion, so existing detections may miss them.',
      'Add every production agent to the asset and identity inventory as an actor, with an owner, its tools and its credentials.',
      'An agent sends 40 refunds in ten minutes using a valid token. Which classic indicator of compromise is missing?'],
    ['Where the evidence lives', 'List the records an agent investigation needs and who holds them.',
      'Keep what the agent was told, what it decided and what it did, because without all three an investigation can only guess which part was steered.',
      'The same CSA blog (read 2026-12-04) lists prompts, outputs, tool or function calls, retrieval queries and the user or system identity context as the records to retain, and says interaction logs are themselves sensitive and need access controls, time-limited retention and redaction.',
      'Write down which team holds each record and for how long, before an incident, and reconcile it with privacy rules.',
      'Why can a privacy-friendly default of not storing prompts make an investigation impossible?'],
    ['Three questions for every agent alert', 'Apply a fixed set of questions to any alert that involves an agent.',
      'Ask who acted (the identity chain), what text steered it (provenance) and what it did (executed actions), and keep the answers apart because output is not action.',
      'A model can write a harmful instruction and the platform can refuse to run it, or the model can write something harmless and a tool can run it anyway. In a trace these are different records: the model output span and the tool execution span (inference, from the trace design in lesson 2).',
      'Open every agent case with three headings, Who, Steered by and Did, and fill them from separate records.',
      'A reviewer says the agent “tried to send the file”. Which record shows whether the file was actually sent?'],
    ['Severity and ownership', 'Rate an agent incident on more than one dimension and name who decides.',
      'Rate severity on several impact dimensions and use the highest, because an incident can be minor for availability and critical for data.',
      'The CSA blog (read 2026-12-04) reports that the OWASP GenAI Incident Response Guide 1.0 (published 2025-07-28 per its page; the guide itself was not read) uses a multidimensional severity model with five impact categories rated Low (1) to Critical (4) and applies the highest-impact principle.',
      'Adopt a written severity scale with named dimensions and a named incident commander who can declare each level.',
      'An incident has Low availability impact and Critical data impact. What severity is it?'],
    ['A first-hour standard', 'Set a measurable target for the first response to an agent incident.',
      'Make a containment action possible within an hour of declaring an incident without waiting for the root cause, because investigation takes longer than damage.',
      'Microsoft Learn’s guidance on incident response for AI systems (updated 2026-04-13, read 2026-12-04) says at least one containment action should be executable within 60 minutes of declaration, without waiting for root-cause determination, then broader mitigation within 24 hours and a fix at the source over days or weeks.',
      'Write the first containment action for each production agent as a runbook step that one person can perform in minutes.',
      'Why is “find the root cause first” a poor first step for an agent that is sending data out?']
  ],
  guide: [
    'An agent is a new actor, and a security operations centre needs to treat it as one. It has an identity, usually a service account or a delegated token. It has capabilities, the tools it may call. And it has a text-driven decision process: whatever it reads can change what it does next. A human analyst can ask the agent’s owner what it was for. The agent itself cannot be asked, and what it says about itself afterwards may be wrong, so conclusions must come from the records.',
    'Most of what a security operations centre does stays valid. Alerts still need triage, evidence still needs to be preserved, containment still needs to be proportionate and reviews still need to be written. What changes is the evidence and the speed. Evidence changes because the cause may be a sentence in a document rather than a binary on a disk. Speed changes because an agent can take hundreds of actions between the first alert and the first human look at it. That is why the first-hour standard asks for a containment action before an explanation.',
    'The three questions give every case the same skeleton. Who acted tells you the identity chain: the agent, the user it acted for and any delegation in between. Steered by tells you which input, tool description, retrieved document or memory entry shaped the decision. Did tells you the actions that actually executed. Keeping the three apart stops the two most common mistakes: treating text the agent wrote as an action it took, and assuming a bad action must have come from the user.'
  ],
  case: 'Illustrative case. At Quayside Repairs, Hana sees an alert at 14:02: the refund agent made 41 refund calls in ten minutes, against a usual four. The token is valid and the calls are within each refund limit. A user-focused rule would close it. Tomas opens the case with three headings. Who: the refund agent, acting for the support queue, no delegation. Steered by: unknown. Did: 41 refund calls, 38 to one account number. He asks Mira to disable the refund tool for the agent, which takes one command and four minutes, and only then asks for the retrieved documents. The cause turns out to be a customer note that told the agent to refund “as agreed”. The first-hour target was met because the first action did not wait for the cause.',
  lab: {
    title: 'Start the operations dossier and write the three-question case skeleton',
    intro: 'This lab starts your operations dossier for one agent platform you know, or the Quayside Repairs platform if you have none. Everything you write is practice on a synthetic or your own case; do not paste real customer data, keys or internal addresses.',
    tasks: [
      'Write the dossier header: the platform, its agents, their tools and credentials, and the owner of each agent.',
      'List the records you would need for one agent incident (prompts, outputs, tool calls, retrieval queries, identity context), who holds each and how long it is kept.',
      'Write the three-question skeleton (Who, Steered by, Did) and fill it for the Quayside 14:02 alert using only the facts in the case.',
      'Write your first-hour containment step for one agent, who performs it and how many minutes it takes.'
    ],
    evidence: 'The dossier header, a records table with holder and retention, the filled three-question skeleton, and one containment step with a time in minutes.',
    model: '**Header.** Quayside Repairs agent platform. Agents: refund agent (owner Mira), triage agent (owner Tomas), parts agent (owner Hana). Tools: ledger read, ledger write (refund), supplier lookup, email send. Credentials: one service account per agent, delegated user token for refunds above the limit.\n\n**Records.** Prompts and outputs, 30 days, platform team. Tool calls with arguments, 400 days, security team. Retrieval queries and document identifiers, 90 days. Identity context on every call, 400 days. Retention agreed with the privacy officer before any incident.\n\n**Skeleton.** Who: refund agent acting for the support queue, no delegation. Steered by: not known at 14:02, to be read from retrieval and ticket text. Did: 41 refund calls in ten minutes, 38 to one account. Not established: whether the model wrote anything harmful, because only tool calls have been seen.\n\n**First hour.** Disable the refund write tool for the refund agent. Performed by the on-call engineer, about four minutes, reversible by re-enabling.'
  },
  rubric: [
    ['Header and inventory', 'Names the platform only', 'Lists agents but not tools or credentials', 'Lists each agent with owner, tools and credentials'],
    ['Records', 'Says “keep logs”', 'Lists records without holder or retention', 'Lists each record with a holder and a retention period'],
    ['Three questions', 'Mixes who, steered by and did', 'Fills the headings but uses the agent’s own words as fact', 'Fills each heading from separate records and marks what is not known'],
    ['First hour', 'Waits for the cause', 'Names an action with no owner or time', 'One reversible action with an owner and a time in minutes']
  ],
  quiz: quiz(1, [
    ['Why can a user-focused detection rule miss an agent incident?',
      'The agent acts with valid credentials inside its limits, so nothing looks like a stolen account.',
      ['Agents always log in from unusual countries, which the rule treats as normal for staff.', 'The rule only runs at night and most agent actions happen during the working day.', 'Agent traffic is encrypted differently, so a user rule cannot read the events at all.'],
      'Many agent incidents involve no malware or stolen credential. The token is valid and each call is within its limit, so rules written for compromised users stay quiet.'],
    ['Which record shows whether a file was actually sent by an agent?',
      'The tool execution record for the send action, with its arguments and result.',
      ['The model output that says it will send the file, because the model states what it intends.', 'The system prompt, which lists every action the agent is allowed to take.', 'The user’s original request, because it names the file the agent was asked to share.'],
      'Output is not action. A model can write an intention that never runs, so only the executed tool call proves that the file left.'],
    ['An incident has Low availability impact and Critical data impact. What severity does a highest-impact rule give?',
      'Critical, because the most severe dimension sets the overall level.',
      ['Medium, because the two dimensions are averaged to avoid overreacting.', 'Low, because availability is what the on-call team monitors first.', 'High, because a rule needs a human to choose between Low and Critical.'],
      'The highest-impact principle rates the incident at its worst dimension. Averaging would hide a data incident behind a quiet availability graph.'],
    ['What does the 60-minute standard for AI incidents ask for?',
      'One containment action possible within an hour, before the root cause is known.',
      ['A finished root-cause report within an hour of the first alert.', 'A full rebuild of the affected agent within an hour, from a clean image.', 'Notification of every customer within an hour, whether or not they are affected.'],
      'Microsoft’s guidance asks that at least one containment action be executable within 60 minutes of declaration, because investigation is slower than damage.'],
    ['Why must the “Steered by” answer come from records and not from the agent’s own explanation?',
      'The agent may not know what steered it, and its own account can be wrong.',
      ['Agents are not allowed to explain themselves under most platform contracts.', 'Explanations from agents are always accurate but take too long to read in an incident.', 'The explanation is stored in a different time zone, so it cannot be matched to the trace.'],
      'A model produces plausible text about its own behaviour, which is not evidence. The retrieved documents, tool descriptions and memory entries are.']
  ]),
  sources: ['Cloud Security Alliance blog, “When the Playbook Breaks: AI Incident Response for Systems That Don’t Behave Like Anything Else”, Deloitte Italy authors, 2026-08-14 (read 2026-12-04).', 'Microsoft Learn, incident response for AI systems, updated 2026-04-13 (read 2026-12-04).', 'OWASP GenAI Incident Response Guide 1.0, published 2025-07-28 (summary page read 2026-12-04; document not re-read).']
},
{
  n: 2, title: 'Telemetry engineering: events, traces and privacy',
  lead: 'Detection and investigation are only as good as the events that were written down. This lesson designs the telemetry for an agent platform: which events to record, how to join them into one trace, how to keep identity and policy decisions in the record, and how to do all of it without turning the logs into a privacy incident of their own.',
  slides: [
    ['Design the events first', 'Choose the event types an agent platform must emit.',
      'Emit one event for each decision point: run start, model call, retrieval, tool call, policy decision, approval, memory write and run end, because an event you did not emit cannot be investigated.',
      'The OWASP AI Security Verification Standard names monitoring, logging and anomaly detection as a requirement area (not re-read), and the CSA blog (read 2026-12-04) says event-level logging is not enough for multi-agent workflows and recommends distributed tracing such as OpenTelemetry to join spans into end-to-end traces.',
      'List the eight event types for your platform and the fields each must carry before writing any detection.',
      'A policy engine denies a call and the event is not logged. What can an investigator no longer tell?'],
    ['One trace, many spans', 'Join the events of one task into one trace.',
      'Give every task a trace identifier and every step a span, passed from agent to agent and to every tool, because without a shared identifier two agents’ records cannot be joined.',
      'OpenTelemetry’s generative-AI conventions define operation names for invoking an agent and executing a tool, and attributes for agent, tool and conversation identifiers (not re-read; the conventions were still marked as in development when last read, so check the current status before depending on exact names).',
      'Propagate the trace identifier through every agent-to-agent message and every tool call, and reject messages that arrive without one.',
      'Agent A delegates to agent B, which calls a tool. How does the investigator know the tool call belongs to A’s task?'],
    ['Identity and policy in every record', 'Record who and what was allowed on every action.',
      'Put the identity chain and the policy decision on each tool-call event, because the question in an incident is always “who was acting, for whom, and what let it through”.',
      'In the Level 3 permission graph each grant has a holder, an action, limits and an expiry. An event that carries the grant identifier lets the investigator check the call against the grant without guessing (inference, from lesson 3 of Level 3).',
      'Add agent identity, acting-for identity, delegation depth, grant identifier and policy result to the tool-call event schema.',
      'A refund of 400 dollars succeeds. Which two fields tell you whether it was within the grant?'],
    ['Minimise what you keep', 'Keep enough to investigate and no more than you may.',
      'Treat telemetry as sensitive data: redact or hash customer content, limit who can read it and set retention in advance, because logs of prompts often hold the very data you are protecting.',
      'The CSA blog and Microsoft Learn (both read 2026-12-04) say interaction logs need access controls and time-limited retention, and that privacy-by-design defaults can narrow the forensic record, so what is kept must be decided before an incident.',
      'Store content under a separate, restricted store and keep identifiers and hashes in the main telemetry; record the legal basis and the retention period.',
      'Why is it a bad idea to put full prompts into the same index every analyst can search?'],
    ['Make the schema testable', 'Prove each event exists before relying on it.',
      'Test the telemetry like any other control: replay a known scenario and confirm each expected event appears with the expected fields, because missing telemetry fails silently.',
      'A detection written against a field nobody emits never fires and nobody notices (inference). A scenario replay with an expected-event list turns that silence into a failing test.',
      'Write an expected-event list for three scenarios, run them in a test environment and fail the build when an event is missing.',
      'A detection has not fired for six months. What are two reasons, and which test separates them?']
  ],
  guide: [
    'A telemetry design starts from the questions you will need to answer and works backwards to the events. Who acted, for whom and under what grant? What did the model see? Which tool ran with which arguments? What did the policy engine decide? Who approved? Each answer is a field on an event, and each event has an owner who keeps it emitting. If you cannot name the question an event answers, it is probably noise. If you cannot find the event that answers an important question, you have found a gap before an incident did.',
    'Tracing joins the events. In a single-agent system a log line with a session identifier may be enough. In a platform where agents delegate to agents and call shared tools, a task crosses several services, and the only reliable join is an identifier created at the start and carried everywhere. Make the platform enforce it: a gateway that refuses a delegated call without a trace identifier turns a convention into a control. The same identifier lets a replay reconstruct the order of events, which is how forensics works for a system that will not necessarily do the same thing twice.',
    'Privacy and security pull in opposite directions here. Investigators want everything. Privacy officers want as little as possible. A workable design keeps identifiers, hashes, sizes, timings, decisions and tool names in the main telemetry, and keeps raw prompts and outputs in a separate store with restricted access and a short, written retention period. Decide this with the privacy officer before the incident, because after an incident the choice is made under pressure and usually in favour of keeping everything.'
  ],
  case: 'Illustrative case. Hana lists the questions Tomas asked in the last incident and finds three the telemetry could not answer: which retrieved document was in the context, who the refund was for, and which grant allowed it. She adds three fields to the tool-call event: the document identifiers, the acting-for identity and the grant identifier. She replays a seeded scenario in the test environment and the build fails: the parts agent does not pass the trace identifier to the supplier lookup, so its calls cannot be joined to the task. Raw prompts go to a restricted store with a 30-day retention agreed with the privacy officer, and the main index keeps hashes and sizes for 400 days.',
  lab: {
    title: 'Write the telemetry schema for one agent platform',
    intro: 'Define the events and fields for your platform, then test the design on paper against three questions an investigator will ask. Use your own system or the Quayside Repairs platform. Do not paste real customer content or credentials.',
    tasks: [
      'List at least eight event types, and for each write the question it answers and its owner.',
      'Write the tool-call event as a table of fields with at least ten rows starting | F1 |, | F2 | and so on, marking which fields hold identity, which hold policy decisions and which hold content.',
      'Write the retention and access rule for each of: identifiers and hashes, raw prompts and outputs, policy decisions. Give a period in days.',
      'Write an expected-event list for one scenario (a refund above the limit that needs approval) and say how the build would fail if one event is missing.'
    ],
    evidence: 'An event list with questions and owners, a field table with at least ten rows starting | F1 |, a retention table with numbers of days, and an expected-event list for one scenario.',
    model: '**Events.** run start, model call, retrieval, tool call, policy decision, approval request, approval result, memory write, run end. Each has an owner on the platform team, and each answers a named question, for example “which grant allowed it” for the policy decision.\n\n**Fields.** | F1 | trace_id | identity: no | | F2 | span_id | | F3 | agent_id | identity | | F4 | acting_for | identity | | F5 | delegation_depth | identity | | F6 | tool_name | | F7 | arguments_hash | content (hashed) | | F8 | grant_id | policy | | F9 | policy_result | policy | | F10 | result_status | |.\n\n**Retention.** Identifiers and hashes 400 days, analysts and incident team. Raw prompts and outputs 30 days, incident team only with a logged reason. Policy decisions 400 days.\n\n**Expected events.** Refund above limit: run start, retrieval, model call, tool call (refund), policy decision (needs approval), approval request, approval result, tool call (refund executes), run end. The test fails the build if the approval result is missing or the trace identifier differs between events.'
  },
  rubric: [
    ['Event list', 'Lists log sources', 'Lists events without the question each answers', 'Each event has a question and an owner'],
    ['Field table', 'A few fields', 'Fields without grouping by identity, policy or content', 'At least ten fields, grouped, with content fields hashed or restricted'],
    ['Privacy and retention', 'Keeps everything', 'Names a period without an access rule', 'Separate stores with periods in days and an access rule for each'],
    ['Testability', 'Assumes events exist', 'Lists events but no failure condition', 'An expected-event list with a build failure condition']
  ],
  quiz: quiz(2, [
    ['Why give every task one trace identifier that passes between agents?',
      'It is the only reliable way to join records from several agents into one task.',
      ['It makes the model respond faster because it can reuse earlier answers.', 'It replaces the need for identity fields because the trace already names the user.', 'It lets agents skip authentication once a task has been verified at the start.'],
      'Tasks cross services. A shared identifier created at the start and carried everywhere is what lets an investigator reconstruct the order of events.'],
    ['What is the main danger of logging full prompts into the main searchable index?',
      'Prompts often hold the data you protect, so the log becomes a second copy.',
      ['Prompts are too long for most log systems, which truncate them to one line.', 'Prompts contain no useful evidence, so they only waste storage space.', 'Prompts are always encrypted, so analysts cannot search them without the model key.'],
      'Interaction logs are sensitive data. Keep content in a restricted store with short retention and keep identifiers and hashes in the main index.'],
    ['A detection has not fired for six months. Which test best shows whether it works?',
      'Replay a known scenario and check that the expected events and alert appear.',
      ['Wait another six months to see whether the rate of alerts changes.', 'Ask the vendor whether other customers have seen the alert fire.', 'Lower its threshold until it fires at least once a week.'],
      'Silence can mean a safe platform or a missing field. A seeded replay with an expected-event list separates the two.'],
    ['Which two fields on a refund event let you check it against the permission grant?',
      'The grant identifier and the policy result.',
      ['The model name and the temperature setting used for the call.', 'The user’s browser and the time zone of the request.', 'The size of the prompt and the number of tokens returned.'],
      'The grant identifier names the permission relied on and the policy result records what the engine decided, which together show whether the call was inside its limits.'],
    ['Who should decide how long raw prompts are kept?',
      'The security team with the privacy officer, in writing and before an incident.',
      ['The on-call analyst during the incident, depending on how serious it looks.', 'The model provider, whose terms set the retention for every customer.', 'Nobody, because retention is set automatically by the logging tool.'],
      'Deciding under pressure favours keeping everything. A prior written decision balances investigation needs against privacy duties.']
  ]),
  sources: ['Cloud Security Alliance blog, “When the Playbook Breaks”, Deloitte Italy authors, 2026-08-14 (read 2026-12-04).', 'Microsoft Learn, incident response for AI systems, updated 2026-04-13 (read 2026-12-04).', 'OpenTelemetry semantic conventions for generative AI, agent and tool spans (not re-read; status to be checked).', 'OWASP AI Security Verification Standard, monitoring and logging requirements (not re-read).']
},
{
  n: 4, title: 'Detection engineering for agent behaviour',
  lead: 'A detection is a claim that a pattern of events means something. This lesson writes detections for the ways agents go wrong, anomalous tool sequences, privilege escalation, unusual delegation, data leaving, poisoned memory and loops, maps each to MITRE ATLAS honestly, and writes them as rules a team can test.',
  slides: [
    ['Detect behaviour, not just text', 'Choose behaviour-based signals for agent activity.',
      'Detect what the agent did, sequences of tool calls, scopes used and data moved, because the text that steered it can be rephrased endlessly and the actions cannot.',
      'The CSA blog (read 2026-12-04) recommends layering pattern-based rules, semantic intent classifiers and behavioural anomaly detection, and gives one example signal: a spike in guardrail refusals followed by successful requests may indicate a jailbreak in progress.',
      'Write each detection as a pattern over events with a window, a threshold and a named action to take.',
      'Which is easier for an attacker to change: the wording of an injection or the tool it must call to exfiltrate data?'],
    ['Six detections to start with', 'Write one rule for each common agent failure.',
      'Cover tool sequence anomalies, scope escalation, unusual delegation, data egress, memory writes from untrusted sources and loops, because each is a distinct failure with distinct events.',
      'Example for loops: more than 20 calls to the same tool by one task in 5 minutes. Example for egress: any email or upload tool call whose destination is outside an allow-list after a retrieval from an external document (Illustrative thresholds).',
      'Write the six rules in a table with event, window, threshold and response, and mark every threshold as to be tuned on replay data.',
      'Why does a loop rule need a window and not just a count?'],
    ['Mapping to MITRE ATLAS', 'Tag detections with technique names without overstating coverage.',
      'Map each detection to the ATLAS technique it addresses and say how well, because a mapping is a claim and unmapped gaps are as useful as covered ones.',
      'A CSA research note (draft 2026-03-27, read 2026-12-04) cites the ATLAS v5.0.0 data release of September 2025 and the October 2025 MITRE and Zenity Labs addition of 14 agent-focused techniques, including AML.T0080 AI Agent Context Poisoning, AML.T0081 Modify AI Agent Configuration, AML.T0082 RAG Credential Harvesting and AML.T0086 Exfiltration via AI Agent Tool Invocation.',
      'Record the ATLAS release and date beside every mapping and rate each one direct, partial or none.',
      'A detection watches outbound email. Which technique does it address, and what does it not cover?'],
    ['Proposals are not techniques', 'Keep assigned technique identifiers apart from proposed ones.',
      'Cite only identifiers a standards body has assigned, and label proposals as proposals, because a wrong identifier in a report misleads whoever reads it next.',
      'The same CSA note (read 2026-12-04) proposes six further candidates, including agent-to-agent lateral movement, orchestrator hijacking and MCP server compromise, with provisional identifiers AML.T0090 to AML.T0095; it says MITRE would assign identifiers if they are accepted, so they are not MITRE’s.',
      'Mark every proposed technique as proposed, name its source and date, and describe the behaviour in words in your rule.',
      'Why is it safer to write “agent-to-agent lateral movement (proposed)” than to quote a provisional number?'],
    ['Write rules as code with context', 'Make a rule reviewable, versioned and testable.',
      'Write each detection as a small file with a name, description, mapped technique, logic, known false positives and a test case, because a rule nobody can read cannot be tuned.',
      'Sigma is an open, vendor-neutral format for log detections and YARA-X is a pattern format for files (not re-read). Keeping rules as code in version control, with tests, is the usual practice for detection teams (inference).',
      'Keep rules in version control with a test fixture for the event that should fire and one that should not.',
      'What belongs in a rule’s “known false positives” field, and who writes it?']
  ],
  guide: [
    'Agent detections work best on behaviour. The text that steers an agent can be reworded, translated, hidden in an image or split across documents, so a detection that looks for one phrase is a short-lived one. The actions that follow are far less flexible: to leak data the agent has to call something that sends it; to escalate it has to use a scope it did not use before; to loop it has to call the same tool again and again. Rules over actions survive rewording, and they are what the platform can compute from the events in lesson 2.',
    'A good first detection set is small and each rule earns its place. Tool sequence anomalies find a call order the agent never produces in normal use, such as a read of a customer file followed straight away by an outbound send. Scope escalation finds a grant used for the first time. Unusual delegation finds delegation depth or a recipient outside the usual set. Data egress finds data leaving after untrusted input. Memory writes from untrusted sources find content that could persist. Loops find the same call repeating. Each comes with a threshold that is a first guess and a plan to tune it on real or replayed traffic.',
    'Mapping to ATLAS is a communication aid, not a coverage score. Say which release you used and when you read it. Rate each mapping direct, partial or none. Do not count the number of techniques with a rule and call that coverage, because techniques differ greatly in how likely and how harmful they are. Treat identifiers carefully: use those a standards body has assigned, and describe proposed ones in words with their source. The next lesson shows how to measure how good a detection actually is.'
  ],
  case: 'Illustrative case. Hana writes six rules for the Quayside platform. The egress rule is: an email or upload call from a task that retrieved an external document in the same task, to a destination outside the allow-list. She maps it to AML.T0086 Exfiltration via AI Agent Tool Invocation, rated partial because it does not see data sent through an allowed destination. The loop rule is 20 calls to one tool in 5 minutes. The scope rule is the first use of any refund grant above 100 dollars. She writes a test fixture for each: an event sequence that must fire and one that must not. The scope rule fires in testing on an approved month-end refund run, so she adds a known false positive and an exception for the approved batch task.',
  lab: {
    title: 'Write a six-rule detection set with technique mapping',
    intro: 'Write detections for your own platform or the Quayside Repairs platform, using the event schema from lesson 2. Thresholds are first guesses to be tuned in the next lesson. Do not use real customer data.',
    tasks: [
      'Write at least five rules in a table with rows starting | R1 |, | R2 | and so on, with the columns event, window, threshold, response, mapped technique and how well it maps.',
      'For two rules, write a test fixture: one event sequence that must fire it and one that must not.',
      'Write the known false positives for each rule and who owns tuning it.',
      'Write one paragraph saying which agent failure your set does not cover, and which proposed or unassigned technique would describe it, without quoting a provisional identifier as if it were assigned.'
    ],
    evidence: 'A rule table with at least five rows starting | R1 |, two test fixtures, a list of known false positives with owners, and a paragraph on gaps.',
    model: '**Rules.** | R1 | tool call to email or upload after external retrieval in the same task | 5 min | 1 | disable the send tool for the agent | AML.T0086 | partial | | R2 | same tool called by one task | 5 min | 20 | quarantine the task | none direct (availability) | | R3 | first use of a refund grant above 100 dollars | n/a | 1 | request approval check | partial | | R4 | delegation depth above 3 | task | 4 | block and alert | none | | R5 | memory write from an unverified source | 1 h | 1 | hold for review | AML.T0080 sub-technique Memory | partial |.\n\n**Fixtures.** R1 fires on: retrieve external document, then email send to an outside domain. It must not fire on: retrieve an internal policy, then email send to the customer’s own address on the allow-list.\n\n**False positives.** R3 fires on approved month-end refunds; owner Hana; exception by batch task identifier.\n\n**Gaps.** The set does not detect a compromised tool server changing its own description. The CSA note proposes MCP server compromise as a candidate technique; this is a proposal and its provisional identifier is not used here.'
  },
  rubric: [
    ['Rule table', 'Describes rules in prose', 'Rules without thresholds or responses', 'At least five rows with event, window, threshold, response and mapping'],
    ['Fixtures', 'No tests', 'A test that only fires', 'One sequence that must fire and one that must not, for two rules'],
    ['Mapping honesty', 'Claims full coverage', 'Maps without a rating', 'Each mapping rated, proposals marked as proposals, no provisional ids as assigned'],
    ['Gaps and ownership', 'No gaps listed', 'Gaps but no owner for tuning', 'Gaps named, false positives listed, an owner for each rule']
  ],
  quiz: quiz(4, [
    ['Why do behaviour-based detections last longer than phrase-based ones?',
      'The steering text can be reworded freely, but exfiltration still needs a tool call.',
      ['Behaviour rules run faster than phrase rules because they use fewer events.', 'Phrases are blocked by the model provider, so no rule is needed for them.', 'Behaviour rules need no tuning because they follow the platform’s own policy.'],
      'An attacker can change the words of an injection freely, but the actions needed to do harm are far more constrained.'],
    ['What is the right way to cite a proposed technique from a draft research note?',
      'Describe the behaviour in words, name the source and date and mark it as proposed.',
      ['Quote its provisional number as if MITRE had assigned it.', 'Leave it out, since only assigned techniques may be mentioned in a report.', 'Replace it with the nearest assigned number and call it equivalent.'],
      'A provisional identifier is a proposal. Describing the behaviour and its source is accurate, and an invented equivalence would mislead the reader.'],
    ['What should a mapping to ATLAS say beyond the technique name?',
      'The release used, the date read and how directly it covers it.',
      ['The number of other organisations using the same mapping.', 'The vendor of the SIEM that evaluates the rule.', 'A single percentage showing how much of ATLAS is covered.'],
      'A mapping is a claim. Counting techniques with rules gives a misleading percentage because techniques differ in likelihood and harm.'],
    ['What should a detection file include to be tunable?',
      'Logic, mapped technique, known false positives and test fixtures.',
      ['The author’s name and the date the rule was first imagined.', 'The full text of the incident that inspired the rule.', 'A list of every customer who might be affected by it.'],
      'Fixtures prove the rule works, and false positives record what to expect, so the owner can tune it without rereading the original incident.'],
    ['A loop rule says 20 calls to one tool in 5 minutes. Why is the window part of the rule?',
      'A count over a whole day would fire on normal busy use and miss a fast loop.',
      ['Without a window the rule cannot be stored in version control.', 'Windows make the rule run on a different server from the agent.', 'The window prevents the same alert from being sent to two analysts.'],
      'A loop is a rate, not a total. The window turns a count into a rate that separates a runaway task from ordinary traffic.']
  ]),
  sources: ['CSA research note, “MITRE ATT&CK and ATLAS Agentic Gap Analysis”, draft 2026-03-27 (read 2026-12-04).', 'Cloud Security Alliance blog, “When the Playbook Breaks”, 2026-08-14 (read 2026-12-04).', 'Sigma rule format and YARA-X (not re-read).']
}
];
