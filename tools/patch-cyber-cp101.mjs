// cp101 cyber: the Cyber Security Academy landing page is rebuilt: scenarios first, then the six courses with real lesson counts and links (no more "View Level 2 course" pointing at the 28-lesson course), finished-product wording throughout.
// Exact-match edit to tools/build-cyber-academy.mjs. All-or-nothing, safe to run twice, changes nothing if an anchor has moved.
// Run from the repository root:  node tools/patch-cyber-cp101.mjs
import fs from 'node:fs';
const F = 'tools/build-cyber-academy.mjs';
const problems = [];
for (const f of ['tools/cyber-academy/landing.mjs', 'tools/cyber-academy/scenarios.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');
const s = fs.existsSync(F) ? fs.readFileSync(F, 'utf8') : (problems.push(F + ' not found'), '');
let out = s;
if (s && !s.includes("landingPage({")) {
  const imp = "import { scenariosSection, levelsSection, levelWorkSection, overviewSections } from './cyber-academy/scenarios.mjs';\n";
  const start = "emit('', {\n  title: 'Cyber Security Academy', crumb: 'Academy', cur: '',";
  const end = "\n/* ---------- levels ---------- */";
  const i = s.indexOf(start), j = s.indexOf(end);
  if (s.split(imp).length !== 2) problems.push('import line anchor not found exactly once');
  if (i < 0 || j < i || s.split(start).length !== 2 || s.split(end).length !== 2) problems.push('landing block anchors not found exactly once');
  else {
    const block = s.slice(i, j);
    for (const k of ["sect('delivery'", "sect('level-2-course'", "sect('refs'", 'overviewSections({ sect, esc, table })', "levelPath(LEVELS.map"]) if (!block.includes(k)) problems.push('landing block no longer contains ' + k);
    if (!problems.length) {
      const neu = `emit('', {
  title: 'Cyber Security Academy', crumb: 'Academy', cur: '',
  description: 'Six courses for securing AI agents, their tools, identities, memory and infrastructure, with original teaching, hands-on labs on invented systems and evidence you keep.',
  body: landingPage({ sect, esc, table, hero, btn, cat, LEVELS, BASE, CASE_STUDIES, THESIS, PATHS, QUESTIONS, PER_LEVEL, levelPath, num }),
});
`;
      out = s.slice(0, i) + neu + s.slice(j);
      out = out.replace(imp, imp + "import { landingPage } from './cyber-academy/landing.mjs';\n");
    }
  }
}
if (problems.length) { console.error('cp101 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
if (out !== s) { fs.writeFileSync(F, out); console.log('cp101 cyber patch: updated ' + F); } else console.log('cp101 cyber patch: already applied, nothing to do');
