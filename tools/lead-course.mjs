// The Level 6 course, "Lead Architect Practice": turns training-private/lead-architect/part*.mjs and the "course"
// block of the lead-architect entry in site/training/catalog.json (ladder.levels) into what build-course.mjs needs.
// It reuses the cyber course's engine copy (cyber-course.mjs engineFiles) with its own storage prefix, health check and wording.
import fs from 'node:fs';
import path from 'node:path';
import { page, esc as xesc } from './training-shell.mjs';
import { fromCompact, slug } from './cyber-course.mjs';
import { engineFiles } from './cyber-course.mjs';

export const ID = 'lead-architect';
export const COPY = { noun: 'practice pack', own: 'your own practice pack', doc: 'Your practice pack', file: 'lead-architect-pack.md',
  extra: 'A model solution for every lab, and a rubric to mark your own work', labFor: 'Build your own practice pack', store: 'iwl-course-code', sysEx: 'e.g. Doubles-to-Go: a food-ordering business with three systems and 40 engineers',
  tools: [['course/lab/memo/', 'Decision memo checker'], ['course/lab/roadmap/', 'Roadmap checker']] };
const DIR = path.resolve('training-private/lead-architect');

export function load(SITE) {
  if (!fs.existsSync(DIR)) { console.log('lead-architect course: no training-private/lead-architect, skipped'); return null; }
  const catalog = JSON.parse(fs.readFileSync(path.join(SITE, 'training', 'catalog.json'), 'utf8'));
  const ent = catalog.ladder.levels.find((x) => x.id === ID);
  const cc = ent && ent.course;
  if (!cc || !cc.enabled) return null;
  const parts = fs.readdirSync(DIR).filter((f) => /^part\d+\.mjs$/.test(f)).sort();
  const compact = [];
  for (const f of parts) compact.push(...(QP[f] || []));
  const lessons = compact.map(fromCompact);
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

/* The lab: one growing practice pack. Section s<n> belongs to lesson n and holds that lesson's tasks. */
function buildLab(src, lessons, idOf) {
  const sections = [{ key: 'head', title: 'Pack header', short: 'Header', template: [
    '| | |', '|---|---|', '| **Organisation** | _One sentence: the organisation and the portfolio this pack is about_ |', '| **Decision log** | _where your decision records live, if you have one_ |', '| **Owner** | _the accountable person_ |', '| **Status** | Draft v0.1 |', '| **Date** | _today_ |', '',
    '**Scope.** _Which strategy, systems, teams and decisions the pack covers, and what it leaves out for now._'] }];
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
      experienced: 'Apply it to an organisation you lead or advise, with real strategy, real numbers, real owners and real dates.', example: l.lab.model,
      free: lesson.free, lessonNum: lesson.num, lessonTitle: lesson.title, next: null });
  });
  steps.sort((a, b) => a.lessonNum - b.lessonNum);
  steps.forEach((s, i) => { const nx = steps[i + 1]; s.next = nx ? { id: nx.id, title: nx.title } : null; });
  return { sections, steps };
}

const levelText = (src) => src
  .replaceAll('Your arc42 so far: ${started} of 12 sections started.', 'Your practice pack so far: ${started} of 24 sections started.')
  .replaceAll('Your arc42 is yours to keep', 'Your practice pack is yours to keep').replaceAll("'Open your arc42'", "'Open your pack'")
  .replaceAll('architecture documentation (arc42)', 'practice pack').replaceAll('-arc42.md', '-lead-architect-pack.md').replaceAll("|| 'arc42'", "|| 'lead-architect-pack'")
  .replaceAll('No arc42 sections found. The file needs headings like "## 1. Introduction and Goals".', 'No sections found. The file needs headings like "## 1. Strategy: diagnosis, policy and action".')
  .replaceAll('See the finished version (Doubles-to-Go worked example)', 'See a model solution').replaceAll('write the next arc42 section in the lab', 'write the next section of your pack in the lab')
  .replaceAll('arc42.md', 'lead-architect-pack.md')
  .replaceAll("/:?\\s*architecture documentation.*$/i", "/:?\\s*practice pack.*$/i").replaceAll('.*arc42.*$', '.*practice pack.*$');

/* Two practice tools, free to open: a decision memo checker and a roadmap checker. */
function writeTools(out, w) {
  const base = `${w.path}course/lab/`, put = (rel, txt) => { const f = path.join(out, 'lab', rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
  const src = path.resolve('tools/lead-tools');
  put('tools/data.js', fs.readFileSync(path.join(src, 'data.mjs'), 'utf8'));
  for (const f of ['memo.js', 'roadmap.js']) put(`tools/${f}`, fs.readFileSync(path.join(src, f), 'utf8'));
  put('tools/tools.css', fs.readFileSync(path.resolve('tools/cyber-tools/tools.css'), 'utf8') + '\n.xt textarea { min-height: 140px; background: transparent; color: var(--text-hi); border: 1px solid var(--line-hi); border-radius: 4px; padding: var(--s2); font: inherit; }\n.xt pre { white-space: pre-wrap; margin: 0 0 var(--s2); font: inherit; }\n');
  const nav = (here) => `<nav class="subnav" aria-label="Practice tools"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${w.path}">${xesc(w.title)}</a><span aria-hidden="true"> / </span>${here}</p><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
  const css = [`${base}tools/tools.css`];
  const memo = `${nav('Decision memo checker')}
    <section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">Practice tool</p><h1>Decision memo checker</h1><p class="lead">A decision memo leads with what you need. Paste your memos, one per line, and see which have an ask, a recommendation and a deadline, then judge four examples yourself.</p></div></section>
    <div class="xt" data-memos>
      <h2>Check your memos</h2>
      <label>Your memos, one per line<textarea data-text rows="7" placeholder="MEMO-1: Shared payments service. ASK: 14 engineer-weeks and a provider contract change. RECOMMENDATION: option B, a service for two systems. DEADLINE: 2027-01-15."></textarea></label>
      <p><button class="btn btn-ghost" type="button" data-example>Load an example</button></p>
      <div data-out aria-live="polite"></div>
      <h2>Judge four examples</h2>
      <p class="muted">Is each memo finished? <strong data-score role="status">0 of 0 right</strong></p>
      <ol class="cases" data-cases></ol>
      <p class="muted small">The checker looks for the parts of a memo, not for whether the recommendation is right. Use it as a first pass before you send a paper to an executive.</p>
    </div>
    <script type="module" src="${base}tools/memo.js"></script>`;
  const road = `${nav('Roadmap checker')}
    <section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">Practice tool</p><h1>Roadmap checker</h1><p class="lead">A roadmap item is an outcome with a horizon, an owner and a review date. Paste your items, one per line, and see which are finished, then judge four examples yourself.</p></div></section>
    <div class="xt" data-road>
      <h2>Check your roadmap</h2>
      <label>Your items, one per line<textarea data-text rows="7" placeholder="ROAD-1: Shared payments. OUTCOME: a new payment method in 7 weeks. MEASURE: weeks to add a method. HORIZON: now. OWNER: payments lead. REVIEW: 2027-04-01."></textarea></label>
      <p><button class="btn btn-ghost" type="button" data-example>Load an example</button></p>
      <div data-out aria-live="polite"></div>
      <h2>Judge four examples</h2>
      <p class="muted">Is each item finished? <strong data-score role="status">0 of 0 right</strong></p>
      <ol class="cases" data-cases></ol>
      <p class="muted small">The checker looks at structure: an outcome, a valid horizon, an owner and a date. It cannot tell whether the order of work is wise.</p>
    </div>
    <script type="module" src="${base}tools/roadmap.js"></script>`;
  put('memo/index.html', page({ title: 'Decision memo checker | Lead Architect Practice', description: 'Check that each decision memo has an ask, a recommendation and a deadline.', canonicalPath: `${base}memo/`, body: memo, css }));
  put('roadmap/index.html', page({ title: 'Roadmap checker | Lead Architect Practice', description: 'Check that each roadmap item has an outcome, a horizon, an owner and a review date.', canonicalPath: `${base}roadmap/`, body: road, css }));
}

export function writeEngine(out, w, SITE) {
  writeTools(out, w);
  engineFiles(out, w, SITE, { prefix: 'iwl-', health: 'tools/lead-health.js', text: levelText });
}

const QP = {};
for (const f of fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((x) => /^part\d+\.mjs$/.test(x)).sort() : []) QP[f] = (await import(path.join(DIR, f))).default;
