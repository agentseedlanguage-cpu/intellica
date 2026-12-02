#!/usr/bin/env node
// platform lane: puts the AI Governance Academy on the Training home page (it was in the catalogue and the header strip, but had no tile or link on /training/, which still said three academies).
// Exact-match edits, each skipped when already applied; a missing anchor changes nothing in that file. Safe to run twice. Run from the repo root, then: npm run training
import fs from 'node:fs';
let failed = 0;
function edit(file, steps) {
  if (!fs.existsSync(file)) { console.error(`PATCH FAILED: ${file} does not exist`); failed++; return; }
  let s = fs.readFileSync(file, 'utf8'), changed = false;
  for (const { mark, find, replace, opt } of steps) {
    if (s.includes(mark)) continue;
    const a = s.indexOf(find);
    if (a < 0 && opt) continue;
    if (a < 0 || a !== s.lastIndexOf(find)) { console.error(`PATCH FAILED in ${file}: anchor ${a < 0 ? 'not found' : 'not unique'}:\n  ${find.slice(0, 110)}`); failed++; return; }
    s = s.replace(find, () => replace); changed = true;
  }
  if (changed) { fs.writeFileSync(file, s); console.log(`patched ${file}`); } else console.log(`already patched ${file}`);
}
edit('tools/catalog-html.mjs', [
  { mark: 'AIGOV_LEVELS', find: "import { LEVELS as CYBER_LEVELS } from './cyber-academy/levels.mjs';", replace: "import { LEVELS as CYBER_LEVELS } from './cyber-academy/levels.mjs';\nimport { LEVELS as AIGOV_LEVELS } from './aigov-academy/levels.mjs';" },
  { mark: "const gov = catalog.academies", find: "  const biz = catalog.academies.find((a) => a.id === 'aibusiness');\n  const tile =", replace: "  const biz = catalog.academies.find((a) => a.id === 'aibusiness');\n  const gov = catalog.academies.find((a) => a.id === 'aigovernance');\n  const tile =" },
  { mark: 'const govPath =', find: "  const gov = catalog.academies.find((a) => a.id === 'aigovernance');\n", replace: "  const gov = catalog.academies.find((a) => a.id === 'aigovernance');\n  const govPath = gov ? gov.path : '/training/ai-governance-academy/'; // the card shows even if the catalogue entry is missing\n" },
  { mark: 'const aigov = AIGOV_LEVELS.map', opt: true, find: "  const aigov = gov ? AIGOV_LEVELS.map((l) => tile(l.course ? `/training/${l.course}/` : `${gov.path}${l.id}/`, `L${l.n}`, l.short, '')) : [];\n", replace: "  const aigov = AIGOV_LEVELS.map((l) => tile(l.course ? `/training/${l.course}/` : `${govPath}${l.id}/`, `L${l.n}`, l.short, ''));\n" },
  { mark: 'const aigov = AIGOV_LEVELS.map', find: "  const bizTiles =", replace: "  const aigov = AIGOV_LEVELS.map((l) => tile(l.course ? `/training/${l.course}/` : `${govPath}${l.id}/`, `L${l.n}`, l.short, ''));\n  const bizTiles =" },
  { mark: 'four academies', find: 'aria-label="The three academies"', replace: 'aria-label="The four academies"' },
  { mark: "${card('hero-ai-governance'", opt: true, find: "    ${gov ? card('hero-ai-governance', 'Academy', 'AI Governance', gov.path, 'Six levels for governing how an organisation uses AI.', aigov, 'Explore the academy') : ''}\n", replace: "    ${card('hero-ai-governance', 'Academy', 'AI Governance', govPath, 'Six levels for governing how an organisation uses AI.', aigov, 'Explore the academy')}\n" },
  { mark: "${card('hero-ai-governance'", find: "    ${card('hero-ai-business',", replace: "    ${card('hero-ai-governance', 'Academy', 'AI Governance', govPath, 'Six levels for governing how an organisation uses AI.', aigov, 'Explore the academy')}\n    ${card('hero-ai-business'," },
]);
edit('tools/build-training.mjs', [
  { mark: 'Four academies for people', find: 'Three academies for people who build with AI, secure it and put it to work.', replace: 'Four academies for people who build with AI, secure it, govern it and put it to work.' },
  { mark: 'four academies: software architecture', find: 'three academies: software architecture, cyber security for the AI age, and AI for business.', replace: 'four academies: software architecture, cyber security for the AI age, AI governance, and AI for business.' },
]);
edit('site/training/catalog.css', [
  { mark: 'grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s4); align-items: stretch; }', find: '.hero-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s4); align-items: stretch; }', replace: '.hero-tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s4); align-items: stretch; }' },
  { mark: '/* four academies */', find: '.tile-group:last-child { grid-column: 1 / -1; } .tile-group:last-child .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); } }', replace: '} /* four academies */' },
]);
if (failed) { console.error(`\n${failed} file(s) not patched.`); process.exit(1); }
console.log('training home AI Governance tile patch complete. Now run: npm run training');
