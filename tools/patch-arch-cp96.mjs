#!/usr/bin/env node
// cp96 (arch lane): the academy overview page and the six level pages get the learner-scenario layout (tools/arch-academy/scenarios.mjs, site/training/architecture-academy/scenarios.css).
// Exact-match edits to tools/build-arch-academy.mjs (arch-owned). Skipped when already applied; a missing or non-unique anchor warns and changes nothing. Safe to run twice. Run from the repo root.
import fs from 'node:fs';
const f = 'tools/build-arch-academy.mjs', mark = "from './arch-academy/scenarios.mjs'";
if (!fs.existsSync(f)) { console.warn(`skipped ${f}: does not exist`); process.exit(1); }
let s = fs.readFileSync(f, 'utf8');
const donePage = s.includes(mark);
const X = "import { AREAS, SUBTASKS, TASKS, RUBRIC, DEFENCE, SCENARIOS, SCENARIO_RULES } from './arch-academy/exam-practice.mjs';";
const edits = [
  [X, X + "\nimport { scenariosSection, levelWorkSection, overviewSections } from './arch-academy/scenarios.mjs'; // learner scenarios (cp96)"],
  ["css: ['/training/catalog.css', `${BASE}academy.css`] })", "css: ['/training/catalog.css', `${BASE}academy.css`, `${BASE}scenarios.css`] })"],
  ["    + sect('today', 'The programme in numbers'", "    + scenariosSection({ sect: (id, h, intro, html) => sect(id, h, intro, html), esc })\n    + sect('today', 'The programme in numbers'"],
  ["    + sect('refs', 'What it is built on'", "    + overviewSections({ sect: (id, h, intro, html) => sect(id, h, intro, html), esc })\n    + sect('refs', 'What it is built on'"],
  ["      + sect('modules', 'Modules and evidence'", "      + levelWorkSection(v.n, { sect: (id, h, intro, html) => sect(id, h, intro, html), esc, title: S.titles[v.n] })\n      + sect('modules', 'Modules and evidence'"],
];
for (const [a, b] of (donePage ? [] : edits)) { if (s.indexOf(a) < 0 || s.indexOf(a) !== s.lastIndexOf(a)) { console.warn('skipped ' + f + ': anchor not found once: ' + a.slice(0, 70)); process.exit(1); } s = s.replace(a, () => b); }
if (!donePage) { fs.writeFileSync(f, s); console.log('patched ' + f); } else console.log('already patched ' + f);
{
  const pj = 'package.json', m = 'tools/test-arch-scenarios.mjs', anchors = ['node tools/test-arch-practice.mjs', 'node tools/test-arch-curriculum-map.mjs', 'node tools/test-arch-range-stuck.mjs'];
  const t = fs.existsSync(pj) ? fs.readFileSync(pj, 'utf8') : '';
  if (t.includes(m)) console.log('already patched package.json');
  else { const a = anchors.find((x) => t.indexOf(x) >= 0 && t.indexOf(x) === t.lastIndexOf(x)); if (!a) { console.warn('skipped package.json: no unique anchor'); process.exit(1); } fs.writeFileSync(pj, t.replace(a, () => a + ' && node ' + m)); console.log('patched package.json after ' + a); }
}
