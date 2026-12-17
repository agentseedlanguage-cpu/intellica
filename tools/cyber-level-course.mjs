// A Cyber Security Academy level course (Level 1 first): reads the course block of its catalogue entry in site/training/catalog.json (series.courses),
// takes lessons that already exist in training-private/cybersecurity-source.json by their original number, and new lessons from
// training-private/cyber-level-<n>/part*.mjs (compact format, see tools/cyber-course.mjs fromCompact), then hands build-course.mjs what it needs.
// It reuses the cyber course's engine copy (cyber-course.mjs engineFiles) with its own storage prefix, health check and wording.
import fs from 'node:fs';
import path from 'node:path';
import { page, esc as xesc } from './training-shell.mjs';
import { fromCompact, slug, engineFiles, applyQuizV2 } from './cyber-course.mjs';
import { writeTools2 } from './cyber-l2-tools/pages.mjs';
import { writeTools3 } from './cyber-l3-tools/pages.mjs';
import { writeTools4 } from './cyber-l4-tools/pages.mjs';

const FRONTIER_FILE = path.resolve('training-private/frontier.mjs');
const FRONTIER = fs.existsSync(FRONTIER_FILE) ? await import(FRONTIER_FILE) : null;
const CLAIMS = (() => { try { return JSON.parse(fs.readFileSync(path.resolve('training-private/cybersecurity-claims.json'), 'utf8')); } catch { return { reviewed: { default: '2026-11-21' } }; } })();
const NEW_REVIEWED = '2026-12-01';

/* One entry per level course. `reuse` maps a lesson's number in the live 28-lesson course to its position in this level's course. */
export const LEVELS = {
  1: { id: 'cyber-foundations', dir: 'training-private/cyber-level-1', prefix: 'iwx-', health: 'tools/cyber-l1-health.js', sections: 15, reuse: { 1: 1, 2: 2, 3: 9, 4: 10 },
    copy: { noun: 'security dossier', own: 'your own security dossier', doc: 'Your security dossier', file: 'security-dossier.md', extra: 'A model solution for every lab, and a rubric to mark your own work',
      labFor: 'Build your own security dossier', store: 'iwx-course-code', sysEx: 'e.g. Quayside Cafe refund assistant', head: 'Dossier header', example: 'Quayside Cafe refund assistant',
      tools: [['course/lab/packets/', 'Packet trace detective'], ['course/lab/matrix/', 'Permission matrix tester'], ['course/lab/hash/', 'Evidence hasher']] },
    sectionsWord: 'sections', headingExample: '## 1. Security Foundations for the Agentic Era', toolDir: 'tools/cyber-l1-tools' },
  2: { id: 'cyber-application', dir: 'training-private/cyber-level-2', prefix: 'iwy-', health: 'tools/cyber-l2-health.js', sections: 14, reuse: { 5: 1, 6: 2, 7: 5, 26: 6, 27: 7, 8: 8, 11: 9, 10: 13 },
    copy: { noun: 'security dossier', own: 'your own security dossier', doc: 'Your security dossier', file: 'security-dossier.md', extra: 'A model solution for every lab, and a rubric to mark your own work',
      labFor: 'Build your own security dossier', store: 'iwy-course-code', sysEx: 'e.g. Quayside Repairs refund assistant', head: 'Dossier header', example: 'Quayside Repairs refund assistant',
      tools: [['course/lab/apitest/', 'API authorisation test bench'], ['course/lab/redact/', 'Log redaction workbench'], ['course/lab/inject/', 'Injection replay'], ['course/lab/mcp/', 'MCP trust inspector'], ['course/lab/rag/', 'RAG and memory poisoning bench'], ['course/lab/sandbox/', 'Sandbox policy simulator'], ['course/lab/supply/', 'Supply-chain verifier'], ['course/lab/gate/', 'Release gate']] },
    sectionsWord: 'sections', headingExample: '## 1. Prompt Injection and Cognitive Exploitation', toolDir: 'tools/cyber-l2-tools', writeTools: writeTools2 },
  3: { id: 'cyber-architect', dir: 'training-private/cyber-level-3', prefix: 'iwz-', health: 'tools/cyber-l3-health.js', sections: 16, reuse: { 13: 2, 9: 4, 28: 5, 12: 10, 14: 12, 22: 13 },
    copy: { noun: 'architecture dossier', own: 'your own architecture dossier', doc: 'Your architecture dossier', file: 'architecture-dossier.md', extra: 'A model solution for every lab, and a rubric to mark your own work',
      labFor: 'Build your own architecture dossier', store: 'iwz-course-code', sysEx: 'e.g. Quayside Repairs agent platform', head: 'Dossier header', example: 'Quayside Repairs agent platform',
      tools: [['course/lab/cascade/', 'The agent platform under load (Range lab)']] },
    sectionsWord: 'sections', headingExample: '## 1. Architecture decomposition: planes and trust boundaries', toolDir: 'tools/cyber-l3-tools', writeTools: writeTools3 },
  4: { id: 'cyber-operations', dir: 'training-private/cyber-level-4', prefix: 'iwv-', health: 'tools/cyber-l4-health.js', sections: 18, reuse: { 15: 3, 25: 5, 17: 12 },
    copy: { noun: 'operations dossier', own: 'your own operations dossier', doc: 'Your operations dossier', file: 'operations-dossier.md', extra: 'A model solution for every lab, and a rubric to mark your own work',
      labFor: 'Build your own operations dossier', store: 'iwv-course-code', sysEx: 'e.g. Quayside Repairs agent platform', head: 'Dossier header', example: 'Quayside Repairs agent platform',
      tools: [['course/lab/incident/', 'The agent incident (Range lab)']] },
    sectionsWord: 'sections', headingExample: '## 1. The agent SOC: what changes when the actor is an agent', toolDir: 'tools/cyber-l4-tools', writeTools: writeTools4 },
  5: { id: 'cyber-assurance', dir: 'training-private/cyber-level-5', prefix: 'iwu-', health: 'tools/cyber-l5-health.js', sections: 20, reuse: { 16: 2, 23: 16, 24: 17, 21: 18 },
    copy: { noun: 'engagement file', own: 'your own engagement file', doc: 'Your engagement file', file: 'engagement-file.md', extra: 'A model solution for every lab, and a rubric to mark your own work',
      labFor: 'Build your own engagement file', store: 'iwu-course-code', sysEx: 'e.g. Quayside Repairs agent platform', head: 'Engagement file header', example: 'Quayside Repairs agent platform',
      tools: [] },
    sectionsWord: 'sections', headingExample: '## 1. Engagement authorization, scope and rules of engagement', toolDir: 'tools/cyber-l5-tools', writeTools: () => {} },
  6: { id: 'cyber-governance', dir: 'training-private/cyber-level-6', prefix: 'iwt-', health: 'tools/cyber-l6-health.js', sections: 22, reuse: { 18: 1, 19: 2, 20: 22 },
    copy: { noun: 'governance file', own: 'your own governance file', doc: 'Your governance file', file: 'governance-file.md', extra: 'A model solution for every lab, and a rubric to mark your own work',
      labFor: 'Build your own governance file', store: 'iwt-course-code', sysEx: 'e.g. Asterion Group agent portfolio', head: 'Governance file header', example: 'Asterion Group agent portfolio',
      tools: [] },
    sectionsWord: 'sections', headingExample: '## 1. Governance, Regulation and Enterprise Risk', toolDir: 'tools/cyber-l6-tools', writeTools: () => {} },
};
export const ID = LEVELS[1].id;
export const COPY = LEVELS[1].copy;

export async function loadLevel(SITE, n = 1) {
  const L = LEVELS[n];
  const dir = path.resolve(L.dir);
  if (!fs.existsSync(dir)) { console.log(`${L.id} course: no ${L.dir}, skipped`); return null; }
  const catalog = JSON.parse(fs.readFileSync(path.join(SITE, 'training', 'catalog.json'), 'utf8'));
  const ent = catalog.series.courses.find((x) => x.id === L.id);
  const cc = ent && ent.course;
  if (!cc || !cc.enabled) return null;
  const src = JSON.parse(fs.readFileSync(path.resolve('training-private/cybersecurity-source.json'), 'utf8'));
  if (FRONTIER) src.lessons.push(...FRONTIER.LESSONS.map(fromCompact));
  applyQuizV2(src.lessons);
  const lessons = [];
  for (const [from, pos] of Object.entries(L.reuse)) {
    const old = src.lessons.find((x) => Number(x.n) === Number(from));
    if (!old) throw new Error(`${L.id}: lesson ${from} of the live course is missing`);
    const upd = FRONTIER && FRONTIER.UPDATES[old.n];
    lessons.push({ ...old, n: pos, update: upd || null, reviewed: CLAIMS.reviewed[old.n] || CLAIMS.reviewed.default, reused: true });
  }
  for (const f of fs.readdirSync(dir).filter((x) => /^part\d+\.mjs$/.test(x)).sort()) {
    for (const c of (await import(path.join(dir, f))).default) lessons.push({ ...fromCompact(c), reviewed: NEW_REVIEWED, update: null, reused: false });
  }
  const seen = new Set();
  for (const l of lessons) { if (seen.has(l.n)) throw new Error(`${L.id}: two lessons claim position ${l.n}`); seen.add(l.n); }
  lessons.sort((a, b) => a.n - b.n);
  lessons.forEach((l, i) => { if (l.n !== i + 1) throw new Error(`${L.id}: lessons must fill positions 1..${lessons.length} (gap at ${i + 1})`); });
  const site = JSON.parse(fs.readFileSync(path.join(SITE, 'site.json'), 'utf8'));
  const idOf = slug;
  const css = fs.readFileSync(path.resolve('tools/cyber-slides.css'), 'utf8');
  const slides = [];
  for (const l of lessons) for (const sl of l.slides) slides.push({ part: l.title, t: sl.title, o: false, e: 0, n: '', h: sl.html });
  const deck = { slides, dgx: () => '', deck: L.id, css };
  const quiz = {};
  for (const l of lessons) quiz[idOf(l.title)] = l.quiz.map((q) => ({ q: q.q, o: q.o, a: q.a, why: q.why }));
  const modules = ent.modules.map((m) => ({ title: m.title, note: m.note || '', lessons: m.lessons.map((t) => {
    const l = lessons.find((x) => idOf(x.title) === idOf(t));
    if (!l) throw new Error(`catalog.json: module "${m.title}" names a lesson that is not in the course files: ${t}`);
    return idOf(l.title);
  }) }));
  const inModules = new Set(modules.flatMap((m) => m.lessons));
  for (const l of lessons) if (!inModules.has(idOf(l.title))) throw new Error(`lesson not in any module: ${l.title}`);
  const order = modules.flatMap((m) => m.lessons);
  if (order.join() !== lessons.map((l) => idOf(l.title)).join()) throw new Error(`${L.id}: the catalogue's module order must match lesson positions 1..${lessons.length}`);
  const free = (cc.free || []).map((k) => idOf(lessons[k - 1].title));
  const w = { id: L.id, path: ent.path, title: ent.title, whatsapp: site.whatsapp, facilitator: null };
  const pv = lessons[cc.preview.lesson - 1];
  const c = { enabled: true, noBoard: true, headline: cc.headline, lead: cc.lead, honesty: cc.honesty, free, skip: [], price: cc.price || null, priceNote: cc.priceNote || '',
    method: cc.method, evidence: cc.evidence, faq: cc.faq, modules, preview: { lesson: idOf(pv.title), slideTitle: pv.slides[cc.preview.slide - 1].title } };
  const reading = {};
  for (const l of lessons) reading[idOf(l.title)] = [
    { h: 'Field guide', ps: l.guide }, { h: 'Worked case', ps: [l.case] },
    ...(l.update ? [{ h: '2026 update', ps: [l.update] }] : []),
    { h: 'Last reviewed', ps: [`${l.reviewed}. See the course changelog for what changed.`] },
    { h: 'How your lab is assessed', ps: ['Mark your own work against these four criteria. Score each 0, 1 or 2.'], head: ['Criterion', '0: Missing', '1: Partial', '2: Competent'], rows: l.rubric.map((r) => [r.criterion, r.missing, r.partial, r.competent]) },
    ...(l.sources && l.sources.length ? [{ h: 'Sources', ps: l.sources }] : []),
  ];
  return { w, c, deck, quiz, lab: (ls) => buildLab(L, lessons, ls, idOf), reading, level: n, lessonCount: lessons.length, questionCount: lessons.reduce((a, l) => a + l.quiz.length, 0) };
}

/* The lab: one growing dossier. Section s<n> belongs to lesson n (its position in this course) and holds that lesson's tasks. */
function buildLab(L, src, lessons, idOf) {
  const sections = [{ key: 'head', title: L.copy.head, short: 'Header', template: [
    '| | |', '|---|---|', '| **System** | _One sentence: the system this dossier is about, and what it can do_ |', '| **Owner** | _the accountable person_ |', '| **Status** | Draft v0.1 |', '| **Date** | _today_ |', '',
    '**Scope.** _What is in scope for this dossier, and what is not._'] }];
  const steps = [];
  for (const l of src) {
    const key = `s${l.n}`;
    const tpl = [`## ${l.n}. ${l.title}`, '', `**Lab:** ${l.lab.title}`, ''];
    l.lab.tasks.forEach((t, i) => { tpl.push(`**Task ${i + 1}.** ${t}`, '', '_Your answer._', ''); });
    tpl.push(`**Evidence to include:** ${l.lab.evidence}`);
    sections.push({ key, title: `${l.n}. ${l.title}`, short: `§${l.n}`, template: tpl });
    const lesson = lessons.find((x) => x.id === idOf(l.title));
    steps.push({ id: idOf(l.title), title: l.lab.title, sections: [key], minutes: 25, brief: l.lab.intro,
      do: l.lab.tasks, done: [...l.rubric.map((r) => `${r.criterion}: ${r.competent}`), `Evidence: ${l.lab.evidence}`],
      hints: l.rubric.map((r) => ({ criterion: r.criterion, nudge: r.competent, pointer: r.partial })), mistakes: l.rubric.flatMap((r) => [`${r.criterion}: ${r.missing}`, `${r.criterion}: ${r.partial}`]),
      experienced: 'Apply it to a real system you run, using its real hosts, networks, identities and logs.', example: l.lab.model,
      free: lesson.free, lessonNum: lesson.num, lessonTitle: lesson.title, next: null });
  }
  steps.sort((a, b) => a.lessonNum - b.lessonNum);
  steps.forEach((s, i) => { const nx = steps[i + 1]; s.next = nx ? { id: nx.id, title: nx.title } : null; });
  return { sections, steps };
}

const levelText = (L) => (src) => src
  .replaceAll('Two questions on this lesson.', 'Questions on this lesson.')
  .replaceAll('Your arc42 so far: ${started} of 12 sections started.', `Your dossier so far: \${started} of ${L.sections} sections started.`)
  .replaceAll('Your arc42 is yours to keep', 'Your dossier is yours to keep').replaceAll("'Open your arc42'", "'Open your dossier'")
  .replaceAll('architecture documentation (arc42)', 'security dossier').replaceAll('-arc42.md', '-' + L.copy.file).replaceAll("|| 'arc42'", "|| '" + L.copy.file.replace(/\.md$/, '') + "'")
  .replaceAll('No arc42 sections found. The file needs headings like "## 1. Introduction and Goals".', `No sections found. The file needs headings like "${L.headingExample}".`)
  .replaceAll('See the finished version (Doubles-to-Go worked example)', 'See a model solution').replaceAll('write the next arc42 section in the lab', 'write the next section of your dossier in the lab')
  .replaceAll('sectionsTotal: 12', `sectionsTotal: ${L.sections}`).replaceAll('rec.sections, 12, rec.sections >= 12', `rec.sections, ${L.sections}, rec.sections >= ${L.sections}`)
  .replaceAll('n <= 12', `n <= ${L.sections}`).replaceAll('arc42.md', L.copy.file)
  .replaceAll("/:?\\s*architecture documentation.*$/i", "/:?\\s*security dossier.*$/i").replaceAll('.*arc42.*$', '.*security dossier.*$');

/* Practice tools, free to open. Level 1 has three: a packet trace detective, a permission matrix tester and an evidence hasher. */
function writeTools(L, out, w) {
  const base = `${w.path}course/lab/`, put = (rel, txt) => { const f = path.join(out, 'lab', rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
  const src = path.resolve(L.toolDir);
  put('tools/data.js', fs.readFileSync(path.join(src, 'data.mjs'), 'utf8'));
  for (const f of ['packets.js', 'matrix.js', 'hash.js']) put(`tools/${f}`, fs.readFileSync(path.join(src, f), 'utf8'));
  put('tools/tools.css', fs.readFileSync(path.resolve('tools/cyber-tools/tools.css'), 'utf8') + '\n.xt textarea, .xt input[type=text], .xt select { background: transparent; color: var(--text-hi); border: 1px solid var(--line-hi); border-radius: 4px; padding: var(--s2); font: inherit; max-width: 100%; }\n.xt textarea { min-height: 140px; width: 100%; }\n.xt .mono { font-family: ui-monospace, monospace; word-break: break-all; }\n.xt .tbl th, .xt .tbl td { text-align: center; }\n.xt .tbl th[scope=row] { text-align: left; }\n');
  const nav = (here) => `<nav class="subnav" aria-label="Practice tools"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${w.path}">${xesc(w.title)}</a><span aria-hidden="true"> / </span>${here}</p><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
  const css = [`${base}tools/tools.css`];
  const hero = (kicker, h, lead) => `<section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">${kicker}</p><h1>${h}</h1><p class="lead">${lead}</p></div></section>`;
  const pk = `${nav('Packet trace detective')}
    ${hero('Practice tool', 'Packet trace detective', 'Read a short, made-up capture the way an analyst does: names, connections, encryption, destinations. Tick every line that is a problem, then see which you found and what the fix is.')}
    <div class="xt" data-packets>
      <label>Trace <select data-pick></select></label>
      <ol class="cases" data-lines></ol>
      <p><button class="btn btn-primary" type="button" data-check>Check my answers</button></p>
      <div data-out aria-live="polite"></div>
      <p class="muted small">Every address is from a documentation range and every line is invented. The tool teaches reading a trace; it does not inspect your network.</p>
    </div>
    <script type="module" src="${base}tools/packets.js"></script>`;
  const mx = `${nav('Permission matrix tester')}
    ${hero('Practice tool', 'Permission matrix tester', 'Six identities, six actions. The matrix starts the way many real systems do, with three machines sharing one all-powerful account. Fix it until the negative tests pass and the utility tests still pass.')}
    <div class="xt" data-matrix>
      <div data-grid class="ac-scroll"></div>
      <p><button class="btn btn-primary" type="button" data-run>Run the tests</button> <button class="btn btn-ghost" type="button" data-reset>Reset the matrix</button></p>
      <div data-out aria-live="polite"></div>
      <p class="muted small">Passing the tests is not the same as least privilege: the tester also counts grants beyond the lesson’s model answer. It teaches the habit of testing both what must fail and what must still work.</p>
    </div>
    <script type="module" src="${base}tools/matrix.js"></script>`;
  const hs = `${nav('Evidence hasher')}
    ${hero('Practice tool', 'Evidence hasher', 'Compute a SHA-256 hash of text or a file in your browser, compare it with a hash someone gave you, convert a log time to UTC and build rows for an evidence register. Nothing leaves this page.')}
    <div class="xt" data-hash>
      <h2>1. Hash something</h2>
      <label>Text, hashed exactly as typed<textarea data-text rows="4" spellcheck="false"></textarea></label>
      <label>Or choose a file <input type="file" data-file></label>
      <p class="muted" data-what></p><p class="mono" data-hex role="status">Nothing hashed yet.</p>
      <label>Compare with a hash you were given <input type="text" data-compare spellcheck="false" autocomplete="off"></label>
      <p data-verdict role="status"></p>
      <h2>2. Convert a time to UTC</h2>
      <label>Time shown in the log <input type="text" data-t value="05:58:44"></label>
      <label>Hours from UTC (for example -4 or 5.5) <input type="text" data-off value="-4"></label>
      <p role="status" data-utc></p>
      <h2>3. Build the evidence register</h2>
      <label>What it is <input type="text" data-r-what></label><label>Source <input type="text" data-r-src></label>
      <label>Collected by <input type="text" data-r-by></label><label>Time (UTC) <input type="text" data-r-utc></label><label>Notes <input type="text" data-r-notes></label>
      <p><button class="btn btn-ghost" type="button" data-add>Add a row using the hash above</button></p>
      <label>Register (copy this into section 11 of your dossier)<textarea data-reg rows="8" readonly></textarea></label>
      <p class="muted small">A hash proves two copies are identical. It does not prove the evidence is true, complete or who made it, and a matching hash from an untrusted place proves nothing.</p>
    </div>
    <script type="module" src="${base}tools/hash.js"></script>`;
  const T = 'Cyber Security Foundations';
  put('packets/index.html', page({ title: `Packet trace detective | ${T}`, description: 'Find the problems in a short, made-up packet trace: plain text, an expiring certificate, odd destinations and data hidden in DNS.', canonicalPath: `${base}packets/`, body: pk, css }));
  put('matrix/index.html', page({ title: `Permission matrix tester | ${T}`, description: 'Fix an over-permissive access matrix and test it with negative and utility tests.', canonicalPath: `${base}matrix/`, body: mx, css }));
  put('hash/index.html', page({ title: `Evidence hasher | ${T}`, description: 'Hash text or a file with SHA-256 in the browser, convert log times to UTC and build an evidence register.', canonicalPath: `${base}hash/`, body: hs, css }));
}

export function writeLevelEngine(out, w, SITE, n = 1) {
  const L = LEVELS[n];
  (L.writeTools || writeTools)(L, out, w);
  engineFiles(out, w, SITE, { prefix: L.prefix, health: L.health, text: levelText(L) });
}
