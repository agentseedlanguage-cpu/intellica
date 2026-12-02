// CYB-62 patch (checkpoint 62): Level 1 of the Cyber Security Academy becomes a real course, "cyber-foundations".
// Exact-match edits to shared files. All-or-nothing per file, safe to run twice, and it changes nothing if an anchor has moved.
// Run from the repository root:  node tools/patch-cyber-cp62.mjs
import fs from 'node:fs';

const problems = [];
const jobs = [];
const read = (f) => { if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
/* edits: [[old, new], ...]. `done` is a string that is present only after the edit has been applied. */
function edit(file, done, edits) {
  const s = read(file); if (s === null) return;
  if (s.includes(done)) return;
  let t = s;
  for (const [o, n] of edits) {
    if (count(t, o) !== 1) { problems.push(`${file}: anchor not found exactly once: ${o.slice(0, 70).replace(/\n/g, '\\n')}`); return; }
    t = t.replace(o, () => n);
  }
  jobs.push([file, t]);
}

/* 1. The catalogue entry, the academy list and the price. */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s) {
    const cat = JSON.parse(s);
    const have = cat.series.courses.find((c) => c.id === 'cyber-foundations');
    if (!have) {
      const entry = {
        id: 'cyber-foundations', title: 'Agentic Cyber Security Foundations', short: 'Cyber Foundations', academy: 'cybersecurity', level: 1,
        lead: 'The baseline every later level builds on: hosts, networks, cloud, identity, cryptography and vulnerabilities, then how agentic systems are built, modelled and attacked. Twelve lessons, three practice tools and one growing security dossier.',
        why: 'Most agent security failures are ordinary failures that an agent makes faster: an over-powered account, a plain-text link, a leaked key, an unpatched host, a log nobody kept. This level teaches those basics in working form, with the agent-specific ideas on top, so that every later level has something solid to stand on.',
        needs: 'None. Comfort with a command line and basic web ideas helps, and lessons 3 to 8 teach the operating-system, network, cloud, identity and cryptography basics they need.',
        outcomes: [
          { title: 'Reason about security', text: 'Use assets, threats, vulnerabilities, risk and trust boundaries to explain why a system is or is not safe enough.' },
          { title: 'Read the basics', text: 'Audit a host, read a packet trace, fill in a cloud responsibility table and check a certificate.' },
          { title: 'Control who may do what', text: 'Build and test a permission matrix with negative and utility tests, and rotate a leaked key.' },
          { title: 'Triage and prove', text: 'Rank a vulnerability backlog, prove one fix and keep evidence another person can verify.' },
          { title: 'Review a system end to end', text: 'Complete a timed security review of an unseen system and write it up as a dossier.' },
        ],
        modules: [
          { title: 'Principles and anatomy', note: 'The ideas and the parts of an agentic system.', lessons: ['Security Foundations for the Agentic Era', 'Anatomy of Agentic Systems'] },
          { title: 'Infrastructure essentials', note: 'Hosts, networks and cloud.', lessons: ['Hosts: Linux and Windows security fundamentals', 'Networks: TCP/IP, DNS, HTTP and TLS in practice', 'Cloud fundamentals and shared responsibility'] },
          { title: 'Identity, cryptography and vulnerabilities', note: 'Who is acting, what protects it, and what is broken.', lessons: ['Identity and access: who is acting, and what may they do', 'Cryptography, certificates and secrets essentials', 'Vulnerability management and patch verification'] },
          { title: 'Threats, evidence and practice', note: 'Model the attacker, keep the evidence, then do a whole review.', lessons: ['Threat Modelling Autonomous Systems', 'Agentic Threat Landscape and Attack Patterns', 'Logs, evidence and the security dossier', 'Foundation practical: your first complete security review'] },
        ],
        lab: { title: 'Write the security dossier for one system', text: 'Across the course you build one security dossier for a system you know: one lab section per lesson, twelve in all. Each lab is practice on a synthetic case with a model solution and a rubric. You do not attack real systems in the course.',
          steps: ['Lesson 1: Draw the system boundary and assign security ownership', 'Lesson 2: Build a component, identity and data-flow map', 'Lesson 3: Audit a synthetic host and write its baseline', 'Lesson 4: Read a packet trace and map the trust path', 'Lesson 5: Fill the responsibility table and repair two exposures', 'Lesson 6: Build a permission matrix and test it with negative cases', 'Lesson 7: Verify an artefact, check a certificate and rotate a leaked key', 'Lesson 8: Triage a backlog and prove one fix', 'Lesson 9: Produce an agentic threat model and risk register', 'Lesson 10: Map attack patterns to controls and test cases', 'Lesson 11: Build a timeline, an evidence register and dossier version 0.1', 'Lesson 12: Complete a timed security review of an unseen system'],
          checks: ['All 12 section headings are present', 'Every section has been started', 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', 'Vulnerability, evidence and review sections contain numbers', 'Section 11 has an evidence register with at least five rows and two SHA-256 hashes', 'Nothing in the dossier looks confidential'],
          intro: 'One dossier, built in steps after each lesson. Each step has instructions, a model solution and a rubric to mark your own work, and saves on your device. The health check confirms the dossier is complete, has real answers, numbers where numbers matter and a working evidence register. It does not judge whether your security thinking is right; that needs a human reviewer.' },
        path: '/training/cyber-foundations/', track: 'cyber',
        academyPosition: 'This is the online course for Level 1 of the Cyber Security Academy. Lessons 1, 2, 9 and 10 are shared with the Level 2 course, which builds on this one.',
        course: { enabled: true, headline: 'Learn the security basics that agents depend on, at your own pace.',
          lead: 'Twelve concise lessons across four modules, each with a worked case, a field guide, check questions and a guided lab. The twelve lab steps build one security dossier. Three practice tools let you read a trace, test a permission matrix and hash evidence in your browser.',
          honesty: 'This is self-study: every lesson has a field guide, worked case, knowledge check and guided lab, with a model solution and rubric for self-review. The completion certificate records progress reported by your browser; it is not proctored, your lab work is not independently marked, and it is not an accredited qualification. Cases marked Illustrative are invented. Practice tools use made-up data and test nothing real.',
          free: [1, 4],
          method: [
            { title: 'Short lessons you control', text: 'Short slide lessons, each with a transcript. Move at your own pace and go back whenever you like.' },
            { title: 'One growing dossier', text: 'After every lesson a lab asks you to do real security work on a synthetic case, then apply it to a system you know. The twelve sections join into one dossier you download at the end.' },
            { title: 'Practice tools', text: 'A packet trace detective, a permission matrix tester and an evidence hasher run in your browser on made-up data, so you practise reading, fixing and proving without touching a real system.' },
            { title: 'Mark your own work', text: 'Each lab has a model solution and a four-criterion rubric. Score yourself 0, 1 or 2 on each, then close the gaps. The health check only confirms the dossier is complete.' },
            { title: 'Pause and recall', text: 'Questions at the end of each lesson, with the reason for each answer. Your progress is stored in this browser only.' },
          ],
          evidence: ['Retrieval practice and spacing are among the best-studied learning techniques, so each lesson ends by asking what you remember before it shows you.'],
          faq: [
            { q: 'Who is this for?', a: 'Career changers, junior security practitioners, developers and technical managers who want a baseline they can reason from, with agentic systems in view from the start.' },
            { q: 'Do I need to know networking or Linux first?', a: 'No. Lessons 3 to 8 teach the host, network, cloud, identity, cryptography and vulnerability basics they need, in working form.' },
            { q: 'How do I get access?', a: 'Pay by bank deposit from the buy button on this page, then upload a photo of the receipt. If the automatic check reads it cleanly, your course opens at once. If it cannot read the receipt, your course still opens at once as provisional access and the owner is told to check it against the bank statement; if the payment cannot be confirmed, access is closed again. Your access code is a decryption key and cannot be recalled once issued, so keep it private.' },
            { q: 'Can I share my code?', a: 'Please do not. The code is personal and your name appears on every lesson.' },
            { q: 'Will it be updated?', a: 'Yes. Each lesson shows the date it was last reviewed. Updates are free to buyers and are delivered on the page you already use; keep your access code.' },
            { q: 'What about refunds?', a: 'Free lessons come first, so you can try before you pay. You can ask for a refund within 7 days of payment by WhatsApp, saying why, and we repay the account you paid from within 10 business days. After a refund your access code is withdrawn and you agree to stop using the course. No refund once you have claimed a certificate. If the course does not work as described and we cannot fix it, you get a full refund even after 7 days.' },
          ],
          preview: { lesson: 1, slide: 3 },
          price: { label: 'US$199', ttd: 1399, note: 'One payment. Visitors in Trinidad and Tobago pay TT$1,399 by bank deposit.' },
          priceNote: 'Lifetime access to this edition and every update to it. Includes all lessons, all labs and the model solutions.' },
      };
      const i = cat.series.courses.findIndex((c) => c.id === 'cybersecurity');
      if (i < 0) problems.push(f + ': cybersecurity entry not found');
      else {
        cat.series.courses.splice(i, 0, entry);
        const cy = cat.series.courses.find((c) => c.id === 'cybersecurity'); cy.academy = 'cybersecurity'; cy.level = 2;
        const ac = cat.academies.find((a) => a.id === 'cybersecurity'); ac.courses = ['cyber-foundations', ...ac.courses.filter((x) => x !== 'cyber-foundations')];
        cat.prices['cyber-foundations'] = 199;
        jobs.push([f, JSON.stringify(cat, null, 2) + '\n']);
      }
    }
  }
}

/* 2. The builder: build the new course after the cybersecurity course. */
edit('tools/build-course.mjs', "import('./cyber-level-course.mjs')", [[
  "  // Level 1, Software Architecture Foundations: built from training-private/foundations (see tools/foundations-course.mjs)\n",
  "  // Cyber Security Academy Level 1: built from training-private/cyber-level-1 (see tools/cyber-level-course.mjs)\n" +
  "  const c1 = await import('./cyber-level-course.mjs');\n" +
  "  const cf = await c1.loadLevel(SITE, 1);\n" +
  "  if (cf) {\n    EXAMPLES = {};\n    COPY = c1.COPY;\n    buildOne({ w: cf.w, c: cf.c, deck: cf.deck, quiz: cf.quiz, lab: cf.lab, key: deriveKey(master, c1.ID), engine: (out) => c1.writeLevelEngine(out, cf.w, SITE, 1), reading: cf.reading });\n  }\n" +
  "  // Level 1, Software Architecture Foundations: built from training-private/foundations (see tools/foundations-course.mjs)\n"]]);

/* 3. Payment, certificate, access codes, quiz lint, tests, nav. */
edit('worker/pay-api.js', "'cyber-foundations': {", [[
  "  cybersecurity: { ttd: 2799, usd: 399,",
  "  'cyber-foundations': { ttd: 1399, usd: 199, title: 'Agentic Cyber Security Foundations, online course', welcome: '/training/cyber-foundations/course/welcome/', learn: '/training/cyber-foundations/course/learn/' },\n  cybersecurity: { ttd: 2799, usd: 399,"]]);
edit('worker/cert-api.js', "'cyber-foundations': {", [[
  "cybersecurity: { lessons: 28, sections: 28, checks: 5, questions: 84 },",
  "cybersecurity: { lessons: 28, sections: 28, checks: 5, questions: 84 }, 'cyber-foundations': { lessons: 12, sections: 12, checks: 6, questions: 52 },"]]);
edit('tools/code.mjs', "'cyber-foundations': {", [[
  "  cybersecurity: { title: 'Application Cyber Security for Agentic Environments, online course', path: '/training/cybersecurity/course/' },\n",
  "  cybersecurity: { title: 'Application Cyber Security for Agentic Environments, online course', path: '/training/cybersecurity/course/' },\n  'cyber-foundations': { title: 'Agentic Cyber Security Foundations, online course', path: '/training/cyber-foundations/course/' },\n"]]);
edit('tools/test-code.mjs', "'cybersecurity', 'cyber-foundations'", [[
  "['arc42', 'cybersecurity', 'software-architecture-foundations'", "['arc42', 'cybersecurity', 'cyber-foundations', 'software-architecture-foundations'"]]);
edit('tools/lint-quiz.mjs', "'cyber-level-1':", [[
  "const COURSES = { 'quality-decisions': 'Level 3',", "const COURSES = { 'cyber-level-1': 'Cyber Level 1 (new lessons)', 'quality-decisions': 'Level 3',"]]);
edit('package.json', 'test-cyber-l1.mjs', [[
  'node tools/test-cyber.mjs && ', 'node tools/test-cyber.mjs && node tools/test-cyber-l1.mjs && ']]);
edit('site/kit/shell.js', "'/training/cyber-foundations/'", [[
  "own: ['/training/cybersecurity/'] }", "own: ['/training/cybersecurity/', '/training/cyber-foundations/'] }"]]);

/* 4. Catalogue pages: any course with academy "cybersecurity" and a level is that level's course. */
edit('tools/build-catalog.mjs', "c.academy === 'cybersecurity' ? `Cyber Security Academy", [
  ["c.id === 'cybersecurity' ? 'Cyber Security Academy · Level 2' :", "c.academy === 'cybersecurity' ? `Cyber Security Academy · Level ${c.level}` :"],
  ["id: l.n === 2 ? 'cybersecurity' : null,", "id: ((cc) => (cc ? cc.id : null))(catalog.series.courses.find((x) => x.academy === 'cybersecurity' && x.level === l.n)),"],
  ["academy: c.id === 'cybersecurity' ? 'cybersecurity' :", "academy: c.academy === 'cybersecurity' ? 'cybersecurity' :"],
  ["n: c.id === 'cybersecurity' ? 2 :", "n: c.academy === 'cybersecurity' ? c.level :"]]);
edit('tools/catalog-html.mjs', 'cyberCourseFor', [
  ["const cyberCourse = sr.courses.find((c) => c.id === 'cybersecurity');", "const cyberCourseFor = (n) => sr.courses.find((c) => c.academy === 'cybersecurity' && c.level === n);"],
  ["l.n === 2 ? { ...cyberCourse, n: 2, title: l.title, lead: l.tagline }", "cyberCourseFor(l.n) ? { ...cyberCourseFor(l.n), n: l.n, title: l.title, lead: l.tagline }"],
  ["    : c.id === 'cybersecurity'\n", "    : c.academy === 'cybersecurity'\n"],
  ['/training/cybersecurity/academy/level-2/">Level 2</a></p>', '/training/cybersecurity/academy/level-${c.level}/">Level ${c.level}</a></p>'],
  ["tile(l.n === 2 ? '/training/cybersecurity/' : `${cyberAcademy.path}${l.id}/`,", "tile(((cc) => (cc ? cc.path : `${cyberAcademy.path}${l.id}/`))(catalog.series.courses.find((x) => x.academy === 'cybersecurity' && x.level === l.n)),"]]);
edit('tools/build-training.mjs', 'cyber1', [
  ["  const cyber = catalog.series.courses.find((c) => c.id === 'cybersecurity');\n", "  const cyber = catalog.series.courses.find((c) => c.id === 'cybersecurity');\n  const cyber1 = catalog.series.courses.find((c) => c.id === 'cyber-foundations');\n"],
  ["    { tag: 'Cyber Security for the AI Age \\u00b7 Level 2', title: cyber.title,",
   "    { tag: 'Cyber Security for the AI Age \\u00b7 Level 1', title: cyber1.title, path: cyber1.path, price: cyber1.course.price.label, facts: [`${lessons(cyber1)} lessons`, `${cyber1.lab.steps.length}-step lab`, 'Packet, permission and evidence tools'], lead: 'The baseline for securing AI agents: hosts, networks, cloud, identity, cryptography, vulnerabilities and your first full security review.', free: cyber1.course.free.length },\n    { tag: 'Cyber Security for the AI Age \\u00b7 Level 2', title: cyber.title,"]]);
edit('tools/build-cyber-academy.mjs', 'v.n === 1 ? btn(', [[
  "btn(COURSE, 'Open the live course', true) + btn(`${BASE}paths/`, 'See pathways'), `Level ${v.n}",
  "(v.n === 1 ? btn('/training/cyber-foundations/', 'Open the Level 1 course', true) : btn(COURSE, 'Open the live course', true)) + btn(`${BASE}paths/`, 'See pathways'), `Level ${v.n}"]]);
edit('tools/cyber-academy/levels.mjs', 'Level 1 course available', [[
  "status: { key: 'partial', label: 'Core lessons live; bridge and assessment in design' },", "status: { key: 'partial', label: 'Level 1 course available; academy assessment in development' },"]]);


/* 5. Notes: the checkpoint entry and a line in CLAUDE.md. */
{
  const entry = `# Checkpoint: Level 1 course, Agentic Cyber Security Foundations (cyber, 2026-12-02)

**Install:** \`unzip -o Intellica_cyber_level1-course_overlay.zip && node tools/patch-cyber-level1-course.mjs && rm Intellica_cyber_level1-course_overlay.zip && git add -A && git commit -m "cyber: Level 1 course, Agentic Cyber Security Foundations" && git push && npm run deploy -- home\`. Needs nothing beyond the repo at 2026-12-02 (works alongside the AI Governance wiring). The deploy creates generated files for the new course, so then \`git add -A && git commit -m "cyber: Level 1 generated" && git push\`.

**Next step:** Level 2 (14 lessons: 8 live plus 6 new), trimming the 28-lesson \`cybersecurity\` course. Plan: \`docs/cyber-academy/BUILD-PLAN-V7.md\`. **Open questions:** price of Level 1 (set at US$199 / TT$1,399 by scaling the other levels); the academy pages still carry old wording and are rewritten in the last cyber checkpoint.

- **New course, id \\\`cyber-foundations\\\`:** 12 lessons in four modules, 52 check questions, 12-step lab that builds one security dossier, six-item health check. Lessons 1, 2, 9 and 10 are live lessons 1 to 4 reused by reference; eight are new (hosts, networks, cloud, identity, cryptography, vulnerabilities, logs and evidence, foundation practical), each with five slides, field guide, worked case, lab with model solution, rubric and five questions.
- **Three practice tools:** Packet trace detective, Permission matrix tester, Evidence hasher (browser SubtleCrypto). Synthetic data only.
- **Engine:** \\\`tools/cyber-level-course.mjs\\\` is generic for the later level courses; \\\`tools/cyber-l1-health.js\\\`; source in \\\`training-private/cyber-level-1/\\\`; tests in \\\`tools/test-cyber-l1.mjs\\\`.
- **Patch step (exact-match, idempotent):** catalogue entry plus \\\`academy\\\`/\\\`level\\\` fields, build-course, pay OFFERS, cert ISSUABLE (12/12/6/52), code COURSES, test-code, lint-quiz, package.json test script, shell nav, catalogue and tile pages, the Level 1 academy page button and status label, CLAUDE.md line, DEVLOG line.
- **Not done (deliberate):** academy pages keep earlier wording, \\\`cybersecurity\\\` is still the 28-lesson course, \\\`browser-test.mjs\\\` has no Level 1 steps.
- **Verified in a throwaway copy:** \\\`npm test\\\`, \\\`npm run sync\\\`, \\\`npm run check\\\`; browser smoke test of the three tools, the course pages and a free lesson.

`;
  const f = 'CHECKPOINTS.md'; const s0 = read(f);
  if (s0 !== null && !s0.includes('(cyber, 2026-12-02)')) jobs.push([f, entry + s0]);
  const d = 'docs/platform/DEVLOG.md'; const s1 = read(d);
  if (s1 !== null && !s1.includes('cyber: Level 1 course')) { const line = '- 2026-12-02 cyber: Level 1 course (cyber-foundations) built and wired. NEXT: Level 2 (trim cybersecurity to 14 lessons), then Levels 3 to 6, then rewrite academy pages in finished wording.\n'; const k = s1.search(/^- \d{4}-\d{2}-\d{2} /m); if (k < 0) problems.push(d + ': no dated line to insert before'); else jobs.push([d, s1.slice(0, k) + line + s1.slice(k)]); }
}
edit('CLAUDE.md', 'tools/cyber-level-course.mjs', [[
  '- Course source: `training-private/<course>/` (compact lesson format).',
  '- Cyber Security Academy level courses (cp62 on): `tools/cyber-level-course.mjs` (generic, one `LEVELS` entry per level), `training-private/cyber-level-<n>/`, catalogue entries with `academy: \'cybersecurity\'` and `level`. Plan: `docs/cyber-academy/BUILD-PLAN-V7.md`.\n- Course source: `training-private/<course>/` (compact lesson format).']]);

if (problems.length) { console.error('cyber level 1 patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of jobs) fs.writeFileSync(f, t);
console.log(`cyber level 1 patch: ${jobs.length ? 'updated ' + jobs.map((j) => j[0]).join(', ') : 'already applied, nothing to do'}`);
