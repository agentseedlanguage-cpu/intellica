// Fails when the Cybersecurity course says one thing and the build or code says another. Run by `npm run check`.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
const claims = read('training-private/cybersecurity-claims.json');
const src = read('training-private/cybersecurity-source.json');
const cat = read('site/training/catalog.json');
const ent = cat.series.courses.find((x) => x.id === 'cybersecurity');
const { LESSONS } = await import(path.join(root, 'training-private/frontier.mjs'));
const { fromCompact, applyQuizV2, QUIZ_V2 } = await import(path.join(root, 'tools/cyber-course.mjs'));
if (typeof applyQuizV2 !== 'function') { console.error('tools/cyber-course.mjs does not have the edition 2 check questions yet. Run: node tools/patch-cyber-cp49.mjs'); process.exit(1); }
const all = [...src.lessons, ...LESSONS.slice().sort((a, b) => a.n - b.n).map(fromCompact)];
applyQuizV2(all); // check the questions as learners will see them
const errs = [];
const eq = (a, b, m) => { try { assert.deepEqual(a, b); } catch { errs.push(`${m}: page says ${JSON.stringify(a)}, build computes ${JSON.stringify(b)}`); } };

const sum = (f) => all.reduce((n, l) => n + f(l), 0);
const k = claims.counts;
eq(k.lessons, all.length, 'lessons');
eq(k.modules, ent.modules.length, 'modules');
eq(k.modules && ent.modules.reduce((n, m) => n + m.lessons.length, 0), all.length, 'lessons placed in modules');
eq(k.slides, sum((l) => l.slides.length), 'slides');
eq(k.quizQuestions, sum((l) => l.quiz.length), 'quiz questions');
eq(k.labSteps, all.length, 'lab steps (one per lesson)');
eq(ent.lab.steps.length, all.length, 'catalogue lab steps');
all.forEach((l, i) => { if (!ent.lab.steps[i] || !ent.lab.steps[i].endsWith(l.lab.title)) errs.push(`lab step ${i + 1} does not match the lesson's lab "${l.lab.title}"`); });
eq(ent.lab.checks.length, k.healthChecks, 'health checks on the page');
const health = fs.readFileSync('tools/cyber-health.js', 'utf8');
eq((health.match(/out\.push\(/g) || []).length, k.healthChecks, 'health checks in code');
eq(ent.course.free, k.free, 'free lessons');
for (const m of ent.modules) if (!m.note) errs.push(`module "${m.title}" has no note`);

// Certificate rule agrees with the worker.
const w = fs.readFileSync('worker/cert-api.js', 'utf8');
const c = claims.certificate;
const m = w.match(/cybersecurity:\s*\{([^}]*)\}/);
const got = m ? Object.fromEntries([...m[1].matchAll(/(\w+):\s*(\d+)/g)].map((x) => [x[1], +x[2]])) : {};
eq({ lessons: c.lessons, sections: c.sections, checks: c.checks, questions: c.questions }, got, 'certificate rule vs worker/cert-api.js');
if (!/self-reported/.test(c.attests)) errs.push('the certificate statement must say the record is self-reported');

// Check-question quality (CYB-4). Edition 1 had the correct option longest in 83 of 84 questions and in position B in 74 of 84,
// so the certificate's 70% mark could be reached without reading. These rules keep that from coming back.
{
  const qs = all.flatMap((l) => l.quiz.map((q, i) => ({ ...q, tag: `lesson ${l.n} question ${i + 1}` })));
  const pos = [0, 0, 0, 0];
  let strictlyLongest = 0, clearlyLonger = 0;
  if (!QUIZ_V2) errs.push('training-private/cyber-quiz-v2.mjs is missing: the check questions would fall back to edition 1');
  for (const q of qs) {
    if (!Array.isArray(q.o) || q.o.length !== 4 || !Number.isInteger(q.a) || q.a < 0 || q.a > 3) { errs.push(`${q.tag}: needs 4 options and a valid answer`); continue; }
    if (new Set(q.o.map((x) => x.trim().toLowerCase())).size !== 4) errs.push(`${q.tag}: duplicate options`);
    if (q.o.some((x) => /^(all|none) of the above$/i.test(x.trim()))) errs.push(`${q.tag}: "all/none of the above" is not allowed`);
    pos[q.a]++;
    const others = q.o.filter((_, i) => i !== q.a).map((x) => x.length), ok = q.o[q.a].length, top = Math.max(...others);
    if (ok > top) strictlyLongest++;
    if (ok >= top + 8) clearlyLonger++;
  }
  const n = qs.length;
  pos.forEach((c, i) => { if (c < n * 0.15 || c > n * 0.35) errs.push(`correct answers sit in position ${'ABCD'[i]} ${c} times of ${n}: spread them (15% to 35% each)`); });
  if (strictlyLongest > n * 0.3) errs.push(`the correct option is the longest in ${strictlyLongest} of ${n} questions (limit 30%): lengthen the others or shorten it`);
  if (clearlyLonger > 5) errs.push(`the correct option is 8 or more characters longer than every other option in ${clearlyLonger} questions (limit 5)`);
}

// References: every slide ref marker resolves; every lesson has a review date; the changelog is current.
const refs = new Set(src.refs.map((r) => r.n));
for (const l of all) for (const s of l.slides) for (const r of s.refs || []) if (!refs.has(r)) errs.push(`lesson ${l.n} slide "${s.title}" cites missing reference ${r}`);
for (const l of all) if (!(claims.reviewed[l.n] || claims.reviewed.default)) errs.push(`lesson ${l.n} has no review date`);
if (!claims.changelog.length || !claims.changelog[0].date) errs.push('changelog is empty');

// No overclaims in the page copy.
const copy = JSON.stringify([ent.lab, ent.outcomes, ent.course.method, ent.course.faq]);
for (const bad of [/Twelve slides/i, /tells you if (your|the) lab/i, /build and attack/i, /run authorised red-team/i, /six-step|6-step/i]) if (bad.test(copy)) errs.push(`overclaim or stale wording in the course copy: ${bad}`);
if (/WhatsApp\. We reply with how to pay/.test(copy)) errs.push('the access answer describes the old WhatsApp-only flow');

// Built pages must not leak template failures.
for (const f of ['site/training/cybersecurity/index.html', 'site/training/index.html']) {
  if (!fs.existsSync(f)) continue;
  const text = fs.readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  for (const bad of [/\bundefined\b/, /\bNaN\b/, /\[object /, /(^|\s)null(\s|$)/]) if (bad.test(text)) errs.push(`${f} contains ${bad}`);
}

if (errs.length) { console.error('Cybersecurity claims check failed:\n - ' + errs.join('\n - ')); process.exit(1); }
console.log(`cybersecurity claims ok: ${all.length} lessons, ${k.slides} slides, ${k.quizQuestions} questions, ${k.labSteps} lab steps, ${k.healthChecks} health checks`);
