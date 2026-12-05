// Level 3 Range lab page for the Cyber Security Academy: "The agent platform under load". Called by tools/cyber-level-course.mjs (writeLevelEngine) for Level 3.
// It copies the shared Range engine and the lab files into the course's lab/tools/ folder and writes lab/cascade/index.html. Everything runs in the learner's browser.
import fs from 'node:fs';
import path from 'node:path';
import { page, esc as xesc } from '../training-shell.mjs';
import { LAB } from './cascade.mjs';

export function writeTools3(L, out, w) {
  const base = `${w.path}course/lab/`, put = (rel, txt) => { const f = path.join(out, 'lab', rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
  const src = path.resolve(L.toolDir), eng = path.resolve('site/training/architecture-academy/range');
  put('tools/engine.mjs', fs.readFileSync(path.join(eng, 'engine.mjs'), 'utf8'));
  put('tools/cascade.mjs', fs.readFileSync(path.join(src, 'cascade.mjs'), 'utf8'));
  put('tools/lab.js', fs.readFileSync(path.join(src, 'lab.js'), 'utf8'));
  const acRules = fs.readFileSync(path.resolve('site/training/architecture-academy/academy.css'), 'utf8').split('\n').filter((l) => /^\.ac-(scroll|table)/.test(l)).join('\n');
  put('tools/tools.css', fs.readFileSync(path.join(eng, 'range.css'), 'utf8') + '\n' + acRules + '\n.rg-wrap pre { white-space: pre-wrap; }\n');
  const nav = `<nav class="subnav" aria-label="Range lab"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${w.path}">${xesc(w.title)}</a><span aria-hidden="true"> / </span>Range lab</p><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
  const body = `${nav}
    <div class="rg-wrap">
    <section class="t-hero t-hero-single" aria-labelledby="rg-title"><div class="t-hero-copy">
      <p class="eyebrow">Range lab · lessons 7 and 9</p>
      <h1 id="rg-title" class="t-title-sm">${xesc(LAB.title)}</h1>
      <p class="lead">Design the platform, run it against a traffic spike you cannot argue with, then against a slow tool. Each learner gets a slightly different spike, so the answer cannot be copied, and a receipt records what you ran.</p>
    </div></section>
    <section class="ac-sec" aria-labelledby="brief-h"><h2 id="brief-h">The brief</h2>
      <p class="ac-intro">Illustrative case. Quayside Repairs runs an agent platform: a gateway, an agent tier that works on tasks and a tool tier that talks to a supplier. During a promotion, tasks triple for two minutes. Today the platform turns away about four tasks in ten.</p>
      <ol><li><strong>S1.</strong> p95 response time at most 2,500 ms.</li><li><strong>S2.</strong> At most 1% of tasks fail or time out.</li><li><strong>S3.</strong> Running cost at most 3.00 per hour.</li></ol>
      <p class="rg-note">Then a changed condition: the supplier tool slows eightfold for 60 seconds in the middle of the spike. One design must pass both runs, and the second run also limits work spent on tasks nobody is waiting for. Passing it needs a different kind of decision from the first.</p></section>
    <section class="ac-sec" aria-labelledby="design-h"><h2 id="design-h">Design and run</h2><noscript><p class="rg-bad">This lab runs in your browser and needs JavaScript.</p></noscript><div id="lab-root"></div>
      <details class="rg-det"><summary>Hints (optional)</summary><div id="rg-hints"></div></details></section>
    <section class="ac-sec" aria-labelledby="limits-h"><h2 id="limits-h">What this lab simulates, and what it cannot prove</h2>
      <p class="ac-intro">The simulator follows individual tasks through three tiers: arrivals at random times, a limited number of task slots per worker, waiting lines, time-outs, retries with growing delays, a circuit breaker and a hand-off to a person. Every number is computed from your seed, so the same design and seed always give the same result and a reviewer can re-run it.</p>
      <ul><li>It does not model real networks, provider limits, correlated outages, token costs or what a model actually does with a hostile input.</li><li>Costs are invented units that make over-provisioning visible. They are not prices.</li><li>A pass is evidence that you reasoned about capacity, waiting and failure. It is not proof that a real platform would survive.</li></ul>
      <p>Engine ${xesc(LAB.engine)}. After you pass both runs, record your changes, what each one cost and what you accepted in lab 9 of your dossier, and download your receipts to keep with it.</p></section>
    </div>
    <script type="module" src="${base}tools/lab.js"></script>`;
  put('cascade/index.html', page({ title: `${LAB.title}: Range lab | Application security for agent platforms`, description: 'A Range lab: design an agent platform, survive a seeded traffic spike and a slow tool, and keep a receipt of what you ran.', canonicalPath: `${base}cascade/`, body, css: [`${base}tools/tools.css`] }));
}
