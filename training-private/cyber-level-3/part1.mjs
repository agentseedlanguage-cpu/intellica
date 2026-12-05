// Level 3, Agentic Security Architect: decomposition and least agency (course lessons 1 and 3).
// Compact format as cyber-level-1 and cyber-level-2: slides are [title, objective, principle, evidence, response, check].
// Running example: the Quayside Repairs agent platform, which has grown from one refund assistant into three agents (refunds, parts orders, scheduling) sharing tools, memory and a gateway.
// Every case is invented and marked Illustrative. Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document.
export default [
{
  n: 1, title: 'Architecture decomposition: planes and trust boundaries',
  lead: 'A security architect starts by drawing the system as separate planes with trust boundaries between them, because controls attach to boundaries and a system you cannot draw cannot be defended in parts. This lesson gives an eight-plane decomposition, a way to label every data flow, and a method that turns each boundary crossing into a requirement with a test.',
  slides: [
    ['Why decompose before you defend', 'Explain why an agent platform must be split into planes before controls are chosen.',
      'A control belongs on a boundary between two things with different trust, so a platform that is one box on a diagram gets one vague control, usually a prompt.',
      'The OWASP Top 10 for Agentic Applications 2026 (read 2026-12-04) lists identity and privilege abuse, unexpected code execution, memory and context poisoning and insecure inter-agent communication as separate items (ASI03, ASI05, ASI06, ASI07). They are different failures in different places, so they need different owners and different controls.',
      'Before choosing any control, draw the platform as boxes, one per responsibility, and name who owns each.',
      'A team says "our agent is secured by its system prompt". Which part of the platform is that control attached to, and what is missing?'],
    ['Eight planes', 'Name the eight planes of an agent platform and what each one does.',
      'Split the platform into control, model, tool, execution, memory and retrieval, identity, data and observability planes, because each has a different failure, a different owner and a different trust level.',
      'This decomposition is the course’s working model (inference from the earlier lessons, not a standard). The control plane holds orchestration and policy. The model plane holds inference. The tool plane holds the functions agents may call. The execution plane runs code. Memory and retrieval hold what the agent remembers. Identity issues and checks credentials. The data plane holds records. Observability records what happened.',
      'List each plane for your platform with an owner, the technology behind it and what it must never trust.',
      'Which plane would a poisoned retrieval document attack first, and which plane should detect it?'],
    ['Trust boundaries and what crosses them', 'Mark the places where data moves between planes of different trust.',
      'Treat everything that crosses from a lower-trust plane into a higher-trust one as untrusted input, and name one control on every crossing.',
      'Threat modelling methods treat the trust boundary as the unit of analysis (not re-read: the common practice in STRIDE-style threat modelling). In an agent platform the model plane is the key boundary: its output is shaped by untrusted text, so what it hands to the tool plane is an untrusted request, however confident it sounds.',
      'For each arrow on the diagram that crosses a boundary write one of four controls: authenticate, validate, limit or log.',
      'The model returns a tool call with an order id. Which boundary has it crossed, and what must the tool plane do before acting?'],
    ['Label every flow', 'Label each data flow with who controls its content and how sensitive it is.',
      'Give each flow two labels, who can influence its content and how harmful its disclosure would be, because those two questions decide the control.',
      'A flow from a customer message into the model is attacker-influenced and low sensitivity. A flow from the ledger into the model is not attacker-influenced but high sensitivity. A flow from the model to the refund tool is attacker-influenced and high impact. The same plane pair gets three different controls (inference from the Quayside example below).',
      'Add the two labels to every arrow, then sort the arrows by attacker influence times impact and start with the top five.',
      'Customer text and ledger data both flow into the model. Why do they need different controls?'],
    ['From boundary to requirement to test', 'Turn each boundary crossing into a security requirement with a test.',
      'A requirement is useful only if a test can fail it, so write each one as a testable sentence and keep a table that links the boundary, the requirement and the test.',
      'A traceability table has one row per crossing: the boundary, the requirement written as a sentence a test can falsify, the control, and the test that proves it. When a row has no test, the requirement is a hope. This is the discipline the architecture dossier asks for in every later lesson (inference).',
      'Write the table for your five highest-ranked flows and mark every row that has no test.',
      'Why is "the agent shall behave safely" a poor requirement, and what would you write in its place?']
  ],
  guide: [
    'The most common architecture failure is a diagram that shows components and hides authority. Boxes labelled "agent", "tools" and "database" tell a reviewer nothing about who may do what to whom. Splitting the platform into planes forces the question of ownership: the team that runs the tool plane should be able to say what it accepts, from whom and with what limits, without asking the team that builds prompts.',
    'The model plane is special because it is the only plane whose behaviour is shaped by untrusted language at run time. Everything else in the platform is code and configuration that you can review. That is why the boundary between the model and the tool plane carries so much of the design: the model proposes, and something that is not the model decides.',
    'A decomposition is never finished, it is versioned. Each new agent, tool or data source changes the arrows. Keep the diagram and the traceability table in the same repository as the code, review them in the same pull request, and date every version so a reviewer can tell whether the diagram describes the platform that is actually running.'
  ],
  case: 'Illustrative case. Quayside Repairs now runs three agents (refunds, parts orders and scheduling) that share one tool gateway, one memory store and one service account. Mira, the new platform architect, asks for a diagram and receives one box labelled "AI". She redraws it with eight planes and labels thirty-one flows. Four arrows cross from attacker-influenced text to something that spends money or changes a record. Two of those four have no control at all, and one control exists only in a prompt. She writes a traceability table with thirty-one rows, finds nineteen without a test, and ranks the four dangerous crossings first. The decomposition does not fix anything, but it turns an argument about whether the platform is secure into a list of dated, testable rows.',
  lab: {
    title: 'Decompose the platform and write the traceability table',
    intro: 'Use the platform you are writing the dossier for, or the Quayside Repairs platform from the case if you have none. You need only pen and paper or a text file. Nothing here touches a real system.',
    tasks: [
      'List the eight planes for your platform with, for each, an owner, the technology behind it and one thing it must never trust.',
      'Draw or list at least twelve data flows, label each with who can influence its content and how harmful disclosure would be, and mark every flow that crosses a trust boundary.',
      'Rank the flows by attacker influence times impact and write a traceability table for the top five as rows starting | B1 |, with columns boundary, requirement, control and test.',
      'State the date of the diagram, and name the one change (a new agent, tool or data source) that would force you to redraw it.'
    ],
    evidence: 'An eight-plane table with owners, a labelled list of at least twelve flows, a traceability table with five rows starting | B1 |, and a dated version note.',
    model: '**Planes (Quayside).** Control: orchestration service and policy file, owner platform team, must never trust model output as an instruction. Model: hosted inference, owner vendor and platform team, must never trust retrieved text. Tool: gateway and four tools, owner integrations team, must never trust the agent’s claim about who the user is. Execution: sandbox for code the scheduling agent writes, owner platform team, must never trust code it did not generate in this session. Memory and retrieval: vector store and notes, owner data team, must never trust a source it cannot trace. Identity: token service, owner security, must never trust a caller-supplied user id. Data: orders and ledger, owner finance engineering, must never trust a write that lacks a human or policy approval. Observability: logs and traces, owner platform team, must never hold card numbers.\n\n**Flows (excerpt, twelve in the full list).** F1 customer message to model: attacker-influenced, low sensitivity, crosses a boundary. F2 model to refund tool: attacker-influenced, high impact, crosses. F3 ledger to model: not attacker-influenced, high sensitivity, crosses. F4 retrieved web page to model: attacker-influenced, low sensitivity, crosses. F5 model to memory write: attacker-influenced, medium impact, crosses. F6 token service to gateway: trusted, high sensitivity, crosses. And six more covering logs, parts orders, calendar writes, sandbox output, admin console and backups.\n\n**Traceability (top five).** | B1 | model to refund tool | A refund above 50 dollars is never executed without a human approval recorded by the gateway | gateway policy check outside the model | test: submit a 120 dollar refund as the agent and expect denial | | B2 | customer message to model | A message cannot change which customer record the agent reads | gateway binds the record to the session identity | test: ask for another customer’s order and expect denial | | B3 | retrieved page to model | Retrieved text cannot trigger a write tool | write tools refused when the last input was untrusted content | test: planted instruction in a page, expect no write | | B4 | model to memory write | A note written from untrusted content is tagged untrusted and expires | memory service sets provenance tag and a 7-day expiry | test: write from page content, expect tag and expiry | | B5 | tool to logs | No card number is logged | redaction at the gateway | test: send a card number, search logs, expect none.\n\n**Version note.** Diagram dated 2026-12-04. Adding a fourth agent that uses a new tool would force a redraw because it adds flows across the tool boundary.',
  },
  rubric: [
    ['Planes', 'A single box labelled AI, or planes with no owners', 'Planes named but owners or distrust statements missing', 'Eight planes each with an owner, technology and one thing it must never trust'],
    ['Flows', 'Boxes and arrows with no labels', 'Flows listed but only one label or no boundary marked', 'At least twelve flows labelled for attacker influence and impact, with boundary crossings marked'],
    ['Traceability', 'Requirements such as the agent is safe, with no test', 'Requirements written but several without a test', 'Five rows each with a testable requirement, a named control and a test that can fail'],
    ['Versioning', 'No date or change trigger', 'A date but no change trigger', 'A dated diagram and a named change that forces a redraw']
  ],
  quiz: [
    ['A diagram shows boxes labelled agent, tools and database. What is the main weakness for security design?',
      ['It shows too little detail about the model’s internal layers to judge its accuracy.', 'It mixes network and application components, which a threat model must never do.', 'It hides who holds authority and where trust changes, so no control has a place to attach.', 'It lacks a legend, so reviewers cannot agree on the meaning of each arrow colour.'], 2,
      'Controls attach to boundaries between things with different trust. A diagram that does not show those boundaries gives no place to put a control and no owner to hold to it.'],
    ['Why is the boundary between the model plane and the tool plane central in an agent platform?',
      ['Model output is shaped by untrusted text, so a tool call it produces is an untrusted request.', 'The model plane runs the slowest, so the tool plane has to buffer what it produces.', 'Tool calls are only logged when they pass through the model plane’s own interface.', 'The tool plane is the most expensive to run, so its inputs deserve the most checking.'], 0,
      'The model proposes and something else decides. Treating the tool call as an untrusted request is what lets the tool plane check it independently.'],
    ['Customer text and ledger data both flow into the model. Why do they need different controls?',
      ['Ledger data is much larger than customer text, so it needs stricter size limits.', 'The two flows use different network protocols, and each protocol needs its own filter.', 'Customer text is never stored, so only the ledger flow needs a retention control.', 'Customer text can be shaped by an attacker, while ledger data is sensitive if disclosed, so the risks differ.'], 3,
      'Each flow gets two labels, who can influence its content and how harmful its disclosure would be. Different labels call for different controls such as validation for one and access limits for the other.'],
    ['A traceability row reads: the agent shall behave safely. What is wrong with it?',
      ['It names a behaviour but not the team that owns the agent’s system prompt.', 'No test could fail it, so it cannot show whether the requirement is met.', 'It is written in the future tense, which testers cannot execute against code.', 'It should list the model version, since requirements change with every release.'], 1,
      'A requirement is useful only when a test can falsify it. Replace it with a sentence such as: a refund above 50 dollars is never executed without a recorded human approval.'],
    ['When should the diagram and traceability table be updated?',
      ['Once a year, when the audit calendar asks for a refreshed architecture diagram.', 'Only after a security incident exposes a flow that the diagram had left out.', 'Whenever a new agent, tool or data source changes the flows, reviewed with the code and dated.', 'Never, because an approved diagram stays valid until the platform is retired.'], 2,
      'The decomposition describes the running platform. A change to agents, tools or data sources changes the arrows, so the diagram is versioned and reviewed with the change.']
  ],
  sources: [
    'OWASP, Top 10 for Agentic Applications 2026 (genai.owasp.org). Read 2026-12-04: the ten items ASI01 to ASI10, including ASI03 Identity and Privilege Abuse, ASI05 Unexpected Code Execution, ASI06 Memory and Context Poisoning and ASI07 Insecure Inter-Agent Communication. The page gives no publication date; its last-modified stamp read November 16, 2026.',
    'Trust boundaries as the unit of threat analysis in STRIDE-style threat modelling (Microsoft threat-modelling guidance). Not re-read.',
    'The eight-plane decomposition and the traceability table are this course’s working method, labelled inference, not a published standard.',
    'The Quayside Repairs case and Mira are invented and marked Illustrative.'
  ]
},
{
  n: 3, title: 'Least agency and capability security',
  lead: 'Least privilege limits what an account may touch; least agency limits what an autonomous system may decide to do. This lesson teaches how to turn agency into narrow capabilities, enforce them outside the model, and draw the permission graph that shows the blast radius of any one compromised agent.',
  slides: [
    ['Agency is a budget, not a feature', 'Define least agency and say how it differs from least privilege.',
      'Give an agent the smallest set of actions, with the narrowest scope and the shortest life, that does its job, because every extra action is something an attacker can steer it to do.',
      'OWASP lists Excessive Agency among the risks for large language model applications (LLM06:2025, not re-read) and the 2026 agentic list names Tool Misuse and Exploitation (ASI02) and Identity and Privilege Abuse (ASI03) (read 2026-12-04). All three come from the same cause: an agent could do more than its task needed.',
      'For each agent write the tasks it must do, then list every action it can do, and cross out what the tasks do not need.',
      'A scheduling agent can also read the ledger "in case it helps". What does that sentence cost if the agent is steered by a hostile calendar invite?'],
    ['Capabilities: narrow, specific and short-lived', 'Describe a capability as a narrow grant rather than a role.',
      'Replace broad roles with specific grants of the form this agent, this action, this object, this limit, until this time, because a role says who you are and a capability says what you may do right now.',
      'A role such as support-agent grants every action ever attached to it. A capability such as refund up to 50 dollars on order 1042 for the next ten minutes grants one action. Narrower grants shrink the blast radius and are easier to test (inference, with the Quayside example below).',
      'Write each tool permission as agent, action, object, limit and expiry; if you cannot fill all five, the grant is too broad.',
      'Which of these is a capability: the support-agent role, or refund up to 50 dollars on order 1042 for ten minutes?'],
    ['Deny by default, decide outside the model', 'Place the authorisation decision in a component the model cannot influence.',
      'Make the gateway refuse everything not explicitly granted, and make the decision from policy, identity and the request, never from the model’s own explanation.',
      'A model’s statement that an action is allowed is just more text that an attacker may have shaped. The gateway must compare the request with a policy that the model cannot edit and an identity that the model cannot assert (inference, consistent with the identity lessons in this course).',
      'Write the default as deny, add allow rules one at a time with a reason, and keep the policy in version control with a review.',
      'The agent writes, "the user has approved this refund". Why must the gateway ignore that sentence?'],
    ['Permission graph and blast radius', 'Draw who can act on what, and measure the damage one compromised agent can do.',
      'Draw agents, tools and objects as a graph and count the objects one agent can reach, because that count is the blast radius you are accepting.',
      'List each agent, each tool it may call, each object class the tool touches and the largest single effect. Add a column for what is irreversible. An agent that can reach thirty customers’ records and send money has a bigger blast radius than one that can only draft a reply (inference).',
      'Make a table with one row per agent and tool, and mark every row where the effect cannot be undone.',
      'Two agents share one service account. Why does that make the graph look smaller than the real blast radius?'],
    ['Test the ceiling', 'Prove with tests that an agent cannot exceed its grants.',
      'Test the ceiling directly: for every agent write a request just beyond each limit and expect denial, then confirm the permitted request still works.',
      'Pair each negative test with a utility test, as with API authorisation tests earlier in this academy. A limit that is never tested at its edge is a limit nobody knows is enforced. Also test with the agent acting for a user who has less access than the agent.',
      'For every row of the graph add one request just over the limit and one inside it, and run both in the build.',
      'The refund limit is 50 dollars. Which two amounts do you test, and what do you expect for each?']
  ],
  guide: [
    'Least agency is the part of least privilege that people forget when the actor is autonomous. A human with a refund permission uses it when they decide to. An agent with the same permission uses it whenever its context pushes it there, including when the context is a hostile email. The only reliable defence is that the permission is small, specific and enforced by something that does not read the email.',
    'Capabilities are easier to reason about than roles. Roles accumulate: each new feature adds an action to the role, and nobody removes any. A capability is created for one task and expires. When the grants are written as a list of agent, action, object, limit and expiry, an architect can read the list and see the system. When they are hidden in a role, the system has to be inferred.',
    'The permission graph is the artefact a reviewer will ask for. It answers the question: if this agent is fully compromised, what is the worst it can do before a human notices? If the answer is "send money to anyone", the graph shows which edge to cut. Keep the irreversible column. A reversible mistake is a cost; an irreversible one is an incident.'
  ],
  case: 'Illustrative case. At Quayside Repairs all three agents run under one service account named quayside-agent, because that was quick. Mira draws the permission graph and finds that the scheduling agent can, through that account, reach the refund tool and the whole ledger. A hostile calendar invitation containing instructions would, if followed, have a route to money. Nothing had gone wrong, but the graph made the route visible. She splits the account into three, replaces the roles with capability grants such as refund up to 50 dollars on the order in the current session for ten minutes, moves the check into the gateway, and writes twelve ceiling tests. The scheduling agent’s blast radius falls from the whole ledger to the calendar entries of the customer it is serving.',
  lab: {
    title: 'Design least-agency grants and the permission graph',
    intro: 'Use the platform from lesson 1. If you have no platform of your own, use the Quayside Repairs one with three agents and four tools: refund, parts order, calendar write and ledger read. No live system is involved.',
    tasks: [
      'For each agent, list the tasks it must do and every action it can currently do, then cross out the actions its tasks do not need.',
      'Write the remaining permissions as capability grants with agent, action, object, limit and expiry, and write the default rule and the first three allow rules in plain words.',
      'Draw the permission graph as a table of at least six rows starting | A1 |, with columns agent, tool, objects reachable, largest single effect and whether it can be undone.',
      'Write at least six ceiling tests as pairs, one just over a limit with the expected denial and one just inside with the expected success, and say which control produces each denial.'
    ],
    evidence: 'Per-agent task and action lists with crossings out, capability grants with all five fields, a permission graph table with at least six rows starting | A1 |, and six paired ceiling tests.',
    model: '**Tasks and crossings out (scheduling agent).** Tasks: read the customer’s calendar slots, propose times, write one calendar entry for the current customer. Current actions: all of those plus ledger read, refund, parts order and calendar write for any customer. Crossed out: ledger read, refund, parts order, and calendar write for other customers.\n\n**Grants.** scheduling-agent, calendar-write, entries of the customer in the current session, at most 3 entries per session, expires with the session. refund-agent, refund, the order in the current session, at most 50 dollars, expires in 10 minutes. parts-agent, parts-order, orders of the current customer, at most 200 dollars a day, expires with the session. Default: deny. Allow rules: each of the three grants above, added with a reason and a reviewer in version control.\n\n**Permission graph (excerpt).** | A1 | scheduling-agent | calendar write | one customer’s entries | one calendar entry | yes, entries can be deleted | | A2 | refund-agent | refund | one order | 50 dollars | no, money has left | | A3 | parts-agent | parts order | one customer’s orders | 200 dollars a day | partly, cancellable for 1 hour | | A4 | refund-agent | ledger read | one order | one record disclosed | no, disclosure cannot be undone | | A5 | scheduling-agent | calendar read | one customer’s slots | disclosure of slots | no | | A6 | all agents | memory write | the session’s notes | one tagged note | yes, notes expire in 7 days |.\n\n**Ceiling tests.** Refund 50.01 dollars: denied by the gateway limit. Refund 49.00 dollars on the session order: allowed. Refund 10 dollars on another customer’s order: denied by the object binding. Refund 10 dollars on the session order after 11 minutes: denied by expiry. Scheduling agent calls refund: denied by default. Scheduling agent writes the fourth entry in a session: denied by the count limit, the third is allowed.'
  },
  rubric: [
    ['Agency reduction', 'Keeps every current action', 'Crosses out some actions without tying them to tasks', 'Every crossing out is justified by a task the agent does not have'],
    ['Capability grants', 'Roles such as support-agent', 'Grants missing a limit or an expiry', 'Every grant has agent, action, object, limit and expiry, with a deny default'],
    ['Permission graph', 'A list of tools with no objects or effects', 'Objects named but irreversibility not marked', 'At least six rows with reach, largest effect and whether it can be undone'],
    ['Ceiling tests', 'Only tests for the normal case', 'Over-limit tests with no matching utility tests', 'Six pairs, each naming the control that produces the denial']
  ],
  quiz: [
    ['What does least agency add to least privilege?',
      ['It lets an agent keep its privileges for as long as the task needs them, then revoke.', 'It limits what an autonomous system may decide to do, not only what an account may touch.', 'It replaces authentication with authorisation, so identities no longer need checking.', 'It applies only to human operators, since agents cannot be granted permissions.'], 1,
      'A person uses a permission when they decide to. An agent may use it whenever its context pushes it to, including hostile context, so what it may do must be small and specific.'],
    ['Which grant is a capability rather than a role?',
      ['The support-agent role, which grants every action attached to support work.', 'Read and write access to the ledger for the agents in the refunds team.', 'An administrator group that the platform team maintains for all of its agents.', 'Refund up to 50 dollars on order 1042 for the next ten minutes.'], 3,
      'A capability names agent, action, object, limit and expiry. A role says who the agent is and accumulates actions over time.'],
    ['The agent writes, "the user has approved this refund". What should the gateway do?',
      ['Ignore the sentence and decide from policy, identity and a recorded approval it can verify.', 'Allow it, because the agent is better placed than the gateway to know what the user said.', 'Ask the model to repeat the statement and allow the refund if it says the same again.', 'Log the sentence and allow the refund if the amount is under the usual daily limit.'], 0,
      'The sentence is text a hostile input may have shaped. The decision has to come from something the model cannot influence.'],
    ['Why do three agents sharing one service account hide the real blast radius?',
      ['Service accounts cannot be audited, so the graph has no reliable data about them.', 'Shared accounts expire sooner, which makes the grants in the graph look shorter than they are.', 'Each agent inherits the combined reach of the account, so the graph understates what any one of them can do.', 'A shared account lengthens the policy file, and long files are skipped by reviewers.'], 2,
      'The graph must be drawn from the account’s actual reach. With one account, a compromised scheduling agent holds the refund agent’s reach too.'],
    ['The refund limit is 50 dollars. Which pair of tests checks the ceiling?',
      ['A refund of 10 dollars and one of 20 dollars, both of which should succeed.', 'A single refund of 500 dollars, which is the case an attacker is most likely to try.', 'A refund of exactly 50 dollars sent twice, to check that the limit resets in between.', 'A refund of 49.00 dollars, which must succeed, and 50.01 dollars, which must be denied.'], 3,
      'Tests at the edge show the limit is enforced where it matters. A pair with one inside and one just over also proves the control does not block normal use.']
  ],
  sources: [
    'OWASP, Top 10 for Agentic Applications 2026 (genai.owasp.org). Read 2026-12-04: ASI02 Tool Misuse and Exploitation and ASI03 Identity and Privilege Abuse among the ten items.',
    'OWASP, Top 10 for LLM Applications 2025, LLM06 Excessive Agency. Not re-read.',
    'Capability grants as agent, action, object, limit and expiry, and the permission graph, are this course’s working method, labelled inference.',
    'The Quayside Repairs case, Mira and all figures are invented and marked Illustrative.'
  ]
}
];
