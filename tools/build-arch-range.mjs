#!/usr/bin/env node
// Builds the Architecture Range lab pages: /training/architecture-academy/range/lunchtime-spike/ (Level 3) and .../agent-desk/ (Level 4).
// The interactive part is site/training/architecture-academy/range/lab.js, which runs the seeded simulator in the browser and reads the lab id from
// data-lab on #lab-root. Data: range/<lab>.mjs. build-arch-academy.mjs imports this file, so `npm run training` and `npm run sync` write the pages.
// Usage: node tools/build-arch-range.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import { page, esc } from './training-shell.mjs';
import { LAB as SPIKE } from '../site/training/architecture-academy/range/lunchtime-spike.mjs';
import { LAB as DESK } from '../site/training/architecture-academy/range/agent-desk.mjs';
import { LAB as MERGER } from '../site/training/architecture-academy/range/the-merger.mjs';
import { LAB as DRIFT } from '../site/training/architecture-academy/range/drift.mjs';

const CHECK = process.argv.includes('--check');
const BASE = '/training/architecture-academy/', R = BASE + 'range/';

const SPIKE_RUBRIC = [
  ['Evidence', 'Says it worked, with no numbers.', 'Quotes some results but not where the first design failed.', 'Names the tier that failed first and quotes your own numbers from the runs.'],
  ['Reasoning', 'Lists changes with no reason.', 'Gives a reason for some changes.', 'Explains why each change fixes the cause the numbers pointed to, in the order you made them.'],
  ['Trade-offs', 'No cost or downside named.', 'Names cost or stale data, not both.', 'Names what you paid in money and in stale answers and why that is acceptable here.'],
  ['Revisit trigger', 'None.', 'Says it should be checked again.', 'States a measurable event that would make you change the design.'],
];
const SPIKE_SAMPLES = [
  ['Weak', 'I added more servers and the tests passed, so the design is good and ready to use.'],
  ['Partial', 'The first run failed with 30% of requests turned away at the web tier. I added a cache and more API servers and the spike passed. For the slow database I turned on the circuit breaker. Cost is 1.47 per hour.'],
  ['Strong', 'My first design failed the spike: about 30% of requests were turned away at the web tier, but the busiest tier was the database at the back, which held every web slot while it queued. I cut database reads with a 60% cache (cost 0.15 per hour) before adding servers, then raised web and API servers until the spike passed at 1.47 per hour. The slow database then failed 22% of requests because the API kept waiting and retrying. A 400 ms timeout, a breaker and stale-data fallback brought failures to about 1%, at the price of roughly one answer in eight being stale during the slowdown. I would revisit if stale answers are not acceptable for orders, or if the cache hit ratio falls below 40% in production.'],
];
const DESK_RUBRIC = [
  ['Evidence', 'Says it worked, with no numbers.', 'Quotes some results but not where the first design failed.', 'Names the tier with the longest wait line in the first run and quotes your own numbers from both runs.'],
  ['Reasoning', 'Lists changes with no reason.', 'Gives a reason for some changes.', 'Explains why each change fixes the cause the numbers pointed to, including why the share sent to reviewers was set where it is.'],
  ['Human oversight', 'Does not say who reviews what.', 'Keeps the policy floor but does not size the reviewers.', 'Keeps the 5% floor, sizes reviewers from arrivals times handling time, and says what the customer waits for.'],
  ['Trade-offs and trigger', 'No cost or downside named, no trigger.', 'Names cost or the template answer, not both.', 'Names what you paid in money and in weaker answers, and states a measurable event that would make you change the design.'],
];
const DESK_SAMPLES = [
  ['Weak', 'I added reviewers and model capacity until the runs passed, so the design is safe.'],
  ['Partial', 'In the first run the human reviewers had the longest wait line, because 30% of requests went to them. I cut the share to 5% and added a cache and more model capacity. For the provider slowdown I turned on the breaker and the safe template. Cost is 5.35 per hour.'],
  ['Strong', 'My first run failed at the reviewers: they were busy more than 100% of the time and the agent workers held their places while customers waited. Sending 30% of requests to people needed about 20 reviewers; the policy only requires 5% (irreversible actions), which at 36 requests per second and 2 s each needs about 4, so five leave a margin. I set the share to the floor, added a 60% answer cache and five reviewers and enough model capacity for the rest, and raised the agent wait to 4 s so reviewers were not timed out. The provider slowdown then failed 17% of requests, because every question waited on the model. A breaker and a pre-approved template answer brought failures to about 1.5%, at the price of roughly one customer in five getting a less helpful reply for a minute. I would revisit if the template answer causes repeat contacts above 10%, or if the share of irreversible actions rises above 5%.'],
];
const DRIFT_RUBRIC = [
  ['Evidence', 'Says the rules worked, with no numbers.', 'Quotes the results but not which bad change the first rules missed.', 'Names the bad changes the first run let through and the good changes your final rules blocked, with your own counts from both runs.'],
  ['Reasoning', 'Lists the rules with no link to the decisions.', 'Links some rules to a decision.', 'Links each rule to the ADR it enforces, and explains why strict rules with no ratchet failed on day one.'],
  ['Trade-offs', 'No cost named.', 'Names one cost.', 'Names what each rule costs in good changes blocked, and why the fan-out limit sits where it does.'],
  ['Ownership and trigger', 'No owner or trigger.', 'Names an owner or a trigger.', 'Names who owns the rules and may change them, how a blocked good change is handled, and a measurable event that would change the rules.'],
];
const DRIFT_SAMPLES = [
  ['Weak', 'I ticked the rules and ran it until it was green, so the architecture is protected.'],
  ['Partial', 'With the default rules every bad change got through. I turned on the cycle and payments rules and set the fan-out limit to 10, and used the ratchet. Next quarter failed until I added the integration layer to the table.'],
  ['Strong', 'The defaults let through all bad changes because nothing was blocked. Strict rules with the ratchet off turned the build red on day one, since the reporting hub already breaks three decisions. I used the ratchet that blocks anything that makes today\'s code worse, so the hub cannot grow but the build is usable. Each rule enforces one ADR: the layer table enforces ADR-1, the cycle rule ADR-2, the limit of 10 ADR-3 and the gateway rule ADR-4. A limit of 9 blocked a good change and 11 let a hub through. Leaving the integration layer out passed this week and failed next quarter, so the table follows the decision, not the week. The platform lead owns the rules; a good change blocked by a correct rule goes to an ADR change, not an override. I would revisit the limit if the share of good changes blocked rose above a few a month.'],
];
const MERGER_RUBRIC = [
  ['Evidence', 'Says it worked, with no numbers.', 'Quotes some results but not where the first design failed.', 'Names the old system as the tier with the longest wait line in the first run and quotes your own numbers from both runs.'],
  ['Reasoning', 'Lists changes with no reason.', 'Gives a reason for some changes.', 'Explains why moving customers and using the snapshot to their limits came before buying old-system servers, with the arithmetic of requests per second against what a server can handle.'],
  ['Constraints and stakeholders', 'Treats the 60% and 50% limits as obstacles.', 'Names the limits but not who set them or why.', 'Names who set each limit (regulator, compliance), what it protects, and what you would ask them to change and on what evidence.'],
  ['Trade-offs and trigger', 'No cost or downside named, no trigger.', 'Names cost or out-of-date summaries, not both.', 'Names what you paid in money and in stale answers, and states a measurable event that would change the plan, such as the share of customers moved or the old system retiring.'],
];
const MERGER_SAMPLES = [
  ['Weak', 'I added servers everywhere until the runs passed, so the merger plan is safe.'],
  ['Partial', 'In the first run the old system had the longest wait line. I moved 60% of customers and used the snapshot for half the reads, then added a second old-system server. For the month-end slowdown I turned on the breaker and the last-known summary. Cost is 3.90 per hour.'],
  ['Strong', 'My first run failed at the old system: it was busy more than 100% of the time and the integration layer held its places while customers waited. At launch-day peak of about 50 requests per second, every customer on the old system was a request it could handle at only about 5 per second per server. Moving the 60% the regulator allows and answering 50% of old-system reads from the snapshot (the compliance limit) cut its load to about 10 per second, so two servers fit; a third would have broken the 4.50 cost limit. The month-end slowdown then exposed the layer waiting too long, so I set a 3 s wait, a breaker and the last-known summary, which showed an out-of-date summary to about 9% of customers during the slowdown, inside the 14% allowed. I paid 3.90 per hour and stale summaries. I would revisit if the regulator allowed more migration, or if stale summaries exceeded 8% on a normal day.'],
];
const t = (rows) => `<div class="ac-scroll"><table class="ac-table"><thead><tr>${['Criterion', 'Weak', 'Partial', 'Strong'].map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sect = (id, h, inner) => `<section class="ac-sec" id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${esc(h)}</h2>${inner}</section>`;

const SPECS = [
  {
    lab: SPIKE, rel: 'lunchtime-spike/', level: 'Level 3, Quality and Decisions', rubric: SPIKE_RUBRIC, samples: SPIKE_SAMPLES,
    description: 'A Level 3 Range lab: design a three-tier system, survive a seeded lunchtime traffic spike and a slow database, and write the decision record that explains why.',
    lead: 'Design the system, run it against a traffic spike you cannot argue with, and see which of your decisions held. Each learner gets a slightly different spike, so the answer cannot be copied.',
    brief: `<p class="ac-intro">Illustrative case. “NorthBank Lunch” is an invented canteen-ordering app with a web tier, an API tier and a database. Every working day at noon, orders triple for two minutes. Today the app turns away about three orders in ten.</p>
      <ol><li><strong>S1.</strong> p95 response time at most 800 ms.</li><li><strong>S2.</strong> At most 1% of requests fail or time out.</li><li><strong>S3.</strong> Running cost at most 1.50 per hour.</li></ol>
      <p class="rg-note">Then a changed condition: the database slows down eightfold for 60 seconds in the middle of the spike. One design must pass both runs. Passing the second needs a different kind of decision from the first.</p>`,
    recordAsk: 'A passing run shows the design works in the model. The record shows you know why. Answer in your own words, about 150 words: which tier failed first and what showed it; what you changed, in what order and what each change cost; what the changed condition exposed and which control answers it; what you gave up and what would make you revisit the design.',
    limits: 'The simulator follows individual requests through three tiers: arrivals at random times, a limited number of request slots per server, waiting lines, time-outs, retries with growing delays, a circuit breaker and stale-data fallback. Every number is computed from your seed, so the same design and seed always give the same result and a reviewer can re-run it.',
  },
  {
    lab: DESK, rel: 'agent-desk/', level: 'Level 4, Agentic AI Architecture', rubric: DESK_RUBRIC, samples: DESK_SAMPLES,
    description: 'A Level 4 Range lab: design a customer-chat agent with a model provider and human reviewers, survive a seeded Monday surge and a slow provider, and write the decision record that explains why.',
    lead: 'Design an agent that answers customers, calls a model and sends risky actions to a person. Run it against a surge you cannot argue with, then against a slow model provider, and see which decisions held. Each learner gets a slightly different surge.',
    brief: `<p class="ac-intro">Illustrative case. “Harbour Insurance” is an invented insurer whose chat agent answers policy questions and prepares changes such as address updates and refunds. Every Monday at 9 am chat traffic triples for two minutes. Today most customers are turned away or wait until they give up.</p>
      <p>A chat goes through the gateway to an agent worker, which calls a language model and, for some requests, hands the case to a human reviewer. The agent worker keeps its place until both have answered. <strong>Policy rule:</strong> at least 5% of requests, the irreversible actions, must go to a human reviewer. You may send more, never less.</p>
      <ol><li><strong>S1.</strong> p95 response time at most 6 s.</li><li><strong>S2.</strong> At most 2% of requests fail or time out.</li><li><strong>S3.</strong> Running cost at most 6.00 per hour.</li></ol>
      <p class="rg-note">Then a changed condition: the model provider slows down sixfold for 60 seconds in the middle of the surge. One design must pass both runs. Passing the second needs a different kind of decision from the first.</p>`,
    recordAsk: 'A passing run shows the design works in the model. The record shows you know why. Answer in your own words, about 150 words: which tier had the longest wait line first and why; how many reviewers you need for the share you chose and what the policy floor allows; what you changed, in what order and what each change cost; what the provider slowdown exposed and which control answers it; what you gave up and what would make you revisit the design.',
    limits: 'The simulator follows individual requests through four tiers: arrivals at random times, a limited number of conversations per agent worker, waiting lines, time-outs, retries with growing delays, a circuit breaker and a template fallback. A human reviewer is modelled as a slow tier with one case at a time. Every number is computed from your seed, so the same design and seed always give the same result and a reviewer can re-run it.',
  },
  {
    lab: MERGER, rel: 'the-merger/', level: 'Level 6, Lead Architect', rubric: MERGER_RUBRIC, samples: MERGER_SAMPLES,
    description: 'A Level 6 Range lab: plan the integration after a merger under a regulator limit, a compliance limit and a cost ceiling, survive a seeded launch day and an old-system slowdown, and write the decision record that explains your trade-offs.',
    lead: 'Two insurers have merged. Customers now sign in once and see policies from both. Plan the integration layer and the migration under limits that other people set, run it against a launch day you cannot argue with, then against the old system slowing down, and write the record that defends your trade-offs.',
    brief: `<p class="ac-intro">Illustrative case. “Harbour Insurance” has bought “Bayview Mutual”, an invented insurer whose policies still live on an old system. A new integration layer gives customers one sign-in and one answer from two systems. On launch day an announcement email makes traffic rise two and a half times for two minutes.</p>
      <p>Every customer needs the new platform for sign-in and profile. Customers you have moved also have their policies there. Customers you have not moved need the old system, which is slow, expensive and licensed for at most three servers. <strong>Two rules you do not control:</strong> the regulator has signed off moving at most <strong>60%</strong> of customers before day one, and compliance says balances must be live for at least half of the old-system reads, so at most <strong>50%</strong> may come from a nightly snapshot.</p>
      <ol><li><strong>S1.</strong> p95 response time at most 4 s.</li><li><strong>S2.</strong> At most 2% of requests fail or time out.</li><li><strong>S3.</strong> Running cost at most 4.50 per hour.</li><li><strong>S5.</strong> At most 8% of customers shown an out-of-date summary.</li></ol>
      <p class="rg-note">Then a changed condition: the old system runs its month-end batch and answers eight times slower for 60 seconds, in the middle of the surge. One design must pass both runs. Passing the second needs a different kind of decision from the first.</p>`,
    recordAsk: 'A passing run shows the plan works in the model. The record shows you can lead the decision. Answer in your own words, about 200 words: which tier failed first and what showed it; how the 60% and 50% limits shaped your plan and who you would ask to change them, with what evidence; what you changed, in what order and what each change cost in money and in out-of-date answers; what the month-end slowdown exposed and which control answers it; and what would make you revisit the plan.',
    limits: 'The simulator follows individual requests through four tiers: arrivals at random times, a limited number of requests per server, waiting lines, time-outs, retries with growing delays, a circuit breaker and a last-known-summary fallback. The new platform and the old system are consulted independently for each request, so a few requests consult both and a few only one. Migration is a share of customers, not a schedule: it does not model cutover risk, data quality, staff or the rest of the programme, which the lessons and your record must cover. Every number is computed from your seed, so the same design and seed always give the same result and a reviewer can re-run it.',
  },
  {
    lab: DRIFT, rel: 'the-drift/', level: 'Level 5, Governance and Evolution', rubric: DRIFT_RUBRIC, samples: DRIFT_SAMPLES, script: 'drift-lab.js', engineFile: 'range/drift.mjs', genericLimits: false, passWord: 'set of rules',
    description: 'A Level 5 Range lab: turn four written architecture decisions into build rules and a ratchet, catch the bad changes in a seeded week without blocking good ones, then face next quarter\'s changes.',
    lead: 'Four architecture decisions are written down and nobody checks them. Turn them into rules a build can run, choose how to treat the code that already breaks them, and see which changes your rules catch and which good ones they block.',
    brief: `<p class="ac-intro">Illustrative case. “Harbour Shop”, an invented online shop, has twenty-six modules in five layers and four architecture decisions that were agreed and then forgotten. A week of changes is about to land. Some break a decision, most do not. Your rules decide which changes the build blocks.</p>
      <ol>${DRIFT.adrs.map(([t, x]) => `<li><strong>${esc(t)}.</strong> ${esc(x)}</li>`).join('')}</ol>
      <p><strong>Targets.</strong> Every bad change is blocked. No good change is blocked. The build is green on today's code. Passing needs one set of rules to meet all three in this week and next quarter.</p>
      <p class="rg-note">The code today already breaks some of these decisions, so strict rules alone turn the build red on day one. How you handle that is part of the task. Next quarter, most changes touch the new integration layer.</p>`,
    recordAsk: 'A passing run shows your rules work in the model. The record shows you can govern the decision. Answer in your own words, about 200 words: which bad changes the first run let through; how each rule maps to a decision; what the ratchet does and why you chose it; what your rules cost in good changes blocked; who owns the rules and what happens when a correct rule blocks a good change; and what would make you change the rules.',
    limits: 'The simulator judges rules against a seeded list of changes to a module-level dependency graph. It does not read code, and it does not model people ignoring or overriding the build. The company and modules are invented. The same rules and seed always give the same result, so a reviewer can re-run it.',
    limitBullets: '<li>It does not parse real code, build tools or version control, and it does not model how teams respond to a red build.</li><li>The decisions here are layering, cycles, fan-out and a gateway rule. Real fitness functions also cover performance, security and data rules, which the lessons cover.</li><li>A pass is evidence that you can turn a written decision into a checkable rule and reason about a ratchet. It is not proof that real governance works.</li>',
  },
];
const extra = (spec) => (spec.lab.id === 'agent-desk' ? '<li>It does not model the quality of model answers, prompt injection, tool permissions or how a real reviewer\'s attention drifts. Those are covered in the lessons and the other labs.</li>' : spec.lab.id === 'the-merger' ? '<li>It does not model data migration quality, cutover and rollback risk, people and change management, contracts or the regulator\'s review. A lead architect must handle those in the plan; the lab only tests the capacity and failure side of it.</li>' : '');

function render(spec) {
  const { lab: LAB } = spec;
  return `
    <nav class="subnav" aria-label="Range lab"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${BASE}">Software Architecture Academy</a><span aria-hidden="true"> / </span>Range lab</p></nav>
    <div class="rg-wrap">
    <section class="t-hero t-hero-single" aria-labelledby="rg-title"><div class="t-hero-copy">
      <p class="cat-tag"><span>Range lab · ${esc(spec.level)}</span></p>
      <h1 id="rg-title" class="t-title-sm">${esc(LAB.title)}</h1>
      <p class="lead">${esc(spec.lead)}</p>
    </div></section>

    ${sect('brief', 'The brief', spec.brief)}

    ${sect('design', 'Design and run', `<noscript><p class="rg-bad">This lab runs in your browser and needs JavaScript.</p></noscript><div id="lab-root" data-lab="${LAB.id}"></div>
      <details class="rg-det"><summary>Hints (optional)</summary><div id="rg-hints"></div></details>
      <section class="rg-support" id="rg-support" aria-label="Your progress and help"></section>`)}

    ${sect('record', 'Write your decision record', `<p class="ac-intro">${esc(spec.recordAsk)}</p>
      <div class="rg-record"><label for="rg-record-text">Your record (kept in this browser only)</label><textarea id="rg-record-text" rows="8"></textarea>
      <div class="rg-actions"><button type="button" class="btn btn-ghost" id="rg-record-dl">Download as text</button></div></div>
      <h3>Mark yourself</h3>${t(spec.rubric)}
      <details class="rg-det"><summary>Three sample records to compare with</summary><div class="rg-samples">${spec.samples.map(([h, x]) => `<article><h4>${h}</h4><p>${esc(x)}</p></article>`).join('')}</div></details>`)}

    ${sect('limits', 'What this lab simulates, and what it cannot prove', `<p class="ac-intro">${esc(spec.limits)}</p>
      <ul>${spec.genericLimits === false ? spec.limitBullets : `<li>It does not model real networks, memory, garbage collection, noisy neighbours, data consistency or your cloud provider's behaviour.</li>${extra(spec)}<li>Costs are invented units that make over-provisioning visible. They are not prices.</li><li>A pass is evidence that you reasoned about capacity, waiting and failure. It is not proof that a real system would survive.</li>`}</ul>
      <p>Engine ${esc(LAB.engine)}. Rules for the model are in <code>${spec.engineFile || 'range/engine.mjs'}</code>; the same file runs in the browser and in the tests.</p>`)}
    </div>
    <script type="module" src="${R}${spec.script || 'lab.js'}"></script>
    <script type="module" src="${R}record.js"></script>
`;
}
// Hub page: /training/architecture-academy/range/ lists every lab, so the academy navigation has one stable place for them.
function hubBody() {
  const cards = SPECS.map((sp) => `<div class="ac-card"><span class="ac-k">${esc(sp.level)}</span><h3>${esc(sp.lab.title)}</h3><p>${esc(sp.lead)}</p><p class="ac-fine">Passes when one ${sp.passWord || "design"} meets ${sp.lab.scenarios.length} targets in two runs. About 20 to 40 minutes, with a decision record at the end.</p><p><a class="btn btn-primary" href="${R}${sp.rel}">Open the lab</a></p></div>`).join('');
  const steps = [['Design', 'Set the controls: capacity, caches, time-outs, retries, limits and who reviews what.'], ['Run', 'A seeded simulator sends a surge at your design. You see which tier failed first, in numbers.'], ['Face a changed condition', 'A second run breaks something else. One design must pass both, and money alone will not.'], ['Write the record', 'Explain your choices in about 150 words and mark yourself against a rubric with three samples.']];
  return `
    <nav class="subnav" aria-label="Range labs"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${BASE}">Software Architecture Academy</a><span aria-hidden="true"> / </span>Range labs</p></nav>
    <div class="rg-wrap">
    <section class="t-hero t-hero-single" aria-labelledby="rg-title"><div class="t-hero-copy">
      <p class="cat-tag"><span>Range labs</span></p>
      <h1 id="rg-title" class="t-title-sm">Make the decision. See it break.</h1>
      <p class="lead">Range labs are simulators for architecture decisions. Each one gives you a system, a surge you cannot argue with and a changed condition. Free to try, no sign-up, and everything runs in your browser.</p>
    </div></section>
    ${sect('labs', 'Choose a lab', `<div class="ac-grid ac-grid-3">${cards}</div>`)}
    ${sect('how', 'How a lab works', `<ol class="ac-lessons">${steps.map(([h, x]) => `<li><strong>${esc(h)}.</strong> ${esc(x)}</li>`).join('')}</ol>`)}
    ${sect('receipt', 'What your result proves', `<p class="ac-intro">Every run produces a receipt: your settings, your seed and a fingerprint of the result. Anyone can re-run it and get the same numbers, so a result cannot be claimed without having been run. A pass is evidence that you reasoned about capacity, waiting and failure in a model. It is not proof that a real system would survive.</p>`)}
    </div>
`;
}

let stale = 0, written = 0;
for (const spec of SPECS) {
  const file = path.join(process.cwd(), 'site/training/architecture-academy/range', spec.rel, 'index.html');
  const html = page({ title: `${spec.lab.title}: Range lab | Intellica Training`, description: spec.description, canonicalPath: R + spec.rel, body: render(spec), css: ['/training/catalog.css', `${BASE}academy.css`, `${R}range.css`] })
    .replace('<!-- Generated by tools/build-training.mjs from site/training/training.json. Edit the data, not this file. -->', `<!-- Generated by tools/build-arch-range.mjs from site/training/architecture-academy/range/${spec.lab.id}.mjs. Edit the data, not this file. -->`);
  if (CHECK) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) stale++; }
  else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); written++; }
}
{
  const file = path.join(process.cwd(), 'site/training/architecture-academy/range/index.html');
  const html = page({ title: 'Range labs | Intellica Training', description: 'Simulators for architecture decisions: design a system, run it against a seeded surge and a changed condition, and write the decision record. Free to try, in your browser.', canonicalPath: R, body: hubBody(), css: ['/training/catalog.css', `${BASE}academy.css`, `${R}range.css`] })
    .replace('<!-- Generated by tools/build-training.mjs from site/training/training.json. Edit the data, not this file. -->', '<!-- Generated by tools/build-arch-range.mjs. Edit the data, not this file. -->');
  if (CHECK) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) stale++; } else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); written++; }
}
if (CHECK) { if (stale) { console.error(`architecture range: ${stale} page(s) stale. Run: node tools/build-arch-range.mjs`); process.exit(1); } console.log('architecture range: pages are current'); }
else console.log(`architecture range: ${written} pages written`);
