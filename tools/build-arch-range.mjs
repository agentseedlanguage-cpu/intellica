#!/usr/bin/env node
// Builds the Architecture Range lab page /training/architecture-academy/range/lunchtime-spike/ (Level 3). The interactive part is
// site/training/architecture-academy/range/lab.js, which runs the seeded simulator in the browser. Data: range/lunchtime-spike.mjs.
// build-arch-academy.mjs imports this file, so `npm run training` and `npm run sync` write it. Usage: node tools/build-arch-range.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import { page, esc } from './training-shell.mjs';
import { LAB } from '../site/training/architecture-academy/range/lunchtime-spike.mjs';

const CHECK = process.argv.includes('--check');
const BASE = '/training/architecture-academy/', R = BASE + 'range/', REL = 'range/lunchtime-spike/';
const file = path.join(process.cwd(), 'site/training/architecture-academy', REL, 'index.html');

const RUBRIC = [
  ['Evidence', 'Says it worked, with no numbers.', 'Quotes some results but not where the first design failed.', 'Names the tier that failed first and quotes your own numbers from the runs.'],
  ['Reasoning', 'Lists changes with no reason.', 'Gives a reason for some changes.', 'Explains why each change fixes the cause the numbers pointed to, in the order you made them.'],
  ['Trade-offs', 'No cost or downside named.', 'Names cost or stale data, not both.', 'Names what you paid in money and in stale answers and why that is acceptable here.'],
  ['Revisit trigger', 'None.', 'Says it should be checked again.', 'States a measurable event that would make you change the design.'],
];
const SAMPLES = [
  ['Weak', 'I added more servers and the tests passed, so the design is good and ready to use.'],
  ['Partial', 'The first run failed with 30% of requests turned away at the web tier. I added a cache and more API servers and the spike passed. For the slow database I turned on the circuit breaker. Cost is 1.47 per hour.'],
  ['Strong', 'My first design failed the spike: about 30% of requests were turned away at the web tier, but the busiest tier was the database at the back, which held every web slot while it queued. I cut database reads with a 60% cache (cost 0.15 per hour) before adding servers, then raised web and API servers until the spike passed at 1.47 per hour. The slow database then failed 22% of requests because the API kept waiting and retrying. A 400 ms timeout, a breaker and stale-data fallback brought failures to about 1%, at the price of roughly one answer in eight being stale during the slowdown. I would revisit if stale answers are not acceptable for orders, or if the cache hit ratio falls below 40% in production.'],
];
const t = (rows) => `<div class="ac-scroll"><table class="ac-table"><thead><tr>${['Criterion', 'Weak', 'Partial', 'Strong'].map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sect = (id, h, inner) => `<section class="ac-sec" id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${esc(h)}</h2>${inner}</section>`;

const body = `
    <nav class="subnav" aria-label="Range lab"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${BASE}">Software Architecture Academy</a><span aria-hidden="true"> / </span>Range lab</p></nav>
    <div class="rg-wrap">
    <section class="t-hero t-hero-single" aria-labelledby="rg-title"><div class="t-hero-copy">
      <p class="cat-tag"><span>Range lab · Level 3, Quality and Decisions</span></p>
      <h1 id="rg-title" class="t-title-sm">${esc(LAB.title)}</h1>
      <p class="lead">Design the system, run it against a traffic spike you cannot argue with, and see which of your decisions held. Each learner gets a slightly different spike, so the answer cannot be copied.</p>
    </div></section>

    ${sect('brief', 'The brief', `<p class="ac-intro">Illustrative case. “NorthBank Lunch” is an invented canteen-ordering app with a web tier, an API tier and a database. Every working day at noon, orders triple for two minutes. Today the app turns away about three orders in ten.</p>
      <ol><li><strong>S1.</strong> p95 response time at most 800 ms.</li><li><strong>S2.</strong> At most 1% of requests fail or time out.</li><li><strong>S3.</strong> Running cost at most 1.50 per hour.</li></ol>
      <p class="rg-note">Then a changed condition: the database slows down eightfold for 60 seconds in the middle of the spike. One design must pass both runs. Passing the second needs a different kind of decision from the first.</p>`)}

    ${sect('design', 'Design and run', `<noscript><p class="rg-bad">This lab runs in your browser and needs JavaScript.</p></noscript><div id="lab-root"></div>
      <details class="rg-det"><summary>Hints (optional)</summary><div id="rg-hints"></div></details>`)}

    ${sect('record', 'Write your decision record', `<p class="ac-intro">A passing run shows the design works in the model. The record shows you know why. Answer in your own words, about 150 words: which tier failed first and what showed it; what you changed, in what order and what each change cost; what the changed condition exposed and which control answers it; what you gave up and what would make you revisit the design.</p>
      <div class="rg-record"><label for="rg-record-text">Your record (kept in this browser only)</label><textarea id="rg-record-text" rows="8"></textarea>
      <div class="rg-actions"><button type="button" class="btn btn-ghost" id="rg-record-dl">Download as text</button></div></div>
      <h3>Mark yourself</h3>${t(RUBRIC)}
      <details class="rg-det"><summary>Three sample records to compare with</summary><div class="rg-samples">${SAMPLES.map(([h, x]) => `<article><h4>${h}</h4><p>${esc(x)}</p></article>`).join('')}</div></details>`)}

    ${sect('limits', 'What this lab simulates, and what it cannot prove', `<p class="ac-intro">The simulator follows individual requests through three tiers: arrivals at random times, a limited number of request slots per server, waiting lines, time-outs, retries with growing delays, a circuit breaker and stale-data fallback. Every number is computed from your seed, so the same design and seed always give the same result and a reviewer can re-run it.</p>
      <ul><li>It does not model real networks, memory, garbage collection, noisy neighbours, data consistency or your cloud provider's behaviour.</li><li>Costs are invented units that make over-provisioning visible. They are not prices.</li><li>A pass is evidence that you reasoned about capacity, waiting and failure. It is not proof that a real system would survive.</li></ul>
      <p>Engine ${esc(LAB.engine)}. Rules for the model are in <code>range/engine.mjs</code>; the same file runs in the browser and in the tests.</p>`)}
    </div>
    <script type="module" src="${R}lab.js"></script>
    <script type="module" src="${R}record.js"></script>
`;
const html = page({ title: `${LAB.title}: Range lab | Intellica Training`, description: 'A Level 3 Range lab: design a three-tier system, survive a seeded lunchtime traffic spike and a slow database, and write the decision record that explains why.', canonicalPath: R + 'lunchtime-spike/', body, css: ['/training/catalog.css', `${BASE}academy.css`, `${R}range.css`] })
  .replace('<!-- Generated by tools/build-training.mjs from site/training/training.json. Edit the data, not this file. -->', '<!-- Generated by tools/build-arch-range.mjs from site/training/architecture-academy/range/lunchtime-spike.mjs. Edit the data, not this file. -->');
if (CHECK) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) { console.error('architecture range: page is stale. Run: node tools/build-arch-range.mjs'); process.exit(1); } console.log('architecture range: page is current'); }
else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); console.log('architecture range: 1 page written to ' + path.relative(process.cwd(), file)); }
