// Learner scenarios, level work and overview blocks for the Software Architecture Academy pages (cp96). Same layout family as the cyber academy page, with our own content.
// Public copy: it names no competitor and claims no count, ranking, outcome or credential. Every scenario is practised on invented cases. Each card says what is open now and what is not.
// Used by tools/build-arch-academy.mjs: scenariosSection() goes first on the academy page, levelWorkSection() first on each level page, overviewSections() lower on the academy page.
const B = '/training/architecture-academy/';
export const SCENARIOS = [
  { n: 1, level: 1, title: 'From a vague brief to a measurable design', tags: ['Requirements', 'Structure', 'Evidence'],
    lead: 'A clinic owner wants a booking system that is "fast and always available". You turn the brief into numbers, pick a structure, plan for failure and trace every requirement to something that proves it.',
    tasks: ['Sort what was said into requirements, constraints, decisions, assumptions and preferences.',
      'Rewrite each vague quality as a scenario with a cause, a response and a number.',
      'Split the system into blocks and match every hard requirement to exactly one owner.',
      'Choose a structure by cost against the constraints, and choose again when a new requirement arrives.',
      'Write the failure path for a provider that does not answer, with a time limit and a safe retry.',
      'Find the single points of failure, then the ones a lost zone would take with it.',
      'Choose the cheapest evidence that is strong enough, and trace each requirement to its result.',
      'Check an AI draft against the source facts and write the decision record.'],
    evidence: 'A set of measurable scenarios, a requirements-to-blocks table, a failure-path description, a trace table and a decision record.',
    now: [['Do-it-now tasks for the 14 lessons', B + 'practice/']], soon: 'The Range lab for this scenario is designed and waits for a platform engine registration.' },
  { n: 2, level: 2, title: 'Write it down so someone else can act', tags: ['Documentation', 'Views', 'Communication'],
    lead: 'The design exists only in two heads. You document it with the arc42 template so a new engineer, an auditor and the owner can each find what they need.',
    tasks: ['Write the context: who and what the system talks to, and what it must not do.',
      'Record the constraints and the quality goals in order of priority.',
      'Draw the building blocks with one sentence of responsibility each.',
      'Write the runtime view of the most important flow, including one failure.',
      'Show where each block runs in the deployment view.',
      'Record the decisions with alternatives and consequences, and the risks with an owner.',
      'Add the quality scenarios and the glossary.',
      'Hand the document to a reader who did not build it, and fix what they could not answer.'],
    evidence: 'An arc42 documentation set with context, building blocks, runtime and deployment views, decisions, risks and quality scenarios.',
    now: [['Do-it-now tasks for the arc42 sections', B + 'practice/#level-2'], ['Level 2 course and lessons', B + 'level-2/']], soon: 'A Range lab for Level 2 is planned and not yet built.' },
  { n: 3, level: 3, title: 'Survive the lunchtime spike', tags: ['Quality', 'Trade-offs', 'Decisions'],
    lead: 'Orders triple for two minutes at noon, then the database slows down eightfold. You design a three-tier system, read what failed first and pay for the right fix.',
    tasks: ['Read the three targets: response time, failure rate and cost.',
      'Set the capacity of each tier and run the seeded spike.',
      'Find the tier that failed first from the numbers, not the one you expected.',
      'Cut load with a cache before you buy servers, and see what it costs.',
      'Face the changed condition: a slow database for sixty seconds.',
      'Add time-outs, a circuit breaker and a stale-data fallback, and see what they cost in stale answers.',
      'Pass both runs with one design.',
      'Write the decision record: what failed, what you changed in what order, what you paid and what would make you change it.'],
    evidence: 'A passing design with a re-runnable receipt, and a decision record with a measurable revisit trigger.',
    now: [['Do-it-now tasks for the 20 lessons', B + 'practice/#level-3'], ['Range lab: the lunchtime spike', B + 'range/lunchtime-spike/']], soon: '' },
  { n: 4, level: 4, title: 'Hand work to an agent and keep the decisions', tags: ['Agents', 'Human oversight', 'Verification'],
    lead: 'A chat agent answers customers and prepares changes. A policy says a share of requests must go to a person. You size the people, the model capacity and the fallbacks, and show that every action traces to someone who decided.',
    tasks: ['Read the policy floor: the share of requests that must be reviewed by a person.',
      'Work out how many reviewers that share needs from arrivals and handling time.',
      'Run the seeded surge and find which tier has the longest wait line.',
      'Set model capacity and an answer cache for the rest of the load.',
      'Face the changed condition: a slow model provider.',
      'Add a breaker and a pre-approved template answer, and see what it costs in answer quality.',
      'Keep the policy floor while passing both runs.',
      'Write the record: who reviews what, what the customer waits for, what you paid and when you would change it.'],
    evidence: 'A passing design with a re-runnable receipt, a staffing calculation and a decision record that names who decides and what triggers a change.',
    now: [['Range lab: the agent desk', B + 'range/agent-desk/'], ['Level 4 course and lessons', B + 'level-4/']], soon: '' },
  { n: 5, level: 5, title: 'Keep the decisions alive as the code changes', tags: ['Governance', 'Fitness functions', 'Evolution'],
    lead: 'Four architecture decisions were agreed and forgotten. You turn them into rules a build can check, choose how to treat the code that already breaks them, and see which changes your rules catch and which good ones they block.',
    tasks: ['Read the four decisions: layers, no cycles, a limit on dependencies and a payments gateway.',
      'Fill in the layer table so the rule matches the decision.',
      'Turn on the cycle rule and the gateway rule.',
      'Set the dependency limit and see what a limit one too low or too high does.',
      'Choose a ratchet so the build is green today and cannot get worse.',
      'Run a seeded week of changes and read which bad changes got through.',
      'Face next quarter: most changes touch a new layer.',
      'Write who owns the rules and how a blocked good change is handled.'],
    evidence: 'A rule set that passes both runs with a receipt, and a record linking each rule to the decision it enforces.',
    now: [['Range lab: the drift', B + 'range/the-drift/']], soon: 'This lab is still in draft until the platform makes its engine stable.' },
  { n: 6, level: 6, title: 'Plan the integration after a merger', tags: ['Leadership', 'Constraints', 'Stakeholders'],
    lead: 'Two insurers merge. A regulator limits how many customers you may move, compliance limits how much you may answer from a snapshot, and finance sets a cost ceiling. You plan around limits other people set.',
    tasks: ['Name who set each limit and what it protects.',
      'Run the launch-day surge and find the old system as the longest wait line.',
      'Move the customers you are allowed to move and use the snapshot up to its limit.',
      'Work out what the old system can still handle and size it with the arithmetic.',
      'Stay under the cost ceiling.',
      'Face the changed condition: the old system slows during month-end.',
      'Add a breaker and a last-known-summary fallback within the allowed share of stale answers.',
      'Write what you would ask each limit-setter to change, and on what evidence.'],
    evidence: 'A passing plan with a receipt and a decision record that names the limits, who set them and what would change the plan.',
    now: [['Range lab: the merger', B + 'range/the-merger/']], soon: '' },
];
export const METHOD = [
  ['Do it now', 'Do it, then read about it', 'Short tasks after each lesson check your answer the moment you press a button, with reasons, and then change a condition so you cannot pass by memory.'],
  ['See it break', 'Run it against a surge you cannot argue with', 'Range labs are seeded simulators. You design, run, read what failed first in numbers, then face a changed condition.'],
  ['Prove it', 'Write the record and keep the receipt', 'A passing run shows the design works in the model. The decision record shows you know why. Every run gives a receipt that can be re-run.'],
];
export const LEVEL_WORK = {
  1: { lead: 'You learn to describe a system well enough that someone else can build it, and you practise on one running case.', bullets: ['Do a short task after each lesson, with two rounds.', 'Turn vague statements into measurable scenarios.', 'Trace each requirement to a decision, a block, a test and a result.', 'Check an AI-written draft against the source before you trust it.'], scenarios: [1] },
  2: { lead: 'You document a design with the arc42 template so that others can read, question and extend it.', bullets: ['Write the views a reader needs: context, blocks, runtime and deployment.', 'Record decisions, risks and quality scenarios.', 'Give your document to a reader and fix what they could not answer.'], scenarios: [2] },
  3: { lead: 'You make quality decisions with numbers and write down what each one cost.', bullets: ['Compare options against the scenarios that matter most.', 'Run a seeded spike and read what failed first.', 'Write a decision record with a revisit trigger.'], scenarios: [3] },
  4: { lead: 'You design systems that include agents, with people kept in the loop and every action traceable.', bullets: ['Size human review from the policy floor.', 'Design for a slow or wrong model provider.', 'Verify agent output and record who decided.'], scenarios: [4] },
  5: { lead: 'You turn architecture decisions into checks and keep a system able to change.', bullets: ['Write build rules from written decisions.', 'Choose a ratchet for code that already breaks the rules.', 'Handle a good change that a correct rule blocks.'], scenarios: [5] },
  6: { lead: 'You lead architecture across an organisation, under limits that other people set.', bullets: ['Plan an integration under regulator, compliance and cost limits.', 'Say what you would ask each limit-setter to change, and on what evidence.', 'Defend trade-offs in a written record.'], scenarios: [6] },
};
const chips = (a, esc) => `<p class="sc-tags">${a.map((t) => `<span>${esc(t)}</span>`).join('')}</p>`;
const li = (a, esc) => a.map((t) => `<li>${esc(t)}</li>`).join('');
const callout = (h) => `<div class="sc-callout">${h}</div>`;
export function scenariosSection({ sect, esc }) {
  return sect('scenarios', 'What you actually do: six scenarios', 'You do not only read about software engineering. You get a bounded case, do the task, see what happened, make a decision and keep the evidence. Every case is invented.',
    `<div class="sc-three">${METHOD.map(([k, h, t], i) => `<article class="sc-card sc-m${i + 1}"><p class="sc-num">${esc(k)}</p><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join('')}</div>`
    + callout('<p><strong>The rule for every scenario.</strong> A design, a run or a check, a changed condition, and a record of why. A scenario is not finished if you only build it or only write about it.</p>')
    + '<p class="sc-lead">Six scenarios, one for each level. Each card links to where you can start.</p>'
    + `<div class="sc-grid">${SCENARIOS.map((s) => `<article class="sc-card sc-s${s.n}"><p class="sc-num">Scenario ${String(s.n).padStart(2, '0')} · Level ${s.level}</p><h3>${esc(s.title)}</h3><p class="sc-muted">${esc(s.lead)}</p>${chips(s.tags, esc)}<h4>What you do</h4><ol class="sc-tasks">${li(s.tasks, esc)}</ol><p class="sc-deliver"><b>Evidence you produce:</b> ${esc(s.evidence)}</p><h4>Start here</h4><ul>${s.now.map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul></article>`).join('')}</div>`
    + '<p class="sc-fine">All work is on invented systems and data. The labs are simulators: they show how decisions behave in a model, not in your production system.</p>');
}
export function levelWorkSection(n, { sect, esc, title, courseTitle }) {
  const w = LEVEL_WORK[n]; if (!w) return '';
  const sc = w.scenarios.map((i) => SCENARIOS[i - 1]);
  return sect('work', 'What you do at this level', '',
    `<article class="sc-level"><div class="sc-levelno"><b>${n}</b><span>Level</span></div><div><h3>${esc(title)}</h3><p>${esc(w.lead)}</p><ul>${li(w.bullets, esc)}</ul></div></article>`
    + `${courseTitle && courseTitle !== title ? `<p class="sc-fine">The course for this level is listed in the catalogue as \u201c${esc(courseTitle)}\u201d.</p>` : ''}<p class="sc-fine">Scenario practised here: ${sc.map((s) => `${s.n}, ${esc(s.title.toLowerCase())}`).join('; ')}. All six are on the <a href="${B}#scenarios">academy page</a>.</p>`);
}
import { longSections } from './overview-long.mjs';
export function overviewSections({ sect, esc }) {
  return longSections({ sect, esc }) + sect('limits', 'What the labs can and cannot show', 'We say this on the page so you do not have to find it out later.',
    `<div class="sc-two"><article class="sc-card sc-plain"><h3>What a result shows</h3><ul><li>You made the decisions that the model rewards, in this case, under this seed.</li><li>Anyone can re-run your receipt and get the same numbers.</li><li>You can explain the decision in your own words.</li></ul></article><article class="sc-card sc-plain"><h3>What it does not show</h3><ul><li>That the same design works in a real system with real traffic.</li><li>Who did the work. A receipt is not an identity check.</li><li>That you will perform better at work. We have no outcome data to say so.</li></ul></article></div>`)
  + sect('research', 'What the design takes from published research', 'Two studies on teaching requirements elicitation with simulated clients shaped how we build practice. Read in December 2026.',
    `<div class="sc-two"><article class="sc-card sc-plain"><h3>Simulated clients can drift</h3><p>A 2025 study in a university requirements course used a language-model client. The authors report it sometimes contradicted itself, added requirements and rarely volunteered information, and that the skill was inferred from diagrams and a survey rather than measured directly.</p><p class="sc-muted">What we took: our clients are scripted, so a result can be re-run and checked. What it costs: less realism than a person.</p></article><article class="sc-card sc-plain"><h3>Questions matter</h3><p>A 2026 study with a student group found students rated human stakeholders as more realistic and engaging, while a retrieval-based simulated stakeholder produced higher-quality questions and more complete feature identification. We read the abstract only.</p><p class="sc-muted">What we took: limited questions, so choosing what to ask is part of the task.</p></article></div><p class="sc-fine">Neither study measures later work performance, and we have no learner outcome data of our own yet.</p>`);
}
