// cp106 cyber: training home cyber tile and the academy summary in the catalogue. Exact-match, all-or-nothing, idempotent.
import fs from 'node:fs';
const CAT = 'site/training/catalog.json', HTML = 'tools/catalog-html.mjs';
const OLD_LEAD = 'Six levels for securing AI agents and the systems around them, from foundations to governance. Level 2 is the complete 28-lesson course.';
const NEW_LEAD = 'Six levels for securing AI agents and the systems around them, from foundations to governance, with Practitioner standing after Level 3 and Master standing after Level 6. The complete 28-lesson course also stands on its own.';
const cat = JSON.parse(fs.readFileSync(CAT, 'utf8'));
const acad = cat.academies.find((a) => a.id === 'cybersecurity');
let html = fs.readFileSync(HTML, 'utf8');
const A1 = "l.short === 'Understand' || l.n !== 2 ? l.short : 'Application Cyber Security'", B1 = 'l.short';
const A2 = "'Six levels for securing AI agents.'", B2 = "'Six levels for securing AI agents, with Practitioner and Master standing.'";
const done = acad && acad.lead === NEW_LEAD && !html.includes(A1) && html.includes(B2);
if (done) { console.log('cp106: already applied'); process.exit(0); }
if (!acad || acad.lead !== OLD_LEAD || html.split(A1).length !== 2 || html.split(A2).length !== 2) { console.error('cp106: cannot apply (expected text not found). Nothing was changed.'); process.exit(1); }
acad.lead = NEW_LEAD;
if (JSON.stringify(JSON.parse(fs.readFileSync(CAT, 'utf8')), null, 2) + '\n' !== fs.readFileSync(CAT, 'utf8')) { console.error('cp106: catalogue does not round-trip. Nothing was changed.'); process.exit(1); }
fs.writeFileSync(CAT, JSON.stringify(cat, null, 2) + '\n');
fs.writeFileSync(HTML, html.replace(A1, B1).replace(A2, B2));
console.log('cp106: applied');
