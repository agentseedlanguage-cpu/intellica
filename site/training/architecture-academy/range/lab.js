// Range lab page: renders the design controls, runs the seeded simulation in the browser and shows verdicts, charts, a tier table and a receipt.
// No network calls: everything runs here. Inline styles are avoided (the site's content security policy forbids them); charts are SVG with classes.
import { simulate, judge, variant, receipt, browserSha256, ENGINE_VERSION } from './engine.mjs';
import { LABS } from './verify.mjs';
import { createProgress, mountSupport, hintUnlocked, hintRule, summary } from './stuck.js';

const lab = LABS[document.getElementById('lab-root')?.dataset.lab || 'lunchtime-spike'];
const { LAB, defaults, clampControls, buildModel, RUN, BASE_TITLE, HINTS, fmt, show } = lab;
const $ = (s, r = document) => r.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (v === false || v == null) continue; if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}
const store = { get(k, d) { try { const v = localStorage.getItem('range.' + LAB.id + '.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('range.' + LAB.id + '.' + k, JSON.stringify(v)); } catch { /* storage may be blocked */ } } };

// Simulations run in a Web Worker so the controls stay responsive; if a Worker cannot start (old browser, blocked), the same engine runs on the page.
let worker = null, workerOk = typeof Worker !== 'undefined', seq = 0; const waiting = new Map();
function runSim(args) {
  if (workerOk) {
    try {
      if (!worker) {
        worker = new Worker(new URL('./runner.worker.js', import.meta.url), { type: 'module' });
        worker.onmessage = (e) => { const w = waiting.get(e.data.id); if (!w) return; waiting.delete(e.data.id); e.data.error ? w.reject(new Error(e.data.error)) : w.resolve(e.data.result); };
        worker.onerror = () => { workerOk = false; worker = null; for (const w of waiting.values()) w.reject(new Error('worker')); waiting.clear(); };
      }
      return new Promise((resolve, reject) => { const id = ++seq; waiting.set(id, { resolve, reject }); worker.postMessage({ id, args }); }).catch((e) => (e.message === 'worker' ? simulate(args) : Promise.reject(e)));
    } catch { workerOk = false; }
  }
  return Promise.resolve().then(() => simulate(args));
}
const server = { enabled: false };
fetch('/api/range/status').then((r) => (r.ok ? r.json() : null)).then((j) => { if (j && j.enabled && j.engine === ENGINE_VERSION) { server.enabled = true; if ($('#rg-results .rg-proof')) paint(); } }).catch(() => {});

const state = { controls: clampControls(store.get('controls', defaults())), seed: store.get('seed', null), runs: {} };
const P = createProgress(LAB.id); // saved progress: working time, hints, failed runs, whether the worked solution was opened
if (!Number.isInteger(state.seed)) { state.seed = (Date.now() % 90000) + 10000; store.set('seed', state.seed); }

const root = $('#lab-root');
if (root) build();

function build() {
  root.textContent = '';
  const form = h('form', { class: 'rg-controls', id: 'rg-form' }, h('h3', {}, 'Your design'));
  const groups = LAB.groups;
  for (const t of Object.keys(groups)) {
    const cs = LAB.controls.filter((c) => c.tier === t); if (!cs.length) continue;
    const fs = h('fieldset', { class: 'rg-fs' }, h('legend', {}, groups[t]));
    for (const c of cs) {
      const id = 'c-' + c.id, hid = id + '-help';
      if (c.bool) {
        const cb = h('input', { type: 'checkbox', id, 'aria-describedby': hid, checked: state.controls[c.id] });
        cb.addEventListener('change', () => { state.controls[c.id] = cb.checked; changed(); });
        fs.append(h('div', { class: 'rg-row' }, h('label', { for: id, class: 'rg-check' }, cb, ' ', c.label), h('p', { class: 'rg-help', id: hid }, c.help)));
      } else {
        const out = h('output', { for: id, class: 'rg-out', id: id + '-out' }, fmt(c, state.controls[c.id]));
        const inp = h('input', { type: 'range', id, min: c.min, max: c.max, step: c.step, value: state.controls[c.id], 'aria-describedby': hid });
        inp.addEventListener('input', () => { state.controls[c.id] = Number(inp.value); out.textContent = fmt(c, state.controls[c.id]); changed(); });
        fs.append(h('div', { class: 'rg-row' }, h('label', { for: id }, c.label), h('div', { class: 'rg-slide' }, inp, out), h('p', { class: 'rg-help', id: hid }, c.help)));
      }
    }
    form.append(fs);
  }
  const live = h('p', { class: 'rg-live', id: 'rg-live', 'aria-live': 'polite' });
  const seedIn = h('input', { type: 'number', id: 'rg-seed', value: state.seed, min: 1, max: 999999 });
  seedIn.addEventListener('change', () => { state.seed = Math.max(1, Math.min(999999, Math.floor(Number(seedIn.value)) || state.seed)); seedIn.value = state.seed; store.set('seed', state.seed); state.runs = {}; showVariant(); clearResults(); });
  const actions = h('div', { class: 'rg-actions' },
    h('button', { type: 'button', class: 'btn btn-primary', id: 'rg-run-base' }, RUN.base),
    h('button', { type: 'button', class: 'btn btn-ghost', id: 'rg-run-changed' }, RUN.changed),
    h('button', { type: 'button', class: 'btn btn-ghost', id: 'rg-reset' }, 'Reset my design'));
  const seedRow = h('div', { class: 'rg-seed' }, h('label', { for: 'rg-seed' }, 'Your seed'), seedIn, h('p', { class: 'rg-help', id: 'rg-variant' }));
  form.append(seedRow, actions, live);
  form.addEventListener('submit', (e) => e.preventDefault());
  root.append(form, h('div', { id: 'rg-results', class: 'rg-results', 'aria-live': 'polite' }));
  $('#rg-run-base').addEventListener('click', () => run('base'));
  $('#rg-run-changed').addEventListener('click', () => run('changed'));
  $('#rg-reset').addEventListener('click', () => { state.controls = defaults(); store.set('controls', state.controls); state.runs = {}; build(); });
  showVariant(); changed(true);
  hintsInit();
}
function changed(first) {
  const c = clampControls(state.controls), m = buildModel(c), cost = Object.values(m.nodes).reduce((s, n) => s + n.replicas * n.costPerReplicaHr, 0);
  if (!first) { store.set('controls', c); state.runs = {}; }
  $('#rg-live').textContent = `Running cost of this design: ${cost.toFixed(2)} per hour (limit ${LAB.scenarios.find((s) => s.id === 'S3').value.toFixed(2)}).`;
}
function showVariant() { const w = variant(LAB.workload, state.seed), s = w.spikes[0]; $('#rg-variant').textContent = `Your variant: ${w.baseRps} requests per second, rising ${s.mult} times from second ${s.t0} to ${s.t1}. Another seed gives another variant; the same seed always gives the same result.`; }
function clearResults() { const r = $('#rg-results'); if (r) r.textContent = ''; }

async function run(kind) {
  const btn = $(kind === 'base' ? '#rg-run-base' : '#rg-run-changed'); btn.disabled = true; btn.textContent = 'Running…';
  await new Promise((r) => setTimeout(r, 20));
  const controls = clampControls(state.controls), model = buildModel(controls), workload = variant(LAB.workload, state.seed);
  const injects = kind === 'changed' ? LAB.changed.injects : [], scenarios = kind === 'changed' ? LAB.changedScenarios : LAB.scenarios;
  try {
    const result = await runSim({ model, workload, injects, seed: state.seed });
    const rec = await receipt({ model, workload, injects, seed: state.seed, scenarios }, result, browserSha256);
    state.runs[kind] = { result, rec, scenarios, controls };
    const passed = rec.verdicts.every((v) => v.pass);
    P.update((x) => { x.runs++; if (!passed) x.fails++; x.lastFailed = rec.verdicts.filter((v) => !v.pass).map((v) => v.id); if (passed) x.passed[kind] = true; });
    paint();
  } catch (e) { $('#rg-results').replaceChildren(h('p', { class: 'rg-bad', role: 'alert' }, 'This design could not be run: ' + e.message)); }
  btn.disabled = false; btn.textContent = RUN[kind];
}

function paint() {
  const out = $('#rg-results'); out.textContent = '';
  for (const kind of ['base', 'changed']) {
    const r = state.runs[kind]; if (!r) continue;
    const title = kind === 'base' ? BASE_TITLE : LAB.changed.label;
    const verdicts = r.rec.verdicts, all = verdicts.every((v) => v.pass), m = r.result.metrics;
    const sec = h('section', { class: 'rg-run', 'aria-labelledby': 'rg-h-' + kind }, h('h3', { id: 'rg-h-' + kind }, title),
      h('p', { class: all ? 'rg-good' : 'rg-bad' }, all ? 'All scenarios pass.' : verdicts.filter((v) => !v.pass).length + ' of ' + verdicts.length + ' scenarios fail.'),
      table(['Scenario', 'Your result', 'Target', 'Verdict'], verdicts.map((v) => [`${v.id}: ${v.label}`, show(v.id, v.value), `${v.op} ${show(v.id, v.target)}`, h('strong', { class: v.pass ? 'rg-good' : 'rg-bad' }, v.pass ? 'Pass' : 'Fail')])),
      h('div', { class: 'rg-charts' }, chart('Load (requests per second)', r.result.series, 'rps', 'rg-line-a'), chart('p95 response time (ms)', r.result.series, 'p95Ms', 'rg-line-b'), chart('Failed requests (share)', r.result.series, 'errorRate', 'rg-line-c')),
      h('details', { class: 'rg-det' }, h('summary', {}, 'Numbers behind the charts and where the work went'),
        table(['Tier', 'Request slots', 'Busy share', 'Longest wait line', 'Turned away'], Object.entries(r.result.nodes).map(([k, n]) => [k, n.workers, Math.round(n.utilisation * 100) + '%', n.peakQueue, n.shed])),
        table(['Measure', 'Value'], [['Requests simulated', m.requests], ['Median response', m.p50Ms + ' ms'], ['p99 response', m.p99Ms + ' ms'], ['Work spent on requests nobody was waiting for', m.wastedWorkPct + '%'], ['Answers served from stale data', m.degradedPct + '%'], ['Turned away at the front door', m.failures.shed], ['Failed because a tier behind them failed', m.failures.downstream], ['Stopped by the circuit breaker', m.failures.breaker], ['Timed out', m.failures.timeout]]),
        table(['Second', 'Requests per second', 'Failed share', 'p95 ms'], r.result.series.map((p) => [p.t, p.rps, Math.round(p.errorRate * 1000) / 10 + '%', p.p95Ms]))),
      h('p', { class: 'rg-receipt' }, `Receipt: engine ${r.rec.engine}, seed ${r.rec.seed}, input ${r.rec.inputHash.slice(0, 16)}…, result ${r.rec.resultHash.slice(0, 16)}…`));
    out.append(sec);
  }
  const b = state.runs.base, c = state.runs.changed;
  if (b && c) {
    const done = b.rec.verdicts.every((v) => v.pass) && c.rec.verdicts.every((v) => v.pass) && JSON.stringify(b.controls) === JSON.stringify(c.controls);
    if (done && !P.p.passed.both) P.update((x) => { x.passed.both = true; });
    out.append(h('section', { class: 'rg-proof' }, h('h3', {}, 'What you have shown'), h('p', {}, done ? 'Executed: one design passed the spike and the changed condition, on the same seed. That shows the design works in this model. Write the decision record below to show why, and a reviewer can ask you to defend it.' : 'Not yet: one design must pass both runs. Compare the two results and see what the second condition exposes.'),
      h('div', { class: 'rg-actions' }, h('button', { type: 'button', class: 'btn btn-ghost', id: 'rg-export' }, 'Download my receipts'), server.enabled ? h('button', { type: 'button', class: 'btn btn-ghost', id: 'rg-verify' }, 'Check my results on the server') : null),
      h('p', { id: 'rg-verify-out', class: 'rg-help', 'aria-live': 'polite' })));
    $('#rg-export').addEventListener('click', () => exportReceipts());
    if (server.enabled) $('#rg-verify').addEventListener('click', verifyOnServer);
  }
}
function table(head, rows) { return h('div', { class: 'ac-scroll' }, h('table', { class: 'ac-table' }, h('thead', {}, h('tr', {}, head.map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, rows.map((r) => h('tr', {}, r.map((c) => h('td', {}, c))))))); }
function chart(label, series, key, cls) {
  const W = 320, Hh = 110, P = 8, max = Math.max(1e-9, ...series.map((p) => p[key])), n = series.length;
  const pts = series.map((p, i) => `${(P + (i / (n - 1)) * (W - 2 * P)).toFixed(1)},${(Hh - P - (p[key] / max) * (Hh - 2 * P)).toFixed(1)}`).join(' ');
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`); svg.setAttribute('class', 'rg-svg'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `${label}: highest value ${key === 'errorRate' ? Math.round(max * 100) + '%' : Math.round(max)}`);
  const base = document.createElementNS(NS, 'line'); for (const [k, v] of [['x1', P], ['x2', W - P], ['y1', Hh - P], ['y2', Hh - P], ['class', 'rg-axis']]) base.setAttribute(k, v);
  const pl = document.createElementNS(NS, 'polyline'); pl.setAttribute('points', pts); pl.setAttribute('class', 'rg-line ' + cls); pl.setAttribute('fill', 'none');
  svg.append(base, pl);
  return h('figure', { class: 'rg-fig' }, h('figcaption', {}, label), svg);
}
async function verifyOnServer() {
  const out = $('#rg-verify-out'); out.textContent = 'Checking…'; const lines = [];
  for (const [kind, r] of Object.entries(state.runs)) {
    try {
      const res = await fetch('/api/range/verify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lab: LAB.id, kind, engine: ENGINE_VERSION, seed: state.seed, controls: r.controls, claimed: { inputHash: r.rec.inputHash, resultHash: r.rec.resultHash } }) });
      const j = await res.json(); lines.push(`${kind === 'base' ? RUN.base.replace('Run ', '') : 'Changed condition'}: ${res.ok ? (j.verified ? 'the server re-ran it and the result matches' : 'the server re-ran it and the result does not match') : (j.error || 'could not be checked')}.`);
    } catch { lines.push(`${kind}: the server could not be reached.`); }
  }
  out.textContent = lines.join(' ');
}
function exportReceipts() {
  const data = { lab: LAB.id, engine: ENGINE_VERSION, seed: state.seed, hintsUsed: P.p.hints, failedRuns: P.p.fails, help: summary(P.p), runs: Object.fromEntries(Object.entries(state.runs).map(([k, r]) => [k, { controls: r.controls, receipt: r.rec }])) };
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })), download: `range-${LAB.id}-receipts.json` });
  document.body.append(a); a.click(); a.remove();
  P.update((x) => { x.exported = true; });
}
function hintsInit() {
  const box = $('#rg-hints'); if (!box) return; box.textContent = '';
  const list = h('ol', { class: 'rg-hintlist' }), msg = h('p', { class: 'rg-help', id: 'rg-hint-msg', role: 'status' });
  const b = h('button', { type: 'button', class: 'btn btn-ghost' }, 'Show the next hint');
  const sync = () => { if (P.p.hints >= HINTS.length) { b.disabled = true; b.textContent = 'No more hints'; } };
  for (let i = 0; i < Math.min(P.p.hints, HINTS.length); i++) list.append(h('li', {}, HINTS[i])); // hints already seen stay visible after a reload
  b.addEventListener('click', () => {
    if (P.p.hints >= HINTS.length) return;
    if (!hintUnlocked(P.p.hints, P.p)) { msg.textContent = `The next hint unlocks ${hintRule(P.p.hints)}. Try something first: the hints are built to follow your attempts.`; return; }
    msg.textContent = ''; list.append(h('li', {}, HINTS[P.p.hints])); P.update((x) => { x.hints++; }); sync();
  });
  box.append(h('p', { class: 'rg-help' }, 'Hints start as questions and end with a partial answer. They unlock as you work, and the number you used is recorded in your downloaded receipts.'), b, msg, list); sync();
}
// The worked solution can load its settings into the design; the learner still runs it and writes the record.
document.addEventListener('range:apply', (e) => { state.controls = clampControls({ ...defaults(), ...e.detail }); store.set('controls', state.controls); state.runs = {}; build(); });
mountSupport(P, { labId: LAB.id, hintTotal: HINTS.length, labels: Object.fromEntries(LAB.controls.map((c) => [c.id, c.label])) });
