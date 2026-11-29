// Hall of Achievement: learners who chose to list a certificate. Every entry links to its public verify page.
// Ranked by how many different courses a person has completed; an Assessed certificate (marked by Intellica) ranks above an equal self-reported one.
import { $, el } from '/kit/dom.js';
import { standing } from '/training/my-pathway/pathway-core.js';

const root = $('[data-hall]');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const short = (ms) => { const d = new Date(ms); return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const get = async (u) => (await fetch(u)).json();

async function run() {
  let hall, titles = {}, academies = [];
  try { hall = await get('/api/cert/hall'); } catch { root.replaceChildren(el('p', { class: 'lead', role: 'status' }, 'The hall is not reachable right now. Please try again in a moment.')); return; }
  try { titles = await get('/training/certificate/courses.json'); } catch { /* falls back to ids */ }
  for (const u of ['/training/my-pathway/levels.json', '/training/my-pathway/ai-for-business/levels.json', '/training/my-pathway/cyber-security/levels.json']) { try { academies.push(await get(u)); } catch { /* skip */ } }
  const people = hall.people || [];
  if (!people.length) { root.replaceChildren(el('p', { class: 'lead', role: 'status' }, 'The hall fills as learners list their certificates. After you claim a certificate you can list it from its card, and remove it at any time.')); return; }
  const rows = people.map((p, i) => {
    const standings = academies.map((a) => ({ a, s: standing(a.levels, p.certs.map((c) => ({ ...c, name: p.name, record: {} }))) })).filter((x) => x.s.practitioner);
    return el('li', { class: 'hall-row' },
      el('span', { class: 'pw-n', 'aria-hidden': 'true' }, String(i + 1)),
      el('div', { class: 'pw-body' },
        el('h3', {}, p.name),
        el('p', { class: 'small' }, `${p.count} ${p.count === 1 ? 'course' : 'courses'} completed${p.assessed ? `, ${p.assessed} assessed` : ''}`,
          ...standings.map((x) => el('span', { class: 'pw-st is-done hall-pill' }, `${x.a.academy.credential} ${x.s.master ? 'Master' : 'Practitioner'} standing`))),
        el('ul', { class: 'hall-certs' }, p.certs.map((c) => el('li', {}, el('a', { href: `/training/certificate/?id=${c.id}` }, titles[c.course] || c.course), ` · ${short(c.issued)}`, c.assessed ? el('span', { class: 'pw-st is-done hall-pill' }, 'Assessed') : null)))));
  });
  root.replaceChildren(el('ol', { class: 'pw-levels' }, rows));
}
run();
