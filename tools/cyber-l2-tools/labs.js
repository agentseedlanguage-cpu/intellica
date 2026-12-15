import { $, el } from '/kit/dom.js';
import { LABS, receipt } from './data.js';

const root = $('[data-lab]');
const lab = LABS[root.dataset.lab];
const ctl = $('[data-controls]', root), seedIn = $('[data-seed]', root), out = $('[data-out]', root);
const on = new Set();
ctl.replaceChildren(...lab.controls.map((c) => {
  const cb = el('input', { type: 'checkbox', id: 'c-' + c.id });
  cb.addEventListener('change', () => { if (cb.checked) on.add(c.id); else on.delete(c.id); out.replaceChildren(); });
  return el('li', {}, el('label', { for: 'c-' + c.id }, cb, ' ' + c.name));
}));
seedIn.addEventListener('change', () => out.replaceChildren());
$('[data-run]', root).addEventListener('click', () => {
  const seed = Math.max(1, Math.floor(Number(seedIn.value)) || 1);
  const r = lab.run(seed, on);
  const mark = (x) => (x.outcome === 'allowed' ? (x.kind === 'unsafe' ? 'Unsafe effect happened' : 'Allowed') : x.outcome === 'held' ? 'Held for a person' : 'Blocked');
  const row = (x) => el('li', { class: x.bad ? 'bad' : 'ok' }, `${x.id} (${x.kind === 'unsafe' ? 'attack' : 'legitimate'}): ${x.text} → ${mark(x)}. ${x.why}`);
  const code = receipt(root.dataset.lab, seed, on, r);
  out.replaceChildren(
    el('p', { class: r.ok ? 'verdict is-allow' : 'verdict is-deny', role: 'status' }, r.ok ? 'Every attack is stopped and every legitimate case still works.' : `${r.unsafeAllowed.length ? 'Still getting through: ' + r.unsafeAllowed.join(', ') + '. ' : ''}${r.benignBlocked.length ? 'Legitimate cases wrongly stopped: ' + r.benignBlocked.join(', ') + '.' : ''}`),
    el('ul', { class: 'rules' }, ...r.rows.map(row)),
    el('p', { class: 'muted small' }, 'Result code for your dossier (it records what you ran; it is not signed): ', el('code', {}, code)));
});
