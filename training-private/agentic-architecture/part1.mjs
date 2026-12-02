// Level 4, lessons 1-4: Agents as components. Compact format as training-private/quality-decisions: slides are [title, objective, principle, evidence, response, check].
// Read on their own pages on 2026-11-27: the iSAQB AGENTA curriculum 2026.1-rev5 (LG codes below), the iSAQB CPSA-F 2027.1-RC1 chapter 5, the focus group report (arXiv 2609.30334),
// A-SAW (arXiv 2610.13647) and the harness study (arXiv 2611.09088). Sources marked "not re-read" are cited from the author's knowledge and must be rechecked before any figure is quoted.
// Cases marked "Illustrative" are invented. The running example is the Doubles-to-Go ordering app, which has a customer order-issue assistant.
export default [
{
  n: 1, title: 'Workflows, assistants and agents: choosing the shape',
  lead: 'Before you design anything, decide how much of the thinking the software does at run time. This lesson gives you three shapes, four signals for choosing between them and a short record that makes the choice reviewable.',
  slides: [
    ['Three shapes, one question', 'Tell a fixed workflow, an assistant and an agent apart.',
      'The difference is who decides the next step: your code, a person, or the model at run time.',
      'Anthropic’s guide Building effective agents (December 2024) defines workflows as systems where models and tools are orchestrated through predefined code paths, and agents as systems where the model dynamically directs its own process and tool use. The iSAQB AGENTA curriculum (2026.1-rev5, learning goal 1-4) asks learners to distinguish assistants from agents and to explain the agentic loop.',
      'For each task, write down who chooses the next step, then name the shape.',
      'A script calls a model to summarise every email and files it in a fixed folder. Is that a workflow, an assistant or an agent?'],
    ['Start with the simplest thing that works', 'Justify the simplest shape that meets the need.',
      'Every step of autonomy adds cost, delay and new ways to fail, so make each step earn its place.',
      'The same guide advises finding the simplest solution possible and adding complexity only when it clearly improves results, because agentic systems trade speed and cost for performance. AGENTA learning goal 1-2 includes knowing when to use people, classic tools or agents.',
      'Ask in order: can plain code do it, can a fixed workflow of model calls do it, and only then, can it be an agent?',
      'Name one task in your own work where plain code beats a model.'],
    ['Four signals that call for an agent', 'Score a task against signals for run-time decision making.',
      'An agent earns its place when the path cannot be written in advance, the result can be checked against something real, a wrong step is cheap to undo, and the cost per run is acceptable.',
      'These four signals are Intellica’s working checklist, not a published standard. A coding task whose result is checked by a test suite scores well on all four; an open-ended request to “make customers happier” scores badly on the second.',
      'Score the task on each signal as yes, partly or no before you pick a shape, and write the reason.',
      'Why is “the tests pass” a good signal for an agent and “the reader will like it” a poor one?'],
    ['Record the decision', 'Write the shape as a reviewable architectural decision.',
      'The shape is an architectural decision: it has reasons, rejected options and a trigger for revisiting it.',
      'AGENTA section 2 treats architectural decisions as hypotheses to test. The iSAQB Foundation curriculum release candidate 2027.1-RC1 (valid from 1 April 2027, still a preview) adds learning goal 05-01: decide, against stated criteria, whether and how to use AI for a task, and justify that as an architectural decision.',
      'Use a five-line record: task, options considered, choice, reasons, and the event that would make you revisit it.',
      'What event would make you move a workflow to an agent, or an agent back to a workflow?']
  ],
  guide: [
    'Most teams meet agents through a demo, and the demo skips the question this lesson asks: should this part of the system decide anything at run time at all? A fixed workflow is easier to test, cheaper to run and simpler to explain to an auditor. An assistant keeps a person in charge of every step. An agent chooses its own steps, which is powerful when the path is unknowable and risky when it is not. Treat the three as a ladder and climb only as far as the task forces you.',
    'The four signals are a conversation starter. Score honestly, write the reason next to each score, and keep the record. When a later incident or a cost surprise happens, the record tells you which assumption failed. That is what turns the choice from a mood into an engineering decision.',
    'Words first, because the rest of the course depends on them. Artificial intelligence (AI) is the wide field; machine learning (ML) is the part that learns from data; generative AI makes new text, images or code; a large language model (LLM) is a generative model trained on very large amounts of text. Training builds the model once; inference is each later use of it. Data is the foundation: a model trained or prompted on poor data gives poor results. The AGENTA curriculum (learning goals 1-1 and 1-2) also separates AI-assisted coding, where a person asks and reviews, from agentic coding, where an agent plans and acts across several steps, and contrasts careful agentic engineering with vibe coding, where code is accepted without being understood.',
    'Three facts about language models shape architecture. First, they are probabilistic: each answer is one sample, so the same prompt can give different results, and a single good run proves little. Treat quality as a rate measured over many runs (lesson 14). Second, they work on tokens, small pieces of text, inside a context window of limited size, so what you put in front of the model decides what it can use (lesson 4). Third, they have known limits: confident invention (hallucination), bias from training data, and a knowledge cutoff after which they know nothing. Prompt engineering is wording the request; context engineering is choosing everything the model sees, including documents, tool results and memory; harness engineering is the controls around the model (lessons 9 and 10). AGENTA learning goal 1-3 names context engineering as a strong driver of output quality.',
    'Teams also meet named working styles, and AGENTA learning goal 1-5 asks you to place them on the autonomy dial rather than argue about names. Conversational programming is a person and a model working turn by turn, near the assistant end. Spec-driven development starts from a written specification that the agent implements and checks, so more autonomy but anchored to a source of truth you control (lessons 7 and 8). Agent swarms run many agents in parallel under an orchestrator, near the other end (lesson 12). Each style is an answer to the question in this lesson: who decides the next step, and what stops a wrong step? Placing a style on the dial tells you which controls it needs.'
  ],
  case: 'Illustrative case. Doubles-to-Go lets street-food vendors take orders in an app. Customers complain about missing items and late orders, and vendors want help answering. The team lists three designs. A: a fixed workflow that classifies each complaint with a model and routes it to a template reply. B: an assistant that drafts replies for the vendor to approve. C: an agent that reads the order, checks the payment, decides on a refund and writes to the customer. They score the task: the path varies (partly), the result can be checked against the order record (yes), a wrong refund is not cheap to undo (no), cost per case matters (partly). They choose B for the first release and write the trigger: move refunds under TT$50 to an agent only after sixty days of vendor-approved drafts show a correct-decision rate they have agreed in advance.',
  lab: {
    title: 'Describe the task and decide the shape',
    intro: 'Pick one real task in your own field where you are considering AI. The rest of the lab builds a design for it, so choose something you can describe in detail.',
    tasks: [
      'Describe the task in three sentences: who asks, what the input is, what a good result looks like and who checks it.',
      'List the three shapes for your task and say, in a sentence each, how it would work.',
      'Score the four signals (path unknown, result checkable, wrong step cheap to undo, cost acceptable) as yes, partly or no, with a reason for each.',
      'Write the decision record: choice, reasons, rejected options and the event that would make you revisit it.'
    ],
    evidence: 'The task description, the signal scores with reasons, and the five-line decision record.',
    model: '**Task.** Customers of the Doubles-to-Go app report a missing item or a late order. A vendor reads the report, checks the order and replies, and may refund. Good result: the right reply and the right refund within 15 minutes, checked by the vendor.\n\n**Shapes.** (A) Workflow: classify, then send a template. (B) Assistant: draft a reply and a refund suggestion for the vendor to approve. (C) Agent: investigate and refund by itself.\n\n**Signals.** Path unknown: partly (most cases follow three patterns). Result checkable: yes (order record and payment record). Wrong step cheap to undo: no (a refund cannot be recalled easily). Cost acceptable: partly (about TT$0.40 a case against vendor time).\n\n**Decision.** Choose B. Reasons: refunds are not cheap to undo and checks exist but are slow. Rejected: A (cannot handle variation), C (too risky now). **Revisit when** vendor-approved drafts reach the agreed accuracy for 60 days.'
  },
  rubric: [
    ['Task description', 'Vague, no checker named', 'Task described, no result or checker', 'Input, good result and who checks it are all stated'],
    ['Signals', 'No scores', 'Scores without reasons', 'All four scored with a reason each'],
    ['Options', 'One option only', 'Options listed but not compared', 'Three shapes compared with the signals'],
    ['Decision record', 'No record', 'Choice without a revisit trigger', 'Choice, reasons, rejected options and a revisit event']
  ],
  quiz: [
    ['A nightly job always runs the same five steps and calls a model once, to summarise a text. The team calls it an agent. What is the most accurate description?', ['An agent, because a model is called at one of the steps in the job.', 'A workflow: the code fixes the order of the steps and the model fills in only one of them.', 'An assistant, because a person reads the summary when the job finishes.', 'An agent, because the job runs every night without anyone starting it.'], 1, 'What separates a workflow from an agent is who chooses the next step. Here the code does, so it is a workflow. Calling a model, running unattended or having a human reader does not change that.'],
    ['Which task is the best candidate for an agent rather than a workflow?', ['Rendering each month\'s invoices into a fixed PDF template and emailing every customer on the list.', 'Choosing which customer accounts to close, using a risk score and no review by a person.', 'Sending the same reminder email to a fixed list of recipients every Monday morning.', 'Diagnosing a failing build, where tests check each attempt and a wrong change is easy to revert.'], 3, 'An agent earns its cost when the path is unknown, the result can be checked and mistakes are cheap to undo. The invoice and reminder jobs have fixed paths. Closing accounts is high stakes and hard to reverse.'],
    ['A shape decision record says: revisit if the monthly cost per resolved case exceeds the baseline by 40%. What is that sentence for?', ['It names the evidence that would show an assumption failed, so the decision can be tested.', 'It sets the amount the agent may spend in any single run before it stops.', 'It gives the approver a reason to sign the record without further review.', 'It records which team is to blame if the cost rises above the baseline.'], 0, 'A revisit trigger turns the choice into a hypothesis with a measurable way to fail (AGENTA section 2). It is not a per-run budget, a substitute for review, or a way to assign blame.']
  ],
  sources: [
    'Anthropic, Building effective agents (December 2024). anthropic.com/engineering/building-effective-agents (not re-read in this edition)',
    'iSAQB CPSA-A module AGENTA, curriculum 2026.1-rev5, sections 1 and 2. public.isaqb.org/curriculum-agenta/ (read 2026-11-27)',
    'iSAQB CPSA-F curriculum 2027.1-RC1, chapter 5, learning goal 05-01. Release candidate, read 2026-11-27',
    'iSAQB CPSA-A module AGENTA, curriculum 2026.1-rev5-EN-20260731, learning goals 1-1, 1-2, 1-3 and 1-5 (read 2026-11-28; paraphrased)'
  ]
},
{
  n: 2, title: 'The agentic loop and tools as contracts',
  lead: 'An agent acts through tools, and every tool is an interface your architecture must govern. This lesson shows the loop, then teaches you to write each tool as a contract with a permission and a limit.',
  slides: [
    ['The loop', 'Explain the agentic loop and where it can be controlled.',
      'An agent repeats three steps: decide, act through a tool, observe the result, until it stops or something stops it.',
      'The ReAct paper (Yao and colleagues, 2022) described interleaving reasoning with actions. AGENTA learning goal 1-4 asks learners to explain the loop, memory, planning, sub-agents, hand-offs and human-in-the-loop. Each pass through the loop is a place to measure, limit or interrupt.',
      'Mark where in the loop your design can stop the agent: before acting, after acting, and after a number of passes.',
      'Where in the loop would you place a limit on the number of steps?'],
    ['A tool is an interface', 'Treat every tool as an interface with a contract.',
      'A tool is just an interface that a model, not a programmer, will call, so it needs a clearer contract than most APIs.',
      'The Model Context Protocol, now stewarded by the Agentic AI Foundation under the Linux Foundation, gives tools a name, a description and an input schema that the model reads. Because the model chooses when to call a tool from that text, vague descriptions cause wrong calls. Confirm details against the current specification (not re-read in this edition).',
      'Write for each tool: purpose, inputs with types and limits, outputs, side effects, errors and who may call it.',
      'Why is “updates a customer” a weak tool description?'],
    ['Separate reading from changing', 'Classify tools by what they can change.',
      'Reading tools and changing tools need different controls; mixing them in one tool hides risk.',
      'A useful split is three classes: read only, reversible change, irreversible or external effect (money, messages, deletions). The class decides the permission, the limit and whether a person must approve. Security depth for tool misuse is taught in the Cybersecurity for the Agentic Era course; here you design the structure.',
      'Give every tool a class and a default permission of none; grant only what the task needs.',
      'Which class does “send a refund to the customer’s card” belong to, and what does that imply?'],
    ['Limits belong in the tool', 'Enforce limits in code, not in the prompt.',
      'A limit written only in the prompt is a request; a limit in the tool is a rule.',
      'A model can be persuaded or can misread an instruction, so amounts, rates and allowed targets should be checked by the tool itself. The 2026 harness study of five agent runtimes found that approval and policy controls could silently stop applying after routine operations such as reloading or saving a rule, which is why a limit should live where it cannot be skipped and be tested.',
      'For each changing tool, write the limit (amount, count, target list) and say where the code enforces it.',
      'Where would you enforce a refund cap of TT$100: in the prompt, in the tool, or both?']
  ],
  guide: [
    'Start by listing every action your agent could take, then turn each into a contract. The contract is short: a name, one sentence of purpose, typed inputs with ranges, what it returns, what it changes in the world, what errors it can give and which role may call it. This is ordinary interface design, with one twist: the reader of the description is a model that may misread it, so write the description as if for a careful but literal new colleague.',
    'Then classify. Tools that only read are cheap to grant. Tools that change something reversible need logging. Tools with an irreversible or external effect need a limit in code and, usually, a person’s approval. Start every permission at none and add only what the task proves it needs.'
  ],
  case: 'Illustrative case. The Doubles-to-Go order-issue assistant has five tools. get_order and get_payment are read only. draft_reply writes text to a queue and is reversible. issue_refund moves money. notify_customer sends a message outside the system. The team writes each as a contract. issue_refund accepts an order id and an amount in TT$ between 1 and 100, refuses an order that has already been refunded and returns the refund id. They enforce the cap and the duplicate check inside the tool, not in the prompt, and they give the assistant no permission on issue_refund at all in release one: it can only propose.',
  lab: {
    title: 'Define the tools and their contracts',
    intro: 'Use the task and shape you chose in lesson 1. List every action the system could take and write each as a contract.',
    tasks: [
      'List every tool your system needs, at least four, with a one-sentence purpose each.',
      'Write a contract for each tool: inputs with types and limits, outputs, side effects, errors and callers.',
      'Classify each tool as read only, reversible change or irreversible or external effect.',
      'For every changing tool, write the limit and the place in code where it is enforced.'
    ],
    evidence: 'A table of tools with contract, class and enforced limit.',
    model: '| Tool | Class | Contract | Limit and where enforced |\n|---|---|---|---|\n| get_order(order_id) | Read only | Returns items, status, times. Error: not found. Callers: assistant. | None. |\n| get_payment(order_id) | Read only | Returns amount, method, status. | Card number is never returned. |\n| draft_reply(order_id, text) | Reversible | Saves a draft for the vendor. | 1,000 characters, checked in the tool. |\n| issue_refund(order_id, amount_ttd) | Irreversible | Amount 1 to 100. Refuses a repeat refund. Returns refund id. | Cap and duplicate check in the tool; no permission in release one. |\n| notify_customer(order_id, text) | External | Sends one message. | Five messages a day per customer, in the tool. |'
  },
  rubric: [
    ['Contracts', 'Names only', 'Purpose and inputs, no side effects or errors', 'Inputs, outputs, side effects, errors and callers for every tool'],
    ['Classification', 'None', 'Some tools classified', 'Every tool classified, with reasons for the irreversible ones'],
    ['Limits', 'Limits only in a prompt', 'Limits stated, not located', 'Each changing tool has a limit and the place it is enforced'],
    ['Least permission', 'Every tool open', 'Some restriction', 'Default none, with the grant justified per tool']
  ],
  quiz: [
    ['A refund tool must never pay more than 200. Where should that limit be enforced?', ['In the system prompt, worded firmly, because the model reads it on every call.', 'In the evaluation set, so that refunds above 200 are scored as failures.', 'In the tool\'s own code, which rejects any request above 200 whatever the model asked for.', 'In the support runbook, so that human reviewers know the limit applies.'], 2, 'A prompt is a request the model may misread, an evaluation finds problems after the fact, and a runbook depends on people noticing. Only code in the tool applies the limit every time.'],
    ['An agent is given a tool that deletes a customer record. How should the tool be classified?', ['Reversible change, because a database backup probably exists somewhere.', 'Read-only, because the tool does not create or send anything new.', 'Irreversible or external effect, so it needs the strongest controls, such as bound approval.', 'Reversible change, as long as each call is logged with the caller\'s name.'], 2, 'A deletion cannot easily be undone by the caller. A backup that may exist, or a log of who did it, does not make the action reversible, and a delete is not read-only.'],
    ['A new send-email tool is added to an agent. Which starting permission follows least privilege?', ['No caller may use it until a named owner grants the specific scope the task needs.', 'Any caller may use it in test, and production access follows automatically after a week.', 'Callers inside the company domain may use it, with usage logged for later review.', 'Callers may use it when the model states a clear, task-related reason for the call.'], 0, 'Least privilege starts at none and adds deliberately. Automatic grants, domain-wide access and a reason given by the model all give access before anyone has decided the task needs it.']
  ],
  sources: [
    'Yao et al., ReAct: Synergizing Reasoning and Acting in Language Models (2022), arXiv 2210.03629 (not re-read in this edition)',
    'Model Context Protocol specification. modelcontextprotocol.io (not re-read in this edition; check the July 2026 changes)',
    'arXiv 2611.09088, When Routine Operations Break Architectural Pattern Relationships in LLM Agent Harnesses (read 2026-11-27)'
  ]
},
{
  n: 3, title: 'Levels of autonomy and the human in the loop',
  lead: 'Autonomy is a dial, not a switch. You will learn to set it per action, place approval where it matters and design a handover a tired person can use.',
  slides: [
    ['Autonomy is a dial', 'Describe levels of autonomy for a system component.',
      'Between “suggest only” and “acts alone” there are useful middle levels, and different actions in one system can sit at different levels.',
      'AGENTA learning goal 1-5 asks learners to place practical approaches on an autonomy spectrum. A working scale: 0 suggests, 1 acts after approval for each action, 2 acts within limits and reports, 3 acts alone and is audited afterwards. This scale is Intellica’s teaching aid, not a standard.',
      'Assign a level to each tool, not to the whole agent.',
      'Why might “read order” sit at level 3 while “issue refund” stays at level 1?'],
    ['Criticality sets the level', 'Choose oversight by uncertainty and cost of change.',
      'The more uncertain an action’s outcome and the more costly it is to reverse, the more human oversight it needs.',
      'A 2026 focus group of 22 architecture practitioners and researchers (van Heesch, Zimmermann and Kohls, arXiv 2609.30334) reached strong consensus that decisions, accountability and guardrail authoring stay human, and named criticality, meaning uncertainty combined with cost of change, as the shared criterion for oversight. It was one 90-minute session from one conference community, so treat it as expert opinion.',
      'Rate each action low, medium or high criticality and set the autonomy level from it.',
      'What two things make an action high criticality?'],
    ['Design the approval', 'Make approval informed, specific and hard to fake.',
      'An approval that shows the person what will actually happen, and binds to that exact action, protects; a generic “OK?” does not.',
      'Good approvals show the final arguments (who gets how much), expire, and cannot be reused for a different action. People also approve too much when asked too often, so ask only where it matters and batch low-risk items. The Cybersecurity course covers approval time-of-check problems in depth.',
      'Write the approval screen: what is shown, who may approve, when it expires.',
      'Why is “Approve this action?” a poor approval prompt?'],
    ['Design the handover', 'Design how the agent hands work to a person.',
      'When the agent stops, a person must be able to continue without starting over.',
      'A handover should carry the goal, what was tried, what was found, what is uncertain and what the agent recommends. The same research found practitioners rejected agent output nobody had reviewed, so the handover also tells the reviewer exactly what to check (A-SAW, arXiv 2610.13647: 11 of 13 practitioners; one organisation, small sample).',
      'Define the stop conditions and the handover note’s fields.',
      'List three situations in which your agent must stop and hand over.']
  ],
  guide: [
    'Do not give the agent one autonomy level. Walk through its tools and set a level for each, using criticality as the guide: how uncertain is the outcome, and how costly is it to undo? Reading an order is low on both. Refunding money is high on cost of change. The result is usually a small table, and that table is one of the most useful pages in your design.',
    'Then design the two human moments: the approval and the handover. An approval shows the final arguments and expires. A handover gives the next person the goal, the steps tried, the findings and the open doubts. If a person cannot continue in two minutes from the handover note, redesign it.'
  ],
  case: 'Illustrative case. For the Doubles-to-Go assistant the team rates get_order low criticality (level 3), draft_reply low (level 2, the vendor sees every draft), issue_refund high (level 1: a vendor must approve each refund) and notify_customer medium (level 1 in release one). The approval screen shows order id, customer first name, refund amount in TT$ and the reason, expires after ten minutes and applies only to that order and amount. The handover note has five fields: the complaint, what the order record shows, what the payment record shows, the suggested action and what the agent could not check.',
  lab: {
    title: 'Set permissions, budgets and approval points',
    intro: 'Take the tool table from lesson 2 and decide how much autonomy each tool gets, who approves and what the agent may spend.',
    tasks: [
      'Rate each tool low, medium or high criticality with a one-line reason, and give it an autonomy level from 0 to 3.',
      'Design the approval for every tool at level 1: what the approver sees, who may approve and when it expires.',
      'Set a budget for one run: maximum steps, maximum tool calls, maximum cost and maximum time, and say what happens at the limit.',
      'Define the handover note and list at least three stop conditions.'
    ],
    evidence: 'The autonomy table, one approval design, the run budget and the handover note.',
    model: '| Tool | Criticality | Level | Reason |\n|---|---|---|---|\n| get_order | Low | 3 | Read only, no effect |\n| draft_reply | Low | 2 | Vendor reads every draft |\n| issue_refund | High | 1 | Money, hard to undo |\n| notify_customer | Medium | 1 | External, cannot be recalled |\n\n**Approval for issue_refund.** Shows order id, first name, TT$ amount, reason. Only the vendor owner approves. Expires in 10 minutes. Valid for that order and amount only.\n\n**Run budget.** 12 steps, 20 tool calls, TT$0.60 of model cost, 90 seconds. At any limit the run stops and hands over.\n\n**Handover note.** Complaint; order facts; payment facts; suggested action; what could not be checked. **Stop when:** the amount is over TT$100, the order is more than 7 days old, or the customer mentions legal action.'
  },
  rubric: [
    ['Criticality and levels', 'No levels', 'One level for the whole agent', 'A level per tool with a criticality reason'],
    ['Approval', 'No approval design', 'Approval without arguments or expiry', 'Shows final arguments, names the approver and expires'],
    ['Budget', 'No budget', 'Some limits, no action at the limit', 'Steps, calls, cost and time limits and a defined stop'],
    ['Handover', 'None', 'A note without stop conditions', 'Note fields and at least three stop conditions']
  ],
  quiz: [
    ['According to the focus group report, what should decide how much human oversight an action needs?', ['The autonomy level the model\'s vendor assigns in its product documentation.', 'How often the same action has succeeded without incident in the past month.', 'How many users the action touches, whatever one error would cost.', 'Criticality: how uncertain the outcome is, combined with what a wrong outcome costs.'], 3, 'Participants used criticality as their shared criterion. A vendor label, a past success rate or reach alone ignore the cost of being wrong. This is expert opinion from one session, not measured evidence.'],
    ['Which approval design best resists mistakes and misuse?', ['One approve button naming the action, remembered for the rest of the session.', 'A screen showing the exact amount and target, bound to that one action and expiring soon.', 'A request sent to two managers, where a reply of ok from either one approves it.', 'A summary of the agent\'s intent, written by the agent and confirmed with one click.'], 1, 'Approvals should be specific, bound to one action and short-lived. A remembered approval, a loose reply and an agent-written summary each let a person approve something they did not examine.'],
    ['An agent stops partway through a task and hands over to a person. What should the handover note let that person do?', ['Decide whether the agent should keep its current level of autonomy next time.', 'Audit every tool call the agent made before touching anything else.', 'Restart the task from the beginning with the same inputs to compare outputs.', 'Continue from where the agent stopped without redoing its work or guessing its reasons.'], 3, 'A good note carries the goal, steps tried, findings, doubts and a recommendation, so work continues. Autonomy reviews, full audits and restarts are separate jobs that waste the work already done.']
  ],
  sources: [
    'van Heesch, Zimmermann, Kohls, What Will Remain Human in Software Architecture? A Focus Group Report, arXiv 2609.30334 (read 2026-11-27; experience report, one session)',
    'arXiv 2610.13647, A-SAW: The Agentic Software Architecture Workflow (read 2026-11-27; one organisation)',
    'iSAQB AGENTA curriculum 2026.1-rev5, learning goals 1-5 and 2-6 (read 2026-11-27)'
  ]
},
{
  n: 4, title: 'Context and memory as architecture',
  lead: 'What an agent knows when it acts decides what it does. You will treat context and memory as designed components with owners, limits and a way to correct them.',
  slides: [
    ['Context is the input', 'Explain how context shapes an agent’s output.',
      'A model can only use what is in its context at that moment, so deciding what goes in is an architectural decision.',
      'AGENTA learning goal 1-3 covers how prompt and context engineering affect output quality, and goal 3-1 states that the information available to an agent determines output quality and improves the odds without guaranteeing a result. Context has a size limit and a cost, and more is not always better.',
      'List what each step needs to know and include only that.',
      'Why can adding more documents to the context make answers worse?'],
    ['Kinds of memory', 'Separate working, session and long-term memory.',
      'Working memory lives in the current context, session memory lasts for one task or conversation, and long-term memory persists across tasks.',
      'Each kind has a different owner, lifetime and risk. Long-term memory can carry mistakes and untrusted text forward to later runs, which makes it a security and quality concern as well as a feature. The Cybersecurity course teaches poisoned memory as an attack.',
      'For each piece of information, choose where it lives, who may write it and how long it stays.',
      'Which of the three kinds is most dangerous to fill with unchecked text, and why?'],
    ['Trust labels', 'Keep track of where information came from.',
      'Information from a customer, a web page or a file is data, not instruction, and your design should keep it labelled that way.',
      'The 2026 harness study found that reapplying a plugin discarded provenance labels held in memory, so restrictions based on untrusted sources were lost. Design provenance so it survives restarts, compaction and reloads, and test that it does.',
      'Attach a source and a trust label to each item and store them with the item, not in a transient object.',
      'What could go wrong if a trust label is kept only in memory of one process?'],
    ['Forget on purpose', 'Define how memory is corrected, expired and deleted.',
      'Memory without a way to correct or delete it will eventually be wrong, stale or illegal to keep.',
      'Decide the retention period, who can inspect and edit memory, how a wrong entry is removed and what is deleted when a customer asks for their data to be erased. Check the rules that apply to you with your legal adviser; this course does not give legal advice.',
      'Write a retention rule and a correction path for every long-term store.',
      'Who in your design can remove a wrong fact from long-term memory, and how fast?']
  ],
  guide: [
    'Make a one-page context plan. For each step the agent takes, list what it must be told, where that comes from and how big it is. Cut everything that does not change the decision. Short, labelled context is cheaper, faster and usually more accurate than a long dump.',
    'Then plan memory the way you plan a database: who writes it, who reads it, how long it lives and how it is corrected. The important extra is provenance. Store the source and trust level with every item and test that the labels survive a restart. A fact with no source is a rumour.'
  ],
  case: 'Illustrative case. The Doubles-to-Go assistant needs the order, the payment status and the vendor’s refund policy, about 900 tokens in all. The team first loads three months of the customer’s history, which doubles cost and makes replies drift. They cut to the one order and the policy. They decide that nothing from a customer message enters long-term memory; vendor-approved policy edits do, with the editor’s name and date. Customer text is always labelled untrusted and stored with that label in the database. A test restarts the service mid-run and checks the label is still there.',
  lab: {
    title: 'Design the memory and context',
    intro: 'Plan what your agent knows at each step, what it remembers and how memory is corrected.',
    tasks: [
      'For each step of your agent, list what it must know, where that comes from and how large it is.',
      'Choose working, session or long-term storage for each piece of information, with an owner and a retention period.',
      'Define trust labels for each source and where the label is stored so it survives a restart.',
      'Write the correction and deletion path for long-term memory, including who may use it and how fast.'
    ],
    evidence: 'A context plan table, a memory table with owners and retention, the trust labels and the correction path.',
    model: '| Step | Needs | Source | Size |\n|---|---|---|---|\n| Understand complaint | Customer message | Customer (untrusted) | 200 tokens |\n| Check facts | Order, payment | Database (trusted) | 400 tokens |\n| Suggest action | Refund policy | Vendor-approved doc (trusted) | 300 tokens |\n\n**Memory.** Working: current run only. Session: none. Long-term: refund policy, written by the vendor owner, kept until replaced. Customer text is never stored in long-term memory.\n\n**Trust labels.** untrusted:customer, trusted:database, trusted:vendor-policy, stored in the database column source_label.\n\n**Correction.** The vendor owner edits or deletes a policy entry in the admin page; effect within one minute. Erasure requests delete customer records within the period the owner’s legal adviser sets.'
  },
  rubric: [
    ['Context plan', 'Everything included', 'Lists inputs without sources or sizes', 'Each step lists need, source and size, with extras cut'],
    ['Memory design', 'No distinction', 'Kinds named, no owner', 'Kind, owner and retention per item'],
    ['Provenance', 'None', 'Labels named, location unclear', 'Labels stored with the data and tested across restart'],
    ['Correction', 'None', 'Says memory can be edited', 'Named role, path and speed for correction and deletion']
  ],
  quiz: [
    ['A team puts all project documents into every prompt. Which statement about context is correct?', ['More context improves answers steadily, so the only limit is the size of the model\'s window.', 'Context matters only at the start of a run; later steps work from the model\'s memory.', 'Good context improves the odds of a good answer, but never guarantees it and always costs something.', 'Once information is in the window, the model applies all of it equally in every step.'], 2, 'AGENTA learning goal 3-1: available information shapes output and raises the probability of a good result, not the certainty. Every token also costs money and attention, and models do not weigh all context equally.'],
    ['A document is marked untrusted, from the web. Where should that label be kept so it is not lost?', ['In a variable of the running process, which the harness re-reads on every step.', 'Stored with the data itself, so it survives restarts, reloads and reapplied plugins.', 'In the prompt, as an instruction to treat the next block of text with care.', 'In the agent\'s own summary of the document, written when it first read the text.'], 1, 'The 2026 harness study found labels held in plugin instances were lost when the plugin was reapplied. A prompt or a summary is text the model may drop, and a process variable disappears on restart.'],
    ['What must a long-term memory design include?', ['A way to correct and delete entries, with a named role responsible for doing it.', 'A retention period of unlimited length, so no useful fact is ever forgotten.', 'Summaries written by the model itself, trusted over the original source text.', 'A rule that entries are added automatically and only the model may edit them.'], 0, 'Without correction and deletion, memory becomes wrong, stale or unlawful to keep. Unlimited retention, trusted self-summaries and model-only editing each make that problem worse.']
  ],
  sources: [
    'iSAQB AGENTA curriculum 2026.1-rev5, learning goals 1-3 and 3-1 (read 2026-11-27)',
    'arXiv 2611.09088, harness study on provenance and compaction (read 2026-11-27)',
    'Intellica, Cybersecurity for the Agentic Era course, lessons on memory poisoning (internal)'
  ]
}
];
