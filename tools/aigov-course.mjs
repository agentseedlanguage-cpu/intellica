// The AI Governance Academy's Level 1 course, "AI Governance Foundations": turns training-private/ai-governance-foundations/part*.mjs and the "course"
// block of the ai-governance-foundations entry in site/training/catalog.json (series.courses) into what build-course.mjs needs.
// It reuses the cyber course's engine copy (cyber-course.mjs engineFiles) with its own storage prefix, health check and wording.
import fs from 'node:fs';
import path from 'node:path';
import { page, esc as xesc } from './training-shell.mjs';
import { fromCompact, slug, applyQuizV2, engineFiles } from './cyber-course.mjs';

export const ID = 'ai-governance-foundations';
export const COPY = { noun: 'governance pack', own: 'your own governance pack', doc: 'Your governance pack', file: 'ai-governance-pack.md',
  extra: 'A model solution for every lab, and a rubric to mark your own work', labFor: 'Build your own governance pack', store: 'iag-course-code', sysEx: 'e.g. Doubles-to-Go: a food-ordering business with 140 staff, a call centre and three software systems',
  tools: [['course/lab/sweep/', 'AI sweep (range lab)'], ['course/lab/inventory/', 'AI inventory checker'], ['course/lab/controls/', 'Control checker']] };
const DIR = path.resolve('training-private/ai-governance-foundations');

/* The lessons as the engine wants them. Quiz items in the source are [question, correct, wrong, wrong, wrong, why]; the correct option is placed at a balanced, repeatable position. */
export async function lessonsFromSource() {
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => /^part\d+\.mjs$/.test(f)).sort() : [];
  const compact = [];
  for (const f of files) compact.push(...(await import(path.join(DIR, f))).default);
  const v2 = {};
  const shaped = compact.map((l) => {
    v2[l.n] = l.quiz.map(([q, ok, a, b, c]) => [q, ok, a, b, c]);
    return { ...l, quiz: l.quiz.map(([q, ok, a, b, c, why]) => [q, [ok, a, b, c], 0, why]) };
  });
  return applyQuizV2(shaped.map(fromCompact), v2);
}
const LESSONS = await lessonsFromSource();

export function load(SITE) {
  if (!LESSONS.length) { console.log('ai-governance-foundations course: no training-private/ai-governance-foundations, skipped'); return null; }
  const catalog = JSON.parse(fs.readFileSync(path.join(SITE, 'training', 'catalog.json'), 'utf8'));
  const ent = catalog.series.courses.find((x) => x.id === ID);
  const cc = ent && ent.course;
  if (!cc || !cc.enabled) return null;
  const lessons = LESSONS;
  const site = JSON.parse(fs.readFileSync(path.join(SITE, 'site.json'), 'utf8'));
  const idOf = slug;
  const css = fs.readFileSync(path.resolve('tools/cyber-slides.css'), 'utf8');
  const slides = [];
  for (const l of lessons) for (const sl of l.slides) slides.push({ part: l.title, t: sl.title, o: false, e: 0, n: '', h: sl.html });
  const deck = { slides, dgx: () => '', deck: ID, css };
  const quiz = {};
  for (const l of lessons) quiz[idOf(l.title)] = l.quiz.map((q) => ({ q: q.q, o: q.o, a: q.a, why: q.why }));
  const modules = ent.modules.map((m) => ({ title: m.title, note: m.note || '', lessons: m.lessons.map((t) => {
    const l = lessons.find((x) => idOf(x.title) === idOf(t));
    if (!l) throw new Error(`catalog.json: module "${m.title}" names a lesson that is not in the course files: ${t}`);
    return idOf(l.title);
  }) }));
  const inModules = new Set(modules.flatMap((m) => m.lessons));
  for (const l of lessons) if (!inModules.has(idOf(l.title))) throw new Error(`lesson not in any module: ${l.title}`);
  const free = (cc.free || []).map((n) => idOf(lessons[n - 1].title));
  const w = { id: ID, path: ent.path, title: ent.title, whatsapp: site.whatsapp, facilitator: null };
  const c = { enabled: true, noBoard: true, headline: cc.headline, lead: cc.lead, honesty: cc.honesty, free, skip: [], price: cc.price || null, priceNote: cc.priceNote || '',
    method: cc.method, evidence: cc.evidence, faq: cc.faq, modules, preview: { lesson: idOf(lessons[cc.preview.lesson - 1].title), slideTitle: lessons[cc.preview.lesson - 1].slides[cc.preview.slide - 1].title } };
  const reading = {};
  for (const l of lessons) reading[idOf(l.title)] = [
    { h: 'Field guide', ps: l.guide }, { h: 'Worked case', ps: [l.case] },
    { h: 'How your lab is assessed', ps: ['Mark your own work against these four criteria. Score each 0, 1 or 2.'], head: ['Criterion', '0: Missing', '1: Partial', '2: Competent'], rows: l.rubric.map((r) => [r.criterion, r.missing, r.partial, r.competent]) },
    ...(l.sources && l.sources.length ? [{ h: 'Sources', ps: l.sources }] : []),
  ];
  return { w, c, deck, quiz, lab: (ls) => buildLab(lessons, ls, idOf), reading };
}

/* The lab: one growing governance pack. Section s<n> belongs to lesson n and holds that lesson's tasks. */
function buildLab(src, lessons, idOf) {
  const sections = [{ key: 'head', title: 'Pack header', short: 'Header', template: [
    '| | |', '|---|---|', '| **Organisation** | _One sentence: the organisation, or the part of it, this pack governs_ |', '| **Accountable executive** | _the named role_ |', '| **Pack owner** | _who keeps this pack current_ |', '| **Status** | Draft v0.1 |', '| **Date** | _today_ |', '',
    '**Scope.** _Which AI uses, processes and parts of the organisation the pack covers, and what it leaves out for now._'] }];
  const steps = [];
  src.forEach((l, i) => {
    const n = i + 1, key = `s${n}`;
    const tpl = [`## ${n}. ${l.title}`, '', `**Lab:** ${l.lab.title}`, ''];
    l.lab.tasks.forEach((t, k) => { tpl.push(`**Task ${k + 1}.** ${t}`, '', '_Your answer._', ''); });
    tpl.push(`**Evidence to include:** ${l.lab.evidence}`);
    sections.push({ key, title: `${n}. ${l.title}`, short: `§${n}`, template: tpl });
    const lesson = lessons.find((x) => x.id === idOf(l.title));
    steps.push({ id: idOf(l.title), title: l.lab.title, sections: [key], minutes: 25, brief: l.lab.intro,
      do: l.lab.tasks, done: [...l.rubric.map((r) => `${r.criterion}: ${r.competent}`), `Evidence: ${l.lab.evidence}`],
      hints: l.rubric.map((r) => ({ criterion: r.criterion, nudge: r.competent, pointer: r.partial })), mistakes: l.rubric.flatMap((r) => [`${r.criterion}: ${r.missing}`, `${r.criterion}: ${r.partial}`]),
      experienced: 'Apply it to your own organisation, with its real AI uses, real owners, real numbers and real dates.', example: l.lab.model,
      free: lesson.free, lessonNum: lesson.num, lessonTitle: lesson.title, next: null });
  });
  steps.sort((a, b) => a.lessonNum - b.lessonNum);
  steps.forEach((s, i) => { const nx = steps[i + 1]; s.next = nx ? { id: nx.id, title: nx.title } : null; });
  return { sections, steps };
}

const levelText = (src) => src
  .replaceAll('Your arc42 so far: ${started} of 12 sections started.', 'Your governance pack so far: ${started} of 12 sections started.')
  .replaceAll('Your arc42 is yours to keep', 'Your governance pack is yours to keep').replaceAll("'Open your arc42'", "'Open your pack'")
  .replaceAll('architecture documentation (arc42)', 'governance pack').replaceAll('-arc42.md', '-ai-governance-pack.md').replaceAll("|| 'arc42'", "|| 'ai-governance-pack'")
  .replaceAll('No arc42 sections found. The file needs headings like "## 1. Introduction and Goals".', 'No sections found. The file needs headings like "## 1. What AI governance is, and why the business owns it".')
  .replaceAll('See the finished version (Doubles-to-Go worked example)', 'See a model solution').replaceAll('write the next arc42 section in the lab', 'write the next section of your pack in the lab')
  .replaceAll('arc42.md', 'ai-governance-pack.md')
  .replaceAll("/:?\\s*architecture documentation.*$/i", "/:?\\s*governance pack.*$/i").replaceAll('.*arc42.*$', '.*governance pack.*$');

/* Two practice tools, free to open: an AI inventory checker and a control checker. */
function writeTools(out, w) {
  const base = `${w.path}course/lab/`, put = (rel, txt) => { const f = path.join(out, 'lab', rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
  const src = path.resolve('tools/aigov-tools');
  put('tools/data.js', fs.readFileSync(path.join(src, 'data.mjs'), 'utf8'));
  for (const f of ['inventory.js', 'controls.js', 'sweep.js']) put(`tools/${f}`, fs.readFileSync(path.join(src, f), 'utf8'));
  put('tools/sweep-core.js', fs.readFileSync(path.resolve('tools/aigov-range/sweep.mjs'), 'utf8').replace("'../range/kernel.mjs'", "'./kernel.js'"));
  put('tools/kernel.js', fs.readFileSync(path.resolve('tools/range/kernel.mjs'), 'utf8'));
  put('tools/tools.css', fs.readFileSync(path.resolve('tools/cyber-tools/tools.css'), 'utf8') + '\n.xt textarea { min-height: 140px; background: transparent; color: var(--text-hi); border: 1px solid var(--line-hi); border-radius: 4px; padding: var(--s2); font: inherit; }\n.xt pre { white-space: pre-wrap; margin: 0 0 var(--s2); font: inherit; }\n');
  const nav = (here) => `<nav class="subnav" aria-label="Practice tools"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${w.path}">${xesc(w.title)}</a><span aria-hidden="true"> / </span>${here}</p><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
  const css = [`${base}tools/tools.css`];
  const inv = `${nav('AI inventory checker')}
    <section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">Practice tool</p><h1>AI inventory checker</h1><p class="lead">An inventory line names one AI use with an owner, a purpose, the data it touches and a risk tier. Paste your lines, one per line, and see which are finished, then judge four examples yourself.</p></div></section>
    <div class="xt" data-inv>
      <h2>Check your inventory</h2>
      <label>Your lines, one per line<textarea data-text rows="7" placeholder="AI-1: Spreadsheet summaries. OWNER: finance lead. PURPOSE: summarise supplier invoices. DATA: confidential. TIER: Medium."></textarea></label>
      <p><button class="btn btn-ghost" type="button" data-example>Load an example</button></p>
      <div data-out aria-live="polite"></div>
      <h2>Judge four examples</h2>
      <p class="muted">Is each line finished? <strong data-score role="status">0 of 0 right</strong></p>
      <ol class="cases" data-cases></ol>
      <p class="muted small">The checker looks for the parts of a line, not for whether the tier is right. Use it as a first pass before the committee reviews the inventory.</p>
    </div>
    <script type="module" src="${base}tools/inventory.js"></script>`;
  const sweep = `${nav('AI sweep')}
    <section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">Range lab · Lesson 1 and 2</p><h1>AI sweep</h1><p class="lead">The owner of Doubles-to-Go, an invented company, asks where AI is used. You have the same four kinds of ordinary evidence you would have in your own organisation: card lines, sign-in lists, supplier letters and a staff survey, plus a project list. Mark each line, then check your sweep.</p></div></section>
    <div class="xt" data-sweep>
      <h2>Work order</h2>
      <p><strong>Ticket.</strong> Find every AI use in this company, say how it arrived (purchased tool, switched-on feature, staff account, own build) and which kind of data it touches. <strong>Scope.</strong> The 13 lines below. <strong>Acceptance.</strong> You find at least 75 percent of the uses, raise no more than one false alarm and name the route correctly for at least 75 percent of those you find. <strong>Stop.</strong> Press Check; press New case for a different company file (same rules, different lines).</p>
      <p class="muted">Case <strong data-seed></strong> · <button class="btn btn-ghost" type="button" data-new>New case</button></p>
      <ol class="cases" data-table></ol>
      <p><button class="btn btn-primary" type="button" data-check>Check my sweep</button></p>
      <div data-out aria-live="polite"></div>
      <p class="muted small"><strong>What this range models.</strong> Spotting AI use from ordinary evidence in an invented company, with some lines that only sound like AI. <strong>What it cannot show.</strong> What AI your own organisation uses, or that you would find it. Your own sweep needs your own evidence: the same four sources, in your own records. The answers appear after you check, because this is practice. Nothing is uploaded.</p>
    </div>
    <script type="module" src="${base}tools/sweep.js"></script>`;
  const ctl = `${nav('Control checker')}
    <section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">Practice tool</p><h1>Control checker</h1><p class="lead">A control is a rule with an owner, evidence and a review date. Paste your controls, one per line, and see which are finished, then judge four examples yourself.</p></div></section>
    <div class="xt" data-ctrl>
      <h2>Check your controls</h2>
      <label>Your controls, one per line<textarea data-text rows="7" placeholder="CTRL-1: A person reviews every refund above 50 dollars before it is sent. OWNER: call centre manager. EVIDENCE: review log with decision and time. REVIEW: 2027-03-01."></textarea></label>
      <p><button class="btn btn-ghost" type="button" data-example>Load an example</button></p>
      <div data-out aria-live="polite"></div>
      <h2>Judge four examples</h2>
      <p class="muted">Is each control finished? <strong data-score role="status">0 of 0 right</strong></p>
      <ol class="cases" data-cases></ol>
      <p class="muted small">The checker looks at structure: an action, an owner, evidence and a dated review. It cannot tell whether the control is strong enough for the risk.</p>
    </div>
    <script type="module" src="${base}tools/controls.js"></script>`;
  put('sweep/index.html', page({ title: 'AI sweep | AI Governance Foundations', description: 'A range lab: find the AI uses hidden in an invented company\'s ordinary records, then classify how each arrived.', canonicalPath: `${base}sweep/`, body: sweep, css }));
  put('inventory/index.html', page({ title: 'AI inventory checker | AI Governance Foundations', description: 'Check that each AI use in your inventory has an owner, a purpose, the data it touches and a risk tier.', canonicalPath: `${base}inventory/`, body: inv, css }));
  put('controls/index.html', page({ title: 'Control checker | AI Governance Foundations', description: 'Check that each control has an owner, evidence and a review date.', canonicalPath: `${base}controls/`, body: ctl, css }));
}

export function writeEngine(out, w, SITE) {
  writeTools(out, w);
  engineFiles(out, w, SITE, { prefix: 'iag-', health: 'tools/aigov-health.js', text: levelText });
}
