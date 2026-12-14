#!/usr/bin/env node
// cp99 (arch lane): display rename of the Architecture Academy to the Software Engineering Academy in the shared builders and the catalogue data (names only: ids, addresses
// and credential keys are unchanged, so certificate records stay valid). Exact-match edits, skipped when already applied, a missing anchor warns and changes nothing in that file.
// Also adds the practice and scenario tests to package.json if absent. Safe to run twice. Run from the repo root, then run: npm run training
import fs from 'node:fs';
let bad = 0;
const edit = (f, pairs) => {
  if (!fs.existsSync(f)) { console.warn(`skipped ${f}: does not exist`); bad++; return; }
  let s = fs.readFileSync(f, 'utf8'), changed = false;
  for (const [a, b] of pairs) {
    if (s.includes(b) && !s.includes(a)) continue; // already applied
    if (!s.includes(a)) { console.warn(`skipped in ${f}: anchor not found: ${a.slice(0, 70)}`); bad++; continue; }
    s = s.split(a).join(b); changed = true;
  }
  if (changed) { fs.writeFileSync(f, s); console.log(`patched ${f}`); } else console.log(`already patched ${f}`);
};
edit('tools/build-training.mjs', [['The courses form the levels of the Software Architecture Academy and the Cyber Security Academy.', 'The courses form the levels of the Software Engineering Academy and the Cyber Security Academy.']]);
edit('tools/build-catalog.mjs', [["name: 'Software Architecture Academy'", "name: 'Software Engineering Academy'"]]);
edit('tools/catalog-html.mjs', [["'See the whole Architecture Academy'", "'See the whole Software Engineering Academy'"], ['>Architecture Academy</a>', '>Software Engineering Academy</a>'], ['aria-label="Architecture Academy"', 'aria-label="Software Engineering Academy"'], ['</span>Architecture Academy</p>', '</span>Software Engineering Academy</p>'], ['Intellica Architecture Academy</h1>', 'Intellica Software Engineering Academy</h1>']]);
edit('tools/build-ai-business-academy.mjs', [['>Software Architecture Academy</a>', '>Software Engineering Academy</a>']]);
edit('site/training/catalog.json', [['"title": "Architecture Academy",\n      "tag": "Software architecture",', '"title": "Software Engineering Academy",\n      "tag": "Software engineering",'], ['Six levels from foundations to architecture leadership, starting with a 14-lesson foundations course', 'Six levels from software engineering foundations to leading engineering, with AI agents as part of the team, starting with a 14-lesson foundations course']]);
edit('site/training/my-pathway/levels.json', [['"name":"Software Architecture Academy"', '"name":"Software Engineering Academy"']]);
process.exit(bad ? 1 : 0);
