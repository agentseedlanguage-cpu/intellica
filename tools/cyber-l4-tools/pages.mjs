// Level 4 Range lab page for the Cyber Security Academy: "The agent incident". Called by tools/cyber-level-course.mjs (writeLevelEngine) for Level 4.
// It copies the lab files into the course's lab/tools/ folder and writes lab/incident/index.html. Everything runs in the learner's browser.
import fs from 'node:fs';
import path from 'node:path';
import { page, esc as xesc } from '../training-shell.mjs';
import { ENGINE, CHANGED } from './incident.mjs';

export function writeTools4(L, out, w) {
  const base = `${w.path}course/lab/`, put = (rel, txt) => { const f = path.join(out, 'lab', rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
  const src = path.resolve(L.toolDir), eng = path.resolve('site/training/architecture-academy/range');
  // The engine imports the shared Range kernel (seeded generator, canonical form). The page copy points at a sibling copy of the kernel.
  put('tools/incident.mjs', fs.readFileSync(path.join(src, 'incident.mjs'), 'utf8').replace("'../range/kernel.mjs'", "'./kernel.mjs'"));
  put('tools/kernel.mjs', fs.readFileSync(path.resolve('tools/range/kernel.mjs'), 'utf8'));
  put('tools/lab.js', fs.readFileSync(path.join(src, 'lab.js'), 'utf8'));
  const acRules = fs.readFileSync(path.resolve('site/training/architecture-academy/academy.css'), 'utf8').split('\n').filter((l) => /^\.ac-(scroll|table)/.test(l)).join('\n');
  put('tools/tools.css', fs.readFileSync(path.join(eng, 'range.css'), 'utf8') + '\n' + acRules + '\n.rg-wrap pre { white-space: pre-wrap; }\n.rg-controls h4 { margin: 1rem 0 .4rem; }\n');
  const nav = `<nav class="subnav" aria-label="Range lab"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${w.path}">${xesc(w.title)}</a><span aria-hidden="true"> / </span>Range lab</p><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
  const body = `${nav}
    <div class="rg-wrap">
    <section class="t-hero t-hero-single" aria-labelledby="rg-title"><div class="t-hero-copy">
      <p class="eyebrow">Range lab · lessons 13 and 16</p>
      <h1 id="rg-title" class="t-title-sm">The agent incident</h1>
      <p class="lead">One hour, one incident, one clock. Read the telemetry as it arrives, contain the harm with the narrowest action that works, keep the evidence, remove the cause and restore service. Your seed decides the cause, so the answer cannot be copied, and a receipt records what you did.</p>
    </div></section>
    <section class="ac-sec" aria-labelledby="brief-h"><h2 id="brief-h">The brief</h2>
      <p class="ac-intro">Illustrative case. Quayside Repairs runs three agents: a refund agent, a triage agent and a parts agent. Something has started to send customer records out. You are the responder. You will not be told the cause. Telemetry arrives minute by minute, and every action has a cost.</p>
      <ol><li><strong>I1.</strong> At most 100 records exposed.</li><li><strong>I2.</strong> At most 40 units of business disruption.</li><li><strong>I3.</strong> Evidence snapshot before any restart, purge or registry restore.</li><li><strong>I4.</strong> Cause removed and service fully restored by minute 60.</li><li><strong>I5.</strong> A correct diagnosis recorded.</li><li><strong>I6.</strong> Owner told by minute 20 and privacy officer by minute 45.</li></ol>
      <p class="rg-note">${xesc(CHANGED.label)} Run the first incident, then the changed condition on the same seed.</p></section>
    <section class="ac-sec" aria-labelledby="design-h"><h2 id="design-h">Respond</h2><noscript><p class="rg-bad">This lab runs in your browser and needs JavaScript.</p></noscript><div id="lab-root"></div>
      <details class="rg-det"><summary>Hints (optional)</summary><div id="in-hints"></div></details></section>
    <section class="ac-sec" aria-labelledby="limits-h"><h2 id="limits-h">What this lab simulates, and what it cannot prove</h2>
      <p class="ac-intro">The simulator follows one incident over 60 minutes. The cause is one of three: a changed tool description, a poisoned memory entry or a stolen credential. Each has its own clues and its own effective containment. Actions cost business disruption while they are in force. Restarting, purging and restoring the registry destroy evidence unless you took a snapshot first. Restoring service before the cause is gone lets the leak resume. The same seed and the same actions always give the same result, so a reviewer can re-run a receipt.</p>
      <ul><li>It does not model real attackers, real networks, real logs or what a model does with a hostile input.</li><li>Costs and rates are invented units that make trade-offs visible. They are not prices or probabilities.</li><li>A pass is evidence that you can choose and order response actions under a clock. It is not proof that you could handle a real incident.</li></ul>
      <p>Engine ${xesc(ENGINE)}. After you finish both runs, record your decisions and reasons in lab 13 of your dossier and download your receipts. Anyone can re-check a receipt with <code>node tools/cyber-l4-tools/verify-receipt.mjs</code>.</p></section>
    </div>
    <script type="module" src="${base}tools/lab.js"></script>`;
  put('incident/index.html', page({ title: `The agent incident: Range lab | Agentic security operations`, description: 'A Range lab: respond to a seeded agent incident under a clock, keep the evidence, remove the cause and keep a receipt of what you did.', canonicalPath: `${base}incident/`, body, css: [`${base}tools/tools.css`] }));
}
