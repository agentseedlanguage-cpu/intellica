// cp103 cyber: academy pages built from the real level courses. Patches tools/build-cyber-academy.mjs (shared) by anchored,
// all-or-nothing replacement. Idempotent: a second run reports "already applied" and changes nothing.
import fs from 'node:fs';
const FILE = 'tools/build-cyber-academy.mjs';
const src = fs.readFileSync(FILE, 'utf8');
if (src.includes("from './cyber-academy/level-pages.mjs'")) { console.log('cp103: already applied'); process.exit(0); }
let lines = src.split('\n');
const fail = (m) => { console.error('cp103: cannot apply (' + m + '). Nothing was changed.'); process.exit(1); };
const idx = (prefix, from = 0) => { const i = lines.findIndex((l, n) => n >= from && l.startsWith(prefix)); if (i < 0) fail('missing: ' + prefix.slice(0, 60)); return i; };
const swap = (prefix, text, from = 0) => { const i = idx(prefix, from); lines[i] = text; return i; };

// imports and navigation
swap("import { landingPage } from './cyber-academy/landing.mjs';", "import { landingPage, HOW_ASSESSED } from './cyber-academy/landing.mjs';\nimport { levelBody, credentialsSection, COMPLETION_NOW, POLICY_NOW, whereTaught } from './cyber-academy/level-pages.mjs';");
{ const i = idx('const NAV = '); if (!lines[i].includes(", ['roadmap/', 'Roadmap']")) fail('nav'); lines[i] = lines[i].replace(", ['roadmap/', 'Roadmap']", ''); }

// level pages
{
  const a = idx('LEVELS.forEach((v, i) => {');
  const b = idx('/* ---------- placement self-check ---------- */', a);
  if (!lines.slice(a, b).join('\n').includes("sect('planned', 'Planned lessons'")) fail('level block');
  const repl = [
    'LEVELS.forEach((v, i) => {',
    '  emit(`${v.id}/`, {',
    '    title: `Level ${v.n}: ${v.title}`, crumb: `Level ${v.n}`, cur: v.id,',
    '    description: `${v.tagline} The course, its lessons, the evidence you produce and the external mapping for Level ${v.n} of the Cyber Security for Agentic Environments Academy.`,',
    '    body: levelBody({ sect, esc, table, hero, btn, cat, LEVELS, BASE, levelWorkSection, pill }, v, i),',
    '  });',
    '});',
    '',
  ];
  lines.splice(a, b - a, ...repl);
}
lines = lines.join('\n').replaceAll("'Open the live course'", "'Open the 28-lesson course'").split('\n');

// exam mapping
{
  const g = idx("emit('gaips/', {");
  swap("  body: hero('External exam alignment'", "  body: hero('External exam alignment', 'A documented comparison between the academy\\u2019s courses and the current objectives of two external AI security exams: GIAC AI Platform Security (GAIPS) and CompTIA SecAI+. The mapping shows where each objective is taught, what is covered in part and what lies outside the academy\\u2019s scope.', btn(COURSE, 'Explore the 28-lesson course', true), 'External benchmark')", g);
  const c1 = idx("    + sect('crosswalk'", g);
  lines.splice(c1, 2,
    "    + sect('crosswalk', 'Published-objective alignment', 'Intellica\\u2019s lesson mapping to the public GAIPS outcomes, with the level course where each area is taught.',",
    "      table(['Published objective area', 'Related lessons', 'Coverage status', 'Where it is taught'], GAIPS.map((g) => { const r = ['P1', 'P2', 'P3'].some((p) => g.planned.includes(p)) ? 'taught' : g.rating; return [g.cluster, { html: g.lessons.map((n) => `<span title=\"${esc(L(n).title)}\">${n}</span>`).join(', ') }, { html: pill(r, RATING_NOW[r]) }, { html: whereTaught({ esc, cat }, g.planned, g.lessons) }]; })))");
  swap("    + sect('priority'", "    + sect('priority', 'How coverage is judged', null, `<p>The academy does not claim full GAIPS coverage from topic titles alone. Each mapped area has measurable outcomes, original lab evidence and original practice items, and the mapping is re-read whenever GIAC revises its outcome areas.</p>`)", g);
  const s1 = idx("      + `<p>Of the ${SECAI.length} objectives", g);
  lines[s1] = "      + `<p>Of the ${SECAI.length} objectives, ${SECAI.filter((x) => x.rating === 'taught').length} are covered in the courses, ${SECAI.filter((x) => x.rating === 'verify').length} are covered in part and ${SECAI.filter((x) => x.rating === 'gap').length} lie outside the academy\\u2019s scope. The academy teaches how to secure AI agents. SecAI+ also tests general AI concepts and using AI for security work (domain 3, ${SECAI_DOMAINS[2].weight}% of the exam); using AI as a security tool is a different subject from securing it, so those objectives are outside this academy.</p>`";
  const s2 = idx("      + table(['Objective', 'Domain (exam weight)'", s1);
  lines[s2] = "      + table(['Objective', 'Domain (exam weight)', 'Related lessons', 'Coverage status', 'Where it is taught'], SECAI.map((r) => { const d = SECAI_DOMAINS[r.domain - 1]; return [`${r.id} ${r.objective}`, `${d.n}. ${d.name} (${d.weight}%)`, { html: r.lessons.length ? r.lessons.map((n) => `<span title=\"${esc(L(n).title)}\">${n}</span>`).join(', ') : '\\u2013' }, { html: pill(r.rating, RATING_NOW[r.rating]) }, { html: whereTaught({ esc, cat }, r.planned, r.lessons) || '\\u2013' }]; }))";
  const top = idx("const plannedRow = ");
  lines.splice(top + 1, 0, "const RATING_NOW = { taught: 'Covered in the courses', verify: 'Covered in part', gap: 'Outside the academy\\u2019s scope' };");
}

// certification
{
  const c = idx("emit('certification/', {");
  swap("  description: 'How the academy relates to external certifications", "  description: 'How the academy relates to external certifications, what each Intellica certificate records, and the claims the academy does not make.',", c);
  swap("  body: hero('Certification and independence policy'", "  body: hero('Certification and independence policy', 'This policy separates course completion certificates, the Practitioner and Master standing on your pathway record, external professional certifications and independently accredited personnel certification.', '', 'Policy')", c);
  swap("    + sect('policy'", "    + sect('policy', 'Our independence policy', null, `<ul class=\"ac-list\">${POLICY_NOW().map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`)", c);
  swap("    + sect('credentials'", "    + credentialsSection({ sect, esc, table, LEVELS, BASE, cat })", c);
  swap("    + sect('assessment'", "    + sect('assessment', 'How the work is assessed', null, `<div class=\"ac-grid\">${HOW_ASSESSED.map(([h, t]) => `<div class=\"ac-card\"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>`)", c);
  swap("    + sect('completion'", "    + sect('completion', 'Completion certificates and standing', null, COMPLETION_NOW),", c);
}

// roadmap is an internal working paper (docs/ and tools/cyber-academy/meta.mjs), not a public page
{
  const a = idx('/* ---------- roadmap ---------- */');
  const b = idx('if (CHECK) {', a);
  lines.splice(a, b - a, "/* The roadmap and gap register are internal working papers (docs/ and tools/cyber-academy/meta.mjs), not a public page. */", "if (!CHECK) fs.rmSync(path.join(OUT, 'roadmap'), { recursive: true, force: true });", '');
}
fs.writeFileSync(FILE, lines.join('\n'));
console.log('cp103: applied');
