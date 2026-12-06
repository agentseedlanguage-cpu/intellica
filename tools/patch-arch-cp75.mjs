#!/usr/bin/env node
// cp75 (arch lane): wires the Level 4 Range lab, the Range labs hub, the "exams" section and the stats layout into shared files by exact-match edits.
// Each edit is skipped when already applied; a missing anchor skips that edit with a warning. Safe to run twice. Run from the repo root.
import fs from 'node:fs';
let failed = 0;
function edit(file, mark, fn, optional) {
  if (!fs.existsSync(file)) { console.warn(`skipped ${file}: does not exist`); if (!optional) failed++; return; }
  const src = fs.readFileSync(file, 'utf8');
  if (src.includes(mark)) { console.log(`already patched ${file} (${mark.slice(0, 40)})`); return; }
  const out = fn(src);
  if (out === false) { console.warn(`skipped ${file}: anchor not present or not unique (${mark.slice(0, 40)})`); if (!optional) failed++; return; }
  fs.writeFileSync(file, out); console.log(`patched ${file}`);
}
const once = (s, a) => { const i = s.indexOf(a); return i >= 0 && i === s.lastIndexOf(a) ? i : -1; };
const rep = (s, a, b) => (once(s, a) < 0 ? false : s.replace(a, () => b));
const A = 'tools/build-arch-academy.mjs';

edit(A, "['range/', 'Range labs']", (s) => rep(s, "['range/lunchtime-spike/', 'Range lab']", "['range/', 'Range labs']"));
edit(A, "'Try a lab free'", (s) => rep(s, "btn('#levels', 'See the six levels'), 'Software architecture", "btn('#levels', 'See the six levels') + btn(`${BASE}range/`, 'Try a lab free'), 'Software architecture"));
edit(A, "sect('exams'", (s) => rep(s, "    + sect('levels', 'The six levels', ",
  "    + sect('exams', 'Prepare for the exams that matter', 'Each level is independent self-study built on the public topics of an external exam or evidence route. Exams are booked separately with their certification bodies; credit towards iSAQB schemes is awarded through iSAQB-accredited providers.',\n" +
  "      `<div class=\"ac-grid ac-grid-3\">${[['Level 1', 'iSAQB CPSA-F, Foundation', `Follows the topics of curriculum 2025.1-rev2. ${num(S.bank)} practice questions and ${num(S.mocks)} timed mock papers.`], ['Levels 2 and 3', 'Written design assignments', 'Three original assignments, a rubric and thirty defence questions in Exam practice, using the views, scenarios and decision records you build.'], ['Level 4', 'iSAQB CPSA-A, AGENTA module', 'Written against the public curriculum 2026.1-rev5: seven sections and 34 learning goals.'], ['Level 5', 'iSAQB CPSA-A, IMPROVE module', 'Follows the themes of the module description: current state, problem and solution, and short, mid and long-term strategy.'], ['Level 6', 'Open CA and experience-based routes', 'Strategy, roadmap, memos, risk portfolio and measures you can adapt as written evidence.']].map(([k, h, t]) => `<div class=\"ac-card\"><span class=\"ac-k\">${esc(k)}</span><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div><p><a href=\"${BASE}exam-practice/\">See exam practice</a></p>`)\n" +
  "    + sect('levels', 'The six levels', "));
edit(A, "v.n === 4 ? sect('range'", (s) => rep(s, "      + sect('live', 'Lessons', ",
  "      + (v.n === 4 ? sect('range', 'Range lab: the agent desk', 'Practise the agent architecture decisions in a simulator.', `<p>Design a customer-chat agent with a model provider and human reviewers, run it against a seeded Monday surge and then a slow model provider, and write the decision record that explains your choices. The 5% human-review policy floor is fixed; how you staff and size around it is the decision.</p>` + btn(`${BASE}range/agent-desk/`, 'Open the lab', true)) : '')\n      + sect('live', 'Lessons', "));
edit('site/training/architecture-academy/academy.css', '/* cp75 stats:', (s) => s + '\n/* cp75 stats: an even grid, so the last stat is never left alone on a second row */\n.ac-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }\n');
edit('package.json', 'tools/test-arch-range-l4.mjs', (s) => rep(s, 'node tools/test-arch-range-api.mjs', 'node tools/test-arch-range-api.mjs && node tools/test-arch-range-l4.mjs'));
edit('docs/board/REQ-0001-range-engine-convergence.md', '- arch, 2026-12-05:', (s) => s.trimEnd() + '\n- arch, 2026-12-05: agrees with the default. Engine 0.2 stays in `site/training/architecture-academy/range/engine.mjs`; arch will import the platform contract through the synced copy when platform ships it. The arch lane now has two labs on engine 0.2 (the lunchtime spike and the agent desk, cp75), both registered in `range/verify.mjs`, so the shared contract test should run against that registry.\n', true);
{
  const f = 'docs/DOCS-MANIFEST.json';
  if (fs.existsSync(f)) {
    const raw = fs.readFileSync(f, 'utf8'), m = JSON.parse(raw); let changed = false;
    for (const row of [
      { path: 'docs/architecture-academy/LAB-STANDARD.md', kind: 'rules', owner: 'arch', status: 'canonical', topic: 'range-lab-standard', note: 'What every Range lab must meet before it ships (cp75)' },
      { path: 'docs/architecture-academy/HOME-REDESIGN-SPEC.md', kind: 'spec', owner: 'arch', status: 'canonical', topic: 'training-home-redesign', note: 'Audit of the training pages and build-ready redesign with copy; asked of platform in REQ-0005 (cp75)' },
    ]) if (!m.docs.some((d) => d.path === row.path)) { m.docs.push(row); changed = true; }
    if (changed) { fs.writeFileSync(f, JSON.stringify(m, null, 2) + (raw.endsWith('\n') ? '\n' : '')); console.log(`patched ${f}`); } else console.log(`already patched ${f}`);
  } else console.warn(`skipped ${f}: does not exist`);
}
if (failed) { console.error(`\n${failed} edit(s) not applied.`); process.exit(1); }
console.log('cp75 arch patch complete');
