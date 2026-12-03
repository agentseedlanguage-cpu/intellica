import { $, el } from '/kit/dom.js';
import { PRINCIPALS, ACTIONS, startMatrix, runMatrix, cell } from './data.js';

const root = $('[data-matrix]');
const grid = $('[data-grid]', root), out = $('[data-out]', root);
let m = startMatrix();
const box = (p, a) => {
  const cb = el('input', { type: 'checkbox', 'aria-label': `${p}: ${a}` });
  cb.checked = m[cell(p, a)];
  cb.addEventListener('change', () => { m[cell(p, a)] = cb.checked; });
  return cb;
};
const table = el('table', { class: 'tbl' },
  el('thead', {}, el('tr', {}, el('th', {}, 'Principal'), ...ACTIONS.map((a) => el('th', {}, a)))),
  el('tbody', {}, ...PRINCIPALS.map((p) => el('tr', {}, el('th', { scope: 'row' }, p), ...ACTIONS.map((a) => el('td', {}, box(p, a)))))));
grid.replaceChildren(table);
const reset = $('[data-reset]', root);
reset.addEventListener('click', () => { m = startMatrix(); table.querySelectorAll('tbody tr').forEach((tr, i) => tr.querySelectorAll('input').forEach((cb, j) => { cb.checked = m[cell(PRINCIPALS[i], ACTIONS[j])]; })); out.replaceChildren(); });
$('[data-run]', root).addEventListener('click', () => {
  const r = runMatrix(m);
  const row = (x) => el('li', { class: x.pass ? 'ok' : 'bad' }, `${x.pass ? 'Pass' : 'Fail'}: ${x.p} / ${x.a}. ${x.why}`);
  out.replaceChildren(
    el('p', { class: r.ok ? 'verdict is-allow' : 'verdict is-deny', role: 'status' }, r.ok ? `All tests pass with ${r.allowed} permissions granted.` : 'Some tests fail. Fix the matrix and run them again.'),
    el('h3', {}, 'Negative tests (must be denied)'), el('ul', { class: 'rules' }, ...r.neg.map(row)),
    el('h3', {}, 'Utility tests (must still work)'), el('ul', { class: 'rules' }, ...r.util.map(row)),
    el('p', { class: 'muted' }, r.excess.length ? `${r.excess.length} granted permission${r.excess.length === 1 ? ' is' : 's are'} beyond the lesson’s model answer: ${r.excess.map((x) => `${x[0]} / ${x[1]}`).join('; ')}. Passing the tests is not the same as least privilege.` : 'No grants beyond the lesson’s model answer.'));
});
