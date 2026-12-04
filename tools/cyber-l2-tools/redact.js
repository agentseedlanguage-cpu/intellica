import { $, el } from '/kit/dom.js';
import { RULES, makeLog, applyRules, scoreRedaction } from './data.js';

const root = $('[data-redact]');
const list = $('[data-rules]', root), seedIn = $('[data-seed]', root), before = $('[data-before]', root), after = $('[data-after]', root), out = $('[data-out]', root);
let on = new Set(), seed = 1;
list.replaceChildren(...RULES.map((r) => {
  const cb = el('input', { type: 'checkbox', id: 'r-' + r.id });
  cb.addEventListener('change', () => { if (cb.checked) on.add(r.id); else on.delete(r.id); draw(); });
  return el('li', {}, el('label', { for: 'r-' + r.id }, cb, ' ' + r.name));
}));
function draw() {
  seed = Math.max(1, Math.floor(Number(seedIn.value)) || 1);
  const log = makeLog(seed);
  before.textContent = log.lines.join('\n');
  after.textContent = applyRules(log.lines, on).join('\n');
  out.replaceChildren();
}
seedIn.addEventListener('change', draw);
$('[data-check]', root).addEventListener('click', () => {
  const r = scoreRedaction(seed, on);
  out.replaceChildren(
    el('p', { class: r.ok ? 'verdict is-allow' : 'verdict is-deny', role: 'status' }, r.ok ? `All ${r.planted} sensitive values are gone and every request id, order id and trace number you need for debugging is still there.` : `${r.leaked.length} of ${r.planted} sensitive values still show; ${r.lost.length} request or order ids were destroyed${r.traceKept ? '' : '; the trace numbers were destroyed'}.`),
    el('ul', { class: 'rules' },
      ...r.leaked.map((v) => el('li', { class: 'bad' }, `Still visible: ${v}`)),
      ...r.lost.map((v) => el('li', { class: 'bad' }, `Over-redacted, needed for debugging: ${v}`)),
      ...(r.traceKept ? [] : [el('li', { class: 'bad' }, 'Over-redacted: the numeric trace values engineers use to follow a request.')])));
});
draw();
