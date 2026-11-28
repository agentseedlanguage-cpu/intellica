import { $, el } from '/kit/dom.js';
import { lintLog, LOG_EXAMPLE, LOG_CASES } from './data.js';

const root = $('[data-log]');
const ta = $('[data-text]', root), out = $('[data-out]', root);
const render = () => {
  if (!ta.value.trim()) { out.replaceChildren(el('p', { class: 'muted' }, 'Paste your decision log, one record per line, to check it.')); return; }
  const r = lintLog(ta.value);
  if (!r.total) { out.replaceChildren(el('p', { class: 'verdict is-deny', role: 'status' }, 'No records found. Start each line with ADR-0001: and so on.')); return; }
  out.replaceChildren(
    el('p', { class: r.ok ? 'verdict is-allow' : 'verdict is-deny', role: 'status' }, r.ok ? `${r.total} records, all links agree` : `${r.problems.length} problem${r.problems.length === 1 ? '' : 's'} in ${r.total} records`),
    el('ul', { class: 'rules' }, ...r.problems.map((p) => el('li', { class: 'bad' }, `${p.id}: ${p.msg}`))));
};
ta.addEventListener('input', render);
$('[data-example]', root).addEventListener('click', () => { ta.value = LOG_EXAMPLE; render(); });
render();

const list = $('[data-cases]', root), score = $('[data-score]', root);
let right = 0, done = 0;
LOG_CASES.forEach((s, n) => {
  const fb = el('p', { class: 'fb', role: 'status' });
  const btns = ['Consistent', 'Not consistent'].map((label) => el('button', { class: 'btn btn-ghost', type: 'button' }, label));
  btns.forEach((b, k) => b.addEventListener('click', () => {
    btns.forEach((x) => { x.disabled = true; });
    const ok = (k === 0) === s.ok; done++; if (ok) right++;
    fb.textContent = `${ok ? 'Correct.' : 'Not quite.'} ${s.why}`;
    score.textContent = `${right} of ${done} right`;
  }));
  list.append(el('li', { class: 'case' }, el('h3', {}, `${n + 1}.`), el('pre', {}, s.text), el('div', { class: 'actions' }, ...btns), fb));
});
