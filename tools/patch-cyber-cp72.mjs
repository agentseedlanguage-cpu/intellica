// cp72 cyber: Level 3 of the Cyber Security Academy becomes its own course, "cyber-architect" (16 lessons: 6 reused from the live course, 10 new), with a Range lab.
// Also: separate browser storage keys for Levels 1 and 2, Level 2 tests, and the Level 2 academy-page wording that cp67 skipped.
// Exact-match edits to shared files. All-or-nothing, safe to run twice, and it changes nothing if an anchor has moved.
// Run from the repository root:  node tools/patch-cyber-cp72.mjs
import fs from 'node:fs';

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
const piece = (n) => read('tools/cyber-cp72/' + n);
for (const f of ['tools/cyber-l3-health.js', 'tools/cyber-l3-tools/cascade.mjs', 'tools/cyber-l3-tools/pages.mjs', 'tools/cyber-l3-tools/lab.js', 'training-private/cyber-level-3/part1.mjs', 'tools/cyber-l2-tools/pages.mjs']) if (!fs.existsSync(f)) problems.push(`${f} is missing: unzip the overlay at the repository root first (and install cp67 before this)`);

/* 1. The catalogue entry, the academy list and the price. */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s) {
    const cat = JSON.parse(s);
    if (!cat.series.courses.find((c) => c.id === 'cyber-architect')) {
      const T = ['Architecture decomposition: planes and trust boundaries', 'Secure Agentic Architecture and Zero Trust', 'Least agency and capability security',
        'Multi-Agent Security and Trust Propagation', 'Agent Identity and Authority: Zero Standing Privilege and Delegation', 'Agent-to-agent protocols: discovery, authentication and replay', 'Multi-agent failure and cascade testing',
        'Agent action safety: approvals, previews and emergency stop', 'Resilience: quotas, breakers, idempotency and budgets',
        'Cloud, Network and Infrastructure Security', 'Inference, serving and AI infrastructure hardening',
        'Runtime Enforcement and Formal Assurance', 'Out-of-Band Enforcement, and Where It Breaks', 'Safety cases and acceptance criteria', 'Mapping agent controls to NIST: CSF, the Cyber AI Profile and overlays', 'The architecture defence: dossier review and changed assumptions'];
      const entry = {
        id: 'cyber-architect', title: 'Agentic Security Architect', short: 'Security Architecture', academy: 'cybersecurity', level: 3,
        lead: 'Design agent platforms that stay safe when models are manipulated, tools fail, credentials leak or suppliers change. Sixteen lessons, a Range lab you run against a seeded traffic spike, and one architecture dossier you defend at the end.',
        why: 'Controls added one at a time leave gaps between them. An architect decomposes the platform into planes, limits what each agent may do, controls how agents talk to each other, designs for failure and cost, and can argue the whole design to a sceptical reviewer. This level teaches that work and makes you do it.',
        needs: 'Levels 1 and 2 (or equivalent): the security basics, and the application-security controls for APIs, tools, identity, memory and the model lifecycle.',
        outcomes: [
          { title: 'Decompose a platform into planes', text: 'Draw trust boundaries, label every flow and turn each crossing into a requirement with a test.' },
          { title: 'Limit agency, not just access', text: 'Write capability grants with limits and expiry, enforce them outside the model and test the ceiling.' },
          { title: 'Secure agents working together', text: 'Authenticate, authorise and replay-protect agent-to-agent links, and test for cascades before production does.' },
          { title: 'Design for failure and for oversight', text: 'Set quotas, breakers, budgets, approvals that people really read and an emergency stop that works, and prove them in the Range lab.' },
          { title: 'Argue the design', text: 'Build a safety case, map it honestly to NIST outcomes and defend it against changed assumptions.' },
        ],
        modules: [
          { title: 'Decomposition and least agency', note: 'Planes, boundaries, zero trust and narrow capabilities.', lessons: T.slice(0, 3) },
          { title: 'Agents working together', note: 'Trust between agents, identity, protocols and failure.', lessons: T.slice(3, 7) },
          { title: 'Human oversight and resilience', note: 'Approvals, stops, quotas, breakers and budgets.', lessons: T.slice(7, 9) },
          { title: 'Platform and infrastructure', note: 'Cloud guardrails and hardening the serving path.', lessons: T.slice(9, 11) },
          { title: 'Assurance and defence', note: 'Runtime enforcement, safety cases, NIST mapping and the defence.', lessons: T.slice(11, 16) },
        ],
        lab: { title: 'Write the architecture dossier for one platform, and defend it', text: 'Across the course you build one architecture dossier for an agent platform you know: one lab section per lesson, sixteen in all. One lab is a Range lab that runs a simulated platform against a seeded traffic spike. Each lab is practice on a synthetic case with a model solution and a rubric. You do not attack real systems in the course.',
          steps: ['Lesson 1: Decompose the platform and write the traceability table', 'Lesson 2: Create a secure reference architecture and ADR', 'Lesson 3: Design least-agency grants and the permission graph', 'Lesson 4: Specify secure inter-agent contracts and delegation', 'Lesson 5: Design agent identity, delegation and revocation', 'Lesson 6: Write the authorization and replay test plan for an agent-to-agent link', 'Lesson 7: Write the cascade test plan for a multi-agent platform', 'Lesson 8: Design the approval flow, the preview and the emergency stop', 'Lesson 9: Design a resilient agent platform and prove it with the Range lab', 'Lesson 10: Design cloud guardrails for an agent runtime', 'Lesson 11: Write the inference hardening baseline and its checks', 'Lesson 12: Specify and test a runtime authorization policy', 'Lesson 13: Map sources to sinks and write sink policies', 'Lesson 14: Build a safety case with an attack tree and acceptance criteria', 'Lesson 15: Build a dated NIST crosswalk with honest ratings', 'Lesson 16: Build the defence pack and rehearse it'],
          checks: ['All 16 section headings are present', 'Every section has been started', 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', 'The cascade, resilience, inference-hardening and safety-case sections contain numbers', 'Section 3 has a permission graph with at least five rows', 'Nothing in the dossier looks confidential'],
          intro: 'One dossier, built in steps after each lesson. Each step has instructions, a model solution and a rubric to mark your own work, and saves on your device. The health check confirms the dossier is complete, has real answers, numbers where numbers matter and a permission graph. It does not judge whether your architecture is right; that needs a human reviewer.' },
        path: '/training/cyber-architect/', track: 'cyber',
        academyPosition: 'This is the online course for Level 3 of the Cyber Security Academy. It builds on Levels 1 and 2 and shares six lessons with the complete 28-lesson course.',
        course: { enabled: true, headline: 'Design the platform, limit its agents and defend the design.',
          lead: 'Sixteen concise lessons across five modules, each with a worked case, a field guide, check questions and a guided lab. The sixteen lab steps build one architecture dossier. A Range lab lets you design an agent platform and run it against a seeded traffic spike and a slow tool in your browser.',
          honesty: 'This is self-study: every lesson has a field guide, worked case, knowledge check and guided lab, with a model solution and rubric for self-review. The completion certificate records progress reported by your browser; it is not proctored and your lab work is not independently marked. Credit towards an external certification is awarded only by its owner. Cases marked Illustrative are invented. The Range lab uses invented numbers, models a system in simplified form and tests nothing real.',
          free: [1, 3],
          method: [
            { title: 'Short lessons you control', text: 'Short slide lessons, each with a transcript. Move at your own pace and go back whenever you like.' },
            { title: 'One growing dossier', text: 'After every lesson a lab asks you to do real architecture work on a synthetic case, then apply it to a platform you know. The sixteen sections join into one dossier you download at the end.' },
            { title: 'A Range lab', text: 'Design an agent platform and run it against a seeded traffic spike, then a changed condition. The seed gives you your own variant, and a receipt records what you ran.' },
            { title: 'Mark your own work', text: 'Each lab has a model solution and a four-criterion rubric. Score yourself 0, 1 or 2 on each, then close the gaps. The health check only confirms the dossier is complete.' },
            { title: 'Pause and recall', text: 'Questions at the end of each lesson, with the reason for each answer. Your progress is stored in this browser only.' },
          ],
          evidence: ['Retrieval practice and spacing are among the best-studied learning techniques, so each lesson ends by asking what you remember before it shows you.'],
          faq: [
            { q: 'Who is this for?', a: 'Security engineers, architects and technical leads who design or review platforms that run AI agents, and who have the Level 1 and Level 2 basics.' },
            { q: 'Do I need the earlier levels first?', a: 'You need their ideas, not the courses themselves: identity, tools, memory, the model lifecycle and application controls. If those are new to you, start with Level 1.' },
            { q: 'How do I get access?', a: 'Pay by bank deposit from the buy button on this page, then upload a photo of the receipt. If the automatic check reads it cleanly, your course opens at once. If it cannot read the receipt, your course still opens at once as provisional access and the owner is told to check it against the bank statement; if the payment cannot be confirmed, access is closed again. Your access code is a decryption key and cannot be recalled once issued, so keep it private.' },
            { q: 'Can I share my code?', a: 'Please do not. The code is personal and your name appears on every lesson.' },
            { q: 'Will it be updated?', a: 'Yes. Each lesson shows the date it was last reviewed. Updates are free to buyers and are delivered on the page you already use; keep your access code.' },
            { q: 'What about refunds?', a: 'Free lessons come first, so you can try before you pay. You can ask for a refund within 7 days of payment by WhatsApp, saying why, and we repay the account you paid from within 10 business days. After a refund your access code is withdrawn and you agree to stop using the course. No refund once you have claimed a certificate. If the course does not work as described and we cannot fix it, you get a full refund even after 7 days.' },
          ],
          preview: { lesson: 1, slide: 3 },
          price: { label: 'US$299', ttd: 2099, note: 'One payment. Visitors in Trinidad and Tobago pay TT$2,099 by bank deposit.' },
          priceNote: 'Lifetime access to this edition and every update to it. Includes all lessons, all labs and the model solutions.' },
      };
      const i = cat.series.courses.findIndex((c) => c.id === 'cybersecurity');
      if (i < 0) problems.push(f + ': cybersecurity entry not found');
      else {
        cat.series.courses.splice(i, 0, entry);
        const ac = cat.academies.find((a) => a.id === 'cybersecurity');
        const rest = ac.courses.filter((x) => x !== 'cyber-architect');
        const k = rest.indexOf('cyber-application');
        rest.splice(k < 0 ? rest.length : k + 1, 0, 'cyber-architect'); ac.courses = rest;
        cat.prices['cyber-architect'] = 299;
        pending.set(f, JSON.stringify(cat, null, 2) + '\n');
      }
    }
  }
}

/* 2. The engine: separate storage keys for Levels 1 and 2 (they shared keys with two Architecture courses), then the Level 3 entry and its Range lab page. */
edit('tools/cyber-level-course.mjs', "prefix: 'iwy-'", [
  ["prefix: 'iwf-', health: 'tools/cyber-l1-health.js'", "prefix: 'iwx-', health: 'tools/cyber-l1-health.js'"],
  ["store: 'iwf-course-code', sysEx: 'e.g. Quayside Cafe", "store: 'iwx-course-code', sysEx: 'e.g. Quayside Cafe"],
  ["prefix: 'iwa-', health: 'tools/cyber-l2-health.js'", "prefix: 'iwy-', health: 'tools/cyber-l2-health.js'"],
  ["store: 'iwa-course-code', sysEx: 'e.g. Quayside Repairs", "store: 'iwy-course-code', sysEx: 'e.g. Quayside Repairs"]]);
edit('tools/cyber-level-course.mjs', "prefix: 'iwz-'", [
  ["import { writeTools2 } from './cyber-l2-tools/pages.mjs';\n", "import { writeTools2 } from './cyber-l2-tools/pages.mjs';\nimport { writeTools3 } from './cyber-l3-tools/pages.mjs';\n"],
  ["    sectionsWord: 'sections', headingExample: '## 1. Prompt Injection and Cognitive Exploitation', toolDir: 'tools/cyber-l2-tools', writeTools: writeTools2 },\n};",
   "    sectionsWord: 'sections', headingExample: '## 1. Prompt Injection and Cognitive Exploitation', toolDir: 'tools/cyber-l2-tools', writeTools: writeTools2 },\n" +
   "  3: { id: 'cyber-architect', dir: 'training-private/cyber-level-3', prefix: 'iwz-', health: 'tools/cyber-l3-health.js', sections: 16, reuse: { 13: 2, 9: 4, 28: 5, 12: 10, 14: 12, 22: 13 },\n" +
   "    copy: { noun: 'architecture dossier', own: 'your own architecture dossier', doc: 'Your architecture dossier', file: 'architecture-dossier.md', extra: 'A model solution for every lab, and a rubric to mark your own work',\n" +
   "      labFor: 'Build your own architecture dossier', store: 'iwz-course-code', sysEx: 'e.g. Quayside Repairs agent platform', head: 'Dossier header', example: 'Quayside Repairs agent platform',\n" +
   "      tools: [['course/lab/cascade/', 'The agent platform under load (Range lab)']] },\n" +
   "    sectionsWord: 'sections', headingExample: '## 1. Architecture decomposition: planes and trust boundaries', toolDir: 'tools/cyber-l3-tools', writeTools: writeTools3 },\n};"]]);

/* 3. The builder: build the Level 3 course after Level 2. */
edit('tools/build-course.mjs', 'c1.loadLevel(SITE, 3)', [[
  "engine: (out) => c1.writeLevelEngine(out, cf2.w, SITE, 2), reading: cf2.reading });\n  }\n",
  "engine: (out) => c1.writeLevelEngine(out, cf2.w, SITE, 2), reading: cf2.reading });\n  }\n" +
  "  // Cyber Security Academy Level 3: built from training-private/cyber-level-3 (see tools/cyber-level-course.mjs)\n" +
  "  const cf3 = await c1.loadLevel(SITE, 3);\n" +
  "  if (cf3) {\n    EXAMPLES = {};\n    COPY = c1.LEVELS[3].copy;\n    buildOne({ w: cf3.w, c: cf3.c, deck: cf3.deck, quiz: cf3.quiz, lab: cf3.lab, key: deriveKey(master, c1.LEVELS[3].id), engine: (out) => c1.writeLevelEngine(out, cf3.w, SITE, 3), reading: cf3.reading });\n  }\n"]]);

/* 4. Payment, certificate, access codes, quiz lint, tests, nav. */
edit('worker/pay-api.js', "'cyber-architect': {", [[
  "  'cyber-application': { ttd: 1749, usd: 249, title: 'Application Cyber Security for Agentic Environments, online course', welcome: '/training/cyber-application/course/welcome/', learn: '/training/cyber-application/course/learn/' },\n",
  "  'cyber-application': { ttd: 1749, usd: 249, title: 'Application Cyber Security for Agentic Environments, online course', welcome: '/training/cyber-application/course/welcome/', learn: '/training/cyber-application/course/learn/' },\n  'cyber-architect': { ttd: 2099, usd: 299, title: 'Agentic Security Architect, online course', welcome: '/training/cyber-architect/course/welcome/', learn: '/training/cyber-architect/course/learn/' },\n"]]);
edit('worker/cert-api.js', "'cyber-architect': {", [[
  "'cyber-application': { lessons: 14, sections: 14, checks: 6, questions: 54 },", "'cyber-application': { lessons: 14, sections: 14, checks: 6, questions: 54 }, 'cyber-architect': { lessons: 16, sections: 16, checks: 6, questions: 68 },"]]);
edit('tools/code.mjs', "'cyber-architect': {", [[
  "  'cyber-application': { title: 'Application Cyber Security for Agentic Environments, online course', path: '/training/cyber-application/course/' },\n",
  "  'cyber-application': { title: 'Application Cyber Security for Agentic Environments, online course', path: '/training/cyber-application/course/' },\n  'cyber-architect': { title: 'Agentic Security Architect, online course', path: '/training/cyber-architect/course/' },\n"]]);
edit('tools/test-code.mjs', "'cyber-application', 'cyber-architect'", [["'cyber-foundations', 'cyber-application', 'software-architecture-foundations'", "'cyber-foundations', 'cyber-application', 'cyber-architect', 'software-architecture-foundations'"]]);
edit('tools/lint-quiz.mjs', "'cyber-level-3':", [["'cyber-level-2': 'Cyber Level 2 (new lessons)',", "'cyber-level-2': 'Cyber Level 2 (new lessons)', 'cyber-level-3': 'Cyber Level 3 (new lessons)',"]]);
edit('package.json', 'test-cyber-l3.mjs', [['node tools/test-cyber-l2.mjs && ', 'node tools/test-cyber-l2.mjs && node tools/test-cyber-l3.mjs && ']]);
edit('site/kit/shell.js', "'/training/cyber-architect/'", [["'/training/cyber-foundations/', '/training/cyber-application/'] }", "'/training/cyber-foundations/', '/training/cyber-application/', '/training/cyber-architect/'] }"]]);

/* 5. Pages: Level 3 tile and academy page for Levels 2 and 3 (the Level 2 wording was missed by cp67's patch). */
edit('tools/build-training.mjs', 'cyber3', [
  ["  const cyber2 = catalog.series.courses.find((c) => c.id === 'cyber-application');\n", "  const cyber2 = catalog.series.courses.find((c) => c.id === 'cyber-application');\n  const cyber3 = catalog.series.courses.find((c) => c.id === 'cyber-architect');\n"],
  ["    { tag: 'Cyber Security for the AI Age \\u00b7 Complete course', title: cyber.title,",
   "    { tag: 'Cyber Security for the AI Age \\u00b7 Level 3', title: cyber3.title, path: cyber3.path, price: cyber3.course.price.label, facts: [`${lessons(cyber3)} lessons`, `${cyber3.lab.steps.length}-step lab`, 'Range lab'], lead: 'Design the platform, limit what its agents may do, test for cascades and defend the design with a safety case and a dated NIST crosswalk.', free: cyber3.course.free.length },\n    { tag: 'Cyber Security for the AI Age \\u00b7 Complete course', title: cyber.title,"]]);
edit('tools/build-cyber-academy.mjs', "v.n === 3 ? btn('/training/cyber-architect/'", [[
  "v.n === 2 ? btn('/training/cyber-application/', 'Open the Level 2 course', true) : btn(COURSE,", "v.n === 2 ? btn('/training/cyber-application/', 'Open the Level 2 course', true) : v.n === 3 ? btn('/training/cyber-architect/', 'Open the Level 3 course', true) : btn(COURSE,"]]);
edit('tools/cyber-academy/levels.mjs', "label: 'Level 2 course available", [
  ["tagline: 'Build and verify secure applications in agentic environments, with the complete 28-lesson course as the Level 2 online course.',", "tagline: 'Build and verify secure applications in agentic environments: the attack surface, tool and identity controls, the data and model lifecycle, and verification.',"],
  ["status: { key: 'available', label: '28-lesson Level 2 course available; academy assessment in development' },", "status: { key: 'available', label: 'Level 2 course available; academy assessment in development' },"]]);
edit('tools/cyber-academy/levels.mjs', "label: 'Level 3 course available", [
  ["status: { key: 'available', label: 'Six core lessons live; architecture dossier assessment in design' },", "status: { key: 'available', label: 'Level 3 course available; academy assessment in development' },"]]);

/* 6. Tests: Level 2 and Level 3 in the browser test, the payment test and the certificate test. */
const bt2 = piece('browser-level2.txt'), bt3 = piece('browser-level3.txt'), pt2 = piece('pay-level2.txt'), pt3 = piece('pay-level3.txt'), ct2 = piece('cert-level2.txt'), ct3 = piece('cert-level3.txt');
if (bt2 && bt3 && pt2 && pt3 && ct2 && ct3) {
  const A = '/* ---------- Level 1: Software Architecture Foundations ---------- */\n';
  edit('tools/browser-test.mjs', 'Cyber Level 2: Application', [[A, bt2 + A]]);
  edit('tools/browser-test.mjs', 'Cyber Level 3: Agentic', [[A, bt3 + A]]);
  const P = '// Level 3, Quality, Decisions and Evaluation\n';
  edit('tools/test-pay-api.mjs', 'Cyber Level 2, Application', [[P, pt2 + P]]);
  edit('tools/test-pay-api.mjs', 'Cyber Level 3, Agentic', [[P, pt3 + P]]);
  const C = "  assert.equal(total, 84, 'quiz total in the course matches the certificate rule');\n}\n";
  edit('tools/test-cert-api.mjs', 'cyber-application: its own derived key', [[C, C + ct2]]);
  edit('tools/test-cert-api.mjs', 'cyber-architect: its own derived key', [[C, C + ct3]]);
}

/* 7. State register rows (own rows, A3 section C.4) and the answer to REQ-0001, if the request file is present. */
edit('docs/arc42/A3-design-state-register.md', 'Level 3 course `cyber-architect`', [
  ["| Level 2 course `cybersecurity` (28 lessons today) | Built, live | `training-private/cybersecurity-source.json` | Trim to the 14-lesson Level 2; move lessons to their levels |",
   "| Level 2 course `cyber-application` (14 lessons, 54 questions, dossier lab, two practice tools) | Built not live | `tools/cyber-level-course.mjs`, `training-private/cyber-level-2/` | Deploy; seed and receipt the tools |\n| Complete 28-lesson course `cybersecurity` | Built, live | `training-private/cybersecurity-source.json` | Retire when Levels 4 to 6 exist (marked `supersededBy`) |"],
  ["| Levels 3 to 6 courses | Planned (report plan: 16, 18, 20, 22 lessons) | `docs/cyber-academy/BUILD-PLAN-V7.md` | One level per zip, each with a Range slice |",
   "| Level 3 course `cyber-architect` (16 lessons, 68 questions, dossier lab, Range lab on engine 0.2) | Built not live | `training-private/cyber-level-3/`, `tools/cyber-l3-tools/` | Deploy; browser run of the Range lab |\n| Levels 4 to 6 courses | Planned (report plan: 18, 20, 22 lessons) | `docs/cyber-academy/BUILD-PLAN-V7.md` | One level per zip, each with a Range slice |"]]);
{
  const f = 'docs/board/REQ-0001-range-engine-convergence.md';
  if (fs.existsSync(f)) edit(f, 'cyber, 2026-12-04: agrees', [['(arch, aigov, cyber: reply here with the date)', '(arch, aigov, cyber: reply here with the date)\n- cyber, 2026-12-04: agrees to the default. The Level 3 Range lab (tools/cyber-l3-tools/) runs on engine 0.2 through a synced copy: tools/cyber-l3-tools/pages.mjs copies engine.mjs from the architecture folder into the course at build time, so there is one source. It adds no engine. When platform moves the shared contract into tools/range/, cyber changes only that copy line.']]);
}

if (problems.length) { console.error('cp72 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp72 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
