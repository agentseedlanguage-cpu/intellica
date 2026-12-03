import { $, el } from '/kit/dom.js';
import { TRACES, scoreTrace } from './data.js';

const root = $('[data-packets]');
const pick = $('[data-pick]', root), list = $('[data-lines]', root), out = $('[data-out]', root), btn = $('[data-check]', root);
let marked = new Set(), id = TRACES[0].id;
const draw = () => {
  const t = TRACES.find((x) => x.id === id);
  marked = new Set();
  out.replaceChildren();
  list.replaceChildren(...t.lines.map((l, i) => {
    const cb = el('input', { type: 'checkbox', id: `ln${i}` });
    cb.addEventListener('change', () => { if (cb.checked) marked.add(i); else marked.delete(i); });
    return el('li', { class: 'case' }, el('label', { for: `ln${i}` }, cb, ` ${i + 1}. `, el('strong', {}, l[0]), ` ${l[1]}: ${l[2]}`));
  }));
};
TRACES.forEach((t) => pick.append(el('option', { value: t.id }, t.title)));
pick.addEventListener('change', () => { id = pick.value; draw(); });
btn.addEventListener('click', () => {
  const r = scoreTrace(id, marked), t = TRACES.find((x) => x.id === id);
  out.replaceChildren(
    el('p', { class: r.perfect ? 'verdict is-allow' : 'verdict is-deny', role: 'status' }, `${r.hits.length} of ${r.hits.length + r.missed.length} problems found, ${r.falseAlarms.length} false alarm${r.falseAlarms.length === 1 ? '' : 's'}`),
    el('ul', { class: 'rules' },
      ...r.problems.map((p) => el('li', { class: r.hits.includes(p.line) ? 'ok' : 'bad' }, `Line ${p.line + 1}: ${p.name}. ${p.fix}${r.hits.includes(p.line) ? '' : ' (you missed this one)'}`)),
      ...r.falseAlarms.map((i) => el('li', { class: 'bad' }, `Line ${i + 1}: ${t.lines[i][2]} is normal for this system.`))));
});
draw();
