#!/usr/bin/env node
// Generates the catalogue course pages /training/<id>/index.html from site/training/catalog.json,
// and the certificate page /training/certificate/. Real HTML, no JavaScript needed. Safe to run repeatedly.
import fs from 'node:fs';
import path from 'node:path';
import { page, esc, SITE } from './training-shell.mjs';
import { allLevels, coursePage, lessonCount } from './catalog-html.mjs';
import { LEVELS as ACADEMY_LEVELS } from './arch-academy/levels.mjs';

const catalog = JSON.parse(fs.readFileSync(path.join(SITE, 'training', 'catalog.json'), 'utf8'));
const training = JSON.parse(fs.readFileSync(path.join(SITE, 'training', 'training.json'), 'utf8'));
const arc = training.workshops[0];
const levels = allLevels(catalog, arc);
const write = (rel, html) => {
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  for (const bad of [/\bundefined\b/, /\bNaN\b/, /\[object /, /(^|\s)null(\s|$)/]) if (bad.test(visible)) throw new Error(`${rel} would publish a template failure (${bad}). Fix the data or the template.`);
  const f = path.join(SITE, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
const CSS = ['/training/catalog.css'];

for (const c of catalog.ladder.levels) {
  write(`training/${c.id}/index.html`, page({
    title: `${c.title} | Level ${c.n} of ${levels.length} | Intellica Training`, description: c.lead, canonicalPath: c.path, ld: null, css: CSS,
    body: coursePage(c, { catalog, levels, kindLabel: `Software architecture · Level ${c.n} of ${levels.length}` }),
  }));
}
for (const c of catalog.series.courses) {
  write(`training/${c.id}/index.html`, page({
    title: `${c.title} | Intellica Training`, description: c.lead, canonicalPath: c.path, ld: null, css: CSS,
    body: coursePage(c, { catalog, levels: null, kindLabel: c.academy === 'cybersecurity' ? `Cyber Security Academy · ${c.supersededBy ? 'Complete course' : 'Level ' + c.level}` : c.id === 'ai-governance-foundations' ? 'AI Governance Academy · Level 1' : 'The agentic era' }),
  }));
}

// the certificate page: verifies a credential and offers the share actions (training/certificate/certificate.js fills it in)
const titles = Object.fromEntries([[arc.id, arc.title], ...[...catalog.ladder.levels, ...catalog.series.courses].map((c) => [c.id, c.title])]);
write('training/certificate/courses.json', JSON.stringify(titles));
write('training/certificate/index.html', page({
  title: 'Verify a certificate | Intellica Training', description: 'Confirm an Intellica Training certificate by its credential ID.', canonicalPath: '/training/certificate/', ld: null, css: CSS,
  body: `
    <nav class="subnav" aria-label="Certificate"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span>Certificate</p></nav>
    <section class="cert-page" data-cert aria-labelledby="cert-t">
      <h1 id="cert-t" class="sr-only">Certificate</h1>
      <div data-cert-body><p class="muted" data-cert-msg role="status">Checking this credential…</p></div>
      <noscript><p class="lead">This page needs JavaScript to look up the credential.</p></noscript>
    </section>`,
}).replace('</head>', '  <meta name="robots" content="noindex">\n</head>').replace('<script type="module" src="/training/training.js"></script>', '<script type="module" src="/training/training.js"></script>\n  <script type="module" src="/training/certificate/certificate.js"></script>'));

// "My pathway": progress across an academy's levels or courses, and a printable transcript. One page per academy; data comes from the
// live catalogue and each academy's own capstone text. Page logic: training/my-pathway/pathway.js (rules in pathway-core.js, tests in
// tools/test-pathway.mjs). A level with no course (`id: null`) cannot be counted until its course exists.
const archCapstone = Object.fromEntries(ACADEMY_LEVELS.map((l) => [l.n, l.capstone]));
const cyberLevels = (await import('./cyber-academy/levels.mjs')).LEVELS;
const aibiz = catalog.academies.find((a) => a.id === 'aibusiness');
const aigovLevels = (await import('./aigov-academy/levels.mjs')).LEVELS;
const PATHWAYS = [
  { slug: '', academy: { id: 'architecture', name: 'Software Architecture Academy', home: '/training/architecture-academy/', credential: 'Architecture' },
    levels: levels.map((l) => ({ n: l.n, id: l.id, title: l.title, short: l.short, path: l.path, capstone: archCapstone[l.n] || '' })) },
  { slug: 'cyber-security/', academy: { id: 'cybersecurity', name: 'Cyber Security Academy', home: '/training/cybersecurity/academy/', credential: 'Cyber Security' },
    levels: cyberLevels.map((l) => ({ n: l.n, id: ((cc) => (cc ? cc.id : null))(catalog.series.courses.find((x) => x.academy === 'cybersecurity' && x.level === l.n)), title: l.title, short: l.short, path: `/training/cybersecurity/academy/${l.id}/`, capstone: l.capstone || '' })) },
  { slug: 'ai-governance/', academy: { id: 'aigovernance', name: 'AI Governance Academy', home: '/training/ai-governance-academy/', credential: 'AI Governance' },
    levels: aigovLevels.map((l) => ({ n: l.n, id: l.course, title: l.title, short: l.short, path: `/training/ai-governance-academy/${l.id}/`, capstone: l.capstone || '' })) },
  { slug: 'ai-for-business/', academy: { id: 'aibusiness', name: 'AI for Business Academy', home: '/training/ai-business-academy/', credential: 'AI for Business' },
    levels: aibiz.courses.map((id, i) => { const c = catalog.series.courses.find((x) => x.id === id); return { n: i + 1, id, title: c.title, short: c.short, path: c.path, capstone: c.lab ? `${c.lab.title}. ${c.lab.text}` : '' }; }) },
];
const courseToPathway = {};
for (const pw of PATHWAYS) {
  const base = `/training/my-pathway/${pw.slug}`;
  for (const l of pw.levels) if (l.id) courseToPathway[l.id] = base;
  write(`training/my-pathway/${pw.slug}levels.json`, JSON.stringify({ academy: pw.academy, levels: pw.levels }));
  write(`training/my-pathway/${pw.slug}index.html`, page({
    title: `My pathway | ${pw.academy.name} | Intellica Training`, description: `Your progress through the ${pw.levels.length} ${pw.academy.id === 'aibusiness' ? 'courses' : 'levels'} of the ${pw.academy.name}, with a printable transcript.`, canonicalPath: base, ld: null, css: CSS,
    body: `
    <nav class="subnav" aria-label="Pathway"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${pw.academy.home}">${esc(pw.academy.name)}</a><span aria-hidden="true"> / </span>My pathway</p></nav>
    <section class="pw-page" aria-labelledby="pw-t">
      <h1 id="pw-t" class="t-title-sm">My pathway: ${esc(pw.academy.name)}</h1>
      <div data-pathway data-levels="${base}levels.json"><p class="muted" role="status">Loading your pathway…</p></div>
      <noscript><p class="lead">This page needs JavaScript to show your certificates.</p></noscript>
    </section>`,
  }).replace('</head>', '  <meta name="robots" content="noindex">\n</head>').replace('<script type="module" src="/training/training.js"></script>', '<script type="module" src="/training/training.js"></script>\n  <script type="module" src="/training/my-pathway/pathway.js"></script>'));
}
write('training/my-pathway/courses.json', JSON.stringify(courseToPathway));

// Hall of Achievement: opt-in public list of verified certificates (worker/cert-api.js `hall`, site/training/hall/hall.js)
write('training/hall/index.html', page({
  title: 'Hall of Achievement | Intellica Training', description: 'Learners who chose to list a verified Intellica Training certificate, with a link to check each one.', canonicalPath: '/training/hall/', ld: null, css: CSS,
  body: `
    <nav class="subnav" aria-label="Hall"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span>Hall of Achievement</p></nav>
    <section class="pw-page" aria-labelledby="hall-t">
      <h1 id="hall-t" class="t-title-sm">Hall of Achievement</h1>
      <p class="lead">Learners who chose to list a certificate. Each entry links to its public verification page, so you can check it yourself.</p>
      <p class="small muted">Listing is optional and can be removed at any time. People are ranked by how many different courses they have completed. A certificate marked “Assessed” was checked by a named Intellica assessor; the rest are self-reported from the learner’s own browser and not accredited. A name is not proof of identity. Every certificate also has its own public verification page for anyone who holds its ID; that is separate from this list.</p>
      <div data-hall><p class="muted" role="status">Loading the hall…</p></div>
      <noscript><p class="lead">This page needs JavaScript to load the list.</p></noscript>
    </section>`,
}).replace('</head>', '  <meta name="robots" content="noindex">\n</head>').replace('<script type="module" src="/training/training.js"></script>', '<script type="module" src="/training/training.js"></script>\n  <script type="module" src="/training/hall/hall.js"></script>'));

// "Find your path": a two-question guide that recommends the shortest useful route and names the courses to leave out for now.
// Rules in site/training/start/start-core.js (tests: tools/test-start.mjs); the course facts below come from the catalogue, so nothing is typed twice.
const startOpen = (c) => Boolean(c.live || (c.course && c.course.enabled));
const startCourses = [
  ...levels.map((l) => ({ id: l.id, academy: 'architecture', n: l.n, title: l.title, path: l.path, open: startOpen(l), lessons: l.modules ? lessonCount(l) : 0,
    needs: l.needs || '', outcomes: (l.outcomes || arc.able || []).slice(0, 2).map((o) => ({ title: o.title, text: o.text })) })),
  ...catalog.series.courses.filter((c) => !c.supersededBy).map((c) => ({ id: c.id, academy: c.academy === 'cybersecurity' ? 'cybersecurity' : c.id === 'ai-governance-foundations' ? 'aigovernance' : 'aibusiness', n: c.academy === 'cybersecurity' ? c.level : c.id === 'ai-governance-foundations' ? 1 : aibiz.courses.indexOf(c.id) + 1,
    title: c.title, path: c.path, open: startOpen(c), lessons: c.modules ? lessonCount(c) : 0, needs: c.needs || '', outcomes: (c.outcomes || []).slice(0, 2).map((o) => ({ title: o.title, text: o.text })) })),
];
write('training/start/start.json', JSON.stringify({ courses: startCourses }));
write('training/start/index.html', page({
  title: 'Find your path | Intellica Training', description: 'Two questions, one recommended route, and the courses to leave out for now. Your time is worth more than the course fee.', canonicalPath: '/training/start/', ld: null, css: CSS,
  body: `
    <nav class="subnav" aria-label="Find your path"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span>Find your path</p></nav>
    <section class="pw-page st-page" aria-labelledby="st-t">
      <h1 id="st-t" class="t-title-sm">Find your path</h1>
      <p class="lead">Your time is worth more than the course fee, so this page gives you the shortest useful route and names the courses to leave out for now. Two questions, nothing is stored.</p>
      <div data-start><p class="muted" role="status">Loading the guide…</p></div>
      <noscript><p class="lead">This page needs JavaScript to build your route. Every course page lists what it expects you to know, so you can also read the academies in order.</p></noscript>
    </section>`,
}).replace('<script type="module" src="/training/training.js"></script>', '<script type="module" src="/training/training.js"></script>\n  <script type="module" src="/training/start/start.js"></script>'));

console.log(`built catalogue: ${catalog.ladder.levels.length + catalog.series.courses.length} course pages, academy page, certificate page, ${PATHWAYS.length} pathway pages`);
