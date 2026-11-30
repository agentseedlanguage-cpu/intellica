// "Find your path" page: two questions, one recommended route, and the courses to leave out for now. Rules: start-core.js.
import { $, el } from '/kit/dom.js';
import { EXPERIENCE, goalsAvailable, recommend } from '/training/start/start-core.js';

const root = $('[data-start]');

const radio = (name, id, label, onPick) => {
  const input = el('input', { type: 'radio', name, value: id, id: `${name}-${id}` });
  input.addEventListener('change', () => onPick(id));
  return el('label', { class: 'st-opt', for: `${name}-${id}` }, input, el('span', {}, label));
};

const courseLink = (c) => el('a', { href: c.path }, c.title);

function result(r) {
  const unit = r.start.academy === 'aibusiness' ? 'course' : 'level';
  return el('div', { class: 'st-result', role: 'region', 'aria-label': 'Your recommended route', tabindex: '-1' },
    el('p', { class: 'eyebrow' }, 'Your route'),
    el('h2', {}, 'Start with ', courseLink(r.start)),
    el('p', { class: 'lead' }, r.reason),
    r.then.length ? el('div', {}, el('h3', {}, 'Then'), el('ol', { class: 'st-list' }, r.then.map((c) => el('li', {}, courseLink(c), c.lessons ? el('span', { class: 'muted small' }, ` · ${c.lessons} lessons`) : null)))) : null,
    r.skip.length ? el('div', {}, el('h3', {}, 'You can skip'), el('ul', { class: 'st-list' }, r.skip.map((s) => el('li', {}, courseLink(s.course), (s.check.length ? el('span', { class: 'small' }, ` if you can already: ${s.check.join(' ')}`) : null))))) : null,
    r.later.length ? el('div', {}, el('h3', {}, 'Leave for later'), el('ul', { class: 'st-list' }, r.later.map((s) => el('li', {}, courseLink(s.course), s.needs ? el('span', { class: 'small' }, ` expects: ${s.needs}`) : null)))) : null,
    el('p', { class: 'small' }, r.lessons ? `${r.lessons} lessons on this route. ` : '', 'Each course ends with a lab and a certificate you can verify. ', el('a', { href: '/training/my-pathway/' }, `See your ${unit}s and progress`), '.'));
}

function run(data) {
  const courses = data.courses;
  const goals = goalsAvailable(courses);
  const pick = { goal: '', exp: '' };
  const out = el('div', { 'aria-live': 'polite' });
  const show = () => {
    const r = pick.goal && pick.exp ? recommend(pick.goal, pick.exp, courses) : null;
    out.replaceChildren(...(r ? [result(r)] : []));
    if (r) out.firstChild.focus({ preventScroll: false });
  };
  root.replaceChildren(
    el('fieldset', { class: 'st-q' }, el('legend', {}, '1. What do you want to be able to do?'), ...goals.map((g) => radio('goal', g.id, g.label, (v) => { pick.goal = v; show(); }))),
    el('fieldset', { class: 'st-q' }, el('legend', {}, '2. Where are you now?'), ...EXPERIENCE.map((e) => radio('exp', e.id, e.label, (v) => { pick.exp = v; show(); }))),
    out);
}

fetch('/training/start/start.json').then((r) => r.json()).then(run).catch(() => root.replaceChildren(el('p', { class: 'lead', role: 'status' }, 'The guide could not load. Please try again in a moment.')));
