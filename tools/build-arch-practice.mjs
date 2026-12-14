#!/usr/bin/env node
// Builds the do-it-now practice pages: /training/architecture-academy/practice/ (hub) and .../practice/1-N/ (one page per task).
// Tasks: site/training/architecture-academy/practice/tasks-l1.mjs. Engine: practice/engine.mjs. Page script: practice/practice.js.
// build-arch-academy.mjs imports this file, so `npm run training` writes the pages. Usage: node tools/build-arch-practice.mjs [--check]
import fs from 'node:fs';
import path from 'node:path';
import { page, esc } from './training-shell.mjs';
import { TASKS_L1 } from '../site/training/architecture-academy/practice/tasks-l1.mjs';
import { TASKS_L2 } from '../site/training/architecture-academy/practice/tasks-l2.mjs';
import { TASKS_L3 } from '../site/training/architecture-academy/practice/tasks-l3.mjs';

const CHECK = process.argv.includes('--check');
const BASE = '/training/architecture-academy/', P = BASE + 'practice/';
export const TASKS = { 1: TASKS_L1, 2: TASKS_L2, 3: TASKS_L3 };
const LEVEL_TITLE = { 1: 'Software Architecture Foundations', 2: 'Mastering arc42', 3: 'Quality, Decisions and Evaluation' };
const ALL = [...TASKS_L1, ...TASKS_L2, ...TASKS_L3];
const sect = (id, h, inner) => `<section class="ac-sec" id="${id}" aria-labelledby="${id}-h"><h2 id="${id}-h">${esc(h)}</h2>${inner}</section>`;

export function practiceSection(n) {
  const ts = TASKS[n];
  if (!ts) return '';
  return sect('practice', 'Do it now: one short task per lesson', `<p class="ac-intro">${ts.length} tasks, 3 to 5 minutes each, in the ClinicBook case. Each is checked in your browser the moment you press Check, with a second round that changes the conditions. Each lesson also has its 25-minute lab; these tasks come first.</p><ul class="ac-lessons">${ts.map((t) => `<li><span class="ac-ln">L${t.lesson}</span><a href="${P}${t.id}/">${esc(t.title)}</a></li>`).join('')}</ul><p class="ac-fine">The tasks are not part of the exam syllabus and are not Range labs. Nothing leaves your browser unless you download your receipt.</p>`);
}

function taskBody(t, i, all) {
  const same = all.filter((x) => x.level === t.level), j = same.indexOf(t), prev = same[j - 1], next = same[j + 1];
  return `
    <nav class="subnav" aria-label="Task"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${BASE}">Software Architecture Academy</a><span aria-hidden="true"> / </span><a href="${P}">Do it now</a><span aria-hidden="true"> / </span>Lesson ${t.lesson}</p></nav>
    <div class="pr-wrap">
    <section class="t-hero t-hero-single" aria-labelledby="pr-title"><div class="t-hero-copy">
      <p class="cat-tag"><span>Do it now · Level ${t.level} · Lesson ${t.lesson}</span></p>
      <h1 id="pr-title" class="t-title-sm">${esc(t.title)}</h1>
      <p class="lead">Case: ClinicBook, a booking system for small clinics. Two rounds: the task, then the same skill when something changes. About 5 minutes.</p>
    </div></section>
    <noscript><p class="pr-bad">This task runs in your browser and needs JavaScript.</p></noscript>
    <div id="pr-root" data-task="${t.id}" aria-live="polite"></div>
    <p class="pr-nav">${prev ? `<a href="${P}${prev.id}/">Previous task</a>` : ''}${next ? ` <a href="${P}${next.id}/">Next task</a>` : ` <a href="${BASE}level-1/">Back to Level ${t.level}</a>`}</p>
    </div>
    <script type="module" src="${P}practice.js"></script>
`;
}
function hubBody() {
  return `
    <nav class="subnav" aria-label="Do it now"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${BASE}">Software Architecture Academy</a><span aria-hidden="true"> / </span>Do it now</p></nav>
    <div class="pr-wrap">
    <section class="t-hero t-hero-single" aria-labelledby="pr-title"><div class="t-hero-copy">
      <p class="cat-tag"><span>Do it now</span></p>
      <h1 id="pr-title" class="t-title-sm">Do it, then read about it.</h1>
      <p class="lead">Short tasks that check your work the moment you press a button. Each has two rounds: the task, then the same skill under changed conditions. Free, no sign-up, in your browser.</p>
    </div></section>
    ${[1, 2, 3].map((n) => sect('level-' + n, `Level ${n}: ${LEVEL_TITLE[n]}`, `<ul class="ac-lessons">${TASKS[n].map((t) => `<li><span class="ac-ln">L${t.lesson}</span><a href="${P}${t.id}/">${esc(t.title)}</a></li>`).join('')}</ul>`)).join('')}
    ${sect('how', 'How a task works', `<ol class="ac-lessons"><li><strong>Try first.</strong> Answer before you look at any help.</li><li><strong>Check.</strong> Each item is marked right or wrong with a reason.</li><li><strong>Help comes in steps.</strong> Hints after your first miss, the worked answer after two misses.</li><li><strong>Round 2.</strong> Same skill, changed conditions.</li><li><strong>Say it in your words.</strong> Two sentences, then download your receipt.</li></ol>`)}
    ${sect('limits', 'What this proves, and what it does not', `<p class="ac-intro">A receipt shows the tasks were done with your seed and that the answers re-check. It does not prove who did them, and it is not an exam result. Levels 4 to 6 get their own tasks in later releases.</p>`)}
    </div>
`;
}
const css = ['/training/catalog.css', `${BASE}academy.css`, `${P}practice.css`];
const mk = (title, description, rel, body) => ({ rel, html: page({ title, description, canonicalPath: P + rel, body, css }).replace('<!-- Generated by tools/build-training.mjs from site/training/training.json. Edit the data, not this file. -->', '<!-- Generated by tools/build-arch-practice.mjs. Edit the data, not this file. -->') });
const outs = [mk('Do it now | Intellica Training', 'Short auto-checked tasks that follow each lesson of the Software Architecture Academy. Free, in your browser.', '', hubBody()),
  ...ALL.map((t, i, a) => mk(`${t.title}: Do it now | Intellica Training`, `A 5-minute auto-checked task for lesson ${t.lesson} of Level ${t.level}, ${LEVEL_TITLE[t.level]}, set in the ClinicBook case.`, t.id + '/', taskBody(t, i, a)))];
let stale = 0, written = 0;
if (process.argv[1] && process.argv[1].endsWith('build-arch-practice.mjs')) {
  for (const o of outs) {
    const file = path.join(process.cwd(), 'site/training/architecture-academy/practice', o.rel, 'index.html');
    if (CHECK) { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== o.html) stale++; } else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, o.html); written++; }
  }
  if (CHECK) { if (stale) { console.error(`architecture practice: ${stale} page(s) stale. Run: node tools/build-arch-practice.mjs`); process.exit(1); } console.log('architecture practice: pages are current'); }
  else console.log(`architecture practice: ${written} pages written`);
} else if (!CHECK) {
  for (const o of outs) { const file = path.join(process.cwd(), 'site/training/architecture-academy/practice', o.rel, 'index.html'); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, o.html); }
}
