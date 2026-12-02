#!/usr/bin/env node
// Builds the AI Governance Academy pages under /training/ai-governance-academy/.
// Same layout as the Software Architecture Academy (tools/build-arch-academy.mjs). Data: tools/aigov-academy/*.mjs.
// Level 1's lessons, free lessons and price come from the live catalogue, so the academy cannot disagree with the course.
// Usage: node tools/build-aigov-academy.mjs [--check]   (--check writes nothing and fails if any page on disk is stale)
import fs from 'node:fs';
import path from 'node:path';
import { page, esc } from './training-shell.mjs';
import { LEVELS, REVIEWED, lessonList } from './aigov-academy/levels.mjs';
import { THESIS, ASSESSMENT, POLICY, KINDS, CREDENTIALS, PATHS, SECTORS, CROSSWALK } from './aigov-academy/meta.mjs';
import { SOURCES } from './aigov-academy/sources.mjs';

const CHECK = process.argv.includes('--check');
const stale = [];
const ROOT = process.cwd();
const OUT = path.join(ROOT, 'site/training/ai-governance-academy');
const BASE = '/training/ai-governance-academy/';
const slug = (s) => s.toLowerCase().replace(/[§·]/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'site/training/catalog.json'), 'utf8'));
const courseOf = (lv) => (lv.course ? catalog.series.courses.find((c) => c.id === lv.course && c.course && c.course.enabled) : null);
const freeOf = (lv) => { const c = courseOf(lv); return c ? c.course.free.map((n) => lessonList(lv.n)[n - 1]) : []; };
const priceOf = (lv) => { const c = courseOf(lv); return c && c.course.price ? c.course.price.label : ''; };
const total = LEVELS.reduce((a, l) => a + lessonList(l.n).length, 0);
const num = (n) => Number(n).toLocaleString('en-US');
const lessonRef = ([n, i]) => { const t = lessonList(n)[i - 1]; if (!t) throw new Error(`reference to lesson ${i} of level ${n}, which does not exist`); return { n, i, title: t }; };
const lessonUrl = (n, title) => { const c = courseOf(LEVELS[n - 1]); return c ? `${c.path}course/${slug(title)}/` : null; };

/* ---------- helpers ---------- */
const sect = (id, h, intro, html) => `<section class="ac-sec" id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${esc(h)}</h2>${intro ? `<p class="ac-intro">${esc(intro)}</p>` : ''}${html}</section>`;
const cell = (c, i) => (i === 0 && c && c.n !== undefined ? `<td class="ac-n">${esc(c.n)}</td>` : `<td>${c && c.html !== undefined ? c.html : esc(c)}</td>`);
const table = (heads, rows) => `<div class="ac-scroll"><table class="ac-table"><thead><tr>${heads.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table></div>`;
const pill = (cls, text) => `<span class="ac-pill ac-${cls}">${esc(text)}</span>`;
const refLink = (r) => { const u = lessonUrl(r.n, r.title); return `<li><span class="ac-ln">L${r.n}.${r.i}</span>${u ? `<a href="${u}">${esc(r.title)}</a>` : `<a href="${BASE}level-${r.n}/#live">${esc(r.title)}</a>`}</li>`; };
const lessonRow = (lv, title, k) => { const u = lessonUrl(lv.n, title); return `<li><span class="ac-ln">${k}</span>${u ? `<a href="${u}">${esc(title)}</a>` : `<span>${esc(title)}</span>`}${freeOf(lv).includes(title) ? pill('free', 'Free') : ''}</li>`; };

const NAV = [['', 'Overview'], ['paths/', 'Pathways'], ['lessons/', 'Lesson map'], ['sectors/', 'Sectors'], ['standards/', 'Standards and sources'], ['certification/', 'Certification policy']];
const nav = (cur) => `<nav aria-label="Academy sections"><ul class="ac-nav">${NAV.map(([p, t]) => `<li><a href="${BASE}${p}"${p === cur ? ' aria-current="page"' : ''}>${esc(t)}</a></li>`).join('')}<li><a href="${BASE}level-1/"${/^level-/.test(cur) ? ' aria-current="page"' : ''}>The six levels</a></li><li><a href="/training/start/">Find your path</a></li></ul></nav>`;
const crumb = (label) => `<nav class="subnav" aria-label="Academy"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span>${label === 'Academy' ? 'AI Governance Academy' : `<a href="${BASE}">AI Governance Academy</a><span aria-hidden="true"> / </span>${esc(label)}`}</p><a class="sn-code" href="/training/my-pathway/ai-governance/">My pathway</a><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
const hero = (h, lead, actions = '', tag = 'Academy') => `<section class="t-hero t-hero-single" aria-labelledby="ac-title"><div class="t-hero-copy"><p class="cat-tag"><span>${esc(tag)}</span></p><h1 id="ac-title" class="t-title-sm">${esc(h)}</h1><p class="lead">${esc(lead)}</p>${actions ? `<div class="hero-actions">${actions}</div>` : ''}</div></section>`;
const btn = (href, text, primary) => `<a class="btn ${primary ? 'btn-primary' : 'btn-ghost'}" href="${href}">${esc(text)}</a>`;
const INDEP = 'Intellica is independent of IAPP, ISACA, ISO, IEC, NIST, the OECD and every regulator named here. Mappings show how our lessons relate to published topics. They are not an affiliation, an approval or a prediction of any exam result.';
const foot = `<p class="ac-fine">Reviewed ${REVIEWED}. ${esc(INDEP)}</p>`;
const first = courseOf(LEVELS[0]) ? courseOf(LEVELS[0]).path : `${BASE}level-1/`;

const written = [];
function emit(rel, o) {
  const html = page({ title: `${o.title} | Intellica Training`, description: o.description, canonicalPath: BASE + rel, body: `\n${crumb(o.crumb)}\n${nav(o.cur ?? rel)}\n${o.body}\n${foot}\n`, css: ['/training/catalog.css', `${BASE}academy.css`] })
    .replace('<!-- Generated by tools/build-training.mjs from site/training/training.json. Edit the data, not this file. -->', '<!-- Generated by tools/build-aigov-academy.mjs from tools/aigov-academy/. Edit the data, not this file. -->');
  const file = path.join(OUT, rel, 'index.html');
  if (CHECK) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== html) stale.push(BASE + rel); }
  else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); }
  written.push(BASE + rel);
}

/* ---------- landing ---------- */
emit('', {
  title: 'AI Governance Academy', crumb: 'Academy', cur: '',
  description: 'A six-level programme for governing AI across a whole organisation: inventory, risk, rules, controls, assurance and board practice, with a lab and a working tool at every step.',
  body: hero('AI Governance Academy', 'AI is already in your processes. This programme teaches you to see it, own it and prove it is under control: a lab and a working tool after every lesson, and one governance pack for your whole organisation at the end of each level.', btn(first, 'Start with Level 1', true) + btn('/training/start/', 'Find your path') + btn('#levels', 'See the six levels'), 'Academy')
    + sect('today', 'The programme in numbers', 'Counted from the course files.', `<ul class="ac-stats"><li><b>${total}</b><span>lessons across the six levels</span></li><li><b>${total}</b><span>lab steps, one after every lesson</span></li><li><b>${num(CROSSWALK.reduce((a, c) => a + c.rows.length, 0))}</b><span>published topic areas mapped to lessons</span></li><li><b>${SECTORS.length}</b><span>sector overlays: ${SECTORS.map((s) => s.title.split(' and ')[0].toLowerCase()).join(', ')}</span></li></ul><div class="ac-note"><p><strong>What you keep.</strong> Every level leaves you with working registers, policies and checks you can use on Monday, not only a score. Each course comes with a completion certificate you can verify.</p></div>`)
    + sect('why', 'What the academy teaches', 'Governing AI is the same discipline organisations already apply to money, safety and data, applied to a new kind of tool that is already in use.', `<div class="ac-grid ac-grid-3">${THESIS.map(([h, t]) => `<div class="ac-card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>`)
    + sect('levels', 'The six levels', 'See, know the rules, assess, run a system, assure, lead. Each level ends in an artefact you can inspect.', `<div class="ac-grid ac-grid-3">${LEVELS.map((v) => `<div class="ac-card"><span class="ac-k">Level ${v.n} · ${esc(v.short)}</span><h3>${esc(v.title)}</h3><p>${esc(v.tagline)}</p><p class="ac-fine">${lessonList(v.n).length} lessons${priceOf(v) ? ' · ' + esc(priceOf(v)) : ''}</p><a class="ac-more" href="${BASE}${v.id}/">Level ${v.n} details</a></div>`).join('')}</div>`)
    + sect('sectors', 'Built for regulated sectors first', 'Each sector overlay adds its regulators, obligations, risk scenarios and a ready-made register to the same method.', `<div class="ac-grid ac-grid-2">${SECTORS.map((s) => `<div class="ac-card"><h3>${esc(s.title)}</h3><p>${esc(s.focus)}</p></div>`).join('')}</div><p><a href="${BASE}sectors/">See the sector overlays</a></p>`)
    + sect('paths', 'Choose a pathway', 'Six pathways by role, each a sequence of levels and lessons.', `<div class="ac-grid ac-grid-3">${PATHS.map((p) => `<div class="ac-card"><h3>${esc(p.title)}</h3><p>${esc(p.who)}</p><p class="ac-fine">Levels ${p.levels.join(', ')} · ${p.lessons.length} lessons</p></div>`).join('')}</div><p><a href="${BASE}paths/">See every pathway and its lessons</a></p>`)
    + sect('method', 'How learning is assessed', null, `<div class="ac-grid ac-grid-3">${ASSESSMENT.map(([h, t]) => `<div class="ac-card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>`)
    + sect('refs', 'What it is built on', 'Public frameworks, standards and regulator pages are used as references, and every source is dated.', `<p>The curriculum is mapped to the published topics of AI governance programmes and standards. See the <a href="${BASE}standards/">crosswalk and source register</a>. For the security of agent systems, see the <a href="/training/cybersecurity/academy/">Cyber Security Academy</a>; for system design, the <a href="/training/architecture-academy/">Software Architecture Academy</a>.</p>`),
});

/* ---------- levels ---------- */
LEVELS.forEach((v, i) => {
  const prev = LEVELS[i - 1], next = LEVELS[i + 1];
  const c = courseOf(v);
  emit(`${v.id}/`, {
    title: `Level ${v.n}: ${v.title}`, crumb: `Level ${v.n}`, cur: v.id,
    description: `${v.tagline} Modules, evidence, lessons and external mapping for Level ${v.n} of the AI Governance Academy.`,
    body: hero(`Level ${v.n}: ${v.title}`, v.tagline, (c ? btn(c.path, 'Open the course', true) : '') + btn(`${BASE}paths/`, 'See pathways') + btn('/training/start/', 'Find your path'), `Level ${v.n} · ${v.short}`)
      + `${priceOf(v) ? `<p>${pill('free', priceOf(v))}</p>` : ''}<dl class="ac-facts"><div><dt>Who it is for</dt><dd>${esc(v.audience)}</dd></div><div><dt>Before you start</dt><dd>${esc(v.prereq)}</dd></div><div><dt>Capstone evidence</dt><dd>${esc(v.capstone)}</dd></div><div><dt>How it is assessed</dt><dd>${esc(v.assessment)}</dd></div></dl>`
      + sect('modules', 'Modules and evidence', 'Each module ends in an artefact that goes into your record.', table(['Module', 'What it covers', 'Evidence'], v.modules.map((m, k) => [m.title, m.note, v.evidence[k] || ''])))
      + sect('live', 'Lessons', `${lessonList(v.n).length} lessons in the course.${freeOf(v).length ? ' Free lessons open without payment.' : ''}`, `<ul class="ac-lessons">${v.modules.flatMap((m) => m.lessons).map((t, k) => lessonRow(v, t, k + 1)).join('')}</ul>`)
      + sect('mapping', 'External mapping', 'Related published material, as references only.', table(['Reference or framework', 'How we use it'], v.mapping) + `<div class="ac-note"><p>${esc(v.caveat)}</p></div>`)
      + `<div class="ac-pager">${prev ? `<a href="${BASE}${prev.id}/">← Level ${prev.n}: ${esc(prev.short)}</a>` : '<span></span>'}${next ? `<a href="${BASE}${next.id}/">Level ${next.n}: ${esc(next.short)} →</a>` : '<span></span>'}</div>`,
  });
});

/* ---------- pathways ---------- */
emit('paths/', {
  title: 'Pathways by role', crumb: 'Pathways', cur: 'paths/',
  description: 'Six pathways through the AI Governance Academy by role: owner or manager, compliance, audit, data and IT, public sector and board.',
  body: hero('Pathways by role', 'Pick the sequence that matches what you do. Each pathway names the levels and the lessons that serve it.', btn(first, 'Start with Level 1', true) + btn('/training/start/', 'Find your path'), 'Pathways')
    + PATHS.map((p) => sect(p.id, p.title, `${p.who} ${p.note}`, `<p class="ac-fine">Levels: ${p.levels.map((n) => `<a href="${BASE}level-${n}/">Level ${n}</a>`).join(', ')}</p><ul class="ac-lessons">${p.lessons.map((x) => refLink(lessonRef(x))).join('')}</ul>`)).join(''),
});

/* ---------- lesson map ---------- */
const mapRows = [];
for (const v of LEVELS) lessonList(v.n).forEach((t, k) => { const mod = v.modules.find((m) => m.lessons.includes(t)); const u = lessonUrl(v.n, t); mapRows.push([{ n: `${v.n}.${k + 1}` }, { html: (u ? `<a href="${u}">${esc(t)}</a>` : esc(t)) + (freeOf(v).includes(t) ? ' ' + pill('free', 'Free') : '') }, mod.title, { html: `<a href="${BASE}${v.id}/">${v.n}</a>` }]); });
emit('lessons/', {
  title: 'Lesson map', crumb: 'Lesson map', cur: 'lessons/',
  description: `All ${total} lessons placed in the six levels of the AI Governance Academy.`,
  body: hero('Lesson map', `All ${total} lessons, placed in a level and a module.`, btn(first, 'Start with Level 1', true), 'Lesson map')
    + sect('map', 'Every lesson', null, table(['#', 'Lesson', 'Module', 'Level'], mapRows)),
});

/* ---------- sectors ---------- */
emit('sectors/', {
  title: 'Sector overlays', crumb: 'Sectors', cur: 'sectors/',
  description: 'How the AI Governance Academy applies one method to finance, energy and utilities, health and the public sector, with regulators, risk scenarios and a register for each.',
  body: hero('Sector overlays', 'The method is the same in every industry. What changes is who regulates you, which decisions carry the most risk and which register you need. Each overlay adds those to the six levels.', btn(first, 'Start with Level 1', true), 'Sectors')
    + SECTORS.map((s) => sect(s.id, s.title, s.focus, `<dl class="ac-facts"><div><dt>Who regulates</dt><dd>${esc(s.regulators)}</dd></div><div><dt>Register and tool</dt><dd>${esc(s.tool)}</dd></div></dl><h3>Risk scenarios you will work through</h3><ul class="ac-list">${s.scenarios.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><div class="ac-note"><p>${esc(s.note)}</p></div><h3>Where it is taught</h3><ul class="ac-lessons">${s.lessons.map((x) => refLink(lessonRef(x))).join('')}</ul>`)).join('')
    + sect('other', 'Any other industry', 'Level 6 teaches you to build an overlay for your own sector: find the regulators, list the decisions that matter, write the scenarios and add the register.', ''),
});

/* ---------- standards and sources ---------- */
emit('standards/', {
  title: 'Standards and sources', crumb: 'Standards and sources', cur: 'standards/',
  description: 'The crosswalk from published AI governance topics to lessons, and the dated source register behind the AI Governance Academy.',
  body: hero('Standards and sources', 'Every claim in the academy traces to a source with a version and a review date. This page shows where each published topic is taught and what each source is.', '', 'Sources')
    + sect('crosswalk', 'Crosswalk to published topics', 'Our own reading of public outlines and standards, mapped to the lessons that teach each area.', CROSSWALK.map((c) => `<h3>${esc(c.source)}</h3>` + table(['Area', 'Taught in'], c.rows.map(([area, refs]) => [area, { html: refs.map((x) => { const r = lessonRef(x); const u = lessonUrl(r.n, r.title); return `<a href="${u || `${BASE}level-${r.n}/`}" title="${esc(r.title)}">${r.n}.${r.i}</a>`; }).join(', ') }]))).join(''))
    + sect('register', 'Source register', `Review date ${REVIEWED}. Verified means read on its own page on the date shown. Carried means seen in a search result or a summary and re-read at the source before any figure or date is taught.`,
      table(['Source', 'Role', 'Status', 'Notes'], SOURCES.map((s) => [{ html: (s.url ? `<a href="${esc(s.url)}" rel="noopener">${esc(s.name)}</a>` : esc(s.name)) + `<br><span class="ac-fine">${esc(s.owner)}</span>` }, s.role, { html: `${pill(s.status === 'verified' ? 'taught' : 'verify', s.status === 'verified' ? 'Verified' : 'Carried')}${s.date ? `<br><span class="ac-fine">${esc(s.date)}</span>` : ''}` }, s.note])))
    + sect('rules', 'How we use sources', null, `<ul class="ac-list"><li>Teach the concept in our own words. Cite identifiers and titles, not protected text.</li><li>Pin the version and the review date wherever a figure or a date appears.</li><li>Where sources disagree, say so and follow the primary source.</li><li>Paid standards are cited by title, clause and edition only.</li></ul>`),
});

/* ---------- certification ---------- */
emit('certification/', {
  title: 'Certification and independence policy', crumb: 'Certification policy', cur: 'certification/',
  description: 'How the AI Governance Academy relates to external certifications, what a completion certificate shows and the claims the academy does not make.',
  body: hero('Certification and independence policy', 'This page sets out how Intellica describes its programmes and certificates, so the words mean the same thing everywhere on the site.', '', 'Policy')
    + sect('policy', 'Our independence policy', null, `<ul class="ac-list">${POLICY.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`)
    + sect('credentials', 'The six levels and their titles', null, table(['Level', 'Title', 'Capstone evidence'], CREDENTIALS.map(([n, t]) => [`Level ${n}`, { html: `<a href="${BASE}${LEVELS[n - 1].id}/">${esc(t)}</a>` }, LEVELS[n - 1].capstone])))
    + sect('assessment', 'How a level is assessed', null, `<div class="ac-grid ac-grid-3">${ASSESSMENT.map(([h, t]) => `<div class="ac-card"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>`)
    + sect('kinds', 'Reading the market precisely', 'Different things get called accreditation. We keep them apart.', table(['Kind', 'What it means', 'How we use it'], KINDS))
    + sect('certificate', 'The course completion certificate', null, '<p>Each course issues a completion certificate when you meet its published rule: finish every lesson and lab step, pass the health checks and answer at least 70 percent of the recall questions correctly. It is a record of progress you report, checked against the course rules, with a public page that anyone holding its ID can use to verify it. An assessed certificate means a named person marked your work and you defended it live.</p>'),
});

if (CHECK) {
  if (stale.length) { console.error(`ai governance academy: ${stale.length} stale or missing page(s). Run: node tools/build-aigov-academy.mjs\n  ${stale.join('\n  ')}`); process.exit(1); }
  console.log(`ai governance academy: ${written.length} pages are current`);
} else {
  console.log(`ai governance academy: ${written.length} pages written to ${path.relative(ROOT, OUT)}`);
}
