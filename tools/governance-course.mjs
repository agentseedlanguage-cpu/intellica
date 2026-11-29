// The Level 5 course, "Architecture Governance and Evolution": turns training-private/architecture-governance/part*.mjs and the "course"
// block of the architecture-governance entry in site/training/catalog.json (ladder.levels) into what build-course.mjs needs.
// It reuses the cyber course's engine copy (cyber-course.mjs engineFiles) with its own storage prefix, health check and wording.
import fs from 'node:fs';
import path from 'node:path';
import { page, esc as xesc } from './training-shell.mjs';
import { fromCompact, slug } from './cyber-course.mjs';
import { engineFiles } from './cyber-course.mjs';

export const ID = 'architecture-governance';
export const COPY = { noun: 'governance pack', own: 'your own governance pack', doc: 'Your governance pack', file: 'governance-pack.md',
  extra: 'A model solution for every lab, and a rubric to mark your own work', labFor: 'Build your own governance pack', store: 'iwg-course-code', sysEx: 'e.g. Doubles-to-Go: ordering app, payouts batch, order-issue assistant',
  tools: [['course/lab/log/', 'Decision log checker'], ['course/lab/risks/', 'Risk register checker']] };
const DIR = path.resolve('training-private/architecture-governance');

export function load(SITE) {
  if (!fs.existsSync(DIR)) { console.log('architecture-governance course: no training-private/architecture-governance, skipped'); return null; }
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

/* The lab: one growing governance pack. Section s<n> belongs to lesson n and holds that lesson's tasks. */
function buildLab(src, lessons, idOf) {
  const sections = [{ key: 'head', title: 'Pack header', short: 'Header', template: [
    '| | |', '|---|---|', '| **Portfolio** | _One sentence: the three systems this pack governs_ |', '| **Decision log** | _where your decision records live, if you have one_ |', '| **Owner** | _the accountable person_ |', '| **Status** | Draft v0.1 |', '| **Date** | _today_ |', '',
    '**Scope.** _Which systems, teams and dependencies the pack covers, and which it leaves out for now._'] }];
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
      experienced: 'Apply it to a portfolio you run or advise, with real systems, real thresholds, real owners and real dates.', example: l.lab.model,
      free: lesson.free, lessonNum: lesson.num, lessonTitle: lesson.title, next: null });
  });
  steps.sort((a, b) => a.lessonNum - b.lessonNum);
  steps.forEach((s, i) => { const nx = steps[i + 1]; s.next = nx ? { id: nx.id, title: nx.title } : null; });
  return { sections, steps };
}

const levelText = (src) => src
  .replaceAll('Your arc42 so far: ${started} of 12 sections started.', 'Your governance pack so far: ${started} of 16 sections started.')
  .replaceAll('Your arc42 is yours to keep', 'Your governance pack is yours to keep').replaceAll("'Open your arc42'", "'Open your pack'")
  .replaceAll('architecture documentation (arc42)', 'governance pack').replaceAll('-arc42.md', '-governance-pack.md').replaceAll("|| 'arc42'", "|| 'governance-pack'")
  .replaceAll('No arc42 sections found. The file needs headings like "## 1. Introduction and Goals".', 'No sections found. The file needs headings like "## 1. Principles and guardrails".')
  .replaceAll('See the finished version (Doubles-to-Go worked example)', 'See a model solution').replaceAll('write the next arc42 section in the lab', 'write the next section of your pack in the lab')
  .replaceAll('arc42.md', 'governance-pack.md')
  .replaceAll("/:?\\s*architecture documentation.*$/i", "/:?\\s*governance pack.*$/i").replaceAll('.*arc42.*$', '.*governance pack.*$');

/* Two practice tools, free to open: a decision log checker and a risk register checker. */
function writeTools(out, w) {
  const base = `${w.path}course/lab/`, put = (rel, txt) => { const f = path.join(out, 'lab', rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
  const src = path.resolve('tools/governance-tools');
  put('tools/data.js', fs.readFileSync(path.join(src, 'data.mjs'), 'utf8'));
  for (const f of ['log.js', 'risks.js']) put(`tools/${f}`, fs.readFileSync(path.join(src, f), 'utf8'));
  put('tools/tools.css', fs.readFileSync(path.resolve('tools/cyber-tools/tools.css'), 'utf8') + '\n.xt textarea { min-height: 140px; background: transparent; color: var(--text-hi); border: 1px solid var(--line-hi); border-radius: 4px; padding: var(--s2); font: inherit; }\n.xt pre { white-space: pre-wrap; margin: 0 0 var(--s2); font: inherit; }\n');
  const nav = (here) => `<nav class="subnav" aria-label="Practice tools"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${w.path}">${xesc(w.title)}</a><span aria-hidden="true"> / </span>${here}</p><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
  const css = [`${base}tools/tools.css`];
  const log = `${nav('Decision log checker')}
    <section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">Practice tool</p><h1>Decision log checker</h1><p class="lead">When a decision changes, the old record is superseded and the new one says so. Paste your log, one record per line, and see whether statuses, dates and links agree both ways, then judge four examples yourself.</p></div></section>
    <div class="xt" data-log>
      <h2>Check your log</h2>
      <label>Your records, one per line<textarea data-text rows="7" placeholder="ADR-0031: Give payouts its own database host. Status: accepted. Date: 2026-10-20. Supersedes: ADR-0003."></textarea></label>
      <p><button class="btn btn-ghost" type="button" data-example>Load an example</button></p>
      <div data-out aria-live="polite"></div>
      <h2>Judge four examples</h2>
      <p class="muted">Is each log consistent? <strong data-score role="status">0 of 0 right</strong></p>
      <ol class="cases" data-cases></ol>
      <p class="muted small">The checker looks at structure: unique numbers, a valid status, a date, and supersession links that agree both ways. It cannot tell whether a decision was wise.</p>
    </div>
    <script type="module" src="${base}tools/log.js"></script>`;
  const risks = `${nav('Risk register checker')}
    <section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">Practice tool</p><h1>Risk register checker</h1><p class="lead">A risk is finished when it names a cause, an event and an effect, a rating, a response, an owner and a review date. Paste your risks, one per line, and see which are finished, then judge four examples yourself.</p></div></section>
    <div class="xt" data-risks>
      <h2>Check your risks</h2>
      <label>Your risks, one per line<textarea data-text rows="7" placeholder="RISK-1: Because one person understands the batch, an absence over three days may stop payouts, leading to late payments. Likelihood medium, impact high. RESPONSE: reduce. OWNER: Finance Tech lead. REVIEW: 2027-01-15."></textarea></label>
      <p><button class="btn btn-ghost" type="button" data-example>Load an example</button></p>
      <div data-out aria-live="polite"></div>
      <h2>Judge four examples</h2>
      <p class="muted">Is each risk finished? <strong data-score role="status">0 of 0 right</strong></p>
      <ol class="cases" data-cases></ol>
      <p class="muted small">The checker looks for the parts of a risk, not for whether the rating is right. Use it as a first pass before your monthly review.</p>
    </div>
    <script type="module" src="${base}tools/risks.js"></script>`;
  put('log/index.html', page({ title: 'Decision log checker | Architecture Governance and Evolution', description: 'Check that decision records have valid statuses, dates and supersession links that agree both ways.', canonicalPath: `${base}log/`, body: log, css }));
  put('risks/index.html', page({ title: 'Risk register checker | Architecture Governance and Evolution', description: 'Check that each risk has a cause, an effect, a rating, a response, an owner and a review date.', canonicalPath: `${base}risks/`, body: risks, css }));
}

export function writeEngine(out, w, SITE) {
  writeTools(out, w);
  engineFiles(out, w, SITE, { prefix: 'iwg-', health: 'tools/governance-health.js', text: levelText });
}

const QP = {};
for (const f of fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((x) => /^part\d+\.mjs$/.test(x)).sort() : []) QP[f] = (await import(path.join(DIR, f))).default;
