import data from './scenarios-data.js';
const paper = document.querySelector('[data-paper]'), result = document.querySelector('[data-result]'), timerEl = document.querySelector('[data-timer]');
let current = null, picks = [], tick = null, endAt = 0;
const h = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); for (const k of kids) e.append(k); return e; };
function fmt(ms) { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
function start(n) {
  clearInterval(tick); current = data.mocks[n]; picks = current.map(() => null); result.replaceChildren(); paper.replaceChildren();
  endAt = Date.now() + data.minutes * 60000;
  const upd = () => { const left = endAt - Date.now(); timerEl.textContent = `Time left: ${fmt(left)} of ${data.minutes} minutes`; if (left <= 0) { clearInterval(tick); finish(); } };
  upd(); tick = setInterval(upd, 1000);
  current.forEach((sc, i) => {
    const fs = h('fieldset', { class: 'ac-note' }, h('legend', {}, `Scenario ${i + 1} (${sc.topic})`), h('p', {}, sc.stem));
    sc.options.forEach((o, k) => { const id = `s${i}o${k}`; const inp = h('input', { type: 'radio', name: `s${i}`, id }); inp.addEventListener('change', () => { picks[i] = k; }); fs.append(h('p', {}, inp, ' ', h('label', { for: id }, o.t))); });
    paper.append(fs);
  });
  const done = h('button', { class: 'btn btn-primary', type: 'button' }, 'Finish and score'); done.addEventListener('click', finish); paper.append(done);
}
function finish() {
  if (!current) return; clearInterval(tick);
  let total = 0; const max = current.length * 5;
  const rows = current.map((sc, i) => { const best = sc.options.find((o) => o.p === 5); const got = picks[i] == null ? null : sc.options[picks[i]]; total += got ? got.p : 0;
    return h('li', {}, h('strong', {}, `Scenario ${i + 1} (${sc.topic}): ${got ? got.p : 0} of 5 points`), h('br'), got ? `Your answer: ${got.why}` : 'Not answered.', h('br'), `Best answer: ${best.t} ${best.why}`); });
  const pct = Math.round((100 * total) / max);
  result.replaceChildren(h('h2', {}, 'Your result'), h('p', { class: 'verdict ' + (pct >= data.pass * 100 ? 'is-allow' : 'is-deny'), role: 'status' }, `${total} of ${max} points (${pct} percent). Pass guide: ${Math.round(data.pass * 100)} percent.`), h('ol', { class: 'ac-list' }, ...rows), h('p', { class: 'ac-fine' }, 'Read the reason for every answer, including the ones you got right. Retake the other paper after a few days.'));
  paper.querySelectorAll('input').forEach((i) => { i.disabled = true; });
}
document.querySelectorAll('[data-start]').forEach((b) => b.addEventListener('click', () => start(+b.dataset.start)));
