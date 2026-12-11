// Agent-incident Range lab page (Cyber Level 4): a seeded 60-minute incident. The learner advances a clock, reads telemetry, takes actions and is scored; a receipt records the inputs.
// No network calls: everything runs in the browser. Inline styles are avoided (the content security policy forbids them); markup uses classes from the Range stylesheet.
import { ACTIONS, MINUTES, VECTOR_LABEL, CHANGED, ENGINE, variant, telemetry, evaluate, judge, receipt } from './incident.mjs';

const $ = (s, r = document) => r.querySelector(s);
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (v === false || v == null) continue; if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}
const KEY = 'range.agent-incident.';
const store = { get(k, d) { try { const v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch { /* storage may be blocked */ } } };

const state = { seed: store.get('seed', null), changed: false, now: 0, actions: [], done: false, hints: 0, last: null };
if (!Number.isInteger(state.seed)) { state.seed = (Date.now() % 90000) + 10000; store.set('seed', state.seed); }

const root = $('#lab-root');
if (root) build();

function build() {
  root.textContent = '';
  const seedIn = h('input', { type: 'number', id: 'in-seed', value: state.seed, min: 1, max: 999999 });
  seedIn.addEventListener('change', () => { state.seed = Math.max(1, Math.min(999999, Math.floor(Number(seedIn.value)) || state.seed)); seedIn.value = state.seed; store.set('seed', state.seed); restart(); });
  const mode = h('select', { id: 'in-mode', 'aria-describedby': 'in-mode-help' }, h('option', { value: 'base' }, 'The first incident'), h('option', { value: 'changed' }, 'The changed condition'));
  mode.addEventListener('change', () => { state.changed = mode.value === 'changed'; restart(); });
  const head = h('form', { class: 'rg-controls', id: 'in-setup' }, h('h3', {}, 'Set up your run'),
    h('div', { class: 'rg-seed' }, h('label', { for: 'in-seed' }, 'Your seed'), seedIn, h('p', { class: 'rg-help' }, 'The seed decides the cause, the start minute and the leak rate. The same seed always gives the same incident.')),
    h('div', { class: 'rg-row' }, h('label', { for: 'in-mode' }, 'Which run'), mode, h('p', { class: 'rg-help', id: 'in-mode-help' }, 'Run the first incident, then the changed condition on the same seed. ' + CHANGED.label)),
    h('div', { class: 'rg-actions' }, h('button', { type: 'button', class: 'btn btn-primary', id: 'in-start' }, 'Start again from minute 0')));
  head.addEventListener('submit', (e) => e.preventDefault());
  head.querySelector('#in-start').addEventListener('click', restart);
  const play = h('div', { id: 'in-play', class: 'rg-controls' });
  root.append(head, play, h('div', { id: 'in-results', class: 'rg-results', 'aria-live': 'polite' }));
  hintsInit(); restart();
}

/* A fresh, unstarted run shows nothing that depends on the seed, so it is not repainted: repainting replaced the buttons between a click's press and release, and a learner who typed a seed and clicked "Run to minute 60" straight away got no result. */
function restart() { const fresh = state.now === 0 && !state.actions.length && !state.done && !!$('#in-clock'); state.now = 0; state.actions = []; state.done = false; state.last = null; const r = $('#in-results'); if (r) r.textContent = ''; if (!fresh) paintPlay(); }

function paintPlay() {
  const box = $('#in-play'); box.textContent = '';
  const feed = telemetry(state.seed, state.changed, state.now), live = evaluate(state.seed, state.changed, state.actions, Math.max(1, state.now));
  box.append(h('h3', { id: 'in-clock' }, `Minute ${state.now} of ${MINUTES}`),
    h('p', { class: 'rg-live', id: 'in-live', 'aria-live': 'polite' }, state.now === 0 ? 'The clock has not started. Advance it to see the first telemetry.' : `So far: ${live.recordsExposed} records exposed, ${live.disruption} units of business disruption.`),
    h('h4', {}, 'Telemetry'), h('ul', { id: 'in-feed', class: 'rg-hintlist' }, feed.length ? feed.map((e) => h('li', {}, h('strong', {}, `Minute ${e.t}. `), e.text)) : h('li', {}, 'Nothing yet.')));
  if (state.done) return;
  const act = h('select', { id: 'in-action' }, ACTIONS.map((a) => h('option', { value: a.id }, a.label)));
  const tgt = h('select', { id: 'in-target', 'aria-label': 'Target' });
  const help = h('p', { class: 'rg-help', id: 'in-help' });
  const refresh = () => { const a = ACTIONS.find((x) => x.id === act.value); tgt.textContent = ''; for (const t of a.targets) tgt.append(h('option', { value: t }, t)); tgt.hidden = a.targets.length === 0; help.textContent = a.help + (a.cost ? ' Disruption per minute: ' + Object.entries(a.cost).map(([k, v]) => `${k} ${v}`).join(', ') + '.' : ''); };
  act.addEventListener('change', refresh); refresh();
  const doIt = h('button', { type: 'button', class: 'btn btn-primary', id: 'in-do' }, 'Do it now');
  doIt.addEventListener('click', () => { const a = ACTIONS.find((x) => x.id === act.value); state.actions.push({ t: Math.min(state.now, MINUTES - 1), action: a.id, target: a.targets.length ? tgt.value : '' }); paintPlay(); const l = $('#in-action'); if (l) l.focus(); });
  const adv = (n, id) => { const b = h('button', { type: 'button', class: 'btn btn-ghost', id }, `Advance ${n} minute${n === 1 ? '' : 's'}`); b.addEventListener('click', () => { state.now = Math.min(MINUTES, state.now + n); if (state.now >= MINUTES) finish(); else paintPlay(); }); return b; };
  const fin = h('button', { type: 'button', class: 'btn btn-ghost', id: 'in-finish' }, 'Run to minute 60 and score'); fin.addEventListener('click', finish);
  box.append(h('h4', {}, 'Your next action, at minute ' + state.now), h('div', { class: 'rg-row' }, h('label', { for: 'in-action' }, 'Action'), act, tgt, help),
    h('div', { class: 'rg-actions' }, doIt, adv(1, 'in-adv1'), adv(2, 'in-adv2'), adv(5, 'in-adv5'), fin));
  box.append(h('h4', {}, 'What you have done'), state.actions.length ? table(['Minute', 'Action', 'Target'], state.actions.map((a) => [a.t, ACTIONS.find((x) => x.id === a.action).label, a.target || ''])) : h('p', { class: 'rg-help' }, 'Nothing yet.'));
}

async function finish() {
  state.now = MINUTES; state.done = true;
  const rec = await receipt(state.seed, state.changed, state.actions); state.last = rec; paintPlay(); paintResults(rec);
}

function paintResults(rec) {
  const out = $('#in-results'); out.textContent = '';
  const m = rec.metrics, all = rec.passed, v = variant(state.seed);
  out.append(h('section', { class: 'rg-run', 'aria-labelledby': 'in-h-res' }, h('h3', { id: 'in-h-res' }, state.changed ? 'Result: the changed condition' : 'Result: the first incident'),
    h('p', { class: all ? 'rg-good' : 'rg-bad' }, all ? 'All scenarios pass.' : rec.verdicts.filter((x) => !x.pass).length + ' of ' + rec.verdicts.length + ' scenarios fail.'),
    table(['Scenario', 'Verdict'], rec.verdicts.map((x) => [`${x.id}: ${x.label}`, h('strong', { class: x.pass ? 'rg-good' : 'rg-bad' }, x.pass ? 'Pass' : 'Fail')])),
    h('details', { class: 'rg-det', open: true }, h('summary', {}, 'The numbers and the truth of this incident'),
      table(['Measure', 'Value'], [['Real cause', VECTOR_LABEL[v.vector]], ['Leak began at minute', v.start], ['Records a minute while leaking', v.rate], ['Records exposed', m.recordsExposed], ['Minutes from start to quiet', m.minutesToContain == null ? 'never' : m.minutesToContain], ['Business disruption (units)', m.disruption], ['Evidence snapshot first', m.evidencePreserved ? 'yes' : 'no'], ['Cause removed', m.eradicated ? 'yes' : 'no'], ['Service restored with no leak', m.recovered ? 'yes' : 'no'], ['Diagnosis correct', m.diagnosisCorrect ? 'yes' : 'no'], ['Told in time', m.notifiedInTime ? 'yes' : 'no']])),
    h('p', { class: 'rg-receipt' }, `Receipt: engine ${rec.engine}, seed ${rec.seed}, input ${rec.inputHash.slice(0, 16)}…, result ${rec.resultHash.slice(0, 16)}…`),
    h('div', { class: 'rg-actions' }, h('button', { type: 'button', class: 'btn btn-ghost', id: 'in-export' }, 'Download my receipt'))));
  $('#in-export').addEventListener('click', () => exportReceipt(rec));
}

const table = (head, rows) => h('div', { class: 'ac-scroll' }, h('table', { class: 'ac-table' }, h('thead', {}, h('tr', {}, head.map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, rows.map((r) => h('tr', {}, r.map((c) => h('td', {}, c)))))));
function exportReceipt(rec) {
  const data = { ...rec, hintsUsed: state.hints, note: 'Re-run with node tools/cyber-l4-tools/verify-receipt.mjs <file>' };
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })), download: `range-agent-incident-${state.changed ? 'changed' : 'first'}-receipt.json` });
  document.body.append(a); a.click(); a.remove();
}
const HINTS = [
  'Before you act: what do you know so far, and what would you need to know to choose a containment that fits? How many minutes of leaking is acceptable while you read the next line of telemetry?',
  'The first alert says something is wrong, not what. The second line of telemetry usually shows which channel or identity is involved. Which of your actions would stop that channel and nothing else?',
  'Containment only works if it fits the cause. Quarantining an agent does nothing against a stolen token, and revoking a token does nothing against a poisoned tool. Take the snapshot before any restart, purge or registry restore, and do not restore service until the cause is removed.',
  'For a changed tool description, disable that one tool, restore the approved registry entry and rotate the publishing key. For a poisoned memory entry, take a snapshot, then purge the entry. For a stolen credential, revoke the token, then reissue it. In the changed condition, wait for the minute 22 clue, purge the dormant entry and only then restore service.',
];
function hintsInit() {
  const box = $('#in-hints'); if (!box) return; box.textContent = '';
  const list = h('ol', { class: 'rg-hintlist' }), b = h('button', { type: 'button', class: 'btn btn-ghost' }, 'Show a hint');
  b.addEventListener('click', () => { if (state.hints < HINTS.length) list.append(h('li', {}, HINTS[state.hints++])); if (state.hints >= HINTS.length) { b.disabled = true; b.textContent = 'No more hints'; } });
  box.append(h('p', { class: 'rg-help' }, 'Hints are optional and one at a time. The number you used is recorded in your downloaded receipt.'), b, list);
}
export { ENGINE, judge };
