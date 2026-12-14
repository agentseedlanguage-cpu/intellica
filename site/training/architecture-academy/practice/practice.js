// Page script for a do-it-now task. Reads data-task on #pr-root, builds the cases from a seed, checks answers in the browser, keeps state in localStorage.
import { TASKS_L1 } from './tasks-l1.mjs';
import { TASKS_L2 } from './tasks-l2.mjs';
import { TASKS_L3 } from './tasks-l3.mjs';
import { buildCase, check, solve, makeReceipt } from './engine.mjs';

const root = document.getElementById('pr-root');
const task = [...TASKS_L1, ...TASKS_L2, ...TASKS_L3].find((t) => t.id === root.dataset.task);
const KEY = `practice.${task.id}.state`;
const newSeed = () => (Math.floor(Math.random() * 1e9) >>> 0) || 1;
const words = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
let S;
const fresh = (seed) => ({ seed, answers: [null, null], fails: [0, 0], passed: [false, false], hints: 0, worked: 0, account: '' });
try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { S = null; }
if (!S || !Array.isArray(S.answers) || S.answers.length !== task.rounds.length) S = fresh(newSeed());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage may be unavailable */ } };
const cases = () => task.rounds.map((r, i) => buildCase(r, S.seed, `${task.id}:${i}`));
const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v); } for (const kid of kids.flat()) if (kid != null) e.append(kid.nodeType ? kid : document.createTextNode(kid)); return e; };
let results = [null, null];

function field(c, i, ans, locked) {
  const box = el('div');
  const set = (v) => { S.answers[i] = v; save(); };
  if (c.kind === 'spot') c.items.forEach((it, j) => box.append(el('label', { class: 'pr-item' }, el('input', { type: 'checkbox', checked: !!(ans && ans[j]), disabled: locked, onchange: (e) => { const a = (S.answers[i] || c.items.map(() => false)).slice(); a[j] = e.target.checked; set(a); } }), ' ' + it.t)));
  if (c.kind === 'match') c.items.forEach((it, j) => { const id = `m${i}-${j}`; box.append(el('div', { class: 'pr-item' }, el('label', { for: id }, it.t + ' '), el('select', { id, disabled: locked, onchange: (e) => { const a = (S.answers[i] || c.items.map(() => '')).slice(); a[j] = e.target.value; set(a); } }, el('option', { value: '' }, 'Choose...'), c.options.map((o) => el('option', { value: o, selected: ans && ans[j] === o }, o))))); });
  if (c.kind === 'lint') { box.append(el('p', {}, el('strong', {}, 'Original: '), c.source), el('label', { for: `t${i}` }, 'Your rewrite'), el('textarea', { id: `t${i}`, class: 'pr-text', disabled: locked, oninput: (e) => set(e.target.value) }, ans || '')); }
  if (c.kind === 'order') {
    const list = (ans && ans.length === c.given.length ? ans : c.given).slice();
    if (!ans) set(list);
    list.forEach((s, j) => box.append(el('div', { class: 'pr-row' }, el('span', {}, `${j + 1}. ${s}`), el('button', { type: 'button', class: 'btn btn-ghost', 'aria-label': `Move up: ${s}`, disabled: locked || j === 0, onclick: () => { [list[j - 1], list[j]] = [list[j], list[j - 1]]; set(list); draw(); } }, 'Up'), el('button', { type: 'button', class: 'btn btn-ghost', 'aria-label': `Move down: ${s}`, disabled: locked || j === list.length - 1, onclick: () => { [list[j + 1], list[j]] = [list[j], list[j + 1]]; set(list); draw(); } }, 'Down'))));
  }
  if (c.kind === 'choose') {
    box.append(el('p', {}, c.scenario));
    c.options.forEach((o) => box.append(el('label', { class: 'pr-opt' }, el('input', { type: 'radio', name: `o${i}`, checked: ans === o.id, disabled: locked, onchange: () => set(o.id) }), ' ' + o.label, el('br'), el('small', {}, Object.entries(o.v).map(([k, v]) => `${k}: ${v}`).join(' · ')))));
  }
  return box;
}

function draw() {
  const cs = cases();
  root.textContent = '';
  const open = (i) => i === 0 || S.passed[i - 1];
  cs.forEach((c, i) => {
    if (!open(i)) return;
    const r = results[i], locked = S.passed[i];
    const sec = el('section', { class: 'pr-round', 'aria-labelledby': `rh${i}` }, el('h2', { id: `rh${i}` }, i === 0 ? 'Round 1: do it' : 'Round 2: change the conditions'));
    if (c.change) sec.append(el('p', { class: 'pr-change' }, c.change));
    sec.append(el('p', {}, c.ask), field(c, i, S.answers[i], locked));
    if (r) { const ul = el('ul', { 'aria-label': 'Results' }); r.verdicts.forEach((v) => ul.append(el('li', { class: v.pass ? 'pr-item ok' : 'pr-item bad' }, (v.pass ? 'Right: ' : 'Not yet: ') + v.label, v.note && (v.pass || S.fails[i] >= 1) ? el('span', { class: 'pr-why' }, v.note) : null))); sec.append(ul); }
    if (locked) sec.append(el('p', { class: 'pr-msg' }, 'Round passed.'));
    else {
      sec.append(el('div', { class: 'pr-actions' }, el('button', { type: 'button', class: 'btn btn-primary', onclick: () => { const res = check(c, S.answers[i]); results[i] = res; if (res.pass) S.passed[i] = true; else S.fails[i]++; save(); draw(); } }, 'Check')));
      if (S.fails[i] >= 1) { const hs = task.hints.slice(0, Math.min(task.hints.length, S.fails[i])); S.hints = Math.max(S.hints, hs.length); sec.append(el('div', { class: 'pr-hints' }, el('strong', {}, 'Hints'), el('ul', {}, hs.map((h) => el('li', {}, h))))); }
      if (S.fails[i] >= 2) sec.append(el('div', { class: 'pr-actions' }, el('button', { type: 'button', class: 'btn btn-ghost', onclick: () => { if (confirm('Show the worked answer? It will be filled in and noted on your receipt.')) { S.answers[i] = solve(c); S.worked++; results[i] = check(c, S.answers[i]); S.passed[i] = true; save(); draw(); } } }, 'Show the worked answer')));
    }
    root.append(sec);
  });
  if (S.passed.every(Boolean)) {
    const sec = el('section', { class: 'pr-round', 'aria-labelledby': 'ah' }, el('h2', { id: 'ah' }, 'Say it in your words'), el('p', {}, task.account), el('label', { for: 'acc' }, 'Your answer (at least 8 words, kept in this browser)'), el('textarea', { id: 'acc', class: 'pr-text', oninput: (e) => { S.account = e.target.value; save(); dl.disabled = words(S.account) < 8; } }, S.account));
    const dl = el('button', { type: 'button', class: 'btn btn-primary', disabled: words(S.account) < 8, onclick: async () => {
      const rec = await makeReceipt(task, S.seed, S.answers, undefined, { hints: S.hints, worked: S.worked, fails: S.fails }, words(S.account));
      const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify(rec, null, 2)], { type: 'application/json' })), download: `practice-${task.id}-receipt.json` }); document.body.append(a); a.click(); a.remove();
    } }, 'Download receipt');
    sec.append(el('div', { class: 'pr-actions' }, dl));
    root.append(sec);
  }
  root.append(el('div', { class: 'pr-actions' }, el('button', { type: 'button', class: 'btn btn-ghost', onclick: () => { S = fresh(newSeed()); results = [null, null]; save(); draw(); } }, 'Try a new variant')));
}
draw();
