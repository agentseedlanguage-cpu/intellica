// "My pathway": the learner's progress through the six architecture levels, and a printable transcript.
// Interim design (no accounts yet): certificate IDs saved in this browser by each course are looked up on the public certificate
// service, so every line is checked by the server, not taken from the browser. See docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md.
import { $, el, storage } from '/kit/dom.js';
import { standing, standingLabel, tierText } from '/training/my-pathway/pathway-core.js';

const root = $('[data-pathway]');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (ms) => { const d = new Date(ms); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const ID = /^IC-[2-9A-HJ-NP-Z]{12}$/;
const KEY = (course) => `iw-cert-${course}`;
const read = (course) => { try { const v = JSON.parse(storage.get(KEY(course)) || ''); return v && ID.test(v.id) ? v : null; } catch { return null; } };

async function verify(id) {
  try {
    const res = await fetch(`/api/cert/${encodeURIComponent(id)}`);
    if (res.status === 404) return { missing: true };
    if (!res.ok) return { down: true };
    return await res.json();
  } catch { return { down: true }; }
}

async function load(levels) {
  const certs = []; let down = false;
  for (const l of levels) {
    const mine = read(l.id);
    if (!mine) continue;
    const c = await verify(mine.id);
    if (c.down) { down = true; continue; }
    if (c.missing || c.course !== l.id) continue;
    certs.push(c);
  }
  return { certs, down };
}

const pct = (a, b) => Math.round((100 * a) / b);
const bar = (label, a, b) => el('div', { class: 'pw-meter' }, el('p', { class: 'pw-meter-l' }, el('span', {}, label), el('b', {}, `${Math.min(a, b)} of ${b}`)),
  el('div', { class: 'pw-track', role: 'progressbar', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': String(b), 'aria-valuenow': String(Math.min(a, b)) }, el('i', { style: `width:${pct(Math.min(a, b), b)}%` })));

function levelRow(l, s, byCourse) {
  const c = byCourse.get(l.id), counted = c && s.counted.includes(c), off = c && !counted;
  const isNext = s.next && s.next.n === l.n;
  const status = counted ? el('span', { class: 'pw-st is-done' }, '✓ Completed') : off ? el('span', { class: 'pw-st is-off' }, 'In another name') : isNext ? el('span', { class: 'pw-st is-next' }, 'Next') : el('span', { class: 'pw-st' }, 'Not yet');
  return el('li', { class: 'pw-level' + (counted ? ' is-done' : '') },
    el('span', { class: 'pw-n', 'aria-hidden': 'true' }, String(l.n)),
    el('div', { class: 'pw-body' },
      el('h3', {}, el('a', { href: l.path }, `Level ${l.n}: ${l.title}`)), status,
      el('p', { class: 'muted small' }, `You build: ${l.capstone}`),
      c ? el('p', { class: 'small' }, `Issued ${longDate(c.issued)} · `, el('a', { href: `/training/certificate/?id=${c.id}` }, `Credential ${c.id}`)) : null,
      off ? el('p', { class: 'small' }, `This certificate is in the name “${c.name}”, so it is not counted here.`) : null));
}

function transcript(s, levels, byCourse) {
  const rows = s.counted.map((c) => ({ c, l: levels.find((x) => x.id === c.course) })).sort((a, b) => a.l.n - b.l.n);
  const earned = s.master ? s.masterDate : s.practitionerDate;
  const heading = s.master ? 'Intellica Architecture Master (working title)' : 'Intellica Architecture Practitioner (working title)';
  return el('article', { class: 'pw-transcript', 'data-transcript': s.master ? 'master' : 'practitioner', 'aria-label': 'Transcript' },
    el('p', { class: 'cert-issuer' }, 'Intellica Training · Software Architecture Academy'),
    el('h2', { class: 'pw-t-title' }, 'Transcript of completed levels'),
    el('p', { class: 'pw-t-name' }, s.holderName),
    el('p', {}, el('b', {}, standingLabel(s)), ` (${heading}), reached ${longDate(earned)}.`),
    el('table', { class: 'pw-t-table' },
      el('thead', {}, el('tr', {}, ['Level', 'Course', 'Completed', 'Record at issue', 'Capstone evidence'].map((h) => el('th', { scope: 'col' }, h)))),
      el('tbody', {}, rows.map(({ c, l }) => el('tr', {},
        el('td', {}, String(l.n)),
        el('td', {}, el('b', {}, l.title), el('br'), el('span', { class: 'small' }, `Credential ${c.id}`), el('br'), el('span', { class: 'small' }, `${location.origin}/training/certificate/?id=${c.id}`)),
        el('td', {}, longDate(c.issued)),
        el('td', { class: 'small' }, `${c.record.lessons} of ${c.record.lessonsTotal} lessons, ${c.record.sections} of ${c.record.sectionsTotal} lab sections, ${c.record.checks} of ${c.record.checksTotal} health checks, ${c.record.mastered} of ${c.record.questions} questions mastered. `, tierText(c.tier)),
        el('td', { class: 'small' }, l.capstone))))),
    s.master ? null : el('p', { class: 'small' }, `Levels not yet completed: ${levels.filter((l) => !s.held.includes(l.n)).map((l) => l.n).join(', ')}.`),
    el('p', { class: 'small pw-t-note' }, `Compiled on ${longDate(Date.now())} from the course certificates above, each of which can be confirmed at its own address. Course certificates show completion by the published rules and are self-reported unless marked “Assessed”. Nothing here is an accredited qualification or a degree, and it does not replace or count towards any external certification. Names on certificates are not proof of identity.`));
}

function addForm(levels, rerun) {
  const input = el('input', { type: 'text', inputmode: 'text', maxlength: '15', placeholder: 'IC-XXXXXXXXXXXX', 'aria-label': 'Credential ID', autocomplete: 'off' });
  const msg = el('p', { class: 'muted small', role: 'status' });
  const form = el('form', { class: 'pw-add' }, el('label', { class: 'muted small' }, 'Credential ID'), input, el('button', { class: 'btn btn-ghost', type: 'submit' }, 'Add'), msg);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = input.value.trim().toUpperCase();
    if (!ID.test(id)) { msg.textContent = 'That is not a credential ID. It looks like IC- followed by 12 characters.'; return; }
    msg.textContent = 'Checking…';
    const c = await verify(id);
    if (c.down) { msg.textContent = 'The certificate service is not reachable right now. Try again in a moment.'; return; }
    if (c.missing || !levels.some((l) => l.id === c.course)) { msg.textContent = 'No architecture certificate has this ID.'; return; }
    storage.set(KEY(c.course), JSON.stringify({ id: c.id, name: c.name }));
    rerun();
  });
  return el('details', { class: 'pw-more' }, el('summary', {}, 'Earned a certificate on another device?'), el('p', { class: 'muted small' }, 'Your progress is saved in the browser you studied in. Add a certificate ID here to bring it into this browser. Every ID is checked with the certificate service.'), form);
}

async function run() {
  let levels;
  try { levels = (await (await fetch('/training/my-pathway/levels.json')).json()).levels; } catch { root.replaceChildren(el('p', { class: 'lead', role: 'status' }, 'The pathway could not load. Please try again in a moment.')); return; }
  const { certs, down } = await load(levels);
  const s = standing(levels, certs), byCourse = new Map(certs.map((c) => [c.course, c]));
  root.replaceChildren(
    el('div', { class: 'pw-screen' },
      el('p', { class: 'lead' }, s.count === 0 ? 'Six levels, in any order. Finish three for Practitioner standing and all six for Master standing. Each level builds a real artefact, and your certificates are collected here.' : s.master ? 'You have completed all six levels.' : s.practitioner ? `Practitioner standing reached. ${s.toMaster} more ${s.toMaster === 1 ? 'level' : 'levels'} for Master standing.` : `${s.toPractitioner} more ${s.toPractitioner === 1 ? 'level' : 'levels'} for Practitioner standing.`),
      el('div', { class: 'pw-meters' }, bar('Practitioner (3 levels)', s.count, s.practitionerAt), bar('Master (all 6 levels)', s.count, s.total)),
      down ? el('p', { class: 'small', role: 'status' }, 'The certificate service did not answer for some levels, so they may be missing below. Reload in a moment.') : null,
      el('ol', { class: 'pw-levels' }, levels.map((l) => levelRow(l, s, byCourse))),
      s.mismatched.length ? el('p', { class: 'small' }, 'Certificates in a different name are shown but not counted: standing is worked out for the name on most of your certificates.') : null,
      s.practitioner ? el('div', { class: 'pw-actions' }, el('button', { class: 'btn btn-primary', type: 'button', 'data-print': '' }, 'Print or save the transcript as PDF')) : null,
      addForm(levels, run)),
    s.practitioner ? transcript(s, levels, byCourse) : null);
  const p = $('[data-print]', root); if (p) p.addEventListener('click', () => window.print());
}
run();
