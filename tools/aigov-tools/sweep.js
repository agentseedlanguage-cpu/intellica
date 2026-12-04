import { $, el } from '/kit/dom.js';
import { makeCase, publicCase, score, judge, receipt, receiptLine, ROUTES, ROUTE_LABEL, DATA, SCENARIOS } from './sweep-core.js';

const root = $('[data-sweep]');
const SEED_KEY = 'iag-sweep-seed';
const sha256 = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
let seed;
try { seed = Number(localStorage.getItem(SEED_KEY)); } catch { seed = 0; }
if (!Number.isInteger(seed) || seed < 1) seed = (crypto.getRandomValues(new Uint32Array(1))[0] % 90000) + 1;
const save = () => { try { localStorage.setItem(SEED_KEY, String(seed)); } catch { /* storage may be unavailable */ } };

const table = $('[data-table]', root), out = $('[data-out]', root), seedEl = $('[data-seed]', root);
const rows = new Map();
function build() {
  save(); seedEl.textContent = String(seed); out.replaceChildren(); rows.clear();
  const c = publicCase(seed);
  table.replaceChildren(...c.items.map((it) => {
    const kind = el('select', { 'aria-label': `${it.id}: is this AI use?` }, el('option', { value: '' }, 'Not AI'), ...ROUTES.map((r) => el('option', { value: r }, ROUTE_LABEL[r])));
    const data = el('select', { 'aria-label': `${it.id}: data class`, disabled: '' }, ...DATA.map((d) => el('option', { value: d }, d)));
    kind.addEventListener('change', () => { if (kind.value) data.removeAttribute('disabled'); else data.setAttribute('disabled', ''); });
    const fb = el('p', { class: 'fb', role: 'status' });
    rows.set(it.id, { kind, data, fb });
    return el('li', { class: 'case' }, el('h3', {}, `${it.id} · ${it.sourceLabel}`), el('p', {}, it.text), el('div', { class: 'actions' }, kind, data), fb);
  }));
}
build();
$('[data-new]', root).addEventListener('click', () => { seed += 1; build(); });
$('[data-check]', root).addEventListener('click', async () => {
  const c = makeCase(seed), answers = {};
  for (const [id, r] of rows) answers[id] = r.kind.value ? { ai: true, route: r.kind.value, data: r.data.value } : { ai: false };
  const res = score(c, answers), verdicts = judge(res, SCENARIOS), rc = await receipt({ seed, answers, sha256 });
  const byItem = Object.fromEntries(res.detail.map((d) => [d.item, d]));
  for (const it of c.items) {
    const d = byItem[it.id], r = rows.get(it.id);
    r.fb.textContent = d ? (d.result === 'found' ? `AI use found: ${d.truth.name}. Route ${d.routeOk ? 'right' : 'wrong, it was: ' + ROUTE_LABEL[d.truth.route]}. Data ${d.dataOk ? 'right' : 'wrong, it was: ' + d.truth.data}.` : d.result === 'missed' ? `Missed: this line shows ${d.truth.name} (${ROUTE_LABEL[d.truth.route]}, ${d.truth.data} data).` : 'False alarm: nothing in this line is an AI use.') : '';
  }
  const line = receiptLine(rc);
  const copy = el('button', { class: 'btn btn-ghost', type: 'button' }, 'Copy the receipt line');
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(line); copy.textContent = 'Copied'; } catch { copy.textContent = 'Select the line and copy it'; } });
  out.replaceChildren(
    el('p', { class: rc.passed ? 'verdict is-allow' : 'verdict is-deny', role: 'status' }, rc.passed ? 'Sweep passed' : 'Sweep not passed yet'),
    el('ul', { class: 'rules' }, ...verdicts.map((v) => el('li', { class: v.pass ? 'ok' : 'bad' }, `${v.label}: ${v.pass ? 'met' : 'not met'} (${v.metric === 'falseAlarms' ? v.value : Math.round(v.value * 100) + ' percent'})`))),
    el('p', {}, 'Paste this line into your pack so that your lab shows what you did:'), el('pre', {}, line), copy);
});
