// cp93 cyber: Level 6 of the Cyber Security Academy becomes its own course, "cyber-governance" (22 lessons: 3 reused from the live course, 19 new), and the academy pages put the learner scenarios first.
// Exact-match edits to shared files. All-or-nothing, safe to run twice, and it changes nothing if an anchor has moved. It needs cp86 (Level 5) installed first.
// Run from the repository root:  node tools/patch-cyber-cp93.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
/* edits: [[old, new], ...]. `done` is a string that is present only after the edit has been applied. Several edits on one file see each other's result. */
function edit(file, done, edits) {
  const s = read(file); if (s === null) return;
  if (s.includes(done)) return;
  let t = s;
  for (const [o, n] of edits) {
    if (count(t, o) !== 1) { problems.push(`${file}: anchor not found exactly once: ${o.slice(0, 70).replace(/\n/g, '\\n')}`); return; }
    t = t.replace(o, () => n);
  }
  pending.set(file, t);
}
const piece = (n) => read('tools/cyber-cp93/' + n);
for (const f of ['tools/cyber-l6-health.js', 'training-private/cyber-level-6/part1.mjs', 'training-private/cyber-level-5/part1.mjs', 'tools/cyber-academy/scenarios.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');


/* 1. The catalogue entry, the academy list and the price. Lesson titles and lab steps are read from the course files so they cannot drift. */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s && problems.length === 0) {
    const cat = JSON.parse(s);
    if (!cat.series.courses.find((c) => c.id === 'cyber-governance')) {
      const dir = path.resolve('training-private/cyber-level-6');
      const src = JSON.parse(fs.readFileSync(path.resolve('training-private/cybersecurity-source.json'), 'utf8'));
      const frontier = fs.existsSync(path.resolve('training-private/frontier.mjs')) ? await import(pathToFileURL(path.resolve('training-private/frontier.mjs')).href) : null;
      const reuse = { 18: 1, 19: 2, 20: 22 }, lessons = [];
      for (const [from, pos] of Object.entries(reuse)) {
        const old = src.lessons.find((x) => Number(x.n) === Number(from)) || (frontier && frontier.LESSONS.find((x) => Number(x.n) === Number(from)));
        if (!old) { problems.push(`${f}: lesson ${from} of the live course is missing`); continue; }
        lessons.push({ n: pos, title: old.title, lab: (old.lab && old.lab.title) || 'Guided lab' });
      }
      for (const p of fs.readdirSync(dir).filter((x) => /^part\d+\.mjs$/.test(x)).sort()) for (const l of (await import(pathToFileURL(path.join(dir, p)).href)).default) lessons.push({ n: l.n, title: l.title, lab: l.lab.title });
      lessons.sort((a, b) => a.n - b.n);
      if (lessons.length !== 22) problems.push(`${f}: expected 22 lessons, found ${lessons.length}`);
      else {
        const T = lessons.map((l) => l.title);
        const base = cat.series.courses.find((c) => c.id === 'cyber-assurance');
        if (!base) problems.push(f + ': the Level 5 entry is missing (install cp86 first)');
        else {
          const entry = JSON.parse(JSON.stringify(base));
          Object.assign(entry, {
            id: 'cyber-governance', title: 'Principal Agentic Security and Governance Professional', short: 'Governance and Assurance', level: 6,
            lead: 'Govern an enterprise agent portfolio: who owns what, how much risk is accepted and by whom, how suppliers, regulation and privacy are managed, how control effectiveness is proved, and how you lead when it goes wrong. Twenty-two lessons and one governance file you defend at the end.',
            why: 'Technical controls fail when nobody owns them, nobody checks them and nobody decides what risk is acceptable. A principal practitioner turns technical evidence into accountable decisions, writes assurance claims that say no more than the tests show, and keeps the programme working as models, suppliers and laws change.',
            needs: 'Level 1 and Level 3 knowledge, or senior experience in security, risk, architecture or compliance. You work only on synthetic cases; legal duties differ by country and nothing in the course is legal advice.',
            outcomes: [
              { title: 'Set up accountable governance', text: 'Write the operating model, decision rights, inventory, autonomy tiers and escalation routes so every agent has an owner and every decision has an approver.' },
              { title: 'Decide risk in numbers', text: 'State risk appetite as limits, set who may accept what and for how long, and compare a control’s cost with the loss it prevents using ranges and stated assumptions.' },
              { title: 'Align frameworks, law and suppliers', text: 'Keep a version-pinned crosswalk to NIST and ISO standards, an obligations register that absorbs change, and supplier, privacy and supply-chain decisions with exit plans.' },
              { title: 'Prove it honestly', text: 'Design independent tests of design, implementation and operation, sample fairly, and word assurance claims with their scope, period and limits.' },
              { title: 'Lead through failure', text: 'Run a crisis with roles, a decision log and notification clocks, stress-test recovery against stated targets and defend the whole programme to a panel.' },
            ],
            modules: [
              { title: 'Foundations of governance', note: 'Governance, critical sectors, the process boundary and the operating model.', lessons: T.slice(0, 4) },
              { title: 'Inventory, risk and frameworks', note: 'What exists, how much risk is accepted and how standards map to evidence.', lessons: T.slice(4, 7) },
              { title: 'Management systems, law and data', note: 'ISO management systems, regulatory mapping and privacy.', lessons: T.slice(7, 11) },
              { title: 'Quantifying risk and managing suppliers', note: 'Loss in numbers, contracts, the supply chain and model change.', lessons: T.slice(11, 15) },
              { title: 'Reporting, people and assurance', note: 'Board reports, real human oversight and independent testing of controls.', lessons: T.slice(15, 18) },
              { title: 'Crisis, resilience and the capstone', note: 'Crisis leadership, stress testing, evidence synthesis and the defence.', lessons: T.slice(18, 22) },
            ],
            lab: { title: 'Write the governance file for one agent portfolio, and defend it', text: 'Across the course you build one governance file for an agent portfolio you know: one lab section per lesson, twenty-two in all. Each lab is practice on a synthetic case with a model solution and a rubric. You do not test real systems in the course.',
              steps: lessons.map((l) => `Lesson ${l.n}: ${l.lab}`),
              checks: ['All 22 section headings are present', 'Every section has been started', 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', 'The quantitative-risk, board-reporting, stress-test and capstone-preparation sections contain numbers', 'Section 5 has an inventory with at least six numbered systems', 'Nothing in the governance file looks confidential'],
              intro: 'One governance file, built in steps after each lesson. Each step has instructions, a model solution and a rubric to mark your own work, and saves on your device. The health check confirms the file is complete, has real answers, numbers where numbers matter and an inventory. It does not judge whether your decisions are right; that needs a human reviewer.' },
            path: '/training/cyber-governance/', track: 'cyber',
            academyPosition: 'This is the online course for Level 6 of the Cyber Security Academy. It builds on Levels 1 to 5 and shares three lessons with the complete 28-lesson course.',
          });
          entry.course = JSON.parse(JSON.stringify(base.course));
          Object.assign(entry.course, {
            headline: 'Govern it, prove it, and be ready when it fails.',
            lead: 'Twenty-two concise lessons across six modules, each with a worked case, a field guide, check questions and a guided lab. The twenty-two lab steps build one governance file that you can download and defend.',
            free: [1, 8],
            price: { label: 'US$449', ttd: 3149, note: 'One payment. Visitors in Trinidad and Tobago pay TT$3,149 by bank deposit.' },
          });
          entry.course.method = entry.course.method.map((m) => m.title === 'One growing engagement file'
            ? { title: 'One growing governance file', text: 'After every lesson a lab asks you to do real governance work on a synthetic case, then apply it to a portfolio you know. The twenty-two sections join into one file you download at the end.' }
            : m.title === 'Evidence over assertion' ? { title: 'Evidence over assertion', text: 'Every case asks what record proves the point, how it was tested and what was not tested.' } : m);
          entry.course.faq = [
            { q: 'Who is this for?', a: 'Security leaders, risk and compliance leads, internal auditors, senior architects and product owners who must govern and assure agent systems, and who have Level 1 and Level 3 ideas or equivalent experience.' },
            { q: 'Do I need the earlier levels first?', a: 'You need their ideas, not the courses: threat thinking, agent identity and tool design, and incident response basics. If those are new to you, start with Level 1.' },
            { q: 'Does the course give legal advice?', a: 'No. It teaches how to build an obligations register and how to give counsel the facts they need. Rules differ by country and sector, and each lesson says what it did and did not re-read.' },
            ...entry.course.faq.filter((x) => ['How do I get access?', 'Can I share my code?', 'Will it be updated?', 'What about refunds?'].includes(x.q)),
          ];
          cat.series.courses.splice(cat.series.courses.findIndex((c) => c.id === 'cyber-assurance') + 1, 0, entry);
          const ac = cat.academies.find((a) => a.id === 'cybersecurity');
          const rest = ac.courses.filter((x) => x !== 'cyber-governance');
          const k = rest.indexOf('cyber-assurance');
          rest.splice(k < 0 ? rest.length : k + 1, 0, 'cyber-governance'); ac.courses = rest;
          cat.prices['cyber-governance'] = 449;
          pending.set(f, JSON.stringify(cat, null, 2) + '\n');
        }
      }
    }
  }
}

/* 2. The engine: the Level 6 entry. No tool pages of its own. */
edit('tools/cyber-level-course.mjs', "id: 'cyber-governance'", [
  ["toolDir: 'tools/cyber-l5-tools', writeTools: () => {} },\n};",
   "toolDir: 'tools/cyber-l5-tools', writeTools: () => {} },\n" +
   "  6: { id: 'cyber-governance', dir: 'training-private/cyber-level-6', prefix: 'iwt-', health: 'tools/cyber-l6-health.js', sections: 22, reuse: { 18: 1, 19: 2, 20: 22 },\n" +
   "    copy: { noun: 'governance file', own: 'your own governance file', doc: 'Your governance file', file: 'governance-file.md', extra: 'A model solution for every lab, and a rubric to mark your own work',\n" +
   "      labFor: 'Build your own governance file', store: 'iwt-course-code', sysEx: 'e.g. Asterion Group agent portfolio', head: 'Governance file header', example: 'Asterion Group agent portfolio',\n" +
   "      tools: [] },\n" +
   "    sectionsWord: 'sections', headingExample: '## 1. Governance, Regulation and Enterprise Risk', toolDir: 'tools/cyber-l6-tools', writeTools: () => {} },\n};"]]);

/* 3. The builder: build the Level 6 course after Level 5. */
edit('tools/build-course.mjs', 'c1.loadLevel(SITE, 6)', [[
  "  // Level 1, Software Architecture Foundations: built from training-private/foundations (see tools/foundations-course.mjs)\n",
  "  // Cyber Security Academy Level 6: built from training-private/cyber-level-6 (see tools/cyber-level-course.mjs)\n" +
  "  const cf6 = await c1.loadLevel(SITE, 6);\n" +
  "  if (cf6) {\n    EXAMPLES = {};\n    COPY = c1.LEVELS[6].copy;\n    buildOne({ w: cf6.w, c: cf6.c, deck: cf6.deck, quiz: cf6.quiz, lab: cf6.lab, key: deriveKey(master, c1.LEVELS[6].id), engine: (out) => c1.writeLevelEngine(out, cf6.w, SITE, 6), reading: cf6.reading });\n  }\n" +
  "  // Level 1, Software Architecture Foundations: built from training-private/foundations (see tools/foundations-course.mjs)\n"]]);

/* 4. Payment, certificate, access codes, quiz lint, tests, nav. The Level 6 count is 3 reused lessons x 3 questions + 19 new lessons x 5 = 104. */
edit('worker/pay-api.js', "'cyber-governance': {", [[
  "welcome: '/training/cyber-assurance/course/welcome/', learn: '/training/cyber-assurance/course/learn/' },\n",
  "welcome: '/training/cyber-assurance/course/welcome/', learn: '/training/cyber-assurance/course/learn/' },\n  'cyber-governance': { ttd: 3149, usd: 449, title: 'Principal Agentic Security and Governance Professional, online course', welcome: '/training/cyber-governance/course/welcome/', learn: '/training/cyber-governance/course/learn/' },\n"]]);
edit('worker/cert-api.js', "'cyber-governance': {", [[
  "'cyber-assurance': { lessons: 20, sections: 20, checks: 6, questions: 92 },", "'cyber-assurance': { lessons: 20, sections: 20, checks: 6, questions: 92 }, 'cyber-governance': { lessons: 22, sections: 22, checks: 6, questions: 104 },"]]);
edit('tools/code.mjs', "'cyber-governance': {", [[
  "  'cyber-assurance': { title: 'Agentic Red Teaming and Assurance Professional, online course', path: '/training/cyber-assurance/course/' },\n",
  "  'cyber-assurance': { title: 'Agentic Red Teaming and Assurance Professional, online course', path: '/training/cyber-assurance/course/' },\n  'cyber-governance': { title: 'Principal Agentic Security and Governance Professional, online course', path: '/training/cyber-governance/course/' },\n"]]);
edit('tools/test-code.mjs', "'cyber-assurance', 'cyber-governance'", [["'cyber-operations', 'cyber-assurance', 'software-architecture-foundations'", "'cyber-operations', 'cyber-assurance', 'cyber-governance', 'software-architecture-foundations'"]]);
edit('tools/lint-quiz.mjs', "'cyber-level-6':", [["'cyber-level-5': 'Cyber Level 5 (new lessons)',", "'cyber-level-5': 'Cyber Level 5 (new lessons)', 'cyber-level-6': 'Cyber Level 6 (new lessons)',"]]);
edit('package.json', 'test-cyber-l6.mjs', [['node tools/test-cyber-l5.mjs && ', 'node tools/test-cyber-l5.mjs && node tools/test-cyber-l6.mjs && ']]);
edit('site/kit/shell.js', "'/training/cyber-governance/'", [["'/training/cyber-operations/', '/training/cyber-assurance/']", "'/training/cyber-operations/', '/training/cyber-assurance/', '/training/cyber-governance/']"]]);

/* 5. Pages: the Level 6 tile and button, the status label, and the scenarios and overview on the academy pages. */
edit('tools/build-training.mjs', 'cyber6', [
  ["  const cyber5 = catalog.series.courses.find((c) => c.id === 'cyber-assurance');\n", "  const cyber5 = catalog.series.courses.find((c) => c.id === 'cyber-assurance');\n  const cyber6 = catalog.series.courses.find((c) => c.id === 'cyber-governance');\n"],
  ["free: cyber5.course.free.length },\n", "free: cyber5.course.free.length },\n    { tag: 'Cyber Security for the AI Age \\u00b7 Level 6', title: cyber6.title, path: cyber6.path, price: cyber6.course.price.label, facts: [`${lessons(cyber6)} lessons`, `${cyber6.lab.steps.length}-step lab`, 'Governance file'], lead: 'Govern an enterprise agent portfolio: owners, risk appetite, suppliers, law, assurance and crisis leadership, ending in a defended governance file.', free: cyber6.course.free.length },\n"]]);
edit('tools/build-cyber-academy.mjs', 'scenariosSection', [
  ["import { QUESTIONS, PER_LEVEL, PASS } from './cyber-academy/questions.mjs';\n", "import { QUESTIONS, PER_LEVEL, PASS } from './cyber-academy/questions.mjs';\nimport { scenariosSection, levelsSection, levelWorkSection, overviewSections } from './cyber-academy/scenarios.mjs';\n"],
  ["css: ['/training/catalog.css', `${BASE}academy.css`] })", "css: ['/training/catalog.css', `${BASE}academy.css`, `${BASE}scenarios.css`] })"],
  ["    + sect('delivery', 'Current course and academy status',", "    + scenariosSection({ sect, esc })\n    + levelsSection({ sect, esc })\n    + sect('delivery', 'Current course and academy status',"],
  ["    + sect('refs', 'What it is built on',", "    + overviewSections({ sect, esc, table })\n    + sect('refs', 'What it is built on',"],
  ["      + sect('modules', 'Modules and evidence',", "      + levelWorkSection(v.n, { sect, esc })\n      + sect('modules', 'Modules and evidence',"],
  ["v.n === 5 ? btn('/training/cyber-assurance/', 'Open the Level 5 course', true) : btn(COURSE,", "v.n === 5 ? btn('/training/cyber-assurance/', 'Open the Level 5 course', true) : v.n === 6 ? btn('/training/cyber-governance/', 'Open the Level 6 course', true) : btn(COURSE,"]]);
edit('tools/cyber-academy/levels.mjs', "label: 'Level 6 course available'", [
  ["status: { key: 'partial', label: 'Three core lessons live; programme assessment in design' },", "status: { key: 'available', label: 'Level 6 course available' },"]]);

/* 6. Tests: Level 6 in the browser test, the payment test and the certificate test. */
const bt6 = piece('browser-level6.txt'), pt6 = piece('pay-level6.txt'), ct6 = piece('cert-level6.txt');
if (bt6 && pt6 && ct6) {
  edit('tools/browser-test.mjs', 'Cyber Level 6: Governance', [['/* ---------- Level 1: Software Architecture Foundations ---------- */\n', bt6 + '/* ---------- Level 1: Software Architecture Foundations ---------- */\n']]);
  edit('tools/test-pay-api.mjs', 'Cyber Level 6, Principal', [['// Level 3, Quality, Decisions and Evaluation\n', pt6 + '// Level 3, Quality, Decisions and Evaluation\n']]);
  const C5 = "  // the question total is counted from source in test-cyber-l5.mjs, which runs before any build\n}\n";
  edit('tools/test-cert-api.mjs', 'cyber-governance: its own derived key', [[C5, C5 + ct6]]);
}

/* 7. The claims baseline: the Level 6 page carries the shared certificate wording, like Levels 1 to 5 (platform owns the file; same one-row addition as cp89). */
edit('docs/registry/claims-baseline.json', '"site/training/cyber-governance/index.html"', [[
  '  "site/training/cyber-assurance/index.html": [\n   "credential: accredited"\n  ],\n',
  '  "site/training/cyber-assurance/index.html": [\n   "credential: accredited"\n  ],\n  "site/training/cyber-governance/index.html": [\n   "credential: accredited"\n  ],\n']]);

/* 8. State register row (own row). */
edit('docs/arc42/A3-design-state-register.md', 'Level 6 course `cyber-governance`', [[
  "| Level 6 course | Planned (report plan: 22 lessons) | `docs/cyber-academy/BUILD-PLAN-V7.md` | Next cyber zip |",
  "| Level 6 course `cyber-governance` (22 lessons, 104 questions, governance-file lab); learner scenarios and overview content on the academy pages | Built not live | `training-private/cyber-level-6/`, `tools/cyber-academy/scenarios.mjs`, `site/training/cybersecurity/academy/scenarios.css` | Deploy; upgrade Levels 1 to 5 to the upgrade specification (cp94 onward); final academy zip |"]]);

if (problems.length) { console.error('cp93 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp93 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
