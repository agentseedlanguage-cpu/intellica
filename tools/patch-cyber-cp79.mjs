// cp79 cyber: Level 4 of the Cyber Security Academy becomes its own course, "cyber-operations" (18 lessons: 3 reused from the live course, 15 new), with a Range lab ("The agent incident").
// Exact-match edits to shared files. All-or-nothing, safe to run twice, and it changes nothing if an anchor has moved. It needs cp72 (Level 3) installed first.
// Run from the repository root:  node tools/patch-cyber-cp79.mjs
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
const piece = (n) => read('tools/cyber-cp79/' + n);
for (const f of ['tools/cyber-l4-health.js', 'tools/cyber-l4-tools/incident.mjs', 'tools/cyber-l4-tools/pages.mjs', 'tools/cyber-l4-tools/lab.js', 'training-private/cyber-level-4/part1.mjs', 'tools/cyber-l3-tools/pages.mjs']) if (!fs.existsSync(f)) problems.push(`${f} is missing: unzip the overlay at the repository root first (and install cp72 before this)`);

/* 1. The catalogue entry, the academy list and the price. Lesson titles and lab steps are read from the course files so they cannot drift. */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s && problems.length === 0) {
    const cat = JSON.parse(s);
    if (!cat.series.courses.find((c) => c.id === 'cyber-operations')) {
      const dir = path.resolve('training-private/cyber-level-4');
      const src = JSON.parse(fs.readFileSync(path.resolve('training-private/cybersecurity-source.json'), 'utf8'));
      const frontier = fs.existsSync(path.resolve('training-private/frontier.mjs')) ? await import(pathToFileURL(path.resolve('training-private/frontier.mjs')).href) : null;
      const reuse = { 15: 3, 25: 5, 17: 12 }, lessons = [];
      for (const [from, pos] of Object.entries(reuse)) {
        const old = src.lessons.find((x) => Number(x.n) === Number(from)) || (frontier && frontier.LESSONS.find((x) => Number(x.n) === Number(from)));
        if (!old) { problems.push(`${f}: lesson ${from} of the live course is missing`); continue; }
        lessons.push({ n: pos, title: old.title, lab: (old.lab && old.lab.title) || (frontier ? 'Guided lab' : 'Guided lab') });
      }
      for (const p of fs.readdirSync(dir).filter((x) => /^part\d+\.mjs$/.test(x)).sort()) for (const l of (await import(pathToFileURL(path.join(dir, p)).href)).default) lessons.push({ n: l.n, title: l.title, lab: l.lab.title });
      lessons.sort((a, b) => a.n - b.n);
      if (lessons.length !== 18) problems.push(`${f}: expected 18 lessons, found ${lessons.length}`);
      else {
        const T = lessons.map((l) => l.title);
        const entry = {
          id: 'cyber-operations', title: 'Agentic Security Operations Professional', short: 'Security Operations', academy: 'cybersecurity', level: 4,
          lead: 'Detect, investigate, contain and recover from incidents where the actor is an agent. Eighteen lessons, a Range lab that runs a seeded incident against the clock, and one operations dossier you defend at the end.',
          why: 'An agent incident leaves different evidence, moves faster than a person and may not happen the same way twice. A security operations professional needs telemetry that answers the three questions of any agent alert, detections that survive rewording, evidence that stands up, containment that fits the cause and reviews that change the system. This level teaches that work and makes you do it.',
          needs: 'Level 1 plus security operations or engineering experience, or Level 2.',
          outcomes: [
            { title: 'See what the agents did', text: 'Design telemetry and traces that answer who acted, what steered it and what it did, without turning the logs into a privacy problem.' },
            { title: 'Detect behaviour, honestly', text: 'Write detections for agent behaviour, map them to ATLAS without overstating coverage, and measure them on a replay corpus.' },
            { title: 'Triage, hunt and investigate', text: 'Decide in minutes, read a trace as a story, hunt from hypotheses and defend your own SOC copilots against injection.' },
            { title: 'Preserve, contain and recover', text: 'Keep evidence that stands up, choose the narrowest containment that works, remove the cause and restore service without bringing it back.' },
            { title: 'Report, exercise and defend', text: 'Prepare notifications with labelled facts, run exercises, review without blame and defend the dossier against changed assumptions.' },
          ],
          modules: [
            { title: 'The agent SOC and its telemetry', note: 'The new actor, events, traces and forensics foundations.', lessons: T.slice(0, 3) },
            { title: 'Detection engineering', note: 'Rules for agent behaviour, runtime monitors and measured quality.', lessons: T.slice(3, 6) },
            { title: 'Triage and hunting', note: 'Alerts, your own copilots and hypothesis-led hunts.', lessons: T.slice(6, 9) },
            { title: 'Forensics, containment and recovery', note: 'Evidence, reconstruction, the response plan, the action ladder and eradication.', lessons: T.slice(9, 14) },
            { title: 'Reporting, exercises and the defence', note: 'Duties, rehearsal, review and the final defence.', lessons: T.slice(14, 18) },
          ],
          lab: { title: 'Write the operations dossier for one platform, and defend it', text: 'Across the course you build one operations dossier for an agent platform you know: one lab section per lesson, eighteen in all. One lab is a Range lab that runs a seeded incident against the clock. Each lab is practice on a synthetic case with a model solution and a rubric. You do not attack real systems in the course.',
            steps: lessons.map((l) => `Lesson ${l.n}: ${l.lab}`),
            checks: ['All 18 section headings are present', 'Every section has been started', 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', 'The detection-quality, containment, reporting and exercise sections contain numbers', 'Section 4 has a detection set with at least five rules', 'Nothing in the dossier looks confidential'],
            intro: 'One dossier, built in steps after each lesson. Each step has instructions, a model solution and a rubric to mark your own work, and saves on your device. The health check confirms the dossier is complete, has real answers, numbers where numbers matter and a detection set. It does not judge whether your response is right; that needs a human reviewer.' },
          path: '/training/cyber-operations/', track: 'cyber',
          academyPosition: 'This is the online course for Level 4 of the Cyber Security Academy. It builds on Levels 1 to 3 and shares three lessons with the complete 28-lesson course.',
          course: { enabled: true, headline: 'Detect it, contain it, prove it, and learn from it.',
            lead: 'Eighteen concise lessons across five modules, each with a worked case, a field guide, check questions and a guided lab. The eighteen lab steps build one operations dossier. A Range lab puts you in a seeded incident, with telemetry arriving over an hour, in your browser.',
            honesty: 'This is self-study: every lesson has a field guide, worked case, knowledge check and guided lab, with a model solution and rubric for self-review. The completion certificate records progress reported by your browser; it is not proctored and your lab work is not independently marked. Credit towards an external certification is awarded only by its owner. Cases marked Illustrative are invented. The Range lab uses invented numbers, models an incident in simplified form and tests nothing real. Notification duties vary by country, sector and date; the course teaches how to prepare the facts and is not legal advice.',
            free: [1, 4],
            method: [
              { title: 'Short lessons you control', text: 'Short slide lessons, each with a transcript. Move at your own pace and go back whenever you like.' },
              { title: 'One growing dossier', text: 'After every lesson a lab asks you to do real operations work on a synthetic case, then apply it to a platform you know. The eighteen sections join into one dossier you download at the end.' },
              { title: 'A Range lab', text: 'Respond to a seeded agent incident against a 60-minute clock, then to a changed condition. The seed gives you your own cause, and a receipt records what you did.' },
              { title: 'Mark your own work', text: 'Each lab has a model solution and a four-criterion rubric. Score yourself 0, 1 or 2 on each, then close the gaps. The health check only confirms the dossier is complete.' },
              { title: 'Pause and recall', text: 'Questions at the end of each lesson, with the reason for each answer. Your progress is stored in this browser only.' },
            ],
            evidence: ['Retrieval practice and spacing are among the best-studied learning techniques, so each lesson ends by asking what you remember before it shows you.'],
            faq: [
              { q: 'Who is this for?', a: 'SOC analysts, detection engineers, incident responders and cloud security engineers who have to defend platforms that run AI agents, and who have the Level 1 basics or equivalent experience.' },
              { q: 'Do I need the earlier levels first?', a: 'You need their ideas, not the courses themselves: identity, tools, memory, the agent threat landscape. If those are new to you, start with Level 1.' },
              { q: 'How do I get access?', a: 'Pay by bank deposit from the buy button on this page, then upload a photo of the receipt. If the automatic check reads it cleanly, your course opens at once. If it cannot read the receipt, your course still opens at once as provisional access and the owner is told to check it against the bank statement; if the payment cannot be confirmed, access is closed again. Your access code is a decryption key and cannot be recalled once issued, so keep it private.' },
              { q: 'Can I share my code?', a: 'Please do not. The code is personal and your name appears on every lesson.' },
              { q: 'Will it be updated?', a: 'Yes. Each lesson shows the date it was last reviewed. Updates are free to buyers and are delivered on the page you already use; keep your access code.' },
              { q: 'What about refunds?', a: 'Free lessons come first, so you can try before you pay. You can ask for a refund within 7 days of payment by WhatsApp, saying why, and we repay the account you paid from within 10 business days. After a refund your access code is withdrawn and you agree to stop using the course. No refund once you have claimed a certificate. If the course does not work as described and we cannot fix it, you get a full refund even after 7 days.' },
            ],
            preview: { lesson: 1, slide: 3 },
            price: { label: 'US$349', ttd: 2449, note: 'One payment. Visitors in Trinidad and Tobago pay TT$2,449 by bank deposit.' },
            priceNote: 'Lifetime access to this edition and every update to it. Includes all lessons, all labs and the model solutions.' },
        };
        const i = cat.series.courses.findIndex((c) => c.id === 'cybersecurity');
        if (i < 0) problems.push(f + ': cybersecurity entry not found');
        else {
          cat.series.courses.splice(i, 0, entry);
          const ac = cat.academies.find((a) => a.id === 'cybersecurity');
          const rest = ac.courses.filter((x) => x !== 'cyber-operations');
          const k = rest.indexOf('cyber-architect');
          rest.splice(k < 0 ? rest.length : k + 1, 0, 'cyber-operations'); ac.courses = rest;
          cat.prices['cyber-operations'] = 349;
          pending.set(f, JSON.stringify(cat, null, 2) + '\n');
        }
      }
    }
  }
}

/* 2. The engine: the Level 4 entry and its Range lab page. */
edit('tools/cyber-level-course.mjs', "prefix: 'iwv-'", [
  ["import { writeTools3 } from './cyber-l3-tools/pages.mjs';\n", "import { writeTools3 } from './cyber-l3-tools/pages.mjs';\nimport { writeTools4 } from './cyber-l4-tools/pages.mjs';\n"],
  ["toolDir: 'tools/cyber-l3-tools', writeTools: writeTools3 },\n};",
   "toolDir: 'tools/cyber-l3-tools', writeTools: writeTools3 },\n" +
   "  4: { id: 'cyber-operations', dir: 'training-private/cyber-level-4', prefix: 'iwv-', health: 'tools/cyber-l4-health.js', sections: 18, reuse: { 15: 3, 25: 5, 17: 12 },\n" +
   "    copy: { noun: 'operations dossier', own: 'your own operations dossier', doc: 'Your operations dossier', file: 'operations-dossier.md', extra: 'A model solution for every lab, and a rubric to mark your own work',\n" +
   "      labFor: 'Build your own operations dossier', store: 'iwv-course-code', sysEx: 'e.g. Quayside Repairs agent platform', head: 'Dossier header', example: 'Quayside Repairs agent platform',\n" +
   "      tools: [['course/lab/incident/', 'The agent incident (Range lab)']] },\n" +
   "    sectionsWord: 'sections', headingExample: '## 1. The agent SOC: what changes when the actor is an agent', toolDir: 'tools/cyber-l4-tools', writeTools: writeTools4 },\n};"]]);

/* 3. The builder: build the Level 4 course after Level 3. */
edit('tools/build-course.mjs', 'c1.loadLevel(SITE, 4)', [[
  "engine: (out) => c1.writeLevelEngine(out, cf3.w, SITE, 3), reading: cf3.reading });\n  }\n",
  "engine: (out) => c1.writeLevelEngine(out, cf3.w, SITE, 3), reading: cf3.reading });\n  }\n" +
  "  // Cyber Security Academy Level 4: built from training-private/cyber-level-4 (see tools/cyber-level-course.mjs)\n" +
  "  const cf4 = await c1.loadLevel(SITE, 4);\n" +
  "  if (cf4) {\n    EXAMPLES = {};\n    COPY = c1.LEVELS[4].copy;\n    buildOne({ w: cf4.w, c: cf4.c, deck: cf4.deck, quiz: cf4.quiz, lab: cf4.lab, key: deriveKey(master, c1.LEVELS[4].id), engine: (out) => c1.writeLevelEngine(out, cf4.w, SITE, 4), reading: cf4.reading });\n  }\n"]]);

/* 4. Payment, certificate, access codes, quiz lint, tests, nav. */
edit('worker/pay-api.js', "'cyber-operations': {", [[
  "'cyber-architect': { ttd: 2099, usd: 299, title: 'Agentic Security Architect, online course', welcome: '/training/cyber-architect/course/welcome/', learn: '/training/cyber-architect/course/learn/' },\n",
  "'cyber-architect': { ttd: 2099, usd: 299, title: 'Agentic Security Architect, online course', welcome: '/training/cyber-architect/course/welcome/', learn: '/training/cyber-architect/course/learn/' },\n  'cyber-operations': { ttd: 2449, usd: 349, title: 'Agentic Security Operations Professional, online course', welcome: '/training/cyber-operations/course/welcome/', learn: '/training/cyber-operations/course/learn/' },\n"]]);
edit('worker/cert-api.js', "'cyber-operations': {", [[
  "'cyber-architect': { lessons: 16, sections: 16, checks: 6, questions: 68 },", "'cyber-architect': { lessons: 16, sections: 16, checks: 6, questions: 68 }, 'cyber-operations': { lessons: 18, sections: 18, checks: 6, questions: 84 },"]]);
edit('tools/code.mjs', "'cyber-operations': {", [[
  "  'cyber-architect': { title: 'Agentic Security Architect, online course', path: '/training/cyber-architect/course/' },\n",
  "  'cyber-architect': { title: 'Agentic Security Architect, online course', path: '/training/cyber-architect/course/' },\n  'cyber-operations': { title: 'Agentic Security Operations Professional, online course', path: '/training/cyber-operations/course/' },\n"]]);
edit('tools/test-code.mjs', "'cyber-architect', 'cyber-operations'", [["'cyber-application', 'cyber-architect', 'software-architecture-foundations'", "'cyber-application', 'cyber-architect', 'cyber-operations', 'software-architecture-foundations'"]]);
edit('tools/lint-quiz.mjs', "'cyber-level-4':", [["'cyber-level-3': 'Cyber Level 3 (new lessons)',", "'cyber-level-3': 'Cyber Level 3 (new lessons)', 'cyber-level-4': 'Cyber Level 4 (new lessons)',"]]);
edit('package.json', 'test-cyber-l4.mjs', [['node tools/test-cyber-l3.mjs && ', 'node tools/test-cyber-l3.mjs && node tools/test-cyber-l4.mjs && ']]);
edit('site/kit/shell.js', "'/training/cyber-operations/'", [["'/training/cyber-application/', '/training/cyber-architect/'] }", "'/training/cyber-application/', '/training/cyber-architect/', '/training/cyber-operations/'] }"]]);

/* 5. Pages: Level 4 tile and academy page. */
edit('tools/build-training.mjs', 'cyber4', [
  ["  const cyber3 = catalog.series.courses.find((c) => c.id === 'cyber-architect');\n", "  const cyber3 = catalog.series.courses.find((c) => c.id === 'cyber-architect');\n  const cyber4 = catalog.series.courses.find((c) => c.id === 'cyber-operations');\n"],
  ["free: cyber3.course.free.length },\n", "free: cyber3.course.free.length },\n    { tag: 'Cyber Security for the AI Age \\u00b7 Level 4', title: cyber4.title, path: cyber4.path, price: cyber4.course.price.label, facts: [`${lessons(cyber4)} lessons`, `${cyber4.lab.steps.length}-step lab`, 'Range lab'], lead: 'Detect, investigate, contain and recover from incidents where the actor is an agent, and rehearse it in a seeded incident against the clock.', free: cyber4.course.free.length },\n"]]);
edit('tools/build-cyber-academy.mjs', "v.n === 4 ? btn('/training/cyber-operations/'", [[
  "v.n === 3 ? btn('/training/cyber-architect/', 'Open the Level 3 course', true) : btn(COURSE,", "v.n === 3 ? btn('/training/cyber-architect/', 'Open the Level 3 course', true) : v.n === 4 ? btn('/training/cyber-operations/', 'Open the Level 4 course', true) : btn(COURSE,"]]);
edit('tools/cyber-academy/levels.mjs', "label: 'Level 4 course available", [
  ["status: { key: 'partial', label: 'Three core lessons live; telemetry and simulation labs in design' },", "status: { key: 'available', label: 'Level 4 course available; academy assessment in development' },"]]);

/* 6. Tests: Level 4 in the browser test, the payment test and the certificate test. */
const bt4 = piece('browser-level4.txt'), pt4 = piece('pay-level4.txt'), ct4 = piece('cert-level4.txt');
if (bt4 && pt4 && ct4) {
  edit('tools/browser-test.mjs', 'Cyber Level 4: Agentic', [['/* ---------- Level 1: Software Architecture Foundations ---------- */\n', bt4 + '/* ---------- Level 1: Software Architecture Foundations ---------- */\n']]);
  edit('tools/test-pay-api.mjs', 'Cyber Level 4, Agentic', [['// Level 3, Quality, Decisions and Evaluation\n', pt4 + '// Level 3, Quality, Decisions and Evaluation\n']]);
  const C = "  assert.equal(total, 84, 'quiz total in the course matches the certificate rule');\n}\n";
  edit('tools/test-cert-api.mjs', 'cyber-operations: its own derived key', [[C, C + ct4]]);
}

/* 7. State register rows (own rows, A3 section C.4) and a note on REQ-0001. */
edit('docs/arc42/A3-design-state-register.md', 'Level 4 course `cyber-operations`', [
  ["| Levels 4 to 6 courses | Planned (report plan: 18, 20, 22 lessons) | `docs/cyber-academy/BUILD-PLAN-V7.md` | One level per zip, each with a Range slice |",
   "| Level 4 course `cyber-operations` (18 lessons, 84 questions, dossier lab, Range lab \"The agent incident\" on its own incident engine) | Built not live | `training-private/cyber-level-4/`, `tools/cyber-l4-tools/` | Deploy; browser run of the lab; REQ-0001 note |\n| Levels 5 and 6 courses | Planned (report plan: 20, 22 lessons) | `docs/cyber-academy/BUILD-PLAN-V7.md` | One level per zip, each with a Range slice |"]]);
{
  const f = 'docs/board/REQ-0001-range-engine-convergence.md';
  if (fs.existsSync(f)) {
    const s = fs.readFileSync(f, 'utf8');
    if (!s.includes('cyber, 2026-12-05')) pending.set(f, s.replace(/\n*$/, '\n') + '- cyber, 2026-12-05: the Level 4 lab (tools/cyber-l4-tools/incident.mjs, engine id incident-0.1.0) is a decision simulator, not a queueing model, so it does not run on engine 0.2. It keeps the receipt idea of the shared contract: a seed, canonical inputs, a SHA-256 of those inputs, and an offline re-run (tools/cyber-l4-tools/verify-receipt.mjs). Platform: decide whether the shared contract and its conformance test cover non-queueing labs, and whether to register this lab for server re-run.\n');
  }
}

if (problems.length) { console.error('cp79 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp79 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
