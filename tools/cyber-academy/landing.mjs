// The Cyber Security Academy landing page, composed in one place (cp101).
// Order: the learner scenarios first, then the six courses (the thing you can open and buy), then how the work develops, pathways and the reasons behind the design.
// All figures come from the catalogue, so the page cannot disagree with the course pages.
import { scenariosSection, levelsSection, overviewSections } from './scenarios.mjs';

const COURSE_ID = { 1: 'cyber-foundations', 2: 'cyber-application', 3: 'cyber-architect', 4: 'cyber-operations', 5: 'cyber-assurance', 6: 'cyber-governance' };

export const HOW_ASSESSED = [
  ['Knowledge and performance', 'Every course pairs recall questions with a lab that produces evidence. A quiz score alone does not show competence, so each lab rubric asks for the evidence, the fix and the check that proves it.'],
  ['One file you can show', 'Each level builds one working file (a security dossier, an architecture dossier, an operations dossier, an engagement file or a governance file) in which every claim points to evidence another person can check.'],
  ['Controls must fail closed', 'Practical tasks include negative tests: an effective control must refuse unauthorised effects, not merely permit the intended use case.'],
  ['Model solutions and rubrics', 'Every lab has a model solution and a four-criterion rubric. You score yourself 0, 1 or 2 on each criterion and close the gaps; the health check only confirms that your file is complete.'],
  ['Evidence labels', 'Lessons label every source as illustrative, vendor, report, read (with the date), inference or not re-read, so you can tell what was checked from what was cited.'],
  ['A certificate that says what it is', 'The completion certificate records that your browser reported the course finished by its published rule. Show your work file when you want someone to judge your skill.'],
];

export function courseFacts(cat, n) {
  const e = cat.series.courses.find((c) => c.id === COURSE_ID[n]);
  if (!e) return null;
  return { id: e.id, path: e.path, lessons: e.modules.flatMap((m) => m.lessons).length, steps: (e.lab.steps || []).length, free: (e.course.free || []).length };
}

const JUMP = `<nav class="ac-jump" aria-label="On this page"><a href="#scenarios">Scenarios</a><a href="#courses">The six courses</a><a href="#standing">Certificates</a><a href="#paths">Pathways</a><a href="#cases">Recent incidents</a><a href="#method">How work is assessed</a><a href="#how">How it works</a></nav>`;

/** What a learner ends up holding: a certificate per level, standing at Levels 3 and 6, and the seventh, stand-alone course. */
export function standingSection({ sect, esc, btn, cat, BASE }) {
  const old = cat.series.courses.find((x) => x.id === 'cybersecurity');
  const oldN = old ? old.modules.flatMap((m) => m.lessons).length : 0;
  const cards = [
    ['A certificate for each level', 'Finish a level course by its published rule and you can claim its certificate. The certificate states what it records and can be checked by anyone you give it to.'],
    ['Practitioner standing', 'Complete Levels 1, 2 and 3 and your pathway record shows Practitioner standing: you can understand, build and architect secure agent systems.'],
    ['Master standing', 'Complete all six levels and your pathway record shows Master standing: you can also operate, assure and govern an agent portfolio.'],
  ];
  const seventh = old ? `<article class="ac-card"><h3>Also available: the complete ${oldN}-lesson course</h3><p>One continuous course on securing agents, from the threat picture to an assurance pack. It stands on its own, outside the six levels and the two standings, and many of its lessons are reused inside the levels.</p><p><a class="cat-go" href="${old.path}">Open the ${oldN}-lesson course <span aria-hidden="true">\u2192</span></a></p></article>` : '';
  return sect('standing', 'Certificates and standing', 'Your pathway record adds up the certificates you hold. Its rules are on the certification page.',
    `<div class="ac-grid">${cards.map(([h, t]) => `<div class="ac-card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}${seventh}</div><p><a href="${BASE}certification/">Read the certification policy</a> \u00b7 <a href="/training/my-pathway/">Open your pathway record</a></p>`);
}

export function landingPage(c) {
  const { sect, esc, table, hero, btn, cat, LEVELS, BASE, CASE_STUDIES, THESIS, PATHS, QUESTIONS, PER_LEVEL, levelPath, num } = c;
  const F = Object.fromEntries(LEVELS.map((v) => [v.n, courseFacts(cat, v.n)]));
  const tiles = `<ul class="hero-boxes" aria-label="The six courses">${LEVELS.map((v) => `<li><a class="is-open" href="${F[v.n].path}"><b>Level ${v.n}</b><span>${esc(v.title)}</span><i>${F[v.n].lessons} lessons</i></a></li>`).join('')}</ul>`;
  const courses = `<div class="cat-grid">${LEVELS.map((v) => { const f = F[v.n]; return `
        <article class="cat-card">
          <p class="cat-tag">Level ${v.n}<span class="cat-status is-live">${f.lessons} lessons</span></p>
          <h3><a href="${f.path}">${esc(v.title)}</a></h3>
          <p>${esc(v.tagline)}</p>
          <p class="ac-fine">${f.steps} guided lab steps${f.free ? ` · ${f.free} free lesson${f.free === 1 ? '' : 's'}` : ''}</p>
          <p><a class="cat-go" href="${f.path}">Open the course <span aria-hidden="true">→</span></a> <a class="cat-go" href="${BASE}${v.id}/">Level overview <span aria-hidden="true">→</span></a></p>
        </article>`; }).join('')}
      </div>`;
  return hero('Intellica Cyber Security Academy', 'Six courses that take you from the basics of security to governing a portfolio of AI agents. You work six recurring scenarios on invented systems, from red-team action to blue-team evidence to the fix and its proof, and you keep the evidence you produce.', btn(`${BASE}placement/`, 'Find your level', true) + btn('#courses', 'See the six courses') + btn(F[1].path, 'Start with Level 1'), 'Cyber security for the AI age · 6 courses', tiles)
    + JUMP
    + scenariosSection({ sect, esc })
    + sect('courses', 'The six courses', 'Each course is a level of the academy. Start at the level that fits you (the placement check helps) and move up when the work stops being new.',
      levelPath(LEVELS.map((v) => ({ n: v.n, path: F[v.n].path, short: v.short })), 0) + courses)
    + standingSection({ sect, esc, btn, cat, BASE })
    + levelsSection({ sect, esc }, { short: true })
    + sect('paths', 'Choose a pathway', 'Six pathways by role, each a sequence of levels.',
      `<div class="ac-grid">${PATHS.map((p) => `<div class="ac-card"><h3>${esc(p.title)}</h3><p>${esc(p.who)}</p><p class="ac-fine">${p.levels.length === 1 ? 'Level' : 'Levels'} ${p.levels.join(', ')}</p></div>`).join('')}</div><p><a href="${BASE}paths/">See every pathway</a></p>`)
    + sect('cases', 'Recent incidents translated into practical study', 'The courses use current disclosures as engineering case studies. Evidence labels distinguish confirmed incidents from research demonstrations and attempted campaigns.',
      table(['Case study', 'Evidence class', 'What learners investigate'], CASE_STUDIES.map((x) => [{ html: `<a href="${esc(x.url)}" rel="noopener">${esc(x.title)}</a><div class="ac-fine">${esc(x.date)}</div>` }, x.evidence, x.detail])))
    + sect('why', 'Why agentic security is its own subject', 'Traditional application security assumes software follows explicit control flow. Agents interpret untrusted content, choose tools, hold memory and delegate work, so the security boundary moves.',
      `<div class="ac-grid">${THESIS.map(([h, t]) => `<div class="ac-card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>
<div class="ac-note"><p><strong>Design thesis.</strong> Minimise agency, constrain authority, isolate execution, authenticate every actor, validate every consequential action, treat model-visible data as untrusted, and keep measuring whether the controls work.</p></div>`)
    + sect('method', 'How the work is assessed', 'Every course follows the same principles, so you always know what good work looks like.', `<div class="ac-grid">${HOW_ASSESSED.map(([h, t]) => `<div class="ac-card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>`)
    + sect('how', 'How the academy works', null, `<div class="cols">
        <div><h3>Hands on at every level</h3><p>Every lesson has a guided lab step with a worked model and a rubric, and the steps of each course build one file about a system you know. Practice tools run in your browser on made-up data, so you read, fix and prove without touching a real system.</p></div>
        <div><h3>Try before you buy</h3><p>Each course opens with free lessons, so you can judge the teaching and the labs before you pay.</p></div>
        <div><h3>Placement and progression</h3><p>The <a href="${BASE}placement/">placement check</a> has ${QUESTIONS.length} original practice questions, ${PER_LEVEL} per level, scored in your browser. Your answers are not sent anywhere or stored.</p></div>
      </div>`)
    + sect('not', 'Scope and credentials', null, `<ul class="plain">
        <li>The academy maps its lessons to public frameworks and published exam objectives. It is independent of those bodies and claims no affiliation, equivalence or exam result.</li>
        <li>All practice is on invented systems with synthetic identities and data. Nothing here authorises testing a system you do not own or have written permission to test.</li>
        <li>The placement check is a self-check of original practice questions. It does not count towards a certificate.</li>
        <li>An Intellica certificate shows that you finished an Intellica course and met its published rule. Its scope is stated on <a href="${BASE}certification/">the certification page</a>.</li>
      </ul>`)
    + overviewSections({ sect, esc, table })
    + sect('refs', 'What it is built on', 'Public standards and exam objectives are used as references and mappings, and every source is dated.',
      `<p>The curriculum maps to the OWASP Top 10 for Agentic Applications, OWASP AISVS, MITRE ATLAS, the NIST AI RMF and the public objectives of external exams such as GIAC GAIPS. See the <a href="${BASE}standards/">source register</a> and the <a href="${BASE}gaips/">GAIPS mapping</a>.</p>`);
}
