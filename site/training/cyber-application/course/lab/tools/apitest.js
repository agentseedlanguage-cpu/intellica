import { $, el } from '/kit/dom.js';
import { CONTROLS, CALLERS, makeWorld, handle, runSuite } from './data.js';

const root = $('[data-api]');
const ctl = $('[data-controls]', root), seedIn = $('[data-seed]', root), out = $('[data-out]', root), log = $('[data-log]', root), ids = $('[data-ids]', root);
let on = new Set(), world = makeWorld(1), seed = 1;
const boxes = CONTROLS.map((c) => {
  const cb = el('input', { type: 'checkbox', id: 'c-' + c.id });
  cb.addEventListener('change', () => { if (cb.checked) on.add(c.id); else on.delete(c.id); });
  return el('li', {}, el('label', { for: 'c-' + c.id }, cb, ' ' + c.name));
});
ctl.replaceChildren(...boxes);
const reseed = () => { seed = Math.max(1, Math.floor(Number(seedIn.value)) || 1); world = makeWorld(seed); ids.textContent = `Order ids this run: ${world.ids.map((i) => `${i} (${world.orders[i].owner})`).join(', ')}`; log.replaceChildren(); out.replaceChildren(); };
seedIn.addEventListener('change', reseed);
$('[data-reset]', root).addEventListener('click', reseed);
const who = $('[data-as]', root), method = $('[data-method]', root), path = $('[data-path]', root), body = $('[data-body]', root);
CALLERS.forEach((c) => who.append(el('option', { value: c }, c)));
$('[data-send]', root).addEventListener('click', () => {
  let b = {};
  if (body.value.trim()) { try { b = JSON.parse(body.value); } catch { log.prepend(el('li', { class: 'bad' }, 'The body is not valid JSON.')); return; } }
  const r = handle(world, on, { as: who.value, method: method.value, path: path.value.trim(), body: b });
  log.prepend(el('li', { class: r.status < 300 ? 'ok' : 'bad' }, `${who.value} ${method.value} ${path.value.trim()} → ${r.status} ${JSON.stringify(r.body)}`));
});
$('[data-run]', root).addEventListener('click', () => {
  const r = runSuite(seed, on);
  const row = (x) => el('li', { class: x.pass ? 'ok' : 'bad' }, `${x.pass ? 'Pass' : 'Fail'} ${x.id}: ${x.name} (status ${x.status}). ${x.why}`);
  out.replaceChildren(
    el('p', { class: r.ok ? 'verdict is-allow' : 'verdict is-deny', role: 'status' }, r.ok ? 'Every negative test is denied and every utility test works.' : `Failing: ${r.failed.join(', ')}. Switch on a control, or send a request by hand to see why.`),
    el('h3', {}, 'Negative tests (must be denied)'), el('ul', { class: 'rules' }, ...r.neg.map(row)),
    el('h3', {}, 'Utility tests (must still work)'), el('ul', { class: 'rules' }, ...r.util.map(row)));
});
reseed();
