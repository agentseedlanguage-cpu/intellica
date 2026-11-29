// "Your certificate" card on My course: shows progress against the criteria, and lets the learner claim the certificate.
import { el, storage } from '/kit/dom.js';
import { certProgress } from '/training/software-architecture-foundations/course/board-core.js';
import { certInputs } from '/training/software-architecture-foundations/course/board.js';

const KEY = (course) => `iw-cert-${course}`;
const saved = (course) => { try { return JSON.parse(storage.get(KEY(course)) || ''); } catch { return null; } };

export async function certificateCard(root, { course, title, lessons, lessonsTotal, name, proof }) {
  const inp = await certInputs();
  const rec = { lessons, lessonsTotal, sections: inp.sections, sectionsTotal: 14, checks: inp.checks, checksTotal: 6, mastered: inp.mastered, questions: inp.questions };
  const p = certProgress(rec);
  const row = (label, now, of, ok) => el('li', {}, el('span', {}, label), el('span', { class: ok ? 'ok' : '' }, `${ok ? '✓ ' : ''}${now} of ${of}`));
  const list = el('ul', { class: 'cc-list' },
    row('Lessons finished', lessons, lessonsTotal, p.met.lessons),
    row('Lab sections written', rec.sections, 14, rec.sections >= 14),
    row('Lab health checks passed', rec.checks, 6, rec.checks >= 6),
    row('Check questions mastered', rec.mastered, `${rec.questions} (need ${p.need})`, p.met.questions));
  const box = el('div', { class: 'cc-box' });
  const mine = saved(course);
  // Public Hall of Achievement: off unless the learner turns it on, and they can turn it off again. Only name, course, date and ID are shown.
  const hallControl = (c) => {
    const msg = el('p', { class: 'muted small', role: 'status' }), btn = el('button', { class: 'btn btn-ghost', type: 'button' });
    const paint = () => { btn.textContent = c.listed ? 'Remove me from the Hall of Achievement' : 'List me on the Hall of Achievement'; msg.textContent = c.listed ? 'Your name and this certificate are listed publicly.' : 'Not listed. Listing shows your name, this course and the date, with a link to verify it.'; };
    paint();
    btn.addEventListener('click', async () => {
      btn.disabled = true; msg.textContent = 'Saving…';
      try {
        const res = await fetch('/api/cert/list', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: c.id, proof: await proof(), listed: !c.listed }) });
        if (!res.ok) { msg.textContent = (await res.json().catch(() => ({}))).error || 'Could not save that right now. Try again later.'; }
        else { c.listed = !c.listed; storage.set(KEY(course), JSON.stringify(c)); paint(); }
      } catch { msg.textContent = 'Could not reach the certificate service. Try again in a moment.'; }
      btn.disabled = false;
    });
    return [btn, el('a', { class: 'muted small', href: '/training/hall/' }, 'See the Hall of Achievement'), msg];
  };
  const show = (c) => box.replaceChildren(
    el('p', { class: 'cc-done' }, `Certificate issued to ${c.name}.`),
    el('p', { class: 'muted small' }, `Credential ID ${c.id}`),
    el('a', { class: 'btn btn-primary', href: `/training/certificate/?id=${c.id}` }, 'View, share and add to LinkedIn'),
    ...hallControl(c));
  if (mine && mine.id) show(mine);
  else if (!p.earned) box.append(el('p', { class: 'muted small' }, 'Finish every lesson and the lab, and master at least 70% of the check questions. Your progress updates as you work.'));
  else {
    const input = el('input', { type: 'text', maxlength: '60', value: name || '', 'aria-label': 'Name on the certificate', autocomplete: 'name' });
    const msg = el('p', { class: 'muted small', role: 'status' });
    const btn = el('button', { class: 'btn btn-primary', type: 'submit' }, 'Claim my certificate');
    const listBox = el('input', { type: 'checkbox', id: 'cc-list' });
    const privacy = el('p', { class: 'muted small' }, 'Your name, the course and the date go on a public verification page that anyone with the credential ID can open. Listing on the Hall of Achievement is a separate choice below, and you can ask us to remove your name at any time.');
    const form = el('form', { class: 'cc-row' }, el('p', { class: 'cc-done' }, 'You have met every requirement.'), el('label', { class: 'muted small' }, 'Name to print on the certificate'), input, privacy,
      el('label', { class: 'muted small', for: 'cc-list' }, listBox, ' List my name and this certificate on the public Hall of Achievement (you can remove it later)'), btn, msg);
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); btn.disabled = true; msg.textContent = 'Issuing…';
      try {
        const res = await fetch('/api/cert/issue', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ course, name: input.value, proof: await proof(), record: { lessons, sections: rec.sections, checks: rec.checks, mastered: rec.mastered }, listed: listBox.checked }) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok) { msg.textContent = out.error || 'Certificates are not available right now. Try again later.'; btn.disabled = false; return; }
        const c = { id: out.id, name: input.value.trim().replace(/\s+/g, ' '), listed: listBox.checked };
        storage.set(KEY(course), JSON.stringify(c)); show(c);
      } catch { msg.textContent = 'Could not reach the certificate service. Try again in a moment.'; btn.disabled = false; }
    });
    box.append(form);
  }
  root.replaceChildren(el('h2', {}, 'Your certificate'), el('p', { class: 'muted small' }, `${title}. Verifiable, and ready for LinkedIn.`), list, box);
}
