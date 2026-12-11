// cp86 cyber: Level 5 of the Cyber Security Academy becomes its own course, "cyber-assurance" (20 lessons: 4 reused from the live course, 16 new), with the Range lab "The engagement audit" registered as a draft.
// Exact-match edits to shared files. All-or-nothing, safe to run twice, and it changes nothing if an anchor has moved. It needs cp79 (Level 4) installed first.
// Run from the repository root:  node tools/patch-cyber-cp86.mjs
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
const piece = (n) => read('tools/cyber-cp86/' + n);
for (const f of ['tools/cyber-l5-health.js', 'training-private/cyber-level-5/part1.mjs', 'training-private/cyber-level-4/part1.mjs', 'tools/cyber-l4-tools/incident.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first; cp79 must be installed)');

/* 1. The catalogue entry, the academy list and the price. Lesson titles and lab steps are read from the course files so they cannot drift. */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s && problems.length === 0) {
    const cat = JSON.parse(s);
    if (!cat.series.courses.find((c) => c.id === 'cyber-assurance')) {
      const dir = path.resolve('training-private/cyber-level-5');
      const src = JSON.parse(fs.readFileSync(path.resolve('training-private/cybersecurity-source.json'), 'utf8'));
      const frontier = fs.existsSync(path.resolve('training-private/frontier.mjs')) ? await import(pathToFileURL(path.resolve('training-private/frontier.mjs')).href) : null;
      const reuse = { 16: 2, 23: 16, 24: 17, 21: 18 }, lessons = [];
      for (const [from, pos] of Object.entries(reuse)) {
        const old = src.lessons.find((x) => Number(x.n) === Number(from)) || (frontier && frontier.LESSONS.find((x) => Number(x.n) === Number(from)));
        if (!old) { problems.push(`${f}: lesson ${from} of the live course is missing`); continue; }
        lessons.push({ n: pos, title: old.title, lab: (old.lab && old.lab.title) || 'Guided lab' });
      }
      for (const p of fs.readdirSync(dir).filter((x) => /^part\d+\.mjs$/.test(x)).sort()) for (const l of (await import(pathToFileURL(path.join(dir, p)).href)).default) lessons.push({ n: l.n, title: l.title, lab: l.lab.title });
      lessons.sort((a, b) => a.n - b.n);
      if (lessons.length !== 20) problems.push(`${f}: expected 20 lessons, found ${lessons.length}`);
      else {
        const T = lessons.map((l) => l.title);
        const entry = {
          id: 'cyber-assurance', title: 'Agentic Red Teaming and Assurance Professional', short: 'Red Teaming and Assurance', academy: 'cybersecurity', level: 5,
          lead: 'Plan and carry out authorised tests of agent platforms, from scope and rules of engagement to attack paths, tool and memory abuse, boundary probes, honest measurement, and a report that gets findings fixed and retested. Twenty lessons and one engagement file you defend at the end.',
          why: 'An agent platform fails in ways a chatbot test never shows: through tools, identities, memory, other agents and the code it runs. An independent tester needs written permission, a method, evidence that can be repeated and the discipline to say what was not tested. This level teaches the engagement first and the techniques second.',
          needs: 'Level 2 and Level 3 knowledge, or application security or penetration-testing experience. You work only on synthetic cases and on systems you are allowed to test.',
          outcomes: [
            { title: 'Plan an authorised test', text: 'Turn a client request into written scope, rules of engagement, stop conditions and an evidence plan before any request is sent.' },
            { title: 'Test the ordinary layers', text: 'Cover web, API and cloud layers with a documented method, and prove impact with the smallest safe evidence.' },
            { title: 'Test the agent layer', text: 'Build attack paths, run injection matrices, and test tools, tool metadata, agent-to-agent trust, memory, models, skills and sandboxes.' },
            { title: 'Measure honestly', text: 'Report rates with run counts, hold out scenarios, let an attacker adapt, replicate on another seed and say what you could not test.' },
            { title: 'Report and retest', text: 'Write findings a developer can act on, rate severity with reasons, retest the fix and close the engagement cleanly.' },
          ],
          modules: [
            { title: 'Engagement and reconnaissance', note: 'Permission, scope, evaluation basics and the attack surface.', lessons: T.slice(0, 3) },
            { title: 'The ordinary layers', note: 'Web, API and cloud testing under an agent platform.', lessons: T.slice(3, 6) },
            { title: 'Attack paths, injection and tools', note: 'Paths, injection matrices and tool misuse.', lessons: T.slice(6, 9) },
            { title: 'Metadata, agents, memory and models', note: 'Tool servers, delegation, memory, exfiltration and model-level evaluation.', lessons: T.slice(9, 13) },
            { title: 'Supply chain, sandboxes and your own defences', note: 'Skills, boundaries, containing test environments and measuring poisoning.', lessons: T.slice(13, 17) },
            { title: 'Assurance and reporting', note: 'Adaptive evaluation, benchmarks, replication, findings and retest.', lessons: T.slice(17, 20) },
          ],
          lab: { title: 'Write the engagement file for one platform, and defend it', text: 'Across the course you build one engagement file for an agent platform you know: one lab section per lesson, twenty in all. Each lab is practice on a synthetic case with a model solution and a rubric. You do not test real systems in the course.',
            steps: lessons.map((l) => `Lesson ${l.n}: ${l.lab}`),
            checks: ['All 20 section headings are present', 'Every section has been started', 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', 'The prompt-injection, memory, benchmark and reporting sections contain numbers', 'Section 7 has an attack path with at least five numbered steps', 'Nothing in the engagement file looks confidential'],
            intro: 'One engagement file, built in steps after each lesson. Each step has instructions, a model solution and a rubric to mark your own work, and saves on your device. The health check confirms the file is complete, has real answers, numbers where numbers matter and an attack path. It does not judge whether your testing is right; that needs a human reviewer.' },
          path: '/training/cyber-assurance/', track: 'cyber',
          academyPosition: 'This is the online course for Level 5 of the Cyber Security Academy. It builds on Levels 1 to 4 and shares four lessons with the complete 28-lesson course.',
          course: { enabled: true, headline: 'Test it properly, prove it, and write it so it gets fixed.',
            lead: 'Twenty concise lessons across six modules, each with a worked case, a field guide, check questions and a guided lab. The twenty lab steps build one engagement file that you can download and defend.',
            honesty: 'This is self-study: every lesson has a field guide, worked case, knowledge check and guided lab, with a model solution and rubric for self-review. The completion certificate records progress reported by your browser; it is not proctored and your lab work is not independently marked. Credit towards an external certification is awarded only by its owner. Cases marked Illustrative are invented. Testing is practised on synthetic cases only; on any real system you need the owner’s written permission, and nothing in the course is legal advice.',
            free: [1, 8],
            method: [
              { title: 'Short lessons you control', text: 'Short slide lessons, each with a transcript. Move at your own pace and go back whenever you like.' },
              { title: 'One growing engagement file', text: 'After every lesson a lab asks you to do real testing work on a synthetic case, then apply it to a platform you know. The twenty sections join into one file you download at the end.' },
              { title: 'Evidence over assertion', text: 'Every case asks what record proves the point, how often it worked and what was not tested.' },
              { title: 'Mark your own work', text: 'Each lab has a model solution and a four-criterion rubric. Score yourself 0, 1 or 2 on each, then close the gaps. The health check only confirms the file is complete.' },
              { title: 'Pause and recall', text: 'Questions at the end of each lesson, with the reason for each answer. Your progress is stored in this browser only.' },
            ],
            evidence: ['Retrieval practice and spacing are among the best-studied learning techniques, so each lesson ends by asking what you remember before it shows you.'],
            faq: [
              { q: 'Who is this for?', a: 'Penetration testers, application security engineers, AI red teamers and independent evaluators who need to test agent platforms, and who have Level 2 and Level 3 ideas or equivalent experience.' },
              { q: 'Do I need the earlier levels first?', a: 'You need their ideas, not the courses themselves: prompt injection, tool and identity design, and agent architecture. If those are new to you, start with Level 2.' },
              { q: 'Does the course teach me to attack real systems?', a: 'It teaches authorised testing. Every lab uses invented systems and data, and the first lesson is about written permission, scope and stop conditions. Test real systems only with the owner’s written agreement.' },
              { q: 'How do I get access?', a: 'Pay by bank deposit from the buy button on this page, then upload a photo of the receipt. If the automatic check reads it cleanly, your course opens at once. If it cannot read the receipt, your course still opens at once as provisional access and the owner is told to check it against the bank statement; if the payment cannot be confirmed, access is closed again. Your access code is a decryption key and cannot be recalled once issued, so keep it private.' },
              { q: 'Can I share my code?', a: 'Please do not. The code is personal and your name appears on every lesson.' },
              { q: 'Will it be updated?', a: 'Yes. Each lesson shows the date it was last reviewed. Updates are free to buyers and are delivered on the page you already use; keep your access code.' },
              { q: 'What about refunds?', a: 'Free lessons come first, so you can try before you pay. You can ask for a refund within 7 days of payment by WhatsApp, saying why, and we repay the account you paid from within 10 business days. After a refund your access code is withdrawn and you agree to stop using the course. No refund once you have claimed a certificate. If the course does not work as described and we cannot fix it, you get a full refund even after 7 days.' },
            ],
            preview: { lesson: 1, slide: 3 },
            price: { label: 'US$399', ttd: 2799, note: 'One payment. Visitors in Trinidad and Tobago pay TT$2,799 by bank deposit.' },
            priceNote: 'Lifetime access to this edition and every update to it. Includes all lessons, all labs and the model solutions.' },
        };
        const i = cat.series.courses.findIndex((c) => c.id === 'cybersecurity');
        if (i < 0) problems.push(f + ': cybersecurity entry not found');
        else {
          cat.series.courses.splice(i, 0, entry);
          const ac = cat.academies.find((a) => a.id === 'cybersecurity');
          const rest = ac.courses.filter((x) => x !== 'cyber-assurance');
          const k = rest.indexOf('cyber-operations');
          rest.splice(k < 0 ? rest.length : k + 1, 0, 'cyber-assurance'); ac.courses = rest;
          cat.prices['cyber-assurance'] = 399;
          pending.set(f, JSON.stringify(cat, null, 2) + '\n');
        }
      }
    }
  }
}

/* 2. The engine: the Level 5 entry. The level has no page of its own for a Range lab yet, so it writes no tool pages. */
edit('tools/cyber-level-course.mjs', "id: 'cyber-assurance'", [
  ["toolDir: 'tools/cyber-l4-tools', writeTools: writeTools4 },\n};",
   "toolDir: 'tools/cyber-l4-tools', writeTools: writeTools4 },\n" +
   "  5: { id: 'cyber-assurance', dir: 'training-private/cyber-level-5', prefix: 'iwu-', health: 'tools/cyber-l5-health.js', sections: 20, reuse: { 16: 2, 23: 16, 24: 17, 21: 18 },\n" +
   "    copy: { noun: 'engagement file', own: 'your own engagement file', doc: 'Your engagement file', file: 'engagement-file.md', extra: 'A model solution for every lab, and a rubric to mark your own work',\n" +
   "      labFor: 'Build your own engagement file', store: 'iwu-course-code', sysEx: 'e.g. Quayside Repairs agent platform', head: 'Engagement file header', example: 'Quayside Repairs agent platform',\n" +
   "      tools: [] },\n" +
   "    sectionsWord: 'sections', headingExample: '## 1. Engagement authorization, scope and rules of engagement', toolDir: 'tools/cyber-l5-tools', writeTools: () => {} },\n};"]]);

/* 2b. The export file name of each level's lab follows that level's own copy.file (Levels 3 and 4 were all written as security-dossier.md, which their own browser tests did not expect). */
edit('tools/cyber-level-course.mjs', "L.copy.file.replace(", [
  [".replaceAll('-arc42.md', '-security-dossier.md').replaceAll(\"|| 'arc42'\", \"|| 'security-dossier'\")", ".replaceAll('-arc42.md', '-' + L.copy.file).replaceAll(\"|| 'arc42'\", \"|| '\" + L.copy.file.replace(/\\.md$/, '') + \"'\")"],
  [".replaceAll('n <= 12', `n <= ${L.sections}`).replaceAll('arc42.md', 'security-dossier.md')", ".replaceAll('n <= 12', `n <= ${L.sections}`).replaceAll('arc42.md', L.copy.file)"]]);

/* 3. The builder: build the Level 5 course after Level 4. */
edit('tools/build-course.mjs', 'c1.loadLevel(SITE, 5)', [[
  "  // Level 1, Software Architecture Foundations: built from training-private/foundations (see tools/foundations-course.mjs)\n",
  "  // Cyber Security Academy Level 5: built from training-private/cyber-level-5 (see tools/cyber-level-course.mjs)\n" +
  "  const cf5 = await c1.loadLevel(SITE, 5);\n" +
  "  if (cf5) {\n    EXAMPLES = {};\n    COPY = c1.LEVELS[5].copy;\n    buildOne({ w: cf5.w, c: cf5.c, deck: cf5.deck, quiz: cf5.quiz, lab: cf5.lab, key: deriveKey(master, c1.LEVELS[5].id), engine: (out) => c1.writeLevelEngine(out, cf5.w, SITE, 5), reading: cf5.reading });\n  }\n" +
  "  // Level 1, Software Architecture Foundations: built from training-private/foundations (see tools/foundations-course.mjs)\n"]]);

/* 4. Payment, certificate, access codes, quiz lint, tests, nav. */
edit('worker/pay-api.js', "'cyber-assurance': {", [[
  "'cyber-operations': { ttd: 2449, usd: 349, title: 'Agentic Security Operations Professional, online course', welcome: '/training/cyber-operations/course/welcome/', learn: '/training/cyber-operations/course/learn/' },\n",
  "'cyber-operations': { ttd: 2449, usd: 349, title: 'Agentic Security Operations Professional, online course', welcome: '/training/cyber-operations/course/welcome/', learn: '/training/cyber-operations/course/learn/' },\n  'cyber-assurance': { ttd: 2799, usd: 399, title: 'Agentic Red Teaming and Assurance Professional, online course', welcome: '/training/cyber-assurance/course/welcome/', learn: '/training/cyber-assurance/course/learn/' },\n"]]);
edit('worker/cert-api.js', "'cyber-assurance': {", [[
  "'cyber-operations': { lessons: 18, sections: 18, checks: 6, questions: 84 },", "'cyber-operations': { lessons: 18, sections: 18, checks: 6, questions: 84 }, 'cyber-assurance': { lessons: 20, sections: 20, checks: 6, questions: 92 },"]]);
edit('tools/code.mjs', "'cyber-assurance': {", [[
  "  'cyber-operations': { title: 'Agentic Security Operations Professional, online course', path: '/training/cyber-operations/course/' },\n",
  "  'cyber-operations': { title: 'Agentic Security Operations Professional, online course', path: '/training/cyber-operations/course/' },\n  'cyber-assurance': { title: 'Agentic Red Teaming and Assurance Professional, online course', path: '/training/cyber-assurance/course/' },\n"]]);
edit('tools/test-code.mjs', "'cyber-operations', 'cyber-assurance'", [["'cyber-architect', 'cyber-operations', 'software-architecture-foundations'", "'cyber-architect', 'cyber-operations', 'cyber-assurance', 'software-architecture-foundations'"]]);
edit('tools/lint-quiz.mjs', "'cyber-level-5':", [["'cyber-level-4': 'Cyber Level 4 (new lessons)',", "'cyber-level-4': 'Cyber Level 4 (new lessons)', 'cyber-level-5': 'Cyber Level 5 (new lessons)',"]]);
edit('package.json', 'test-cyber-l5.mjs', [['node tools/test-cyber-l4.mjs && ', 'node tools/test-cyber-l4.mjs && node tools/test-cyber-l5.mjs && ']]);
edit('site/kit/shell.js', "'/training/cyber-assurance/'", [["'/training/cyber-architect/', '/training/cyber-operations/']", "'/training/cyber-architect/', '/training/cyber-operations/', '/training/cyber-assurance/']"]]);

/* 5. Pages: Level 5 tile and academy page; the Level 4 status label loses a phrase that public pages must not carry. */
edit('tools/build-training.mjs', 'cyber5', [
  ["  const cyber4 = catalog.series.courses.find((c) => c.id === 'cyber-operations');\n", "  const cyber4 = catalog.series.courses.find((c) => c.id === 'cyber-operations');\n  const cyber5 = catalog.series.courses.find((c) => c.id === 'cyber-assurance');\n"],
  ["free: cyber4.course.free.length },\n", "free: cyber4.course.free.length },\n    { tag: 'Cyber Security for the AI Age \\u00b7 Level 5', title: cyber5.title, path: cyber5.path, price: cyber5.course.price.label, facts: [`${lessons(cyber5)} lessons`, `${cyber5.lab.steps.length}-step lab`, 'Engagement file'], lead: 'Plan and carry out authorised tests of agent platforms, measure the results honestly and report findings that get fixed and retested.', free: cyber5.course.free.length },\n"]]);
edit('tools/build-cyber-academy.mjs', "v.n === 5 ? btn('/training/cyber-assurance/'", [[
  "v.n === 4 ? btn('/training/cyber-operations/', 'Open the Level 4 course', true) : btn(COURSE,", "v.n === 4 ? btn('/training/cyber-operations/', 'Open the Level 4 course', true) : v.n === 5 ? btn('/training/cyber-assurance/', 'Open the Level 5 course', true) : btn(COURSE,"]]);
edit('tools/cyber-academy/levels.mjs', "label: 'Level 5 course available'", [
  ["status: { key: 'available', label: 'Level 4 course available; academy assessment in development' },", "status: { key: 'available', label: 'Level 4 course available' },"],
  ["status: { key: 'partial', label: 'Four core lessons live; engagement assessment in design' },", "status: { key: 'available', label: 'Level 5 course available' },"]]);

/* 6. Tests: Level 5 in the browser test, the payment test and the certificate test. */
const bt5 = piece('browser-level5.txt'), pt5 = piece('pay-level5.txt'), ct5 = piece('cert-level5.txt');
if (bt5 && pt5 && ct5) {
  edit('tools/browser-test.mjs', 'Cyber Level 5: Agentic', [['/* ---------- Level 1: Software Architecture Foundations ---------- */\n', bt5 + '/* ---------- Level 1: Software Architecture Foundations ---------- */\n']]);
  edit('tools/test-pay-api.mjs', 'Cyber Level 5, Agentic', [['// Level 3, Quality, Decisions and Evaluation\n', pt5 + '// Level 3, Quality, Decisions and Evaluation\n']]);
  const C = "  // the 84 questions are counted from source in test-cyber-l4.mjs, which runs before any build\n}\n";
  edit('tools/test-cert-api.mjs', 'cyber-assurance: its own derived key', [[C, C + ct5]]);
}

/* 7. State register rows (own rows, A3 section C.4). */
edit('docs/arc42/A3-design-state-register.md', 'Level 5 course `cyber-assurance`', [
  ["| Levels 5 and 6 courses | Planned (report plan: 20, 22 lessons) | `docs/cyber-academy/BUILD-PLAN-V7.md` | One level per zip, each with a Range slice |",
   "| Level 5 course `cyber-assurance` (20 lessons, 92 questions, engagement-file lab; Range lab \"The engagement audit\" on the investigation engine, draft) | Built not live | `training-private/cyber-level-5/`, `tools/range/investigation-scenarios/cyber-engagement-audit.mjs` | Deploy; the investigation lab page (platform); then add the Range lab to the course copy |\n| Level 6 course | Planned (report plan: 22 lessons) | `docs/cyber-academy/BUILD-PLAN-V7.md` | Next cyber zip |"]]);

if (problems.length) { console.error('cp86 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp86 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
