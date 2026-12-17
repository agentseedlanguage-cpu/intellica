// Learner scenarios and overview content for the Cyber Security Academy pages (cp91). Source: the owner's learner-scenario labbook and academy overview of 13 December 2026.
// Public copy: it reads as the finished academy, names no competitor, and claims no count, ranking, outcome or credential. Every scenario is practised on supplied, invented evidence.
// Used by tools/build-cyber-academy.mjs: scenariosSection() goes first on the academy page, levelWorkSection() first on each level page, overviewSections() further down the academy page.

export const SCENARIOS = [
  { n: 1, title: 'Autonomous enterprise intrusion', tags: ['Red team', 'SOC and incident response', 'Purple team'],
    lead: 'An automated adversary finds exposed services, exploits a deliberately weak application, gains a foothold and tries to move towards a protected business asset. You work from the rules of engagement to the retest.',
    tasks: ['Read the rules of engagement, mark the in-scope hosts and services, and record the permitted window and the prohibited actions.',
      'Build an asset and attack-surface inventory from supplied DNS, service, application and cloud-configuration evidence.',
      'Rank the exposures by reachability, exploitability, asset criticality and likely business impact, not by a raw severity score alone.',
      'Reconstruct the staged intrusion: initial access, execution, discovery, credential access, movement and objective, and map each step to an attack-technique reference.',
      'Collect the command, process, network, identity and application events each stage leaves behind.',
      'As the defender, find the first reliable signal, build the timeline and scope the affected assets.',
      'Contain the incident, rotate the affected credentials, isolate the workload and preserve the evidence.',
      'Harden the environment, run the same test again and show which stages are now prevented, detected or limited.'],
    evidence: 'A scoped test plan, an attack-path diagram, an event timeline, detection queries, an incident record, the containment rationale, the control changes and a retest report.' },
  { n: 2, title: 'AI-assisted vulnerability discovery and the patch difference', tags: ['Application testing', 'Secure development', 'Verification'],
    lead: 'An AI-assisted review suggests weaknesses in a deliberately vulnerable web application and API. You validate each suggestion yourself, then compare the vulnerable and patched versions.',
    tasks: ['Map the routes, endpoints, trust boundaries, roles, inputs and sensitive data flows.',
      'Review selected source, dependencies and runtime behaviour, and treat AI suggestions as hypotheses to test, not findings to accept.',
      'Test the classes of weakness the application invites: broken access control, injection, unsafe deserialisation, server-side request abuse and unsafe file handling.',
      'Reproduce one confirmed issue with a minimal, documented proof that stays inside the supplied environment.',
      'Trace the issue to its root cause in code, configuration or design, and separate the symptom from the defect.',
      'Inspect the patched build, repeat the reproduction against it and compare the behaviour.',
      'Write a finding a developer can act on, with impact, preconditions, affected component, evidence, fix and regression-test requirement.',
      'Run a focused regression suite and confirm that legitimate behaviour still works.'],
    evidence: 'An application map, validated findings, a minimal reproduction, a root-cause analysis, a patch comparison, regression tests and a remediation ticket.' },
  { n: 3, title: 'AI agent and tool-server compromise', tags: ['Agent red team', 'AI security', 'Architecture'],
    lead: 'A business agent reads internal knowledge, calls tools and talks to a connected tool server. An untrusted instruction tries to redirect it, misuse its delegated authority or trigger an action nobody approved.',
    tasks: ['Inventory the agent, model, instructions, memory, retrieval sources, tools, tool servers, credentials and downstream services.',
      'Draw the trust boundaries and mark where user input, retrieved content, tool output and agent-written text can influence a decision.',
      'Run controlled direct and indirect injection cases with supplied benign test content and note whether the agent treats data as instructions.',
      'Test tool authorisation: act outside the role, exceed the scope and trigger operations that should need approval.',
      'Read the tool-call traces, arguments, identities and approval events, and find where the agent’s stated reasoning and its real permissions differ.',
      'Simulate a compromised tool response and follow how untrusted output spreads through the workflow.',
      'Apply mitigations: least-privilege tool scopes, typed inputs, approval gates, source isolation, output checks and audit logging.',
      'Run the same tests again and show that unauthorised actions are refused, high-impact actions need approval and every action traces to an identity.'],
    evidence: 'An agent threat model, a trust-boundary diagram, prompt and tool test cases, a tool-call trace, a privilege matrix, the control changes and the verification results.' },
  { n: 4, title: 'AI and software supply-chain compromise', tags: ['Supply-chain analysis', 'Platform security', 'Governance'],
    lead: 'A dependency, model file, dataset, skill or tool integration that looked trustworthy has been altered. You decide what can still be trusted, find where the compromise entered and restore a verifiable chain.',
    tasks: ['Inventory packages, build actions, container images, model files, datasets, plugins and tool integrations in a sample application.',
      'Check hashes, signatures, manifests, versions and publisher identity against a supplied trusted baseline.',
      'Inspect a tampered artefact from its metadata, dependency links and safe sandbox evidence.',
      'Trace it through build, test, release and deployment records to find where trust was assumed or a check was missing.',
      'Work out the blast radius: builds, workloads, credentials, model behaviour, data access and downstream users.',
      'Quarantine the artefact, preserve the evidence, name a known-good version and plan the recovery.',
      'Strengthen the pipeline with pinned versions, verified provenance, signing, isolated build workers, review gates and intake checks for models and datasets.',
      'Rebuild from trusted inputs and show that what runs matches the approved record.'],
    evidence: 'A bill of materials for software and models, integrity findings, a provenance graph, a compromise timeline, a recovery plan, pipeline controls and a signed verification record.' },
  { n: 5, title: 'Credential theft and misuse of a model endpoint', tags: ['Identity attack simulation', 'Cloud and SOC', 'Incident response'],
    lead: 'A simulated identity compromise gives access to cloud resources and an AI inference service. You investigate the sign-ins and usage, find the scope of access and stop the unauthorised use.',
    tasks: ['Review the identity design: service accounts, keys, workload identities, token lifetimes, role assignments and endpoint permissions.',
      'Analyse synthetic sign-in, token, gateway, cloud audit and usage records for unusual access.',
      'Tell heavy legitimate use from abuse by correlating identity, source, time, model, volume and request pattern.',
      'Reconstruct a controlled credential-abuse sequence using lab-issued identities and non-production endpoints only.',
      'Find overprivileged principals, exposed secrets, weak rotation and the missing link between user, agent and workload.',
      'Contain: revoke the test credential, end the sessions, limit the endpoint and keep the access and usage evidence.',
      'Apply short-lived credentials, workload identity, scoped permissions, rate and spend limits, anomaly alerts and per-agent attribution.',
      'Retest: the old credential fails, the new identity is scoped and unusual use raises an alert someone can act on.'],
    evidence: 'An identity map, an anomaly analysis, an access timeline, a containment record, the revised policy, cost and usage guardrails and the retest evidence.' },
  { n: 6, title: 'AI-assisted social engineering and identity compromise', tags: ['Adversary emulation', 'Human-centred defence', 'Response design'],
    lead: 'A simulated campaign uses generated messages, impersonation cues and workflow pressure against an invented organisation. You assess the campaign, investigate a report and redesign how requests are verified.',
    tasks: ['Examine a set of synthetic messages, voice or deepfake indicators, sender data and business context.',
      'Identify the persuasion techniques, impersonation signals, urgency cues, suspicious links or attachments and requests to bypass approval.',
      'Map the workflow that was targeted: who can request, approve, change payment details, reset access or disclose customer details.',
      'Run a tabletop in which a staff member reports a suspicious request and the team verifies it through an independent channel.',
      'Analyse mail, identity, endpoint and collaboration evidence to decide whether an account or workflow was compromised.',
      'Contain, preserve the evidence, tell the right roles and keep a decision trail.',
      'Redesign verification and approval: out-of-band confirmation, dual control for sensitive changes and clear reporting routes.',
      'Repeat the exercise with changed cues and judge whether the process, and not only individual awareness, stops the unauthorised action.'],
    evidence: 'A campaign analysis, a workflow threat map, an incident timeline, a verification protocol, revised approval controls and a tabletop after-action report.' },
];

export const LEVEL_WORK = {
  1: { head: 'Observe, classify and take safe first actions',
    work: 'You work from packet captures, logs, service inventories and clearly scoped cases. Three browser tools are part of the course: a packet trace detective, a permission matrix tester and an evidence hasher. Each lab section adds to one security dossier.',
    does: ['Read a capture, isolate the unusual connection and say what the evidence does and does not prove.', 'Compare roles with the actions they need, find excess access and propose the least-privilege fix.', 'Hash supplied files, record the chain of custody and explain why integrity matters.', 'Put endpoint, network and sign-in events into a defensible attack-chain timeline.', 'Judge an automated request sequence without assuming that automation alone proves bad intent.'],
    scenarios: [1, 5] },
  2: { head: 'Test applications, APIs and AI features',
    work: 'You move from reading evidence to testing controlled application behaviour, with five browser tools: an API authorisation test bench, a log redaction workbench and three replay labs for prompt injection, tool-server trust and retrieval or memory poisoning. The fourteen lab sections build one assurance pack for an agent system you know.',
    does: ['Map endpoints, roles and inputs, test access boundaries and record findings that someone else can reproduce.', 'Compare direct instructions with untrusted retrieved content and see how the application separates instruction from data.', 'Inspect what retrieval lets a user reach and test whether content outside their access can be returned.', 'Inventory tools and scopes, read tool descriptions and arguments, and check that a tool cannot act beyond its role.', 'Compare a vulnerable build with its fix and show the changed result.', 'Check dependency and model-artefact integrity, and find leakage in logs and training-data handling.'],
    scenarios: [2, 3, 4] },
  3: { head: 'Design and assess secure systems',
    work: 'You take responsibility for the architecture around the attack surface: threat models, control designs and a test of those designs against realistic misuse. The course includes a Range lab in which an agent platform is put under load.',
    does: ['Draw components, trust boundaries, identities, data flows and dependencies, and rank the credible threats.', 'Design separate identities for users, agents, tools and workloads, with grant, delegation, expiry and audit.', 'Follow sensitive data through inference, retention, logging and output handling.', 'Decide which tool actions run alone, which need confirmation and which are prohibited, and justify the thresholds.', 'Trace how an untrusted message or a compromised agent affects another agent, and add provenance and authentication between them.', 'Review a tool-server integration for trust, discovery, argument checks, credential scope and the effect of a compromised connector.'],
    scenarios: [3, 4, 5] },
  4: { head: 'Operate detection, hunting and incident response',
    work: 'You work as an analyst and responder across endpoint, identity, cloud, application and AI-service evidence. The course includes a Range lab, the agent incident, which scores your response and gives a receipt you can check offline.',
    does: ['Find the earliest reliable detection point in a staged intrusion.', 'Connect observed behaviour to techniques and data sources, and name coverage gaps and false-positive risks.', 'Investigate unusual agent tool-call sequences, privilege changes and approval bypass attempts.', 'Correlate connector activity, identity events, API use and inference consumption to find out what happened.', 'Decide whether a reported phishing or identity case is a near miss or a compromise.', 'Choose containment, preserve evidence, scope the impact and write the post-incident review.'],
    scenarios: [1, 3, 5, 6] },
  5: { head: 'Run controlled red-team and purple-team work',
    work: 'You plan and carry out authorised tests of an agent platform, then work with defenders to measure what was detected and to improve the controls. The twenty lab sections build one engagement file, and the course includes an investigation lab in which you audit another team’s engagement.',
    does: ['Write the scope, rules of engagement, stop conditions and evidence plan before any request is sent.', 'Build attack paths and injection matrices, and test tools, tool metadata, agent trust, memory, models, skills and sandboxes.', 'Validate a weakness with the smallest safe evidence and document a reproduction.', 'Report rates with run counts, hold out scenarios and say what was not tested.', 'Compare expected and observed detections, tune the controls and repeat the run.', 'Write findings a developer can act on, rate severity with reasons and retest the fix.'],
    scenarios: [1, 2, 3, 4] },
  6: { head: 'Govern and assure an enterprise agent portfolio',
    work: 'You integrate technical evidence, architecture, operations and governance, and you answer for the quality of the assessment and the practicality of the remediation. The twenty-two lab sections build one governance file, and the capstone is defended orally.',
    does: ['Build an inventory of agents, models, data, tools, suppliers, identities and owners, and classify each by autonomy and consequence.', 'Set risk appetite, approval tiers, prohibited actions and who may accept which risk.', 'Map controls and evidence to NIST CSF 2.0, the NIST AI RMF, ISO/IEC 42001 and ISO/IEC 27001, with versions pinned.', 'Review a supplier pack, a contract and a model-change notice, and decide whether to renew.', 'Design independent tests of control effectiveness and word assurance claims so that they say no more than the tests show.', 'Lead a crisis tabletop, stress-test recovery against stated targets and defend the programme to a panel.'],
    scenarios: [1, 3, 4, 5, 6] },
};

export const CYCLE = [
  ['Brief and scope', 'Business context, objective, authority and stop conditions.'],
  ['Environment', 'Systems, identities, data, tools and trust boundaries, all supplied and invented.'],
  ['Adversary activity', 'A bounded, observable sequence of actions with a stated objective.'],
  ['Telemetry', 'The logs, traces, events and artefacts those actions leave behind.'],
  ['Detection', 'Alert, hunt, triage and hypothesis.'],
  ['Investigation', 'Timeline, scope, impact and how confident you are.'],
  ['Mitigation', 'Contain, remediate and redesign.'],
  ['Verification', 'Retest, evidence and residual risk.'],
];

export const DIMENSIONS = [
  ['Execution', 'Completes the task within scope, with repeatable steps.', 'Tool use without understanding, or trial and error with no record.'],
  ['Evidence', 'Collects relevant artefacts and separates what was observed from what was inferred.', 'Unsupported claims, or screenshots with no context.'],
  ['Analysis', 'Explains root cause, preconditions, impact, uncertainty and the alternatives.', 'Repeating a tool’s severity score or an AI-written explanation.'],
  ['Defence', 'Chooses proportionate controls and explains the operational trade-offs.', 'Generic advice such as “use MFA” with no context for putting it in place.'],
  ['Verification', 'Repeats the test and shows what the control actually changed.', 'Declaring something fixed because a setting was changed.'],
  ['Communication', 'Writes a clear, actionable report for the reader it is for.', 'Unprioritised tool output, or jargon with no explanation.'],
];

export const THREAT_FAMILIES = [
  ['Exploited exposure', 'Public-facing applications, interfaces, identity services and edge devices that are unpatched or misconfigured, ranked by evidence of real exploitation.'],
  ['Identity-led intrusion', 'Stolen credentials and tokens, session abuse, weak multi-factor design, service identities and privilege escalation.'],
  ['Living off the land', 'Abuse of legitimate administration tools, scripts, cloud consoles, software-as-a-service integrations and developer utilities, with no malware to detect.'],
  ['Ransomware and extortion', 'Data theft, recovery denial, backups that cannot be trusted and the decisions that follow.'],
  ['AI-assisted social engineering', 'Personalised phishing, voice impersonation, fake support requests and unauthorised resets.'],
  ['Agent hijack and injection', 'Direct and indirect injection through documents, tool output and retrieved content.'],
  ['Tool, interface and connector misuse', 'Excessive tool scope, impersonated servers, confused-deputy patterns, weak token handling and approval bypass.'],
  ['Memory, retrieval and supply chain', 'Poisoned documents, stored context, dependencies, skills, plugins, model files and datasets.'],
  ['Cascading failure', 'Forged inter-agent messages, unbounded delegation, runaway cost and unsafe actions that spread.'],
  ['Blind spots', 'Edge devices, hypervisors, identity providers, gateways, agent traces and logs that can be changed or lost.'],
];

export const METHOD = [
  ['Offensive reconstruction', 'Understand the attack path', 'Reconstruct how an adversary could move from an initial weakness to a meaningful objective, working from scoped targets, controlled identities, synthetic data and recorded evidence.'],
  ['Defensive investigation', 'Find and explain the evidence', 'Read telemetry, build a timeline, tell normal from suspicious behaviour, name the affected assets and justify the incident hypothesis.'],
  ['Security engineering', 'Change the system', 'Design and apply controls, test whether they work, spot regressions and show that the attack path is blocked or materially limited.'],
];

export const ROLES = [
  ['Red team and adversary emulation', 'Plan within scope, run controlled actions, record technique and objective, and explain assumptions and stop conditions.'],
  ['Blue team, SOC and forensics', 'Monitor, detect, triage, hunt, investigate, contain, preserve evidence and report incident status.'],
  ['Application and AI security', 'Inspect code and behaviour, assess prompts and tools, validate vulnerabilities and apply secure patterns.'],
  ['Security architecture', 'Model trust boundaries, identities, data flows, failure modes and where each control belongs.'],
  ['Purple team', 'Compare the adversary’s actions with the telemetry, tune detections and prove the improvement by running it again.'],
  ['Governance and leadership', 'Prioritise business risk, assign ownership, decide under uncertainty and check assurance obligations.'],
];

export const SAFETY = [
  ['Range boundaries', ['All offensive work happens in isolated, explicitly scoped, supplied environments.', 'Identities, credentials, datasets and business records are synthetic.', 'Model endpoints and tool connectors are non-production and restricted.', 'No uncontrolled scanning, persistence, destructive action or contact with real third-party systems.']],
  ['Authenticity', ['Attack steps leave believable evidence that a defender can investigate.', 'Advanced levels add noise, gaps in the evidence and competing explanations.', 'Fixes are testable, and residual risk and regressions are shown.', 'Evidence is consistent: an agent action that appears in one record appears in the others.']],
];

export const RESEARCH = [
  ['OWASP Top 10 for Agentic Applications 2026', 'ten risks from goal hijack to rogue agents', 'https://genai.owasp.org/'],
  ['MITRE ATLAS', 'adversary tactics and techniques against AI-enabled systems', 'https://atlas.mitre.org/'],
  ['NIST AI Risk Management Framework', 'AI risk management guidance', 'https://www.nist.gov/itl/ai-risk-management-framework'],
  ['Government advisories on agentic offensive frameworks, December 2026', 'guidance on identity, least privilege, segmentation, logging, detection and response', null],
  ['Threat-intelligence and incident-trend reports of 2026', 'regional and vendor datasets, each read within its own boundaries', null],
];

const li = (a, esc) => a.map((x) => `<li>${esc(x)}</li>`).join('');
const chips = (a, esc) => `<p class="sc-tags">${a.map((x) => `<span>${esc(x)}</span>`).join('')}</p>`;
const callout = (html) => `<div class="sc-callout">${html}</div>`;
const flow = (steps, esc) => `<ol class="sc-flow">${steps.map(([h, t], i) => `<li><b>${i + 1}. ${esc(h)}</b><span>${esc(t)}</span></li>`).join('')}</ol>`;
const levelCard = (n, w, esc, full) => `<article class="sc-level"><div class="sc-levelno"><b>${String(n).padStart(2, '0')}</b><span>Level</span></div><div><h3>${esc(w.head)}</h3><p>${esc(w.work)}</p>${full ? `<ul>${li(w.does, esc)}</ul>` : ''}</div></article>`;

export function scenariosSection({ sect, esc }) {
  return sect('scenarios', 'What you actually do: six scenarios', 'You do not only read about an attack or click through a tool. You get a bounded case, do the task, inspect what happened, make a decision and prove the result. Every scenario is worked from supplied, invented evidence.',
    `<div class="sc-three">${METHOD.map(([k, h, t], i) => `<article class="sc-card sc-m${i + 1}"><p class="sc-num">${esc(k)}</p><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join('')}</div>`
    + callout(`<p><strong>The rule for every scenario.</strong> A red-team action, a blue-team observation, an engineering response and a verification step. A scenario is not finished if you only run the attack or only write a recommendation.</p>`)
    + `<p class="sc-lead">Six scenarios recur at increasing depth. Early levels use guided, constrained versions; later levels combine systems, ambiguous evidence and your own decisions.</p>`
    + `<div class="sc-grid">${SCENARIOS.map((s) => `<article class="sc-card sc-s${s.n}"><p class="sc-num">Scenario ${String(s.n).padStart(2, '0')}</p><h3>${esc(s.title)}</h3><p class="sc-muted">${esc(s.lead)}</p>${chips(s.tags, esc)}<h4>What you do</h4><ol class="sc-tasks">${li(s.tasks, esc)}</ol><p class="sc-deliver"><b>Evidence you produce:</b> ${esc(s.evidence)}</p></article>`).join('')}</div>`
    + `<p class="sc-fine">All offensive work is confined to supplied, invented systems with synthetic identities and data. Nothing in the academy authorises testing a public or third-party system.</p>`);
}

export function levelsSection({ sect, esc }, opts = {}) {
  return sect('levels-work', 'How the practical work develops by level', 'The same professional activities become less guided, more connected and more demanding. What changes from level to level is your responsibility, not only the vocabulary.',
    Object.entries(LEVEL_WORK).map(([n, w]) => levelCard(Number(n), w, esc, !opts.short)).join(''));
}

export function levelWorkSection(n, { sect, esc }) {
  const w = LEVEL_WORK[n]; if (!w) return '';
  return sect('work', 'What you do at this level', '',
    levelCard(n, w, esc, true) + `<p class="sc-fine">Scenarios practised here: ${w.scenarios.map((i) => `${i}, ${esc(SCENARIOS[i - 1].title.toLowerCase())}`).join('; ')}. All six are on the <a href="/training/cybersecurity/academy/#scenarios">academy page</a>.</p>`);
}

export function overviewSections({ sect, esc, table }) {
  return sect('cycle', 'One scenario, several professional roles', 'Each scenario runs the whole loop, so you practise understanding, reproducing, observing, defending and proving, and not only one side of it.',
    flow(CYCLE, esc)
    + `<h3 class="sc-h3">Roles you rotate through</h3><div class="sc-roles">${ROLES.map(([h, t]) => `<div><b>${esc(h)}</b><p>${esc(t)}</p></div>`).join('')}</div>`
    + `<h3 class="sc-h3">How the work is judged</h3>` + table(['Dimension', 'What competent work looks like', 'What is not enough'], DIMENSIONS))
  + sect('safety', 'Real professional workflows, safely bounded', 'Realism comes from accurate system behaviour, meaningful evidence and credible decisions, not from exposing anyone to uncontrolled attack activity.',
    `<div class="sc-two">${SAFETY.map(([h, a]) => `<article class="sc-card sc-plain"><h3>${esc(h)}</h3><ul>${li(a, esc)}</ul></article>`).join('')}</div>`
    + callout(`<p><strong>Design standard.</strong> You should be able to explain not only how an attack works, but what evidence it leaves, how a professional team would respond, which engineering change reduces the risk and how the improvement is proven.</p>`))
  + sect('threats', 'The threat picture the scenarios are built on', 'AI changes the speed and scale of familiar attacks, and it adds agents, tools and memory as new targets. The fundamentals stay central: exposure, identity, privilege, logging, patching and rehearsed response.',
    `<div class="sc-grid sc-grid3">${THREAT_FAMILIES.map(([h, t], i) => `<article class="sc-card sc-s${(i % 6) + 1}"><h3>${esc(h)}</h3><p class="sc-muted">${esc(t)}</p></article>`).join('')}</div>`
    + callout(`<p><strong>Evidence discipline.</strong> A tool’s existence, a vendor demonstration or a benchmark score does not show that attackers used it in a real incident. Each lesson labels its evidence, its date and the difference between observation and inference, and treats a vendor’s statistics as that vendor’s own dataset.</p>`)
    + callout(`<p><strong>Control principle.</strong> A prompt filter is not an authorisation system, an alignment technique is not a security boundary, and an agent’s own reasoning is not a substitute for permissions enforced elsewhere. Critical controls sit outside the model, at the identity, tool, data, network and execution layers.</p>`))
  + sect('research', 'Research behind the scenarios', 'The scenarios and lessons are checked against dated primary sources. Research reviewed 13 December 2026.',
    `<ul>${RESEARCH.map(([t, d, u]) => `<li>${u ? `<a href="${esc(u)}" rel="noopener">${esc(t)}</a>` : esc(t)}: ${esc(d)}.</li>`).join('')}</ul><p class="sc-fine">Frameworks are used as reference structures and crosswalks. Using one does not imply affiliation with, or endorsement by, its owner. Vendor and threat-intelligence reports are attributed to their publishers and are not presented as independently verified.</p>`);
}
