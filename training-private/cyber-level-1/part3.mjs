// Level 1, evidence and the capstone (course lessons 11 and 12).
// Compact format as part1.mjs. Cases are invented and marked Illustrative.
export default [
{
  n: 11, title: 'Logs, evidence and the security dossier',
  lead: 'When something goes wrong, the logs and the way you handle them decide what you can prove. This lesson shows what a good log records, how to preserve evidence, and how to keep one dossier that grows with your work.',
  slides: [
    ['What a log line should say', 'List the fields a useful log entry needs.',
      'A log line is useful when it says who did what, to what, when, from where and with what result, in a time everyone can compare.',
      'NIST’s Cybersecurity Log Management Planning Guide, SP 800-92 Revision 1, is still a draft: its initial public draft appeared in October 2023 and the project page (read 2026-12-01) was last updated in November 2025. It is a planning playbook, not a how-to for products. RFC 3227 adds a habit that matters: note the offset between a system’s clock and UTC and which time zone each timestamp uses.',
      'Log in UTC, record the principal, action, target, source address and outcome, and never write secrets or full personal data into a log.',
      'A log says "refund ok" with no time zone and no account. What can you not tell from it?'],
    ['From log line to evidence', 'Preserve a log so it can be trusted later.',
      'Evidence is data you can show has not changed since you collected it, so copy it, fingerprint it and write down who handled it.',
      'RFC 3227 (read 2026-12-01) asks you to record where, when and by whom evidence was found and collected, each handling, who held it and for how long, and every transfer. A SHA-256 hash taken when you collect an item lets anyone check later that it is unchanged.',
      'Work on copies, hash the original, store the hash separately, and keep an evidence register with an identifier for each item.',
      'You edit a log file to remove noise before saving it as evidence. Why does that weaken it?'],
    ['Order of volatility', 'Say which evidence disappears first.',
      'Collect the evidence that vanishes fastest first, because a restart can erase the most useful clues.',
      'RFC 3227 lists, from most to least volatile: registers and cache; routing and ARP tables, process table and memory; temporary files; disk; remote logging and monitoring data; physical configuration and topology; archival media. A restart loses the first group at once. For agents, the live conversation and working memory belong near the top of that list.',
      'Decide before you act what you will capture first, then capture it, then fix. Avoid restarting a machine you are investigating.',
      'You find a suspect process on a server. Which do you capture first: the running process list or the disk, and why?'],
    ['Timelines and what counts as proof', 'Build a timeline and separate what you saw from what you infer.',
      'A timeline puts events from different sources in one clock, and good practice keeps observations, inferences and gaps visibly apart.',
      'Convert every timestamp to UTC, merge events by time, and label each as observed, inferred or missing. A model’s own words about what it did are not proof of the action: the proof is the tool call and the change in the target system. Agreement between independent sources is stronger than one source.',
      'For each claim in your report give the evidence identifier. Where two sources disagree, say so and do not smooth it over.',
      'The agent’s log says one refund was issued; the payment provider shows two. List two explanations and the evidence that would separate them.'],
    ['The dossier: one file that grows', 'Start a security dossier for a system.',
      'A dossier is one versioned document that holds the scope, the architecture, the assets, the threat model, the risks and an index of evidence, and it grows through the whole academy.',
      'A dossier is useful because every claim in it points to evidence and every item has an owner and a date. You start version 0.1 now with the pieces from this level, and each later level adds a layer. A claim without an identifier for its evidence is an opinion.',
      'Create sections for scope, architecture, assets, threats and risks, and an evidence index. Give every item an owner, a date and an evidence identifier.',
      'A reviewer reads "the host is hardened" in your dossier. What must sit beside that sentence for it to count?']
  ],
  guide: [
    'Logs are the memory of a system. When something odd happens, they decide whether you can say what happened or only guess. A log that names the actor, the action, the target, the time and the result lets you reconstruct events. A log that says "error" tells you nothing, and a log that holds secrets creates a new problem.',
    'Evidence is a habit more than a tool. Copy before you work. Fingerprint what you collected. Write down who touched it. Keep notes with dates. None of this is difficult, and all of it can be lost in a hurry, which is why it is worth practising on calm, synthetic material before you need it.',
    'The dossier ties the level together. Each lesson has produced a piece: boundaries, host findings, network paths, a permission matrix, a control map and a risk ranking. The dossier is where they live, each with an owner, a date and the evidence behind it, so that a reader can check your claims instead of trusting them.'
  ],
  case: 'Illustrative case. Quayside Repairs finds a second refund of 45 dollars on an order. The support agent’s own log shows one refund. The payment provider’s audit log, shown in a time zone four hours behind UTC, shows two. Once the shop converts every time to UTC and merges the sources, the second refund appears about thirty seconds after a login to the server from an unknown address that read the payment key file. The agent was not involved in the second refund, and without a common clock and a second source the shop would have blamed the agent.',
  lab: {
    title: 'Build a timeline, an evidence register and dossier version 0.1',
    intro: 'Synthetic excerpts, all invented. Support agent log (UTC): 09:58:12 session s-77 started user=cust-1042; 09:58:40 tool refund requested amount=45 order=o-5521; 09:58:41 policy ALLOW refund amount=45; 09:58:43 tool refund result=ok. Payment provider audit (shown in UTC minus 4 hours): 05:58:44 refund 45.00 order o-5521 status=succeeded; 06:03:10 refund 45.00 order o-5521 status=succeeded. Server authentication log (UTC): 10:01:55 sshd Accepted publickey for deploy from 203.0.113.77; 10:02:31 sudo deploy : COMMAND=/bin/cat /opt/refund/.env. Use the free Evidence hasher to fingerprint text exactly as written.',
    tasks: [
      'Convert every event to UTC and write one merged timeline of the eight events, marking each source.',
      'Hash the payment provider’s first line and the sudo line exactly as written and enter both in an evidence register with at least five rows: identifier, description, source, collected by, time in UTC, SHA-256 and notes.',
      'List what the logs prove, what they only suggest, and what is missing, and name the evidence that would settle the second refund.',
      'Write the contents page of dossier version 0.1 for this system: scope, owner, assets, architecture, threats, risks and the evidence index, with one line saying what each section will hold.'
    ],
    evidence: 'The merged UTC timeline, the evidence register with five rows and two hashes, the prove-suggest-missing list, and the dossier contents page.',
    model: '**Timeline (UTC).** 09:58:12 session starts (agent log). 09:58:40 refund requested (agent). 09:58:41 policy allows (agent). 09:58:43 refund ok (agent). 09:58:44 payment provider records refund 45.00 (provider). 10:01:55 login as deploy from 203.0.113.77 (server). 10:02:31 deploy reads /opt/refund/.env (server). 10:03:10 second refund 45.00 on the same order (provider).\n\n**Register (extract).** E1: payment audit line 1, provider export, collected by analyst, 09:58:44 UTC, f7dda9ba70517fa6bf845494b04c6fd6713cd31b80b513059afd4ab38e177565. E2: sudo line, server auth log, collected by analyst, 10:02:31 UTC, f2dd214a52e51068d44f3af7f12cca23d568cef04b7b1017e0e2ce9490aad25b. E3 to E5: the agent log, the second payment line and the ssh line, each with a hash and source.\n\n**Prove, suggest, missing.** Prove: the first refund matches an agent request. Suggest: the second refund used the payment key read at 10:02:31, because it follows it by 39 seconds with no agent request. Missing: the payment provider’s record of which key made the second refund, and the source address of that call.\n\n**Contents.** 1 Scope and owner. 2 Architecture and boundaries. 3 Assets and ranking. 4 Host, network, identity and cloud findings. 5 Threats and risks. 6 Evidence index.'
  },
  rubric: [
    ['Timeline', 'Times not converted or events missing', 'Converted but some events misordered', 'Eight events in UTC order with their sources'],
    ['Evidence register', 'No hashes or fewer than three rows', 'Rows present, columns incomplete', 'Five complete rows including two correct hashes'],
    ['Reasoning', 'Treats all log lines as proof', 'Separates proof from suggestion but names no missing evidence', 'Prove, suggest and missing are separated and the settling evidence is named'],
    ['Dossier', 'No structure', 'Sections without owners or evidence links', 'Six sections, each with a purpose and an evidence link']
  ],
  quiz: [
    ['Which set of fields makes a log entry most useful for an investigation?', ['Actor, action, target, time, source and result.', 'A message that says an error occurred somewhere.', 'The colour theme of the dashboard that shows it.', 'The name of the person who wrote the logging code.'], 0, 'An investigator needs the actor, action, target, time, source and outcome to reconstruct events. Anything less leaves gaps.'],
    ['Why take a hash of an evidence file when you collect it?', ['It makes the file smaller to store.', 'It lets anyone check the file is unchanged.', 'It encrypts the file so nobody can read it.', 'It removes personal data from the file.'], 1, 'A hash is a fingerprint. If the same hash is produced later, the file is unchanged since collection.'],
    ['You are investigating a live server. Which evidence is lost first if the machine restarts?', ['Archived backup tapes in storage.', 'Files stored on the main disk drive.', 'Memory and the running process list.', 'Network diagrams kept on paper.'], 2, 'Memory and running processes are the most volatile, so they are captured first, before anything that would cause a restart.'],
    ['An agent says it issued one refund, but the payment provider shows two. What is the right conclusion?', ['The provider’s log is wrong and can be ignored.', 'The agent issued both and forgot the second.', 'The second refund was a test and does not matter.', 'Sources disagree, so gather more evidence on the second.'], 3, 'A model’s words are not proof of an action. When independent sources disagree, say so and find the evidence that separates the explanations.'],
    ['What must sit beside a claim in a dossier for it to count?', ['A confident and professional tone.', 'A reference to an owner’s name only.', 'The date the file was last saved.', 'An identifier that points to its evidence.'], 3, 'A claim that can be checked against evidence can be trusted. Without an evidence identifier it is only an assertion.']
  ],
  sources: [
    'IETF RFC 3227, Guidelines for Evidence Collection and Archiving. Read 2026-12-01: order of volatility, chain of custody records, noting the clock offset from UTC.',
    'NIST SP 800-92 Rev. 1, Cybersecurity Log Management Planning Guide. Project page read 2026-12-01: still a draft, initial public draft October 2023.',
    'NIST FIPS 180-4, Secure Hash Standard, for SHA-256. Stable reference, not re-read.'
  ]
},
{
  n: 12, title: 'Foundation practical: your first complete security review',
  lead: 'The capstone brings the level together. You investigate an unseen system against a clock, handle a change in the brief, and brief the owner in plain words on what matters most.',
  slides: [
    ['How a practical works', 'Plan a timed security review.',
      'A timed review is scope, then survey, then findings, then briefing, and the order protects you when time runs short.',
      'Professional practical assessments are set in a realistic environment with a brief, a scope and a deliverable written up as a report; Hack The Box’s practical exams and OffSec’s proctored exams follow that shape (vendor descriptions, not independently verified). The skill being tested is method under time pressure, not memory of commands.',
      'Give the first fifteen minutes to the brief and scope, plan your time in blocks, and decide in advance what you will leave out if you run late.',
      'You have three hours and five areas to cover. How do you split the time, and what is the last thing you would cut?'],
    ['Survey in a fixed order', 'Inspect host, network, identity, cloud and vulnerabilities in a consistent order.',
      'A fixed order stops you chasing the interesting thing and missing the important one.',
      'Survey the system as a map first: components, boundaries, assets and actions. Then check each area with the questions from this level: who runs what and what can they touch, what is on the wire, who may do what, what is exposed in the cloud, and what is known to be broken.',
      'Make a one-line note for each area as you finish it, with the evidence line, so findings are written while you remember them.',
      'Why should you finish the map of components and boundaries before looking at any single finding in detail?'],
    ['Write findings someone else can check', 'Write a finding with evidence, impact and a fix.',
      'A finding is useful when a stranger can reproduce it, understand why it matters and know how to fix it.',
      'Each finding names the asset, quotes the evidence, states the impact in plain words, gives a rating with a reason, and ends with a fix and a check that proves the fix worked. Separate what you observed from what you infer, and say what you could not verify.',
      'Use one template for every finding, and keep wording factual: say what the evidence shows, not what you feel about it.',
      'Rewrite "the server is insecure" as a finding with evidence, impact, a fix and a check.'],
    ['Handle a change in the brief', 'Revise your review when the facts change.',
      'Real reviews change midway, and the test is whether your conclusions update when an assumption does.',
      'Owners add features, raise limits and connect new systems. A review that listed risks for a limit of 25 dollars needs to be redone when the limit becomes 250. Mark every risk with the assumption it depends on so that a changed assumption points straight to the risks to revisit.',
      'Keep an assumptions list. When a new fact arrives, find every risk and rating that depends on it and update them, then say what changed.',
      'The owner raises a refund limit from 25 to 250. Which of your findings change, and why?'],
    ['Brief the owner', 'Write a half-page briefing for a non-specialist.',
      'The briefing leads with the answer: what matters most, what to do this week and what you could not check.',
      'Owners decide with limited time. A good briefing gives the bottom line first, the top three risks in plain words with the cost of doing nothing, the first actions in order, and a short list of what you did not verify. It never hides uncertainty and never uses jargon without explaining it.',
      'Write the bottom line in two sentences, then three risks, then the actions for this week, then the gaps. Keep it to half a page.',
      'Write a two-sentence bottom line for an owner whose support agent can be told to refund by any email.']
  ],
  guide: [
    'The capstone is not a test of memorised facts. It is a rehearsal of the job: take an unfamiliar system, look at it methodically, write down what you find in a way that others can check, and tell the owner what to do first. Every skill in it appears earlier in the level. What is new is doing them in sequence, against a clock, with something unexpected thrown in.',
    'Method is the protection against panic. Read the brief, set your scope and plan your time. Build the map before you hunt for faults. Survey in the same order every time. Write findings as you go. Hold back time for the briefing, because a good result badly explained does not reach the person who can act.',
    'The change in the brief is deliberate. Real systems change under your feet, and a review that cannot adapt is a snapshot. Keep a list of the assumptions your risks depend on, and when one changes, trace it to the findings that move. That habit is one of the clearest marks of a careful reviewer.'
  ],
  case: 'Illustrative case. A reviewer is handed a small courier’s support agent for a three-hour review. She spends fifteen minutes on the brief, thirty on the map, ninety on the survey and forty-five on findings and the briefing. At the ninety-minute mark the owner announces that the credit limit will rise tenfold and the agent will start reading attachments. Because her risks were tagged with their assumptions, she reopens six findings in ten minutes, raises two ratings and adds one new threat. Her briefing opens with the bottom line and a list of what she could not check.',
  lab: {
    title: 'Complete a timed security review of an unseen system',
    intro: 'Allow three hours. Synthetic brief, all invented. Kestrel Parcel Co. has eight staff. Its support agent reads customer messages and tracking pages, reschedules deliveries, emails customers and issues delivery-fee credits up to 25 dollars. Host kp-app-01 (Linux): the agent service runs as root; its .env file with the payment key is mode 664; an admin page listens on 0.0.0.0:9000; 1,900 failed ssh logins in 24 hours; last update 61 days ago. Network: the server contacted an unknown address on port 80 with a token in the address, and made 30 long random DNS lookups. Cloud: a storage container named kestrel-labels holds delivery labels with names and addresses and allows public read; the role agent-runtime allows every action; audit logs are kept for 7 days. Identity: one token, kp-shared, is used by the agent, the scheduler and the admin console; staff passwords must contain symbols and change every 30 days. Vulnerabilities: V1 public tracking site, known exploited, fix available; V2 admin page library, CVSS 8.0, fix available; V3 old router, no fix; V4 agent image, CVSS 7.0; V5 test server, CVSS 9.0, isolated. Logs (UTC): 14 credits of 25 dollars to one account between 11:02 and 11:08 in the agent log; the payment provider shows 9. At about the ninety-minute mark you are told: the credit limit will rise to 250 dollars and the agent will begin reading attachments.',
    tasks: [
      'Draw the component and boundary map and list at least eight assets and the actions the agent can take, classed as read, draft, reversible write or consequential write.',
      'Write at least ten findings across host, network, identity, cloud, vulnerabilities and logging, each with the evidence line, the impact, a rating, a fix and a check that proves the fix.',
      'Build a UTC timeline and an evidence register of at least five rows for the credit discrepancy, and say what the logs prove, suggest and leave missing.',
      'Write a one-page threat model with at least six threats, tagging each with the assumption it depends on, then revise it for the change in the brief and say what changed.',
      'Write a half-page briefing for the owner: bottom line, three risks, actions for this week and what you could not verify.'
    ],
    evidence: 'The map and asset list, the findings register, the timeline and evidence register, the revised threat model, and the half-page briefing.',
    model: '**Map and assets.** Boundaries: customers to agent, agent to model provider, agent to tools, agent to payment provider, staff to admin page, server to storage. Assets: customer messages, delivery addresses, payment key, credit ability, labels container, admin page, agent image, audit logs. Actions: read tracking (read), draft reply (draft), reschedule (reversible write), email customer (consequential), issue credit (consequential).\n\n**Findings (extract).** Agent runs as root (impact: any agent bug is full control; fix: dedicated account; check: id of the process). .env mode 664 (fix: 600; check: another account is refused). Admin page on every interface with a vulnerable library (fix: bind to loopback, update; check: ss output and rescan). Shared token kp-shared (fix: three identities; check: revoke one, others work). Public labels container (fix: block public access; check: anonymous request denied). All-action role (fix: narrow it). Symbol and 30-day rotation rules (fix: 15-character minimum with blocklist, no forced rotation). Plain HTTP with a token in the address and DNS lookups that look like data hidden in names. V1 first (known exploited, public), then V2, V4, V3 (mitigate), V5 routine. Audit retention of 7 days is too short to investigate.\n\n**Discrepancy.** 14 credits against 9 paid means five credits were requested but not paid, or the agent log is wrong; the proof is the provider’s record of which key issued each. Suggest the retry logic; missing the five request identifiers.\n\n**Threat model revision.** With a 250 dollar limit and attachment reading, a hidden instruction in an attachment can cause ten times the loss per action and the volume check no longer limits harm. Re-rate refund abuse and data export up one level, add attachment-borne instruction as a threat, and require approval above 25 dollars.\n\n**Briefing.** Bottom line: the agent’s credit power can be reached by anyone who can send a message or read a file on the server, and that becomes ten times worse next week. Three risks: shared token and root account, public labels container, unpatched public site. This week: split the token, close the container, patch V1, delay the limit rise until approvals exist. Not verified: provider key logs and the five unpaid credits.'
  },
  rubric: [
    ['Map and scope', 'No map, or no assets', 'Map without boundaries or action classes', 'Boundaries, eight assets and classed actions'],
    ['Findings', 'Fewer than six, no evidence', 'Ten findings but fixes lack checks', 'Ten or more with evidence, impact, rating, fix and check'],
    ['Evidence and revision', 'Discrepancy not examined or brief change ignored', 'One of the two done well', 'Timeline, register and a threat model revised for the change with what changed stated'],
    ['Briefing', 'Jargon or no priorities', 'Priorities but no gaps stated', 'Bottom line, three risks, actions and what was not verified in half a page']
  ],
  quiz: [
    ['You have three hours for a review. What should come first?', ['Writing the briefing in full.', 'Reading the brief and fixing scope and time blocks.', 'Testing the most interesting component in depth.', 'Fixing the first problem you find.'], 1, 'Scope and a time plan protect the rest of the work. A review without them tends to chase one finding and miss the important ones.'],
    ['Why survey host, network, identity, cloud and vulnerabilities in the same order every time?', ['It stops you chasing one item and missing others.', 'It guarantees that every finding is a critical one.', 'It removes the need to take notes during the work.', 'It makes the review take a fixed number of minutes.'], 0, 'A fixed order makes coverage routine. It gives the important but dull areas the same attention as the interesting ones.'],
    ['Which version of a finding is best?', ['The server is not secure enough and should be reviewed soon.', 'There may be problems with how the files are set up on it.', 'Mode 664 lets any local account read the key; set 600 and test it.', 'The file permissions appear to be a concern for the team.'], 2, 'A good finding gives the evidence, the impact, the fix and the check, so a stranger can reproduce and verify it.'],
    ['The owner raises a refund limit during your review. What is the best response?', ['Keep the review as it was and just add a note at the end.', 'Ask the owner to cancel the change until you have finished.', 'Delete all the findings that depended on the old limit.', 'Update the risks that depend on the limit and say what changed.'], 3, 'Tagging risks with the assumptions behind them lets a changed fact point straight to the findings that move.'],
    ['How should a briefing for a non-specialist owner begin?', ['With a list of every command that was run.', 'With a history of the tools that were used.', 'With the bottom line and what to do first.', 'With apologies for what could not be checked.'], 2, 'Owners decide with limited time, so the answer comes first, followed by the main risks, the first actions and the gaps.']
  ],
  sources: [
    'Hack The Box and OffSec practical examination descriptions: scoped, time-boxed environments with a written report. Vendor descriptions read in the cp58 research notes; not independently verified.',
    'Verizon, 2026 Data Breach Investigations Report, and CrowdStrike, 2026 Global Threat Report, are not quoted in this lesson; see lesson 1 for how this course handles figures from threat reports.',
    'This capstone follows the report v7 specification for the Level 1 foundation practical: a timed practical on a fictional support agent that requires a changed assumption.'
  ]
},
];
