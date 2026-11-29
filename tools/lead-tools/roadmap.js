import { $, el } from '/kit/dom.js';
import { lintRoad, ROAD_CASES, ROAD_EXAMPLE } from './data.js';

const root = $('[data-road]');
const ta = $('[data-text]', root), out = $('[data-out]', root);
const render = () => {
  if (!ta.value.trim()) { out.replaceChildren(el('p', { class: 'muted' }, 'Paste your roadmap items, one per line, to check them.')); return; }
  const r = lintRoad(ta.value);
  if (!r.total) { out.replaceChildren(el('p', { class: 'verdict is-deny', role: 'status' }, 'No roadmap items found. Start each line with ROAD-1: and so on.')); return; }
  out.replaceChildren(
    el('p', { class: r.ok ? 'verdict is-allow' : 'verdict is-deny', role: 'status' }, `${r.finished} of ${r.total} ${tag} finished`),
    el('ul', { class: 'rules' }, ...r.rows.map((x) => el('li', { class: x.finished ? 'ok' : 'bad' }, `${x.id}: ${x.finished ? 'finished' : x.problems.join(' ')}`)), ...r.notes.map((n) => el('li', { class: 'bad' }, n))));
};
ta.addEventListener('input', render);
$('[data-example]', root).addEventListener('click', () => { ta.value = ROAD_EXAMPLE; render(); });
render();

const list = $('[data-cases]', root), score = $('[data-score]', root);
let right = 0, done = 0;
ROAD_CASES.forEach((s, n) => {
  const fb = el('p', { class: 'fb', role: 'status' });
  const btns = ['Finished', 'Not finished'].map((label) => el('button', { class: 'btn btn-ghost', type: 'button' }, label));
  btns.forEach((b, k) => b.addEventListener('click', () => {
    btns.forEach((x) => { x.disabled = true; });
    const ok = (k === 0) === s.finished; done++; if (ok) right++;
    fb.textContent = `${ok ? 'Correct.' : 'Not quite.'} ${s.why}`;
    score.textContent = `${right} of ${done} right`;
  }));
  list.append(el('li', { class: 'case' }, el('h3', {}, `${n + 1}.`), el('p', {}, s.text), el('div', { class: 'actions' }, ...btns), fb));
});
