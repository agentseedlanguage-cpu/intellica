#!/usr/bin/env node
// Builds the Software Engineering Academy pages under /training/architecture-academy/.
// Same layout as the Cybersecurity Academy (tools/build-cyber-academy.mjs). Data: tools/arch-academy/*.mjs.
// Lesson titles, free lessons and counts come from the live catalogue, so the academy cannot disagree with the courses.
// Usage: node tools/build-arch-academy.mjs [--check]   (--check writes nothing and fails if any page on disk is stale)
import fs from 'node:fs';
import path from 'node:path';
import { page, esc } from './training-shell.mjs';
import { LEVELS, REVIEWED } from './arch-academy/levels.mjs';
import { PATHS, CHAPTERS, RATING, RC, GAPS, ROADMAP, STATUS_LABEL, ENDORSEMENTS, POLICY, ASSESSMENT, CREDENTIALS } from './arch-academy/meta.mjs';
import { SOURCES } from './arch-academy/sources.mjs';
import { allLessons, bankStats } from './arch-academy/data.mjs';
import { practiceSection } from './build-arch-practice.mjs'; // do-it-now tasks (cp93)
import './build-arch-range.mjs'; // Range lab page (cp68)
import { AREAS, SUBTASKS, TASKS, RUBRIC, DEFENCE, SCENARIOS, SCENARIO_RULES } from './arch-academy/exam-practice.mjs';
import { scenariosSection, levelWorkSection, overviewSections } from './arch-academy/scenarios.mjs'; // learner scenarios (cp96)

const CHECK = process.argv.includes('--check');
const stale = [];
const ROOT = process.cwd();
const OUT = path.join(ROOT, 'site/training/architecture-academy');
const BASE = '/training/architecture-academy/';
const CYB = '/training/cybersecurity/academy/';
const num = (n) => Number(n).toLocaleString('en-US');
const { levels: LV, curric, byLevel } = allLessons();
const S = await bankStats();
const lv = (n) => LEVELS[n - 1];
const lessonOf = (n, i) => byLevel[n] && byLevel[n][i - 1];

/* ---------- helpers ---------- */
const sect = (id, h, intro, html) => `<section class="ac-sec" id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${esc(h)}</h2>${intro ? `<p class="ac-intro">${esc(intro)}</p>` : ''}${html}</section>`;
const cell = (c, i) => (i === 0 && c && c.n !== undefined ? `<td class="ac-n">${esc(c.n)}</td>` : `<td>${c && c.html !== undefined ? c.html : esc(c)}</td>`);
const table = (heads, rows) => `<div class="ac-scroll"><table class="ac-table"><thead><tr>${heads.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table></div>`;
const pill = (cls, text) => `<span class="ac-pill ac-${cls}">${esc(text)}</span>`;
const lessonRow = (l) => `<li><span class="ac-ln">${l.n}</span>${l.url ? `<a href="${l.url}">${esc(l.title)}</a>` : `<span>${esc(l.title)}</span>`}${l.free ? pill('free', 'Free') : ''}${l.planned ? '' : ''}</li>`;

const NAV = [['', 'Overview'], ['paths/', 'Pathways'], ['lessons/', 'Lesson map'], ['cpsa/', 'Curriculum mapping'], ['exam-practice/', 'Exam practice'], ['range/', 'Range labs'], ['standards/', 'Standards and sources'], ['certification/', 'Certification policy']];
const nav = (cur) => `<nav aria-label="Academy sections"><ul class="ac-nav">${NAV.map(([p, t]) => `<li><a href="${BASE}${p}"${p === cur ? ' aria-current="page"' : ''}>${esc(t)}</a></li>`).join('')}<li><a href="${BASE}level-1/"${/^level-/.test(cur) ? ' aria-current="page"' : ''}>The six levels</a></li></ul></nav>`;
const crumb = (label) => `<nav class="subnav" aria-label="Academy"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span>${label === 'Academy' ? 'Software Engineering Academy' : `<a href="${BASE}">Software Engineering Academy</a><span aria-hidden="true"> / </span>${esc(label)}`}</p><a class="sn-code" href="/training/my-pathway/">My pathway</a><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
const hero = (h, lead, actions = '', tag = 'Academy', boxes = '') => `<section class="t-hero ${boxes ? 't-hero-split' : 't-hero-single'}" aria-labelledby="ac-title"><div class="t-hero-copy"><p class="cat-tag"><span>${esc(tag)}</span></p><h1 id="ac-title" class="t-title-sm">${esc(h)}</h1><p class="lead">${esc(lead)}</p>${actions ? `<div class="actions">${actions}</div>` : ''}</div>${boxes ? `<aside class="t-hero-side">${boxes}</aside>` : ''}</section>`;
const btn = (href, text, primary) => `<a class="btn ${primary ? 'btn-primary' : 'btn-ghost'}" href="${href}">${esc(text)}</a>`;
const INDEP = 'Intellica is independent of iSAQB, arc42, ISO, IEC, IEEE and the Software Engineering Institute. Mappings show how our lessons relate to published topics. They are not an affiliation, an approval or a prediction of any exam result.';
const foot = `<p class="ac-fine">Reviewed ${REVIEWED}. ${esc(INDEP)}</p>`;
const OPEN = (v) => v.status.key !== 'planned';
const nOpen = LEVELS.filter(OPEN).length;
const firstOpen = '/training/software-architecture-foundations/';

const written = [];
function emit(rel, o) {
  const html = page({ title: `${o.title} | Intellica Training`, description: o.description, canonicalPath: BASE + rel, body: `\n${crumb(o.crumb)}\n${nav(o.cur ?? rel)}\n${o.body}\n${foot}\n`, css: ['/training/catalog.css', `${BASE}academy.css`, `${BASE}scenarios.css`] })
    .replace('<!-- Generated by tools/build-training.mjs from site/training/training.json. Edit the data, not this file. -->', '<!-- Generated by tools/build-arch-academy.mjs from tools/arch-academy/. Edit the data, not this file. -->');
  const file = path.join(OUT, rel, 'index.html');
  if (CHECK) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) stale.push(BASE + rel); }
  else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); }
  written.push(BASE + rel);
}

/* ---------- landing ---------- */
const THESIS = [
  ['Design first, then build in stages', 'Sign off the design for the full system before any code, then build it in working parts that go live one at a time. Each stage is small, and the whole stays in view.'],
  ['Quality needs numbers', 'A goal such as \u201cfast\u201d or \u201csecure\u201d cannot be designed for or tested until it is written as a measurable scenario.'],
  ['The human stays in the loop', 'Agents draft, build and check. People decide, review and answer for the result. Every action traces back to someone who decided.'],
  ['Evidence beats opinion', 'Compare options against the scenarios that matter most, say what you assumed, and check what an agent or a draft claims against the source.'],
  ['Others must be able to read it', 'A design that only its author, or one agent session, understands is a risk. Views, interfaces, handovers and records exist so the next person can act.'],
  ['Systems keep changing', 'Governance, checks on decisions and migration choices decide whether a system can still change in five years.'],
];
emit('', {
  title: 'Software Engineering Academy', crumb: 'Academy', cur: '',
  description: 'A six-level programme in software engineering for agentic environments: requirements, design, quality, verification, delivery and governance, working with AI agents under human oversight. Original teaching, hands-on labs and a published policy for independent credentials.',
  body: hero('Software Engineering Academy', `Software engineering for teams that work with AI agents. Six levels from requirements, design and quality to delivery, governance and leading engineering across an organisation, with the human kept in charge of every decision that matters. Original teaching, practice at every step, and a published policy for independent credentials.`, btn(firstOpen, 'Start with Level 1', true) + btn('#levels', 'See the six levels') + btn(`${BASE}range/`, 'Try a lab free'), 'Software engineering \u00b7 6 levels', `<ul class="hero-boxes" aria-label="The six levels">${LEVELS.map((v) => `<li><a href="${BASE}${v.id}/"><b>Level ${v.n}</b><span>${esc(S.titles[v.n])}</span><i>${S.counts[v.n]} lessons</i></a></li>`).join('')}</ul>`)
    + scenariosSection({ sect: (id, h, intro, html) => sect(id, h, intro, html), esc })
    + sect('today', 'The programme in numbers', 'Counted from the course files.',
      `<ul class="ac-stats"><li><b>${num(S.lessons + S.plannedLessons)}</b><span>lessons across the six levels</span></li><li><b>${num(S.labSteps)}</b><span>lab sections</span></li><li><b>${num(S.bank)}</b><span>practice exam questions in the Level 1 bank</span></li><li><b>${num(S.mocks)}</b><span>timed mock exam papers</span></li><li><b>${LEVELS.length}</b><span>levels, from foundations to leading engineering</span></li></ul>
<div class="ac-note"><p><strong>Certificates and credentials.</strong> Each course comes with a lab and a completion certificate. The academy portfolio, assessments and credentials are described under Certification policy.</p></div>`)
    + sect('why', 'What the academy teaches', 'Software engineering is the work of deciding, building, checking and changing software over time, now with AI agents on the team. The academy teaches how to specify, design, verify and govern that work, with a person accountable for every decision that matters.',
      `<div class="ac-grid ac-grid-3">${THESIS.map(([h, t]) => `<div class="ac-card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>`)
    + sect('exams', 'Prepare for the exams that matter', 'Each level is independent self-study built on the public topics of an external exam or evidence route. Exams are booked separately with their certification bodies; credit towards iSAQB schemes is awarded through iSAQB-accredited providers.',
      `<div class="ac-grid ac-grid-3">${[['Level 1', 'iSAQB CPSA-F, Foundation', `Follows the topics of curriculum 2025.1-rev2. ${num(S.bank)} practice questions and ${num(S.mocks)} timed mock papers.`], ['Levels 2 and 3', 'Written design assignments', 'Three original assignments, a rubric and thirty defence questions in Exam practice, using the views, scenarios and decision records you build.'], ['Level 4', 'iSAQB CPSA-A, AGENTA module', 'Written against the public curriculum 2026.1-rev5: seven sections and 34 learning goals.'], ['Level 5', 'iSAQB CPSA-A, IMPROVE module', 'Follows the themes of the module description: current state, problem and solution, and short, mid and long-term strategy.'], ['Level 6', 'Open CA and experience-based routes', 'Strategy, roadmap, memos, risk portfolio and measures you can adapt as written evidence.']].map(([k, h, t]) => `<div class="ac-card"><span class="ac-k">${esc(k)}</span><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div><p><a href="${BASE}exam-practice/">See exam practice</a></p>`)
    + sect('levels', 'The six levels', 'Learn the foundations, document, verify and decide, engineer with agents, deliver and govern, lead. Each level ends in an artefact you can inspect, not only a score.',
      `<div class="ac-grid ac-grid-3">${LEVELS.map((v) => `<div class="ac-card"><span class="ac-k">Level ${v.n} · ${esc(v.short)}</span><h3>${esc(S.titles[v.n])}</h3><p>${esc(v.tagline)}</p><p class="ac-fine">${S.counts[v.n]} lessons${S.prices[v.n] ? ' · ' + esc(S.prices[v.n]) : ''}</p><a class="ac-more" href="${BASE}${v.id}/">Level ${v.n} details</a></div>`).join('')}</div>
<p class="ac-fine">Specialist modules stack on Levels 3 to 5: ${esc(ENDORSEMENTS.join('; '))}.</p>`)
    + sect('paths', 'Choose a pathway', 'Six pathways by goal, each a sequence of levels and lessons.',
      `<div class="ac-grid ac-grid-3">${PATHS.map((p) => `<div class="ac-card"><h3>${esc(p.title)}</h3><p>${esc(p.who)}</p><p class="ac-fine">Levels ${p.levels.join(', ')} · ${p.lessons.length} lessons</p></div>`).join('')}</div><p><a href="${BASE}paths/">See every pathway and its lessons</a></p>`)
    + sect('method', 'How learning is assessed', null, `<div class="ac-grid ac-grid-3">${ASSESSMENT.map(([h, t]) => `<div class="ac-card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>`)
    + overviewSections({ sect: (id, h, intro, html) => sect(id, h, intro, html), esc })
    + sect('refs', 'What it is built on', 'Public curricula and standards are used as references and mappings, and every source is dated.',
      `<p>Level 1 follows the topics of the iSAQB Foundation curriculum and Level 2 uses the arc42 template under its licence. See the <a href="${BASE}cpsa/">curriculum mapping</a> and the <a href="${BASE}standards/">source register</a>. For the security side of agent systems, see the <a href="${CYB}">Cybersecurity for Agentic Environments Academy</a>.</p>`),
});

/* ---------- levels ---------- */
LEVELS.forEach((v, i) => {
  const prev = LEVELS[i - 1], next = LEVELS[i + 1];
  const ls = byLevel[v.n];
  const mods = LV[v.n].modules;
  emit(`${v.id}/`, {
    title: `Level ${v.n}: ${S.titles[v.n]}`, crumb: `Level ${v.n}`, cur: v.id,
    description: `${v.tagline} Modules, evidence, lessons and honest external mapping for Level ${v.n} of the Software Engineering Academy.`,
    body: hero(`Level ${v.n}: ${S.titles[v.n]}`, v.tagline, (OPEN(v) ? btn(LV[v.n].path, 'Open the course', true) : '') + btn(`${BASE}paths/`, 'See pathways'), `Level ${v.n} · ${v.short}`)
      + `${S.prices[v.n] ? `<p>${pill('free', S.prices[v.n])}</p>` : ''}<dl class="ac-facts"><div><dt>Who it is for</dt><dd>${esc(v.audience)}</dd></div><div><dt>Before you start</dt><dd>${esc(v.prereq)}</dd></div><div><dt>Capstone evidence</dt><dd>${esc(v.capstone)}</dd></div><div><dt>How it is assessed</dt><dd>${esc(v.assessment)}</dd></div></dl>`
      + levelWorkSection(v.n, { sect: (id, h, intro, html) => sect(id, h, intro, html), esc, title: S.titles[v.n], courseTitle: S.courseTitles[v.n] })
      + sect('modules', 'Modules and evidence', 'Each module ends in an artefact that goes into your record.', table(['Module', 'What it covers', 'Evidence'], mods.map((m, k) => [m.title, m.note || '', v.evidence[k] || ''])))
      + practiceSection(v.n)
      + (v.n === 3 ? sect('range', 'Range lab: the lunchtime spike', 'Practise the quality decisions in a simulator.', `<p>Design a three-tier system, run it against a seeded traffic spike and then against a slow database, and write the decision record that explains your choices. Each learner gets a slightly different spike, and the result comes with a receipt that can be re-run.</p>` + btn(`${BASE}range/lunchtime-spike/`, 'Open the lab', true)) : '')
      + (v.n === 4 ? sect('range', 'Range lab: the agent desk', 'Practise the agent architecture decisions in a simulator.', `<p>Design a customer-chat agent with a model provider and human reviewers, run it against a seeded Monday surge and then a slow model provider, and write the decision record that explains your choices. The 5% human-review policy floor is fixed; how you staff and size around it is the decision.</p>` + btn(`${BASE}range/agent-desk/`, 'Open the lab', true)) : '')
      + (v.n === 5 ? sect('range', 'Range lab: the drift', 'Practise turning architecture decisions into checks in a simulator.', `<p>Four architecture decisions are written down and nobody checks them. Turn them into build rules, choose a ratchet for code that already breaks them, and see which changes in a seeded week your rules catch and which good changes they block. Then face next quarter's changes.</p>` + btn(`${BASE}range/the-drift/`, 'Open the lab', true)) : '')
      + (v.n === 6 ? sect('range', 'Range lab: the merger', 'Practise the integration decisions of a merger in a simulator.', `<p>Plan the integration after a merger under a regulator limit, a compliance limit and a cost ceiling, run it against a seeded launch day and then an old-system slowdown, and write the decision record that defends your trade-offs. The limits are fixed by people you do not control; how you plan around them, and what you would ask them to change, is the decision.</p>` + btn(`${BASE}range/the-merger/`, 'Open the lab', true)) : '')
      + sect('live', 'Lessons', `${ls.length} lessons in the course.${S.free[v.n] && S.free[v.n].length ? ' Free lessons open without payment.' : ''}`, `<ul class="ac-lessons">${ls.map(lessonRow).join('')}</ul>`)
      + sect('mapping', 'External mapping', 'Related published material, as references and optional pathways only.', table(['Reference or framework', 'How we use it'], v.mapping) + `<div class="ac-note"><p>${esc(v.caveat)}</p></div>`)
      + `<div class="ac-pager">${prev ? `<a href="${BASE}${prev.id}/">← Level ${prev.n}: ${esc(prev.short)}</a>` : '<span></span>'}${next ? `<a href="${BASE}${next.id}/">Level ${next.n}: ${esc(next.short)} →</a>` : '<span></span>'}</div>`,
  });
});

/* ---------- pathways ---------- */
const need = ([n, i]) => { const l = lessonOf(n, i); if (!l) throw new Error(`pathway names lesson ${i} of level ${n}, which does not exist`); return l; };
emit('paths/', {
  title: 'Pathways by goal', crumb: 'Pathways', cur: 'paths/',
  description: 'Six pathways through the Software Engineering Academy by goal: newcomer, exam preparation, documentation, decisions, AI agents and leadership.',
  body: hero('Pathways by goal', 'Pick the sequence that matches what you want to do. Each pathway names the levels and the lessons that serve it.', btn(firstOpen, 'Start with Level 1', true), 'Pathways')
    + PATHS.map((p) => sect(p.id, p.title, `${p.who} ${p.note}`, `<p class="ac-fine">Levels: ${p.levels.map((n) => `<a href="${BASE}level-${n}/">Level ${n}</a>`).join(', ')}</p><ul class="ac-lessons">${p.lessons.map((x) => { const l = need(x); return `<li><span class="ac-ln">L${x[0]}</span>${l.url ? `<a href="${l.url}">${esc(l.title)}</a>` : esc(l.title)}${l.free ? pill('free', 'Free') : ''}</li>`; }).join('')}</ul>`)).join(''),
});

/* ---------- lesson map ---------- */
const mapRows = [];
for (const v of LEVELS) for (const l of byLevel[v.n]) mapRows.push([{ n: `${v.n}.${l.n}` }, { html: (l.url ? `<a href="${l.url}">${esc(l.title)}</a>` : esc(l.title)) + (l.free ? ' ' + pill('free', 'Free') : '') + (l.planned ? ' ' + '' : '') }, l.module, { html: `<a href="${BASE}${v.id}/">${v.n}</a>` }, l.chapters || '–']);
emit('lessons/', {
  title: 'Lesson map', crumb: 'Lesson map', cur: 'lessons/',
  description: `All ${S.lessons + S.plannedLessons} lessons placed in the six academy levels, with the iSAQB Foundation chapters that Level 1 lessons relate to.`,
  body: hero('Lesson map', `All ${S.lessons + S.plannedLessons} lessons, placed in a level. For Level 1, the last column shows which iSAQB Foundation curriculum chapters the lesson relates to.`, btn(firstOpen, 'Start with Level 1', true), 'Lesson map')
    + sect('map', 'Every lesson', 'Chapter tags are our own mapping to the curriculum.', table(['#', 'Lesson', 'Module', 'Level', 'Curriculum chapters'], mapRows)),
});

/* ---------- curriculum mapping ---------- */
const chRows = Object.keys(curric.chapters).map((c) => {
  const goals = curric.goals.filter((g) => String(g.ch) === c);
  const ls = [...new Set(goals.flatMap((g) => g.lessons))].sort((a, b) => a - b);
  const r1 = goals.filter((g) => g.r === 'R1').length, r2 = goals.filter((g) => g.r === 'R2').length, r3 = goals.filter((g) => g.r === 'R3').length;
  return [`${c}. ${curric.chapters[c]}`, `${CHAPTERS[c].minutes} min`, `${goals.length} (R1 ${r1}, R2 ${r2}, R3 ${r3})`, { html: ls.map((n) => `<a href="${byLevel[1][n - 1].url}" title="${esc(byLevel[1][n - 1].title)}">${n}</a>`).join(', ') }, { html: pill(CHAPTERS[c].rating, RATING[CHAPTERS[c].rating]) }, CHAPTERS[c].note];
});
emit('cpsa/', {
  title: 'iSAQB Foundation curriculum mapping', crumb: 'Curriculum mapping', cur: 'cpsa/',
  description: 'How the Level 1 lessons relate to the chapters and learning goals of the iSAQB CPSA-F Foundation curriculum, including what the 2027.1 release candidate changes.',
  body: hero('iSAQB Foundation curriculum mapping', 'Level 1 follows the public topics of the iSAQB Certified Professional for Software Architecture, Foundation Level curriculum. This page shows which lessons relate to which chapters, and how closely each one matches.', btn(firstOpen, 'Start with Level 1', true), 'Mapping')
    + `<div class="ac-note"><p><strong>Independent preparation for the external exam.</strong> This is Intellica’s own reading of the public curriculum, prepared independently of iSAQB. The exam is booked separately and its result is decided by the certification body. Confirm the current curriculum, format and rules with a certification body.</p></div>`
    + sect('facts', 'What iSAQB publishes', `Checked ${REVIEWED}.`, `<dl class="ac-facts"><div><dt>Active curriculum</dt><dd>${esc(curric.curriculum.version)}, ${curric.goals.length} learning goals in six chapters. Goals carry R1 (applied and examined), R2 (understood; may be examined) and R3 (context; not examined).</dd></div><div><dt>Exam format (iSAQB FAQ)</dt><dd>Roughly 40 multiple-choice questions, about 75 minutes, 60 percent of the maximum points to pass. Training is not required. Rules can change.</dd></div><div><dt>Next curriculum</dt><dd>${esc(RC.label)} is a release candidate. It is not final.</dd></div></dl>`)
    + sect('crosswalk', 'Working crosswalk', 'The six chapters of the active curriculum against the Level 1 lessons. Ratings are our own reading of the curriculum.', table(['Chapter', 'Recommended time', 'Learning goals', 'Lessons', 'Our rating', 'Notes'], chRows))
    + sect('mocks', 'Practice exams', null, `<p>${S.mocks} mock papers of 40 questions are built from an original bank of ${S.bank} questions, weighted by chapter as the curriculum is. Scoring is Intellica’s own practice scoring. The questions are not real exam questions. The readiness guide (80 percent on three different papers, no chapter below 70 percent) is Intellica guidance, not a guarantee. See <a href="${BASE}level-1/">Level 1</a>.</p>`)
    + sect('rc', 'The 2027.1 release candidate', `Read ${REVIEWED}. It is a preview and may change before it is final.`, `<p>The candidate recommends ${num(RC.total)} minutes and lists these chapters:</p>${table(['Chapter', 'Recommended time'], RC.chapters.map(([t, m], i) => [`${i + 1}. ${t}`, `${m} min`]))}<p>Its AI chapter has three learning goals: ${RC.ai.map(esc).join('; ')}.</p><p>Lesson 13 of Level 1 already teaches verification, provenance and risk for AI-assisted work. It is Intellica extension content and is not tagged as exam content. When the final curriculum is published we will compare it with the active one and update the lessons, bank and papers.</p>`)
    + sect('others', 'What is outside this mapping', null, `<ul class="ac-list"><li>The iSAQB Advanced level has its own modules, experience rules and a project-and-defence examination, all run through iSAQB.</li><li>Levels 2 to 6 are Intellica’s own programmes.</li></ul>`),
});

/* ---------- standards ---------- */
emit('standards/', {
  title: 'Standards and sources', crumb: 'Standards and sources', cur: 'standards/',
  description: 'The dated source register behind the Software Engineering Academy, with what was verified and what must be rechecked.',
  body: hero('Standards and sources', 'Every claim in the academy traces to a source with a version and a review date. This is the register, including what is verified and what still needs rechecking.', '', 'Sources')
    + sect('register', 'Source register', `Review date ${REVIEWED}. Verified means read on a date shown. Carried means kept from the research blueprint and rechecked before release.`,
      table(['Source', 'Role', 'Version and status', 'Notes'], SOURCES.map((s) => [{ html: (s.url ? `<a href="${esc(s.url)}" rel="noopener">${esc(s.name)}</a>` : esc(s.name)) + `<br><span class="ac-fine">${esc(s.owner)}</span>` }, s.role, { html: `${pill(s.status === 'verified' ? 'taught' : 'verify', s.status === 'verified' ? 'Verified' : 'Carried')}<br>${esc(s.pin)}` }, s.note])))
    + sect('rules', 'How we use sources', null, `<ul class="ac-list"><li>Teach the concept in our own words. Cite identifiers and titles, not protected text.</li><li>Pin the version and the review date wherever a figure or a date appears.</li><li>Where sources disagree, say so and follow the primary source.</li><li>Paid standards are used for ideas only. We link to the authoritative page and do not reproduce the standard.</li><li>The arc42 template is used under its licence with attribution and a link to the licence.</li></ul>`),
});

/* ---------- certification ---------- */
emit('certification/', {
  title: 'Certification and independence policy', crumb: 'Certification policy', cur: 'certification/',
  description: 'How the academy relates to external certifications, what the Intellica credential scheme will be, and the claims the academy will not make.',
  body: hero('Certification and independence policy', 'This page sets out how Intellica describes its programmes, certificates and any third-party accreditation, so the words mean the same thing everywhere on the site.', '', 'Policy')
    + sect('policy', 'Our independence policy', null, `<ul class="ac-list">${POLICY.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`)
    + sect('credentials', 'The six academy credentials', 'Working titles.', table(['Level', 'Working credential title', 'Capstone evidence'], CREDENTIALS.map(([n, t]) => [`Level ${n}`, { html: `<a href="${BASE}${lv(n).id}/">${esc(t)}</a>` }, lv(n).capstone])))
    + sect('assessment', 'How a level will be earned', null, `<div class="ac-grid ac-grid-3">${ASSESSMENT.map(([h, t]) => `<div class="ac-card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>`)
    + sect('kinds', 'Reading the market precisely', 'Different things get called accreditation. We keep them apart.', table(['Kind', 'What it means', 'How we use it'], [
      ['Professional certification', 'A body certifies that an individual met its own exam, experience and renewal requirements.', 'Map public topics. Never claim equivalence or award another body’s credential.'],
      ['Accredited training provider', 'A body such as iSAQB accredits a provider and its course against its rules.', 'Intellica works independently of iSAQB.'],
      ['Accredited personnel certification', 'An independent accreditation body assesses a certification body against a standard such as ISO/IEC 17024.', 'A design reference for our own scheme as it develops.'],
      ['Framework or template', 'A structure such as arc42, or a quality model such as ISO/IEC 25010.', 'Source material and vocabulary. It is not a personal certification.'],
      ['Course alignment', 'A provider maps lessons to public topics.', 'We publish the mapping with the disclaimer above.'],
    ]))
    + sect('certificate', 'The course completion certificate', null, `<p>Each course issues a completion certificate when you meet its published rule: finish every lesson and lab step, pass its health checks and answer at least 70 percent of the check questions correctly. It is a record of your reported progress against the course rule. See the course pages for exactly what it attests.</p>`),
});

/* ---------- exam practice ---------- */
const EX = 'exam-practice/';
const exBtn = (rel, t, primary) => btn(`${BASE}${EX}${rel}`, t, primary);
const rotate = (arr, k) => arr.map((_, i) => arr[(i + k) % arr.length]);
emit(EX, {
  title: 'Exam practice', crumb: 'Exam practice', cur: EX,
  description: 'Practice for the exam formats architects meet: multiple-choice foundation papers, written design assignments with an oral defence, and gradient-scored enterprise scenarios.',
  body: hero('Exam practice', 'Three exam formats need three kinds of practice. Multiple-choice papers, a written design assignment with an oral defence, and scenario questions that reward the best of four plausible answers.', exBtn('assignments/', 'Practise an assignment', true) + exBtn('scenarios/', 'Take a scenario mock'), 'Exam practice')
    + `<div class="ac-note"><p><strong>Independent practice.</strong> Every task and question here is original Intellica work. None is taken from any exam, none is endorsed by an examination body, and no exam result is predicted. The format facts below were read from the bodies’ own pages on 2026-11-29; check the current rules before you book.</p></div>`
    + sect('formats', 'What the exams ask for', 'Format facts as published.', table(['Exam', 'Format', 'Best practice'], [
      ['iSAQB CPSA-F, Foundation', 'Multiple choice, about 40 questions, about 75 minutes, 60 percent to pass.', { html: `<a href="${firstOpen}">Level 1 mock papers</a> (206-question bank, five timed mocks)` }],
      ['iSAQB CPSA-A, Advanced', 'Not multiple choice. A written design assignment of about 40 working hours, returned within three months, then an oral defence of 30 to 60 minutes before two examiners. Credit points come from training with providers accredited by iSAQB.', { html: `<a href="${BASE}${EX}assignments/">Assignment practice</a> and <a href="${BASE}${EX}defence/">defence practice</a>` }],
      ['TOGAF Enterprise Architecture, Part 2', 'Eight scenario case studies in 90 minutes, gradient scored (best answer 5 points, then 3, 1, 0), 60 percent to pass.', { html: `<a href="${BASE}${EX}scenarios/">Scenario mock</a>, in the same scoring style` }],
      ['Open CA, The Open Group', 'No exam. Written evidence of architecture work, references and a peer review interview.', { html: `<a href="${BASE}${EX}#evidence">Evidence guide</a> below` }],
    ]))
    + sect('how', 'How to practise well', 'What the learning research says, in four rules.', `<ul class="ac-list"><li><strong>Retrieve before you look.</strong> Answer from memory first. Retrieval practice beat repeated study in most comparisons in a 2014 meta-analysis, and open-book quizzes produced more forgetting than closed-book ones in the studies reviewed (Karpicke, 2025).</li><li><strong>Space it out.</strong> Spaced practice beats massed practice. Equal gaps work about as well as growing gaps.</li><li><strong>Get feedback.</strong> Check every answer against the explanation, and write down why each wrong option was wrong.</li><li><strong>Calibrate your marking.</strong> Students tend to overrate the hardest work. In one study of 203 first-year programming students, over-reporting was concentrated in a fifth of the students and in the hardest tasks (Sharma and colleagues, 2026). Ask someone else to read your assignment before you trust your own score.</li></ul>`)
    + sect('evidence', 'Evidence for an experience-based certification', 'The Open CA route asks for written evidence of real work. Level 6 produces artefacts that you can adapt.', table(['Evidence an applicant usually shows', 'Where Level 6 helps'], [
      ['An architecture strategy and the reasoning behind it', { html: `<a href="/training/lead-architect/">Lessons 1 to 4</a>: strategy kernel, capability map, business case, roadmap` }],
      ['Stakeholder and executive engagement', 'Lessons 5, 7 and 8: stakeholder plan, decision memos, negotiation'],
      ['Governing a portfolio and its risks', 'Lessons 9 to 12 and 17 to 20: rationalisation, sourcing, risk portfolio, regulatory map, continuity'],
      ['Leading a practice and measuring it', 'Lessons 21 to 24: charter, reviews, measures, strategy defence'],
    ]) + '<p class="ac-fine">The labs produce your own artefacts about an organisation you lead or advise. Remove confidential detail before you share any of it. Certification with The Open Group is applied for through its own process, and its board decides.</p>')
    + sect('levels', 'Which level prepares for what', null, table(['Exam topic', 'Levels that help'], [
      ['Foundation topics: goals, quality scenarios, views, cross-cutting concepts, analysis', { html: `<a href="${BASE}level-1/">Level 1</a>` }],
      ['Assignment subtasks: quality scenarios, strategy, context, building blocks, decisions, evaluation', { html: `<a href="${BASE}level-2/">Level 2</a> (arc42 views) and <a href="${BASE}level-3/">Level 3</a> (quality scenarios, decisions, evaluation)` }],
      ['Agentic systems design', { html: `<a href="${BASE}level-4/">Level 4</a>` }],
      ['Governance, evolution, regulation', { html: `<a href="${BASE}level-5/">Level 5</a>` }],
      ['Leadership, strategy, portfolio, communication', { html: `<a href="${BASE}level-6/">Level 6</a>` }],
    ])),
});

emit(EX + 'assignments/', {
  title: 'Assignment practice', crumb: 'Assignment practice', cur: EX,
  description: 'Three original design assignments, one each for an information system, a web system and an embedded system, with six subtasks, a three-area rubric and notes on what a strong answer shows.',
  body: hero('Assignment practice', 'A written design assignment is the hardest format to practise, because nothing marks it for you. Each task below has a case, inputs with gaps on purpose, six subtasks and a rubric. Allow about six hours for a practice version.', exBtn('defence/', 'Then practise the defence', true), 'Exam practice')
    + sect('how', 'How to use a task', null, `<ol class="ac-list"><li>Pick one task and set a six-hour limit. Read the case once, then list the gaps in the inputs.</li><li>Write one section for each of the six subtasks, in order. Mark every assumption. Do not copy a documentation template; let the subtasks decide the structure.</li><li>Put it away for a day. Then mark yourself 0, 1 or 2 on each of the nine rubric rows, and write one sentence of evidence for each mark.</li><li>Ask a colleague to mark the same nine rows without seeing your scores. Where you differ by more than one point, rework that part.</li><li>Move on to the <a href="${BASE}${EX}defence/">defence questions</a> and answer aloud.</li></ol>`)
    + sect('subtasks', 'The six subtasks', 'The same six apply to every task.', table(['#', 'Subtask', 'What to do'], SUBTASKS.map(([t, d], i) => [{ n: i + 1 }, t, d])))
    + TASKS.map((t) => sect(t.id, `${t.title} (${t.kind})`, null, `<p>${esc(t.case)}</p><h3>Inputs</h3><ul class="ac-list">${t.inputs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><details class="ac-note"><summary>What a strong answer shows (open after you have written yours)</summary><ul class="ac-list">${t.strong.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>`)).join('')
    + sect('rubric', 'Rubric: three areas, nine rows', 'Mark 0, 1 or 2 for each row. 18 is the maximum. As a guide, aim for at least 12 with no row at 0 before you trust your own marking.', AREAS.map((a) => `<h3>${esc(a)}</h3>` + table(['Row', '0: missing', '1: partial', '2: strong'], RUBRIC[a])).join(''))
    ,
});

emit(EX + 'defence/', {
  title: 'Defence practice', crumb: 'Defence practice', cur: EX,
  description: 'Thirty oral defence practice questions in three areas, each with what a strong answer covers.',
  body: hero('Defence practice', 'In an oral defence two people challenge your design for 30 to 60 minutes. Thirty questions follow, in the three areas. Say each answer aloud for about 90 seconds before you open the notes.', exBtn('assignments/', 'Back to assignments'), 'Exam practice')
    + AREAS.map((a) => sect(a.toLowerCase(), `${a} questions`, null, `<ol class="ac-list ac-qs">${DEFENCE.filter((d) => d[0] === a).map(([, q, n]) => `<li><strong>${esc(q)}</strong><details><summary>What a strong answer covers</summary><p>${esc(n)}</p></details></li>`).join('')}</ol>`)).join('')
    + sect('record', 'Record yourself', null, '<p>Record one answer from each area on your phone and listen back. Count the seconds before you reach the point, the number of times you said “um”, and whether you named a trade-off. Do this again after a week.</p>'),
});

const mocks = [SCENARIOS.slice(0, SCENARIO_RULES.perMock), SCENARIOS.slice(SCENARIO_RULES.perMock)];
const mockData = mocks.map((m, mi) => m.map((sc, i) => { const order = rotate([0, 1, 2, 3], (i + mi) % 4); const opts = (i + mi) % 2 ? order.reverse() : order; return { id: sc.id, topic: sc.topic, stem: sc.stem, options: opts.map((k) => ({ t: sc.options[k][0], p: SCENARIO_RULES.points[k], why: sc.options[k][1] })) }; }));
emit(EX + 'scenarios/', {
  title: 'Scenario mock', crumb: 'Scenario mock', cur: EX,
  description: 'Two original mock papers of eight enterprise architecture scenarios each, scored 5, 3, 1 or 0 points per answer in 90 minutes, pass at 60 percent.',
  body: hero('Scenario mock', 'Each scenario has four plausible answers. The best earns 5 points, the next 3, then 1, and the weakest 0. Take a paper of eight scenarios in 90 minutes. The pass guide is 60 percent, or 24 of 40 points.', '', 'Exam practice')
    + `<div class="ac-note"><p>This mock follows a published scoring style. It uses original scenarios about general enterprise architecture practice and is not the content of any exam. Your score is for practice only. Nothing is sent anywhere.</p></div>`
    + `<section class="ac-sec" id="mock" aria-labelledby="mock-h"><h2 id="mock-h">Choose a paper</h2><p class="actions"><button class="btn btn-primary" type="button" data-start="0">Paper 1</button> <button class="btn btn-ghost" type="button" data-start="1">Paper 2</button></p><p class="ac-fine" data-timer role="timer" aria-live="off"></p><div data-paper></div><div data-result aria-live="polite"></div></section>`
    + `<script type="module" src="${BASE}${EX}scenarios.js"></script>`,
});

{ // the scenario data is a generated JS module, because the site's content security policy forbids inline data
  const rel = path.join('exam-practice', 'scenarios-data.js');
  const js = `// Generated by tools/build-arch-academy.mjs from tools/arch-academy/exam-practice.mjs. Edit the data, not this file.\nexport default ${JSON.stringify({ minutes: SCENARIO_RULES.minutes, pass: SCENARIO_RULES.pass, mocks: mockData })};\n`;
  const file = path.join(OUT, rel);
  if (CHECK) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== js) stale.push(BASE + rel); }
  else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, js); }
}

/* The build roadmap and gap register are internal working papers (docs/ and tools/arch-academy/meta.mjs), not a public page. */
if (!CHECK) fs.rmSync(path.join(OUT, 'roadmap'), { recursive: true, force: true });

if (CHECK) {
  if (stale.length) { console.error(`architecture academy: ${stale.length} stale or missing page(s). Run: node tools/build-arch-academy.mjs\n  ${stale.join('\n  ')}`); process.exit(1); }
  console.log(`architecture academy: ${written.length} pages are current`);
} else {
  console.log(`architecture academy: ${written.length} pages written to ${path.relative(ROOT, OUT)}`);
}
