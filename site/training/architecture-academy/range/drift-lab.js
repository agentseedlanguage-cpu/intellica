// Range lab page for "The drift" (Level 5): the learner writes architecture rules and a ratchet, the engine judges them against a seeded week of changes.
// No network calls except the optional server re-run. No inline styles (the site's content security policy forbids them).
import { browserSha256 } from './engine.mjs';
import * as D from './drift.mjs';
import { createProgress, mountSupport, hintUnlocked, hintRule, summary } from './stuck.js';

const { LAB, LAYERS, LAYER_LABEL, RATCHET, HINTS } = D;
const $ = (s, r = document) => r.querySelector(s);
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (v === false || v == null) continue; if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}
const store = { get(k, d) { try { const v = localStorage.getItem('range.' + LAB.id + '.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('range.' + LAB.id + '.' + k, JSON.stringify(v)); } catch { /* storage may be blocked */ } } };
const server = { enabled: false };
fetch('/api/range/status').then((r) => (r.ok ? r.json() : null)).then((j) => { if (j && j.enabled && (j.labs || []).includes(LAB.id)) { server.enabled = true; if ($('#rg-results .rg-proof')) paint(); } }).catch(() => {});

const state = { rules: D.clampRules(store.get('rules', D.defaultRules())), seed: store.get('seed', null), runs: {} };
const P = createProgress(LAB.id); // saved progress: working time, hints, failed runs, whether the worked solution was opened
if (!Number.isInteger(state.seed)) { state.seed = (Date.now() % 90000) + 10000; store.set('seed', state.seed); }
const root = $('#lab-root');
if (root) build();

function build() {
  root.textContent = '';
  const form = h('form', { class: 'rg-controls', id: 'rg-form' }, h('h3', {}, 'Your rules'));
  // Which layer may call which: a table of checkboxes, rows are the caller, columns are the layer being called.
  const head = h('tr', {}, h('th', { scope: 'col' }, 'Caller \\ called'), LAYERS.map((l) => h('th', { scope: 'col' }, LAYER_LABEL[l])));
  const body = LAYERS.map((a, i) => h('tr', {}, h('th', { scope: 'row' }, LAYER_LABEL[a]), LAYERS.map((b, j) => {
    const id = `m-${i}-${j}`, cb = h('input', { type: 'checkbox', id, checked: state.rules.matrix[i * 5 + j], 'aria-label': `${LAYER_LABEL[a]} may call ${LAYER_LABEL[b]}` });
    cb.addEventListener('change', () => { state.rules.matrix[i * 5 + j] = cb.checked; changed(); });
    return h('td', { class: 'rg-cell' }, cb);
  })));
  form.append(h('fieldset', { class: 'rg-fs' }, h('legend', {}, 'Layer rule: tick the calls you allow'), h('div', { class: 'ac-scroll' }, h('table', { class: 'ac-table rg-matrix' }, h('thead', {}, head), h('tbody', {}, body))),
    h('p', { class: 'rg-help' }, 'A tick means that call is allowed. Everything unticked is blocked. Read the architecture decisions above and fill in the table to match them.')));
  const chk = (key, label, help) => { const id = 'r-' + key, cb = h('input', { type: 'checkbox', id, checked: state.rules[key], 'aria-describedby': id + '-h' }); cb.addEventListener('change', () => { state.rules[key] = cb.checked; changed(); }); return h('div', { class: 'rg-row' }, h('label', { for: id, class: 'rg-check' }, cb, ' ', label), h('p', { class: 'rg-help', id: id + '-h' }, help)); };
  const out = h('output', { for: 'r-fan', class: 'rg-out', id: 'r-fan-out' }, String(state.rules.maxFanOut));
  const fan = h('input', { type: 'range', id: 'r-fan', min: 3, max: 20, step: 1, value: state.rules.maxFanOut, 'aria-describedby': 'r-fan-h' });
  fan.addEventListener('input', () => { state.rules.maxFanOut = Number(fan.value); out.textContent = fan.value; changed(); });
  const sel = h('select', { id: 'r-ratchet', 'aria-describedby': 'r-ratchet-h' }, RATCHET.map((t, i) => h('option', { value: i, selected: state.rules.ratchet === i }, t)));
  sel.addEventListener('change', () => { state.rules.ratchet = Number(sel.value); changed(); });
  form.append(h('fieldset', { class: 'rg-fs' }, h('legend', {}, 'Other rules'),
    chk('noCycles', 'Block circular dependencies', 'A module may not depend on a module that depends back on it, directly or through others.'),
    chk('gatewayOnly', 'Payments only through the gateway', 'Block calls to the internal payments modules from anywhere outside the payments modules.'),
    h('div', { class: 'rg-row' }, h('label', { for: 'r-fan' }, 'Most modules one module may depend on'), h('div', { class: 'rg-slide' }, fan, out), h('p', { class: 'rg-help', id: 'r-fan-h' }, 'Too low blocks good changes; too high lets a hub grow.'))),
  h('fieldset', { class: 'rg-fs' }, h('legend', {}, 'Ratchet'), h('div', { class: 'rg-row' }, h('label', { for: 'r-ratchet' }, 'What the build does with today\'s violations'), sel, h('p', { class: 'rg-help', id: 'r-ratchet-h' }, 'The code already breaks some rules. A ratchet decides whether that turns the build red on day one, and whether it may get worse.'))));
  const seedIn = h('input', { type: 'number', id: 'rg-seed', value: state.seed, min: 1, max: 999999 });
  seedIn.addEventListener('change', () => { state.seed = Math.max(1, Math.min(999999, Math.floor(Number(seedIn.value)) || state.seed)); seedIn.value = state.seed; store.set('seed', state.seed); state.runs = {}; $('#rg-results').textContent = ''; showVariant(); });
  form.append(h('div', { class: 'rg-seed' }, h('label', { for: 'rg-seed' }, 'Your seed'), seedIn, h('p', { class: 'rg-help', id: 'rg-variant' })),
    h('div', { class: 'rg-actions' }, h('button', { type: 'button', class: 'btn btn-primary', id: 'rg-run-base' }, D.RUN.base), h('button', { type: 'button', class: 'btn btn-ghost', id: 'rg-run-changed' }, D.RUN.changed), h('button', { type: 'button', class: 'btn btn-ghost', id: 'rg-reset' }, 'Reset my rules')),
    h('p', { class: 'rg-live', id: 'rg-live', 'aria-live': 'polite' }));
  form.addEventListener('submit', (e) => e.preventDefault());
  root.append(form, h('div', { id: 'rg-results', class: 'rg-results', 'aria-live': 'polite' }));
  $('#rg-run-base').addEventListener('click', () => run('base'));
  $('#rg-run-changed').addEventListener('click', () => run('changed'));
  $('#rg-reset').addEventListener('click', () => { state.rules = D.defaultRules(); store.set('rules', state.rules); state.runs = {}; build(); });
  showVariant(); changed(true); hintsInit();
}
function changed(first) {
  state.rules = D.clampRules(state.rules);
  if (!first) { store.set('rules', state.rules); state.runs = {}; const r = $('#rg-results'); if (r) r.textContent = ''; }
  const allowed = state.rules.matrix.filter(Boolean).length;
  $('#rg-live').textContent = `${allowed} of 25 layer calls allowed. Cycle rule ${state.rules.noCycles ? 'on' : 'off'}, payments gateway rule ${state.rules.gatewayOnly ? 'on' : 'off'}, fan-out limit ${state.rules.maxFanOut}.`;
}
function showVariant() { const c = D.generate('base', state.seed); $('#rg-variant').textContent = `Your week has ${c.length} changes to the code. Another seed gives another week; the same seed always gives the same result.`; }

async function run(kind) {
  const btn = $(kind === 'base' ? '#rg-run-base' : '#rg-run-changed'); btn.disabled = true; btn.textContent = 'Running…';
  await new Promise((r) => setTimeout(r, 20));
  try {
    const rules = D.clampRules(state.rules), result = D.evaluate(kind, state.seed, rules), rec = await D.makeReceipt(kind, state.seed, rules, result, browserSha256);
    state.runs[kind] = { result, rec, rules };
    const passed = rec.verdicts.every((v) => v.pass);
    P.update((x) => { x.runs++; if (!passed) x.fails++; x.lastFailed = rec.verdicts.filter((v) => !v.pass).map((v) => v.id); if (passed) x.passed[kind] = true; });
    paint();
  } catch (e) { $('#rg-results').replaceChildren(h('p', { class: 'rg-bad', role: 'alert' }, 'These rules could not be run: ' + e.message)); }
  btn.disabled = false; btn.textContent = D.RUN[kind];
}
function table(headRow, rows) { return h('div', { class: 'ac-scroll' }, h('table', { class: 'ac-table' }, h('thead', {}, h('tr', {}, headRow.map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, rows.map((r) => h('tr', {}, r.map((c) => h('td', {}, c))))))); }
function paint() {
  const out = $('#rg-results'); out.textContent = '';
  for (const kind of ['base', 'changed']) {
    const r = state.runs[kind]; if (!r) continue;
    const verdicts = r.rec.verdicts, all = verdicts.every((v) => v.pass), m = r.result.metrics;
    out.append(h('section', { class: 'rg-run', 'aria-labelledby': 'rg-h-' + kind }, h('h3', { id: 'rg-h-' + kind }, kind === 'base' ? D.BASE_TITLE : LAB.changed.label),
      h('p', { class: all ? 'rg-good' : 'rg-bad' }, all ? 'All scenarios pass.' : verdicts.filter((v) => !v.pass).length + ' of ' + verdicts.length + ' scenarios fail.'),
      table(['Scenario', 'Your result', 'Target', 'Verdict'], verdicts.map((v) => [`${v.id}: ${v.label}`, String(v.value), `${v.op} ${v.target}`, h('strong', { class: v.pass ? 'rg-good' : 'rg-bad' }, v.pass ? 'Pass' : 'Fail')])),
      h('p', { class: 'rg-help' }, `${m.changes} changes: ${m.planted} bad, ${m.goodChanges} good. Caught ${m.caught}, missed ${m.missed}, good changes blocked ${m.falseBlocks}. Today's code breaks ${m.baselineViolations} rules${m.baselineRed ? ', so the build is red before any change' : ''}.`),
      h('details', { class: 'rg-det', open: !all }, h('summary', {}, 'Every change and what your rules did with it'),
        table(['Change', 'Kind', 'What it does', 'Outcome', 'Rule that fired'], r.result.rows.map((x) => [x.id, x.bad ? 'Bad' : 'Good', x.note, h('strong', { class: x.outcome === 'caught' || x.outcome === 'passed' ? 'rg-good' : 'rg-bad' }, x.outcome), x.flags.length ? x.flags.slice(0, 3).join('; ') : 'none']))),
      h('p', { class: 'rg-receipt' }, `Receipt: engine ${r.rec.engine}, seed ${r.rec.seed}, input ${r.rec.inputHash.slice(0, 16)}…, result ${r.rec.resultHash.slice(0, 16)}…`)));
  }
  const b = state.runs.base, c = state.runs.changed;
  if (b && c) {
    const done = b.rec.verdicts.every((v) => v.pass) && c.rec.verdicts.every((v) => v.pass) && JSON.stringify(b.rules) === JSON.stringify(c.rules);
    if (done && !P.p.passed.both) P.update((x) => { x.passed.both = true; });
    out.append(h('section', { class: 'rg-proof' }, h('h3', {}, 'What you have shown'), h('p', {}, done ? 'Executed: one set of rules passed this week and next quarter, on the same seed. That shows the rules work in this model. Write the decision record below to show why, and a reviewer can ask you to defend it.' : 'Not yet: one set of rules must pass both runs. Compare the two results and see what the second condition exposes.'),
      h('div', { class: 'rg-actions' }, h('button', { type: 'button', class: 'btn btn-ghost', id: 'rg-export' }, 'Download my receipts'), server.enabled ? h('button', { type: 'button', class: 'btn btn-ghost', id: 'rg-verify' }, 'Check my results on the server') : null),
      h('p', { id: 'rg-verify-out', class: 'rg-help', 'aria-live': 'polite' })));
    $('#rg-export').addEventListener('click', exportReceipts);
    if (server.enabled) $('#rg-verify').addEventListener('click', verifyOnServer);
  }
}
async function verifyOnServer() {
  const o = $('#rg-verify-out'); o.textContent = 'Checking…'; const lines = [];
  for (const [kind, r] of Object.entries(state.runs)) {
    try {
      const res = await fetch('/api/range/verify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lab: LAB.id, kind, engine: D.ENGINE, seed: state.seed, controls: r.rules, claimed: { inputHash: r.rec.inputHash, resultHash: r.rec.resultHash } }) });
      const j = await res.json(); lines.push(`${kind === 'base' ? 'This week' : 'Next quarter'}: ${res.ok ? (j.verified ? 'the server re-ran it and the result matches' : 'the server re-ran it and the result does not match') : (j.error || 'could not be checked')}.`);
    } catch { lines.push(`${kind}: the server could not be reached.`); }
  }
  o.textContent = lines.join(' ');
}
function exportReceipts() {
  const data = { lab: LAB.id, engine: D.ENGINE, seed: state.seed, hintsUsed: P.p.hints, failedRuns: P.p.fails, help: summary(P.p), runs: Object.fromEntries(Object.entries(state.runs).map(([k, r]) => [k, { rules: r.rules, receipt: r.rec }])) };
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })), download: `range-${LAB.id}-receipts.json` });
  document.body.append(a); a.click(); a.remove();
  P.update((x) => { x.exported = true; });
}
function hintsInit() {
  const box = $('#rg-hints'); if (!box) return; box.textContent = '';
  const list = h('ol', { class: 'rg-hintlist' }), msg = h('p', { class: 'rg-help', id: 'rg-hint-msg', role: 'status' }), b = h('button', { type: 'button', class: 'btn btn-ghost' }, 'Show the next hint');
  const sync = () => { if (P.p.hints >= HINTS.length) { b.disabled = true; b.textContent = 'No more hints'; } };
  for (let i = 0; i < Math.min(P.p.hints, HINTS.length); i++) list.append(h('li', {}, HINTS[i])); // hints already seen stay visible after a reload
  b.addEventListener('click', () => {
    if (P.p.hints >= HINTS.length) return;
    if (!hintUnlocked(P.p.hints, P.p)) { msg.textContent = `The next hint unlocks ${hintRule(P.p.hints)}. Try something first: the hints are built to follow your attempts.`; return; }
    msg.textContent = ''; list.append(h('li', {}, HINTS[P.p.hints])); P.update((x) => { x.hints++; }); sync();
  });
  box.append(h('p', { class: 'rg-help' }, 'Hints start as questions and end with a clue. They unlock as you work, and the number you used is recorded in your downloaded receipts.'), b, msg, list); sync();
}
// The worked solution can load its rules into the design; the learner still runs them and writes the record.
document.addEventListener('range:apply', (e) => { state.rules = D.clampRules(e.detail); store.set('rules', state.rules); state.runs = {}; build(); });
mountSupport(P, { labId: LAB.id, hintTotal: HINTS.length });
