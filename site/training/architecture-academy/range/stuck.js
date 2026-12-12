// Never-stuck layer for Range labs: saves progress in this browser, counts real working time, opens hints and the worked solution as the learner tries,
// and shows a checklist, a cheat sheet and a plain reading of each failed target. No network calls; nothing leaves the browser.
import { normalise, hintUnlocked, hintRule, solutionReady, checklist, nextStep, summary, isStuck, blank } from './stuck-logic.mjs';
import { helpFor } from './help.mjs';
export { hintUnlocked, hintRule, summary };

const $ = (s, r = document) => r.querySelector(s);
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (v === false || v == null) continue; if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}
export function createProgress(labId) {
  const key = 'range.' + labId + '.progress';
  let p; try { p = normalise(JSON.parse(localStorage.getItem(key))); } catch { p = blank(); }
  p.exported = (() => { try { return JSON.parse(localStorage.getItem(key)).exported === true; } catch { return false; } })();
  const subs = [];
  const save = () => { try { localStorage.setItem(key, JSON.stringify({ ...p })); } catch { /* storage may be blocked */ } };
  const api = {
    get p() { return p; },
    update(fn) { fn(p); save(); subs.forEach((f) => f(p)); },
    onChange(f) { subs.push(f); },
    reset() { p = blank(); p.exported = false; save(); subs.forEach((f) => f(p)); },
  };
  // Working time counts only while the page is visible and the learner has touched it in the last minute.
  let last = Date.now();
  for (const ev of ['pointerdown', 'keydown', 'input', 'scroll']) addEventListener(ev, () => { last = Date.now(); }, { passive: true });
  setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - last < 60000) api.update((x) => { x.activeMs += 5000; }); }, 5000);
  return api;
}
const setText = (el, t) => { if (el.textContent !== t) el.textContent = t; };
const words = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
const fmtMin = (ms) => { const m = Math.floor(ms / 60000); return m < 1 ? 'under a minute' : m + (m === 1 ? ' minute' : ' minutes'); };

export function mountSupport(P, { labId, hintTotal, labels = {} }) {
  const box = $('#rg-support'), help = helpFor(labId); if (!box || !help) return;
  box.textContent = '';
  const status = h('p', { class: 'rg-help' }), list = h('ol', { class: 'rg-steps' }), next = h('p', { class: 'rg-next' });
  const why = h('p', { class: 'rg-help', role: 'status' }), whyBox = h('div', {});
  const solMsg = h('p', { class: 'rg-help', role: 'status' }), solBody = h('div', { class: 'rg-sol' });
  let confirming = false;
  const solBtn = h('button', { type: 'button', class: 'btn btn-ghost' }, 'Show the worked solution');
  solBtn.addEventListener('click', () => {
    const p = P.p;
    if (!p.solutionShown && !solutionReady(p, hintTotal) && !confirming) { confirming = true; solMsg.textContent = 'You can open it now: it is yours to use. Opening it is recorded in your receipts, and you will still write the decision record in your own words. Choose the button again to open it. Or try one more run first; the hints are built to follow your attempts.'; solBtn.textContent = 'Yes, show the worked solution'; return; }
    P.update((x) => { x.solutionShown = true; }); confirming = false; solMsg.textContent = '';
  });
  const loadBtn = h('button', { type: 'button', class: 'btn btn-primary' }, 'Load these settings into my design');
  loadBtn.addEventListener('click', () => { P.update((x) => { x.solutionLoaded = true; }); document.dispatchEvent(new CustomEvent('range:apply', { detail: help.solution.controls })); solMsg.textContent = 'Loaded. Run your design to see the result, then write your record.'; });
  const resetBtn = h('button', { type: 'button', class: 'btn btn-ghost' }, 'Start this lab over');
  resetBtn.addEventListener('click', () => { P.reset(); location.reload(); });

  box.append(
    h('h3', {}, 'Your progress and help'), status, list, next,
    h('details', { class: 'rg-det' }, h('summary', {}, 'Cheat sheet'), h('ul', { class: 'rg-hintlist' }, help.cheat.map((x) => h('li', {}, x)))),
    h('details', { class: 'rg-det' }, h('summary', {}, 'Why did my last run fail?'), why, whyBox),
    h('details', { class: 'rg-det', id: 'rg-sol-det' }, h('summary', {}, 'Worked solution (when you are stuck)'),
      h('p', { class: 'rg-help' }, 'You are never locked out. The solution opens when you have really tried, or after one extra click. Using it is recorded in your receipts.'), solBtn, solMsg, solBody),
    h('p', { class: 'rg-help' }, 'Your progress is saved in this browser, so you can leave and come back. ', resetBtn));

  function render() {
    const p = P.p, rec = $('#rg-record-text'), items = checklist(p, rec ? words(rec.value) : 0), nx = nextStep(items);
    setText(status, `Saved in this browser. Working time so far: ${fmtMin(p.activeMs)}. Runs: ${p.runs}. Hints used: ${p.hints}.` + (isStuck(p) ? ' Stuck? Open “Why did my last run fail?” or the hints below, or ask for the worked solution.' : ''));
    list.replaceChildren(...items.map((it) => h('li', { class: it.done ? 'rg-done' : '' }, (it.done ? 'Done: ' : 'To do: ') + it.label)));
    setText(next, nx ? 'Next: ' + nx.label + '.' : 'Every step is done. ' + help.after[0]);
    if (!p.runs) setText(why, 'Run your design first: seeing it fail is the point. Then this box explains what each failed target means.');
    else if (!p.lastFailed.length) setText(why, 'Your last run passed. ' + (p.passed.both ? 'Both runs pass with one design. Now write your record.' : 'Run the other condition next.'));
    else setText(why, 'Your last run failed these targets. Here is how to read each one.');
    whyBox.replaceChildren(h('ul', { class: 'rg-hintlist' }, p.lastFailed.map((id) => h('li', {}, id + ': ' + (help.byScenario[id] || 'Compare this number with its target and change the control that drives it.')))));
    solBtn.hidden = p.solutionShown;
    if (p.solutionShown) {
      const rows = Object.entries(help.solution.controls).filter(([, v]) => typeof v !== 'object').map(([k, v]) => h('li', {}, (labels[k] || k) + ': ' + (v === true ? 'on' : v === false ? 'off' : v)));
      solBody.replaceChildren(h('p', {}, help.solution.why), rows.length ? h('ul', { class: 'rg-hintlist' }, rows) : null, loadBtn, h('h4', {}, 'After the solution'), h('ul', { class: 'rg-hintlist' }, help.after.map((x) => h('li', {}, x))));
    }
  }
  P.onChange(render); render();
  const rec = $('#rg-record-text'); if (rec) rec.addEventListener('input', render);
}
