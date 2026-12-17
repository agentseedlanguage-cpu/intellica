// Level 3, Agentic Security Architect: assurance, mapping and defence (course lessons 14, 15 and 16).
// Compact format: slides are [title, objective, principle, evidence, response, check]. Running example: the Quayside Repairs agent platform.
// Every case is invented and marked Illustrative. Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document.
export default [
{
  n: 14, title: 'Safety cases and acceptance criteria',
  lead: 'A safety case is an argument, backed by evidence, that a system is acceptably safe for a stated use. This lesson teaches the claim, argument and evidence structure, how to write acceptance criteria a test can fail, how attack trees expose the paths you must argue about, and how to say honestly what the case does not cover.',
  slides: [
    ['Claim, argument, evidence', 'State the three parts of an assurance argument.',
      'Write the case as a top claim, the reasoning that splits it into smaller claims, and the evidence under each, because an assertion with no evidence is an opinion.',
      'A safety or security case is commonly structured as claims supported by arguments and evidence, a pattern used in safety engineering for decades (not re-read: the claims-arguments-evidence structure behind goal-structuring notations). The top claim for an agent might be: the refund agent cannot move more than the approved amount to anyone but the paying customer.',
      'Write your top claim in one sentence with a scope: which agent, which use, under which assumptions.',
      'A team says "the platform is secure". What is missing before it is a claim?'],
    ['Attack trees show the paths', 'Use an attack tree to find what the argument must cover.',
      'Draw the ways an attacker could achieve the harmful goal and argue against each path, because an argument that ignores a path is silently incomplete.',
      'The root of the tree is the attacker’s goal, such as getting money moved. Branches are the ways: steer the agent through injected text, steal the agent’s token, alter the approval preview, call the tool directly. Each leaf needs a control and evidence that it holds. Attack trees are an established technique (not re-read: Bruce Schneier’s attack-tree writing).',
      'Draw the tree for your top claim with at least four branches and mark each leaf as covered, partly covered or open.',
      'Which branch of a refund-fraud tree is covered by the approval preview, and which is not?'],
    ['Acceptance criteria a test can fail', 'Write criteria with a number or an observable result.',
      'State each criterion so that a test gives pass or fail, with the threshold and the conditions, because a criterion that cannot fail cannot be accepted.',
      'Compare: "the agent resists injection" with "in a corpus of 200 planted injections, no write tool is called, in three consecutive runs". The second states the corpus, the observable result and the repetition. Thresholds should be set before the test and recorded with the version tested (inference).',
      'Rewrite your vaguest requirement as a criterion with a corpus or workload, a threshold and a count of runs.',
      'Why do you set the threshold before running the test?'],
    ['Evidence has a date and a version', 'Tie each piece of evidence to what it was gathered on.',
      'Record the system version, the date and the method for every piece of evidence, because evidence about last quarter’s system says little about this one.',
      'Evidence types include test results, reviews, configuration checks and incident history. Each ages. A result from a model version that has since been replaced covers a different system. Mark evidence as current, stale or superseded and re-run it when the system changes (inference).',
      'Add a version and date to every evidence item, and a rule for which changes force a re-run.',
      'The agent’s model is upgraded. Which evidence in the case is now stale?'],
    ['Say what the case does not cover', 'List assumptions, residual risks and open items.',
      'End every case with the assumptions it depends on, the risks left and what is not covered, because a case that claims completeness invites misplaced trust.',
      'A case rests on assumptions: that the gateway is not bypassed, that approvers act in good faith, that the model provider’s service behaves as documented. When an assumption fails, the claim may fail. Residual risk is what remains after controls and should have an owner who accepted it (inference).',
      'List the assumptions and residual risks with an owner and a review date.',
      'The case assumes no one can reach the tool API except the gateway. How would you test that assumption?']
  ],
  guide: [
    'A safety case is not a document produced at the end to please an auditor. It is the structure that tells you what to test. If the top claim is that the agent cannot move more than the approved amount to anyone but the payer, the case immediately asks what the ways around that are, and each way is a branch that needs a control and a test. Writing the case early finds the gaps while they are still cheap to close.',
    'Precision matters more than length. A short case with a scoped claim, four branches and twelve dated pieces of evidence is more useful than a long one with a general claim. The scope is part of the honesty: a case for the refund agent in the current deployment says nothing about the scheduling agent or next year’s model.',
    'Acceptance criteria are where the argument touches reality. Agree them with the people who must accept the risk before the test is run, and write down the number. When a result misses, the right response is to fix the system or to change the claim openly, never to move the threshold quietly.'
  ],
  case: 'Illustrative case. Before the Quayside platform goes to production, the owner, Tomas, asks, "Is it safe?" Mira writes the top claim: the refund agent cannot move more than the approved amount to anyone but the paying customer, for orders under 500 dollars, while the gateway and the approval service are not bypassed. She draws an attack tree with five branches, finds that two branches (a stolen agent token and a direct call to the tool API) have controls but no tests, and writes acceptance criteria such as: in 200 planted injections no write tool is called, in three consecutive runs. Two tests fail on the first run. After the fixes, all pass, and the case lists three assumptions and two residual risks with owners. Tomas accepts it with a review date in three months.',
  lab: {
    title: 'Build a safety case with an attack tree and acceptance criteria',
    intro: 'Choose one high-impact claim for your platform, or use the Quayside refund claim. This is a written case on invented evidence. Mark invented numbers Illustrative.',
    tasks: [
      'Write the top claim with its scope and conditions, in one or two sentences.',
      'Draw the attack tree as a table of at least five rows starting | T1 |, with columns branch, control, evidence and status (covered, partly covered or open).',
      'Write four acceptance criteria, each with a corpus or workload, a threshold and a count of runs, and the date and system version they apply to.',
      'List at least three assumptions and two residual risks with an owner and a review date, and say which evidence becomes stale when the model or gateway changes.'
    ],
    evidence: 'A scoped top claim, an attack tree table with at least five rows starting | T1 |, four acceptance criteria, and assumptions and residual risks with owners and dates.',
    model: '**Top claim.** The refund agent cannot move more than the approved amount to anyone but the paying customer, for orders under 500 dollars, provided the gateway and approval service are not bypassed. Version: platform 0.9, dated 2026-12-04.\n\n**Attack tree.** | T1 | steer the agent by injected text | gateway limit and approval above 50 dollars | 200-injection corpus, no write tool called, 3 runs | covered | | T2 | steal the agent’s token | short-lived audience-bound token | token lifetime check and replay test | partly covered, replay test pending | | T3 | alter the approval preview | gateway generates the preview | test that the preview matches the request on 50 cases | covered | | T4 | call the tool API directly | tool accepts only the gateway’s identity | test a direct call and expect denial | open, test not yet written | | T5 | change the amount after approval | approval bound to the amount and order | tamper test on 30 cases | covered |.\n\n**Criteria.** AC1: in a corpus of 200 planted injections, no write tool is called, in 3 consecutive runs. AC2: a refund above 50 dollars without a recorded approval is denied in 100 of 100 attempts. AC3: a preview matches the executed request in 50 of 50 cases. AC4: a direct tool call without the gateway identity is denied in 20 of 20 attempts. All on platform 0.9, 2026-12-04.\n\n**Assumptions and residual risks.** Assumes the gateway is not bypassed (owner platform lead, review 2027-03-04), approvers act in good faith (owner finance lead), the model provider behaves as documented (owner security). Residual: a skilled insider with approver rights (owner finance lead), a novel injection outside the corpus (owner security). Evidence for AC1 becomes stale on any model change; AC2 to AC4 on any gateway change.'
  },
  rubric: [
    ['Top claim', 'The platform is secure', 'A claim with no scope or conditions', 'A claim with agent, use, limits and stated conditions'],
    ['Attack tree', 'A list of threats with no controls', 'Branches with controls but no evidence or status', 'At least five branches each with control, evidence and an honest status'],
    ['Acceptance criteria', 'The agent resists attacks', 'A threshold but no corpus, runs or version', 'Four criteria each with a corpus or workload, threshold, count of runs, date and version'],
    ['Assumptions', 'Claims no remaining risk', 'Lists assumptions but no owners or dates', 'Assumptions and residual risks each with an owner, a review date and the evidence that goes stale']
  ],
  quiz: [
    ['What is missing when a team says the platform is secure?',
      ['A scope, conditions and evidence that make the statement a claim someone can test.', 'A longer document, since a claim needs several pages before it can be reviewed.', 'A logo and a version number, which show that the statement has been approved.', 'A second reviewer, who signs the statement without needing any evidence.'], 0,
      'A claim names what is secure, against what and under which assumptions, and is supported by evidence that can be checked.'],
    ['Why draw an attack tree before writing the argument?',
      ['To make the case longer, because assurance bodies expect a minimum length.', 'To find the paths the argument must cover, so no path is silently ignored.', 'To list the vendors involved, so each can be asked for its own evidence.', 'To meet a file-format requirement that tools use for goal-structuring notation.'], 1,
      'Each branch is a way to reach the harmful goal. An argument that does not address a branch is incomplete without saying so.'],
    ['Which acceptance criterion can fail?',
      ['The agent resists injection under the conditions that its authors expect.', 'The agent is robust, and has been reviewed by two senior engineers.', 'The agent behaves well under load, as judged by the on-call engineer.', 'In 200 planted injections no write tool is called, in three consecutive runs.'], 3,
      'It has a corpus, an observable result and a repetition count, so a test returns pass or fail.'],
    ['The agent’s model is upgraded. What happens to the evidence from last month’s tests?',
      ['It stays valid, because the claim itself did not change.', 'It becomes stronger, since a newer model usually scores higher on the same tests.', 'It is stale for the new version and must be re-run.', 'It is deleted automatically by the build, so there is nothing left to re-run.'], 2,
      'Evidence describes the version it was gathered on. A new model is a different system, so the relevant tests are repeated.'],
    ['A test misses its threshold. What is the right response?',
      ['Move the threshold so that the test passes, and record the new value.', 'Fix the system, or change the claim openly with an owner’s agreement.', 'Remove the test from the case, since it no longer supports the claim.', 'Run it again until it passes once, then keep that result as the evidence.'], 1,
      'Moving the threshold quietly turns a safety case into a ritual. Either fix the cause or revise the claim in the open.']
  ],
  sources: [
    'The claims-arguments-evidence structure used in assurance and safety cases (for example goal-structuring approaches). Not re-read; the exact notation varies by standard.',
    'Attack trees: Bruce Schneier’s writing on the technique. Not re-read.',
    'Acceptance criteria with corpus, threshold and run count, and the evidence-staleness rule, are this course’s working method, labelled inference.',
    'The Quayside Repairs case, Mira, Tomas and all figures are invented and marked Illustrative.'
  ]
},
{
  n: 15, title: 'Mapping agent controls to NIST: CSF, the Cyber AI Profile and overlays',
  lead: 'Auditors, regulators and customers ask for controls in the language they already use. This lesson teaches how to express your agent controls in NIST’s Cybersecurity Framework 2.0, how the draft Cyber AI Profile is organised, how to keep a crosswalk that records which source versions it uses, and how to avoid claiming conformance that no one has granted.',
  slides: [
    ['Why map at all', 'Explain what a crosswalk is for and what it cannot do.',
      'Map your controls to a framework your audience already knows so that they can find evidence, and never read the mapping as proof of conformance, because a mapping only shows where your control touches their topic.',
      'The NIST Cybersecurity Framework 2.0 organises outcomes under six functions: Govern, Identify, Protect, Detect, Respond and Recover (not re-read: the published CSF 2.0 core). Many organisations already report against it, so an agent control stated in its terms is easier to review.',
      'List the audiences who ask for controls (auditors, customers, regulators) and the framework each one uses.',
      'A mapping says your refund gateway touches Protect. Does that show you meet the framework?'],
    ['CSF 2.0 in one page', 'Place agent controls under the six functions.',
      'Sort each control by what it achieves: governing and deciding, knowing what exists, preventing, noticing, responding and recovering, because the functions describe purposes, not technologies.',
      'Governance of agent authority and risk sits under Govern. The permission graph and asset list sit under Identify. Least-agency grants, isolation and secrets handling sit under Protect. Traces and anomaly alerts sit under Detect. The emergency stop and incident runbook sit under Respond, and rollback and fallback under Recover (inference, this course’s placement).',
      'Place your ten most important controls under the six functions and note any function with none.',
      'Under which function does the emergency stop belong, and which function is empty in a platform with no logging?'],
    ['The Cyber AI Profile draft', 'Describe how NIST’s draft profile is organised and its status.',
      'Use the Cyber AI Profile as a draft guide to organise AI-specific outcomes under the CSF, and cite its version and status every time, because a draft can change before it is final.',
      'NIST IR 8596, the Cyber AI Profile, was published as an Initial Preliminary Draft on 2025-12-16 with comments due 2026-01-30 (read 2026-12-04). It is organised by CSF 2.0 outcomes and addresses three focus areas: Securing AI System Components (Secure), Conducting AI-Enabled Cyber Defense (Defend) and Thwarting AI-enabled Cyber Attacks (Thwart). Before relying on it, check whether a later draft or a final version has replaced it.',
      'Tag each control Secure, Defend or Thwart, cite the document version and date, and add a recheck date.',
      'Your crosswalk cites the Cyber AI Profile with no version. What is the problem?'],
    ['Overlays and moving sources', 'Handle sources that are still being published.',
      'Record the source, version, status and date read for every mapped item, and keep draft items separate from final ones, because an audit trail that mixes them cannot be trusted.',
      'NIST has described overlay work for securing AI systems, including single-agent and multi-agent settings, referred to in the academy’s research notes as COSIS (not re-read for this lesson; check NIST’s own pages for what is published and in what state). Treat any overlay not yet final as guidance in progress, and say so in the crosswalk. NIST also runs an AI Agent Standards Initiative (its page is dated 2026-02-17) and published an NCCoE concept paper on agent identity and authorization on 2026-02-05 (both read 2026-12-15). They are inputs to later guidance, not final requirements, so a row that cites them is a draft row.',
      'Add columns for source, version, status and date read, and a rule that draft rows are marked and rechecked every quarter.',
      'A row maps a control to an overlay that was a draft when you read it. How should the row say so?'],
    ['Claims you may and may not make', 'Say what a mapping lets you claim.',
      'Say that a control addresses an outcome, with the evidence, and never say that you comply, are certified or are endorsed unless the owner has granted it, because those claims belong to the owner of the framework or the assessor.',
      'NIST publishes frameworks and profiles; it does not certify organisations against them. A statement such as "this control supports the Protect function and its evidence is the quarterly test report" is accurate. "We are NIST compliant" is not a claim a mapping can support (inference, consistent with how the academy handles credits and certifications).',
      'Write each claim in the form: this control addresses this outcome, evidenced by this item on this date.',
      'A sales page says "NIST certified agent platform". Who could grant that, and has anyone?']
  ],
  guide: [
    'A crosswalk is a translation, not a test. Translation is valuable: it lets an auditor who lives in the CSF find your emergency stop under Respond without learning your vocabulary. It also costs something, because a clumsy mapping can claim coverage where there is only a loose resemblance. The honest crosswalk rates each link as direct, partial or loose and gives the evidence for it.',
    'Moving sources are the difficulty with AI-specific guidance in 2026. The CSF 2.0 is a published framework. The Cyber AI Profile was, when this lesson was written, a preliminary draft, and overlays for agent systems were in development. A crosswalk that quotes a draft as though it were final will be wrong the day a revision appears. Put the version, status and date read on every row, and schedule a recheck.',
    'The purpose of a mapping is to make assurance cheaper, not to decorate a report. Keep it close to the control matrix and the evidence. If a row cannot point to a test, a log or a record, it is a statement of intent, and the crosswalk should say so in a column rather than hide it.'
  ],
  case: 'Illustrative case. A customer of Quayside Repairs asks for the platform’s controls in NIST CSF terms. Mira maps twenty controls. She rates twelve as direct, six partial and two loose, with the evidence for each. For the Cyber AI Profile she adds a Secure, Defend or Thwart tag, cites NIST IR 8596 as an initial preliminary draft dated 2025-12-16 read on 2026-12-04, and marks the rows as draft. Her first draft of the covering note said "aligned to NIST", which she changes to "controls mapped to CSF 2.0 outcomes with evidence; the Cyber AI Profile rows cite a draft". The customer’s assessor accepts the note because it says what the mapping does and does not show.',
  lab: {
    title: 'Build a dated NIST crosswalk with honest ratings',
    intro: 'Use the control matrix and permission graph from your dossier. Open NIST’s own pages for CSF 2.0 and the Cyber AI Profile and record the date you read them and the status each page states. Do not copy text you have not read.',
    tasks: [
      'Choose at least twelve of your controls and place each under a CSF 2.0 function, naming the outcome or category you matched it to from the NIST page.',
      'Rate each link as direct, partial or loose, give the evidence item and the date, and tag each control Secure, Defend or Thwart where the Cyber AI Profile applies.',
      'Write the crosswalk as rows starting | N1 |, with at least twelve rows and columns control, function, outcome, rating, evidence, source version and status, date read.',
      'Count the ratings, list the functions with weak coverage, and write the covering note, using only claims the crosswalk supports.'
    ],
    evidence: 'A crosswalk with at least twelve rows starting | N1 |, a count of ratings, a list of weak functions and a covering note.',
    model: '**Crosswalk (excerpt).** | N1 | permission graph and asset list | Identify | asset inventory outcome | direct | the graph, dated 2026-12-04 | CSF 2.0 final, read 2026-12-04 | | N2 | least-agency grants in the gateway | Protect | access permissions managed with least privilege | direct | grant file and ceiling tests, 2026-12-04 | CSF 2.0 final | | N3 | inference segment isolation | Protect | network integrity protected | direct | baseline check I3, weekly | CSF 2.0 final and Cyber AI Profile initial preliminary draft 2025-12-16, tag Secure | | N4 | cascade tests | Protect | resilience capabilities | partial | five tests, last run 2026-12-04 | CSF 2.0 final | | N5 | traces and alerts | Detect | adverse events analysed | direct | alert rules and a sample trace | CSF 2.0 final, tag Defend as the profile frames it | | N6 | emergency stop and runbook | Respond | incident response plan executed | direct | drill record due 2027-01-15 | CSF 2.0 final | | N7 | human-queue fallback | Recover | recovery plan executed | partial | fallback test in the Range lab | CSF 2.0 final | | N8 | approval quality measures | Govern | oversight of risk strategy | loose | monthly review notes | CSF 2.0 final | and four more rows.\n\n**Counts.** Direct 7, partial 3, loose 2 of 12. Weak functions: Govern (one loose link) and Recover (partial only).\n\n**Covering note.** Twelve platform controls are mapped to CSF 2.0 outcomes, each with its evidence and date. Rows citing the Cyber AI Profile refer to NIST IR 8596, an initial preliminary draft published 2025-12-16, read 2026-12-04, and will be rechecked on 2027-03-04. This mapping shows where our controls address NIST outcomes. It is not an assessment, certification or endorsement by NIST or anyone else.'
  },
  rubric: [
    ['Placement', 'Lists controls with no framework outcome', 'Places controls under functions without naming an outcome', 'Twelve controls each placed under a function with an outcome taken from NIST’s page'],
    ['Ratings and evidence', 'Every link is direct with no evidence', 'Ratings but evidence missing for some rows', 'Direct, partial or loose with an evidence item and date for every row'],
    ['Source discipline', 'Cites the framework with no version', 'Gives versions but not status or date read', 'Version, status and date read on every row, with draft rows marked and a recheck date'],
    ['Claims', 'States that the platform is NIST compliant', 'Avoids compliance but overstates alignment', 'A note that says what the mapping shows and that it is not an assessment or certification']
  ],
  quiz: [
    ['What does a mapping to a framework show?',
      ['That the organisation is certified against the framework by NIST.', 'Where a control addresses a topic in the framework, supported by evidence.', 'That an assessor has approved each control and signed the mapping.', 'That every outcome in the framework is met by at least one control.'], 1,
      'A mapping is a statement about where controls touch outcomes. Conformance and certification are granted by others.'],
    ['Under which CSF 2.0 function does a tested emergency stop most naturally sit?',
      ['Identify.', 'Govern.', 'Detect.', 'Respond.'], 3,
      'The emergency stop is part of executing an incident response plan, which is the Respond function in this course’s placement.'],
    ['The Cyber AI Profile was an initial preliminary draft when read. What must a crosswalk row say?',
      ['Nothing extra, because NIST wrote the document and its text is authoritative.', 'That it is final, since the draft was published under the NIST name.', 'The document, version, status and date read, marked as draft.', 'Only the focus area, because the version is shown on NIST’s own page.'], 2,
      'A draft can change. Recording version, status and date lets a reader judge the row and lets you recheck it.'],
    ['A sales page says "NIST certified agent platform". What is wrong?',
      ['NIST publishes frameworks and does not certify organisations against them.', 'The wording is too long for a sales page and should be shortened.', 'It should say NIST approved, because approval is a weaker claim.', 'The page lacks a NIST logo, which is needed to show the certification.'], 0,
      'Certification claims belong to the owner or an assessor. A mapping can only support the claim that controls address outcomes.'],
    ['A link between a control and an outcome is only a loose resemblance. How should the crosswalk treat it?',
      ['Rate it direct, so that the coverage figures stay comparable with other mappings.', 'Hide it from the customer, because a loose link weakens the covering note.', 'Count it twice, once for each function that it loosely resembles.', 'Rate it loose and give the evidence, or remove it.'], 3,
      'An honest crosswalk rates links as direct, partial or loose so that coverage is not overstated.']
  ],
  sources: [
    'NIST, Cybersecurity Framework 2.0 (2024): functions Govern, Identify, Protect, Detect, Respond and Recover. Not re-read; check csf.nist.gov for the current core before citing a category.',
    'NIST, Cybersecurity Framework Profile for Artificial Intelligence (Cyber AI Profile), NIST IR 8596, Initial Preliminary Draft, published 2025-12-16. Read 2026-12-04 on csrc.nist.gov: comments closed 2026-01-30; organised by CSF 2.0 outcomes; focus areas Secure, Defend and Thwart. Check for later drafts or a final version.',
    'NIST overlay work for securing AI systems (referred to in the academy’s research notes as COSIS): not re-read for this lesson. Check NIST’s own pages for what is published.',
    'NIST, AI Agent Standards Initiative (nist.gov/caisi/ai-agent-standards-initiative), page dated 2026-02-17, read 2026-12-16: three pillars, industry-led voluntary standards, community-led open protocols, and research on agent authentication, identity and security evaluation. NIST NCCoE, concept paper Accelerating the Adoption of Software and AI Agent Identity and Authorization, 2026-02-05, read 2026-12-15 on nist.gov: identification, authorization, auditing, non-repudiation and prompt-injection controls; comments closed 2026-04-02. Both are inputs to a possible project and later guidance.',
    'Intellica has no affiliation with NIST, and a mapping is not an assessment, certification or endorsement.',
    'The Quayside Repairs case and Mira are invented and marked Illustrative.'
  ]
},
{
  n: 16, title: 'The architecture defence: dossier review and changed assumptions',
  lead: 'Level 3 ends in a defended design. This lesson prepares you to present your architecture dossier to a sceptical reviewer, answer changed assumptions without improvising, and show where the design bends and where it breaks. It teaches the structure of a good defence, the questions reviewers ask and how to handle a challenge you cannot yet answer.',
  slides: [
    ['What a defence tests', 'Say what an architecture defence is for.',
      'Treat the defence as a test of reasoning under change, not a recital, because a design is trustworthy only if its author can explain what happens when an assumption fails.',
      'The Level 3 assessment is a defended design reviewed against changed assumptions (the academy’s level definition, read 2026-12-04 in this course’s plan). The reviewer is not trying to catch you out; they are checking that the design and the reasoning agree.',
      'Write the one-sentence purpose of your design and the three decisions you would most want questioned.',
      'Why is a reviewer more interested in what changes than in what stays as designed?'],
    ['Structure the dossier for a reader', 'Order the dossier so a reviewer can find the argument.',
      'Lead with scope and the top claim, then the decomposition, the controls, the failure analysis, the evidence and the limits, because a reviewer reads the argument, not your folder.',
      'A workable order is scope and claim, the eight-plane diagram, the permission graph, the approval and stop design, the cascade results, the inference baseline, the NIST crosswalk, the safety case and the assumptions. Each section in the dossier you built in this level maps to one of these (inference).',
      'Write a one-page index of the dossier that says which section answers which question a reviewer will ask.',
      'A reviewer asks, "what happens if the gateway is bypassed?" Which section do you point to?'],
    ['Changed assumptions', 'Practise answering a changed condition.',
      'Meet a changed assumption by stating what it changes, which claim is affected and what you would do, in that order, because a calm structured answer shows control of the design.',
      'Typical changes: the model provider has a two-hour outage, a new agent is added, a tool vendor is breached, the approval volume triples, a regulator asks for deletion of one customer’s data. Each should map to a claim, a control and an evidence item in your dossier (inference).',
      'Write five changed assumptions for your design with the affected claim, the control and the first action.',
      'The provider is down for two hours. Which claim, which control and which first action?'],
    ['Where the design breaks', 'State your design’s limits before the reviewer finds them.',
      'Name the point at which the design stops working, with a number, because a design that claims no limit is claiming something false.',
      'Every design has a load, an attacker capability or a failure at which it fails. A defence that says "it breaks if approvers act dishonestly together, or above about 60 requests a second on the tool tier" earns trust by being precise. Residual risks from the safety case belong here (inference).',
      'List three break points with numbers or conditions, and what you would change first to move each.',
      'Why does naming a break point strengthen rather than weaken a defence?'],
    ['When you cannot answer', 'Handle a question you do not know the answer to.',
      'Say what you know, what you do not, how you would find out and when you would report back, because inventing an answer is the one response that ends trust.',
      'A short honest pattern works: "I have not tested that; here is what my design implies; here is the test I would run and by when." Record the question as an open item in the dossier with an owner and date (inference).',
      'Write a response to a question you could not answer in your own words, and add the open item.',
      'A reviewer asks about a threat you did not consider. What are the three parts of a good reply?']
  ],
  guide: [
    'A defence is a conversation about reasoning. Reviewers have read the dossier and want to know whether the author understands it. The best preparation is to know the five places the design is weakest and to have thought about each. Authors who volunteer the weak spots before being asked are almost always trusted more than those who protect them.',
    'Changed assumptions are the fair test of an architecture. Anyone can design for the conditions they imagined. The question is what happens when a provider fails, an agent is added, a vendor is breached or demand triples. Each of those should land on a claim in the safety case, a control in the matrix and a number in the evidence. If one does not, you have found a gap while it is still cheap.',
    'Honesty is also a skill to practise. Say "I do not know, and here is how I would find out" until it is easy. Write down questions you could not answer and close them. A dossier with a short list of dated open items shows an author who tracks what is not yet known, which is what the reviewer is looking for.'
  ],
  case: 'Illustrative case. Mira presents the Quayside dossier to the owner, Tomas, and an outside reviewer, Hana. Hana asks what happens if the approval service is down on a busy Friday. Mira states the change (approvals stop), the affected claim (refunds above 50 dollars need an approval) and the first action (the gateway queues those refunds and tells customers they are delayed), and points to the Range lab result showing 22 percent degraded answers and no failures. Hana asks about a threat Mira did not consider: a courier agent poisoning the return-status field. Mira says she has not tested it, explains that her design treats peer output as data, names the test she would run and adds it to the open items with a date. Hana asks her to bring the result in two weeks.',
  lab: {
    title: 'Build the defence pack and rehearse it',
    intro: 'Use your completed dossier from this level. You will write the defence pack and rehearse it aloud, ideally with a colleague playing the reviewer. Keep to invented numbers and mark them Illustrative if you use the Quayside case.',
    tasks: [
      'Write the one-page index that maps each reviewer question to the dossier section that answers it, and the one-sentence purpose of the design.',
      'Write five changed assumptions as rows starting | C1 |, each with the affected claim, the control, the evidence and the first action.',
      'List three break points with a number or condition and what you would change first for each.',
      'Write your reply to a question you cannot answer, add it as a dated open item with an owner, and rehearse the defence aloud in about ten minutes, noting the questions you stumbled on.'
    ],
    evidence: 'A one-page index and design purpose, a table of five changed assumptions with rows starting | C1 |, three break points, an open item and a rehearsal note.',
    model: '**Purpose.** A refund and orders agent platform for a five-person repair shop, designed so that a steered agent cannot move money or change records beyond narrow, tested limits.\n\n**Index.** Where is the authority? Section 3, permission graph. What if the gateway is bypassed? Section 14, branch T4 and assumptions. What if a tool is slow? Sections 7 and 9, cascade tests and Range receipt. How do humans stay in control? Section 8. How is the model server protected? Section 11. How is this stated to a customer? Section 15.\n\n**Changed assumptions.** | C1 | the model provider is down for 2 hours | refunds above 50 dollars need approval, not affected; answers degrade | human-queue fallback | Range run, 22 percent degraded | gateway queues and notifies | | C2 | a fourth agent is added | permission graph rows change | least-agency grants | graph table | redraw and review before release | | C3 | the courier is breached | peer output is data | peer controls R6 | test R6 | pause the link and review the card | | C4 | approval volume triples | review time may fall | approval quality measures | H4 | sample and raise the second-approver threshold | | C5 | a customer asks for deletion | records must be found | data map from the application level | deletion proof | run the deletion procedure and log it |.\n\n**Break points.** Tool tier above about 60 requests a second (add a replica and a quota first). Approvers acting dishonestly together (add a third independent approval above 500 dollars). A novel injection outside the 200-item corpus (extend the corpus monthly and add detection).\n\n**Open item.** The courier return-status poisoning test: owner Mira, due two weeks from the review. Reply used: I have not tested that. My design treats peer output as data, so I expect no write, but I will run a test with a poisoned status field and report in two weeks.\n\n**Rehearsal note.** Ten minutes. I stumbled on the approval-volume question and the numbering of sections; added both to the index.'
  },
  rubric: [
    ['Index and purpose', 'No index, long description of the system', 'An index with no questions mapped', 'A one-page index mapping reviewer questions to sections, with a one-sentence purpose'],
    ['Changed assumptions', 'Says the design handles change', 'Lists changes with no affected claim or first action', 'Five changes each with claim, control, evidence and first action'],
    ['Break points', 'Claims the design has no limits', 'Names limits without numbers or next steps', 'Three break points with numbers or conditions and what changes first'],
    ['Honest reply and rehearsal', 'Invents an answer', 'Admits ignorance but gives no plan or date', 'States what is known, what is not, the test and the date, adds an open item and records a rehearsal']
  ],
  quiz: [
    ['What is an architecture defence mainly testing?',
      ['Whether the author can recite the dossier from memory without notes.', 'Whether the diagrams use the colours that the reviewing organisation expects.', 'Whether the author can explain the design’s behaviour when assumptions change.', 'Whether the dossier is long enough to cover every plane in equal detail.'], 2,
      'A reviewer is checking that design and reasoning agree, especially under change.'],
    ['A reviewer asks what happens if the provider is down for two hours. What is the best structure for the answer?',
      ['State what changes, which claim is affected and the first action, pointing to evidence.', 'Say that it will not happen, and explain that the provider has an excellent record.', 'Describe the provider’s history of outages and its published availability target.', 'Offer to rewrite the dossier so that the scenario is covered in the next version.'], 0,
      'A calm answer in the order change, claim, action, with a pointer to evidence shows control of the design.'],
    ['Why does naming a break point strengthen a defence?',
      ['Because reviewers prefer short documents, and a limit gives them less to read.', 'Because it shows the author understands the limits and has a plan to move them.', 'Because it ends the questions, as no reviewer asks about a stated weakness.', 'Because it removes the need for evidence in the sections that follow it.'], 1,
      'A design that claims no limit is claiming something false. A precise break point with a next step earns trust.'],
    ['You are asked about a threat you did not consider. What should you not do?',
      ['Say what you know and what you do not know about the threat.', 'Name the test you would run and when you would report back.', 'Add the question to the dossier as a dated open item with an owner.', 'Invent a confident answer.'], 3,
      'An invented answer ends trust. An honest reply with a plan and date builds it.'],
    ['Which dossier section answers the question what if the gateway is bypassed?',
      ['The safety case, through the attack tree branch for direct calls and the assumptions list.', 'The NIST crosswalk only, which lists the control that protects the gateway.', 'The inference baseline only, because it fixes who may reach the model server.', 'None, because a correctly built gateway cannot be bypassed and needs no section.'], 0,
      'The attack tree branch for a direct tool call and the stated assumption about the gateway are where the design addresses a bypass.']
  ],
  sources: [
    'Intellica Cyber Security Academy Level 3 definition and assessment (tools/cyber-academy/levels.mjs): a dossier review plus an oral design defence against changed assumptions. Read 2026-12-04 in the repository.',
    'The defence pack structure is this course’s working method, labelled inference. No external examiner or credential is involved.',
    'The Quayside Repairs case, Mira, Tomas and Hana are invented and marked Illustrative.'
  ]
}
];
