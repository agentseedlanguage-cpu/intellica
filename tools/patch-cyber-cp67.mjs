// cp67 cyber: Level 2 of the Cyber Security Academy becomes its own course, "cyber-application" (14 lessons: 8 reused from the live course, 6 new).
// Exact-match edits to shared files. All-or-nothing per file, safe to run twice, and it changes nothing if an anchor has moved.
// Run from the repository root:  node tools/patch-cyber-cp67.mjs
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
for (const f of ['tools/cyber-l2-health.js', 'tools/cyber-l2-tools/data.mjs', 'tools/cyber-l2-tools/pages.mjs', 'training-private/cyber-level-2/part1.mjs']) if (!fs.existsSync(f)) problems.push(`${f} is missing: unzip the overlay at the repository root first`);

/* 1. The catalogue entry, the academy list, the price, and the old course marked as the complete course. */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s) {
    const cat = JSON.parse(s);
    const have = cat.series.courses.find((c) => c.id === 'cyber-application');
    if (!have) {
      const T = ['Prompt Injection and Cognitive Exploitation', 'Tool, API and MCP Security', 'Secure API design and authorisation testing', 'Web application security for agent-connected systems',
        'Agentic Identity and Access Management', 'MCP Authorization: Audience, Discovery and Mix-Up Defence', 'Skills and Tool Trust: The Behavioural Supply Chain',
        'Memory, RAG and Data Security', 'AI Supply Chain and Model Security', 'Model pipelines: data, training, registry and signing', 'Fine-tuning, adapters and alignment: poisoning, backdoors and limits', 'Privacy, sensitive data and logging in agent systems',
        'Code Execution, Sandboxing and Isolation', 'External exam orientation: published objectives and exam mechanics'];
      const entry = {
        id: 'cyber-application', title: 'Application Cyber Security for Agentic Environments', short: 'Application Security', academy: 'cybersecurity', level: 2,
        lead: 'Build and verify secure applications around agents: the attack surface, tool and identity controls, memory and data, the model lifecycle, privacy and logging, and verification. Fourteen lessons, two practice tools and one growing security dossier.',
        why: 'Once the basics are in place, the failures that matter are in the application around the model: an API that trusts its caller, a console that renders model output as page code, a pipeline that ships unsigned weights, a log that keeps a card number. This level teaches how to find those, fix them and prove the fix with tests that fail when a control is missing.',
        needs: 'Level 1 (Agentic Cyber Security Foundations) or equivalent: comfort with hosts, networks, identity and basic cryptography, and the idea of a threat model.',
        outcomes: [
          { title: 'Test an API for authorisation flaws', text: 'Ask the five authorisation questions of every endpoint and keep a regression set that fails when a control is removed.' },
          { title: 'Secure the web layer around an agent', text: 'Encode model output, restrict what a fetch tool may reach and confirm an agent’s actions before they happen.' },
          { title: 'Control tools, identity and memory', text: 'Design delegated identity, test an MCP server’s authorisation, register skills and secure retrieval and memory.' },
          { title: 'Secure the model lifecycle', text: 'Gate a model pipeline with signing and evaluation, and compare customised models with their base before release.' },
          { title: 'Protect data and read the exam map', text: 'Redact logs, set retention that reaches every copy, and map your evidence to published certification objectives.' },
        ],
        modules: [
          { title: 'Agent application attack surface', note: 'Injection, tools, APIs and the web layer.', lessons: T.slice(0, 4) },
          { title: 'Tool, protocol and identity controls', note: 'Who the agent acts as, and which tools it can trust.', lessons: T.slice(4, 7) },
          { title: 'Memory, data and model lifecycle', note: 'What the agent remembers, where the model came from and where data goes.', lessons: T.slice(7, 12) },
          { title: 'Verification and orientation', note: 'Isolate, test and map your evidence to external objectives.', lessons: T.slice(12, 14) },
        ],
        lab: { title: 'Write the application security dossier for one system', text: 'Across the course you build one security dossier for an agent application you know: one lab section per lesson, fourteen in all. Each lab is practice on a synthetic case with a model solution and a rubric. You do not attack real systems in the course.',
          steps: ['Lesson 1: Run a safe prompt-injection defense tabletop', 'Lesson 2: Review an MCP server’s trust and authorization posture', 'Lesson 3: Test an API for authorisation flaws, repair it and keep the regression set', 'Lesson 4: Review an agent-connected console and write the controls', 'Lesson 5: Design delegated identity and least-privilege grants', 'Lesson 6: Write the authorization test plan for an MCP server', 'Lesson 7: Build a skill and tool register with review rules', 'Lesson 8: Design a secure RAG and memory lifecycle', 'Lesson 9: Create an AI supply-chain inventory and release gate', 'Lesson 10: Find the pipeline flaws, build the promotion gate and prove it with negative tests', 'Lesson 11: Compare adapters with the base model and decide', 'Lesson 12: Redact a log, map the data and prove deletion', 'Lesson 13: Write a sandbox security profile and test plan', 'Lesson 14: Build a dated crosswalk and a study plan'],
          checks: ['All 14 section headings are present', 'Every section has been started', 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', 'The API test, model comparison, retention and study-plan sections contain numbers', 'Section 3 has a regression table with at least five test rows', 'Nothing in the dossier looks confidential'],
          intro: 'One dossier, built in steps after each lesson. Each step has instructions, a model solution and a rubric to mark your own work, and saves on your device. The health check confirms the dossier is complete, has real answers, numbers where numbers matter and a working regression table. It does not judge whether your security thinking is right; that needs a human reviewer.' },
        path: '/training/cyber-application/', track: 'cyber',
        academyPosition: 'This is the online course for Level 2 of the Cyber Security Academy. It builds on Level 1 and shares eight lessons with the complete 28-lesson course.',
        course: { enabled: true, headline: 'Secure the application around the agent, and prove it with tests.',
          lead: 'Fourteen concise lessons across four modules, each with a worked case, a field guide, check questions and a guided lab. The fourteen lab steps build one security dossier. Two practice tools let you test an API for authorisation flaws and tune log redaction in your browser.',
          honesty: 'This is self-study: every lesson has a field guide, worked case, knowledge check and guided lab, with a model solution and rubric for self-review. The completion certificate records progress reported by your browser; it is not proctored and your lab work is not independently marked. Credit towards an external certification is awarded only by its owner. Cases marked Illustrative are invented. Practice tools use made-up data and test nothing real.',
          free: [1, 3],
          method: [
            { title: 'Short lessons you control', text: 'Short slide lessons, each with a transcript. Move at your own pace and go back whenever you like.' },
            { title: 'One growing dossier', text: 'After every lesson a lab asks you to do real security work on a synthetic case, then apply it to a system you know. The fourteen sections join into one dossier you download at the end.' },
            { title: 'Practice tools', text: 'An API authorisation test bench and a log redaction workbench run in your browser on made-up, seeded data, so you practise finding, fixing and proving without touching a real system.' },
            { title: 'Mark your own work', text: 'Each lab has a model solution and a four-criterion rubric. Score yourself 0, 1 or 2 on each, then close the gaps. The health check only confirms the dossier is complete.' },
            { title: 'Pause and recall', text: 'Questions at the end of each lesson, with the reason for each answer. Your progress is stored in this browser only.' },
          ],
          evidence: ['Retrieval practice and spacing are among the best-studied learning techniques, so each lesson ends by asking what you remember before it shows you.'],
          faq: [
            { q: 'Who is this for?', a: 'Security engineers, developers and technical leads who build or review applications that use AI agents, and who have the Level 1 basics.' },
            { q: 'Do I need Level 1 first?', a: 'You need its ideas, not the course itself: hosts, networks, identity, cryptography and threat modelling. If those are new to you, start with Level 1.' },
            { q: 'How do I get access?', a: 'Pay by bank deposit from the buy button on this page, then upload a photo of the receipt. If the automatic check reads it cleanly, your course opens at once. If it cannot read the receipt, your course still opens at once as provisional access and the owner is told to check it against the bank statement; if the payment cannot be confirmed, access is closed again. Your access code is a decryption key and cannot be recalled once issued, so keep it private.' },
            { q: 'Can I share my code?', a: 'Please do not. The code is personal and your name appears on every lesson.' },
            { q: 'Will it be updated?', a: 'Yes. Each lesson shows the date it was last reviewed. Updates are free to buyers and are delivered on the page you already use; keep your access code.' },
            { q: 'What about refunds?', a: 'Free lessons come first, so you can try before you pay. You can ask for a refund within 7 days of payment by WhatsApp, saying why, and we repay the account you paid from within 10 business days. After a refund your access code is withdrawn and you agree to stop using the course. No refund once you have claimed a certificate. If the course does not work as described and we cannot fix it, you get a full refund even after 7 days.' },
          ],
          preview: { lesson: 1, slide: 3 },
          price: { label: 'US$249', ttd: 1749, note: 'One payment. Visitors in Trinidad and Tobago pay TT$1,749 by bank deposit.' },
          priceNote: 'Lifetime access to this edition and every update to it. Includes all lessons, all labs and the model solutions.' },
      };
      const i = cat.series.courses.findIndex((c) => c.id === 'cybersecurity');
      if (i < 0) problems.push(f + ': cybersecurity entry not found');
      else {
        cat.series.courses.splice(i, 0, entry);
        const cy = cat.series.courses.find((c) => c.id === 'cybersecurity');
        cy.supersededBy = 'cyber-application';
        cy.title = 'Agentic Cyber Security: the complete 28-lesson course';
        cy.academyPosition = 'The complete 28-lesson course, covering the ground of Levels 2 to 6 in one place. Level 2 is now its own 14-lesson course, Application Cyber Security for Agentic Environments, which shares eight of these lessons.';
        const ac = cat.academies.find((a) => a.id === 'cybersecurity');
        const rest = ac.courses.filter((x) => x !== 'cyber-application');
        const k = rest.indexOf('cyber-foundations');
        rest.splice(k < 0 ? 0 : k + 1, 0, 'cyber-application'); ac.courses = rest;
        cat.prices['cyber-application'] = 249;
        jobs.push([f, JSON.stringify(cat, null, 2) + '\n']);
      }
    }
  }
}

/* 2. The engine: Level 2 entry, its tool pages, and dispatch by level. */
edit('tools/cyber-level-course.mjs', 'writeTools2', [
  ["import { fromCompact, slug, engineFiles, applyQuizV2 } from './cyber-course.mjs';\n", "import { fromCompact, slug, engineFiles, applyQuizV2 } from './cyber-course.mjs';\nimport { writeTools2 } from './cyber-l2-tools/pages.mjs';\n"],
  ["    sectionsWord: 'sections', headingExample: '## 1. Security Foundations for the Agentic Era', toolDir: 'tools/cyber-l1-tools' },\n};",
   "    sectionsWord: 'sections', headingExample: '## 1. Security Foundations for the Agentic Era', toolDir: 'tools/cyber-l1-tools' },\n" +
   "  2: { id: 'cyber-application', dir: 'training-private/cyber-level-2', prefix: 'iwa-', health: 'tools/cyber-l2-health.js', sections: 14, reuse: { 5: 1, 6: 2, 7: 5, 26: 6, 27: 7, 8: 8, 11: 9, 10: 13 },\n" +
   "    copy: { noun: 'security dossier', own: 'your own security dossier', doc: 'Your security dossier', file: 'security-dossier.md', extra: 'A model solution for every lab, and a rubric to mark your own work',\n" +
   "      labFor: 'Build your own security dossier', store: 'iwa-course-code', sysEx: 'e.g. Quayside Repairs refund assistant', head: 'Dossier header', example: 'Quayside Repairs refund assistant',\n" +
   "      tools: [['course/lab/apitest/', 'API authorisation test bench'], ['course/lab/redact/', 'Log redaction workbench']] },\n" +
   "    sectionsWord: 'sections', headingExample: '## 1. Prompt Injection and Cognitive Exploitation', toolDir: 'tools/cyber-l2-tools', writeTools: writeTools2 },\n};"],
  ["  writeTools(L, out, w);\n  engineFiles(", "  (L.writeTools || writeTools)(L, out, w);\n  engineFiles("]]);

/* 3. The builder: build the Level 2 course after Level 1. */
edit('tools/build-course.mjs', "c1.loadLevel(SITE, 2)", [[
  "engine: (out) => c1.writeLevelEngine(out, cf.w, SITE, 1), reading: cf.reading });\n  }\n",
  "engine: (out) => c1.writeLevelEngine(out, cf.w, SITE, 1), reading: cf.reading });\n  }\n" +
  "  // Cyber Security Academy Level 2: built from training-private/cyber-level-2 (see tools/cyber-level-course.mjs)\n" +
  "  const cf2 = await c1.loadLevel(SITE, 2);\n" +
  "  if (cf2) {\n    EXAMPLES = {};\n    COPY = c1.LEVELS[2].copy;\n    buildOne({ w: cf2.w, c: cf2.c, deck: cf2.deck, quiz: cf2.quiz, lab: cf2.lab, key: deriveKey(master, c1.LEVELS[2].id), engine: (out) => c1.writeLevelEngine(out, cf2.w, SITE, 2), reading: cf2.reading });\n  }\n"]]);

/* 4. Payment, certificate, access codes, quiz lint, tests, nav. */
edit('worker/pay-api.js', "'cyber-application': {", [[
  "  'cyber-foundations': { ttd: 1399, usd: 199, title: 'Agentic Cyber Security Foundations, online course', welcome: '/training/cyber-foundations/course/welcome/', learn: '/training/cyber-foundations/course/learn/' },\n",
  "  'cyber-foundations': { ttd: 1399, usd: 199, title: 'Agentic Cyber Security Foundations, online course', welcome: '/training/cyber-foundations/course/welcome/', learn: '/training/cyber-foundations/course/learn/' },\n  'cyber-application': { ttd: 1749, usd: 249, title: 'Application Cyber Security for Agentic Environments, online course', welcome: '/training/cyber-application/course/welcome/', learn: '/training/cyber-application/course/learn/' },\n"]]);
edit('worker/cert-api.js', "'cyber-application': {", [[
  "'cyber-foundations': { lessons: 12, sections: 12, checks: 6, questions: 52 },", "'cyber-foundations': { lessons: 12, sections: 12, checks: 6, questions: 52 }, 'cyber-application': { lessons: 14, sections: 14, checks: 6, questions: 54 },"]]);
edit('tools/code.mjs', "'cyber-application': {", [[
  "  'cyber-foundations': { title: 'Agentic Cyber Security Foundations, online course', path: '/training/cyber-foundations/course/' },\n",
  "  'cyber-foundations': { title: 'Agentic Cyber Security Foundations, online course', path: '/training/cyber-foundations/course/' },\n  'cyber-application': { title: 'Application Cyber Security for Agentic Environments, online course', path: '/training/cyber-application/course/' },\n"]]);
edit('tools/test-code.mjs', "'cyber-foundations', 'cyber-application'", [[
  "'cybersecurity', 'cyber-foundations', 'software-architecture-foundations'", "'cybersecurity', 'cyber-foundations', 'cyber-application', 'software-architecture-foundations'"]]);
edit('tools/lint-quiz.mjs', "'cyber-level-2':", [[
  "const COURSES = { 'cyber-level-1': 'Cyber Level 1 (new lessons)',", "const COURSES = { 'cyber-level-1': 'Cyber Level 1 (new lessons)', 'cyber-level-2': 'Cyber Level 2 (new lessons)',"]]);
edit('package.json', 'test-cyber-l2.mjs', [[
  'node tools/test-cyber-l1.mjs && ', 'node tools/test-cyber-l1.mjs && node tools/test-cyber-l2.mjs && ']]);
edit('site/kit/shell.js', "'/training/cyber-application/'", [[
  "own: ['/training/cybersecurity/', '/training/cyber-foundations/'] }", "own: ['/training/cybersecurity/', '/training/cyber-foundations/', '/training/cyber-application/'] }"]]);

/* 5. Catalogue pages: the superseded complete course is labelled as such and left out of the pathway picker; Level 2 tile and buttons. */
edit('tools/build-catalog.mjs', 'c.supersededBy', [
  ["c.academy === 'cybersecurity' ? `Cyber Security Academy · Level ${c.level}` :", "c.academy === 'cybersecurity' ? `Cyber Security Academy · ${c.supersededBy ? 'Complete course' : 'Level ' + c.level}` :"],
  ["  ...catalog.series.courses.map((c) => ({ id: c.id, academy: c.academy === 'cybersecurity' ? 'cybersecurity' :", "  ...catalog.series.courses.filter((c) => !c.supersededBy).map((c) => ({ id: c.id, academy: c.academy === 'cybersecurity' ? 'cybersecurity' :"]]);
edit('tools/catalog-html.mjs', 'c.supersededBy', [
  ['<span aria-hidden="true"> / </span><a href="/training/cybersecurity/academy/level-${c.level}/">Level ${c.level}</a></p>`',
   '${c.supersededBy ? \'\' : `<span aria-hidden="true"> / </span><a href="/training/cybersecurity/academy/level-${c.level}/">Level ${c.level}</a>`}</p>`']]);
edit('tools/build-training.mjs', 'cyber2', [
  ["  const cyber1 = catalog.series.courses.find((c) => c.id === 'cyber-foundations');\n", "  const cyber1 = catalog.series.courses.find((c) => c.id === 'cyber-foundations');\n  const cyber2 = catalog.series.courses.find((c) => c.id === 'cyber-application');\n"],
  ["    { tag: 'Cyber Security for the AI Age \\u00b7 Level 2', title: cyber.title,",
   "    { tag: 'Cyber Security for the AI Age \\u00b7 Level 2', title: cyber2.title, path: cyber2.path, price: cyber2.course.price.label, facts: [`${lessons(cyber2)} lessons`, `${cyber2.lab.steps.length}-step lab`, 'API and redaction tools'], lead: 'Secure the application around the agent: APIs, the web layer, tools, identity, memory, the model lifecycle and privacy, with a dossier of tests that fail when a control is missing.', free: cyber2.course.free.length },\n    { tag: 'Cyber Security for the AI Age \\u00b7 Complete course', title: cyber.title,"]]);
edit('tools/build-cyber-academy.mjs', "'/training/cyber-application/'", [[
  "(v.n === 1 ? btn('/training/cyber-foundations/', 'Open the Level 1 course', true) : btn(COURSE, 'Open the live course', true))",
  "(v.n === 1 ? btn('/training/cyber-foundations/', 'Open the Level 1 course', true) : v.n === 2 ? btn('/training/cyber-application/', 'Open the Level 2 course', true) : btn(COURSE, 'Open the live course', true))"]]);
edit('tools/cyber-academy/levels.mjs', 'Level 2 course available', [
  ["tagline: 'Build and verify secure applications in agentic environments, with the complete 28-lesson course as the Level 2 online course.',", "tagline: 'Build and verify secure applications in agentic environments: the attack surface, tool and identity controls, the data and model lifecycle, and verification.',"],
  ["status: { key: 'available', label: '28-lesson Level 2 course available; academy assessment in development' },", "status: { key: 'available', label: 'Level 2 course available; academy assessment in development' },"]]);

/* 6. Notes: the checkpoint entry and a DEVLOG line. */
{
  const entry = `# Checkpoint 67: Level 2 course, Application Cyber Security for Agentic Environments (cyber, 2026-12-03)

**Install:** \`unzip -o Intellica_cp67_cyber_level2_overlay.zip && node tools/patch-cyber-cp67.mjs && rm Intellica_cp67_cyber_level2_overlay.zip && git add -A && git commit -m "cp67 cyber: Level 2 course" && git push && npm run deploy -- home\`. Install the cp66 documentation overlay first if you have not already; this patch does not touch the arc42 files. The deploy creates generated files for the new course, so then \`git add -A && git commit -m "cp67 cyber: Level 2 generated" && git push\`.

**Next step:** Level 3 (16 lessons, 10 new) with its Range slice; the browser-machine prototype; seeded receipts and server re-run. **Open questions:** price of Level 2 (set at US$249 / TT$1,749 to match the 16-lesson Level 4 Architecture course); the old 28-lesson course stays until Levels 3 to 6 exist and is then retired.

- **New course, id \\\`cyber-application\\\`:** 14 lessons in four modules, 54 check questions, a 14-step lab that builds one security dossier, a six-item health check (including a regression table in section 3). Eight lessons are live lessons 5, 6, 7, 8, 10, 11, 26 and 27 reused by reference; six are new (secure API design and authorisation testing; web security for agent-connected systems; model pipelines; fine-tuning and alignment limits; privacy and logging; external exam orientation), each with five slides, field guide, worked case, lab with model solution, rubric, five questions and dated sources.
- **Two practice tools:** API authorisation test bench and Log redaction workbench, seeded and synthetic (\\\`tools/cyber-l2-tools/\\\`).
- **Old course:** \\\`cybersecurity\\\` is marked \\\`supersededBy\\\`, retitled "the complete 28-lesson course", labelled "Complete course" on its page and left out of the pathway picker; it is still sold and still builds.
- **Wiring (exact-match, idempotent):** catalogue entry and price, build-course, pay OFFERS (US$249 / TT$1,749), cert ISSUABLE (14/14/6/54), code COURSES, test-code, lint-quiz, package.json test script, shell nav, catalogue pages, Training home tile, Level 2 academy page button and status, CHECKPOINTS, DEVLOG.
- **Facts used:** OWASP API Security Top 10 2023, OWASP Top 10:2025, OWASP LLM02 and LLM05 2025, Hugging Face pickle documentation, Sigstore model signing v1.0, Anthropic's October 2025 poisoning study, Sleeper Agents abstract, GIAC GAIPS and CompTIA SecAI+ pages, GDPR Article 5, all read 2026-12-03 and dated in each lesson's sources. Not re-read and labelled so: LoRA paper, cookie same-site specification, OWASP API item pages.
- **Not done (deliberate):** academy pages keep earlier wording apart from Level 2, Levels 3 to 6 not built, \\\`browser-test.mjs\\\` has no Level 2 steps, no Range kernel changes.

`;
  const f = 'CHECKPOINTS.md'; const s0 = read(f);
  if (s0 !== null && !s0.includes('Checkpoint 67: Level 2 course')) jobs.push([f, entry + s0]);
  const d = 'docs/platform/DEVLOG.md'; const s1 = read(d);
  if (s1 !== null && !s1.includes('cp67 cyber: Level 2 course')) { const line = '- 2026-12-03 cp67 cyber: Level 2 course (cyber-application, 14 lessons, 6 new, two tools) built and wired. NEXT: Level 3 with its Range slice, browser-machine prototype, then Levels 4 to 6.\n'; const k = s1.search(/^- \d{4}-\d{2}-\d{2} /m); if (k < 0) problems.push(d + ': no dated line to insert before'); else jobs.push([d, s1.slice(0, k) + line + s1.slice(k)]); }
}

if (problems.length) { console.error('cyber level 2 patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of jobs) fs.writeFileSync(f, t);
console.log(`cyber level 2 patch: ${jobs.length ? 'updated ' + jobs.map((j) => j[0]).join(', ') : 'already applied, nothing to do'}`);
