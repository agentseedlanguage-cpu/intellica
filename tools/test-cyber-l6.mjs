// Tests for Cyber Security Academy Level 6: the course engine entry, the governance-file health check, and the learner-scenario page content.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { healthChecks, MAIN } from './cyber-l6-health.js';
import { loadLevel, LEVELS } from './cyber-level-course.mjs';

/* ---- The course engine ---- */
const L = LEVELS[6];
assert.ok(L, 'Level 6 has an engine entry');
assert.equal(L.id, 'cyber-governance');
assert.deepEqual(L.reuse, { 18: 1, 19: 2, 20: 22 }, 'three lessons come from the live course');
const prefixes = new Set(Object.values(LEVELS).map((x) => x.prefix)); assert.equal(prefixes.size, Object.keys(LEVELS).length, 'every cyber level has its own storage prefix');
const built = await loadLevel('site', 6);
assert.ok(built, 'the Level 6 course builds from the catalogue and the lesson files');
assert.equal(built.lessonCount, 22);
assert.equal(built.questionCount, 104, 'three reused lessons with 3 questions and nineteen new ones with 5');
const order = built.c.modules.flatMap((m) => m.lessons);
assert.equal(order.length, 22);
assert.equal(new Set(order).size, 22, 'no lesson appears twice');
assert.equal(built.c.free.length, 2);
const live = JSON.parse(fs.readFileSync(new URL('../site/training/catalog.json', import.meta.url), 'utf8')).series.courses.find((c) => c.id === 'cyber-governance');
assert.equal(live.course.price.ttd, 3149); assert.equal(live.course.price.label, 'US$449');
assert.equal(live.modules.flatMap((m) => m.lessons).length, 22);
assert.ok(built.deck.slides.length >= 19 * 5 + 3 * 5, 'every lesson has at least five slides');
const { sections, steps } = built.lab(order.map((id, i) => ({ id, num: i + 1, title: id, free: false })));
assert.equal(sections.length, 23, 'a header plus one section per lesson');
assert.equal(steps.length, 22);
assert.deepEqual(steps.map((s) => s.sections[0]), MAIN, 'lab sections s1..s22 follow lesson order');
for (const s of steps) { assert.ok(s.example && s.example.length > 200, `${s.id}: has a model solution`); assert.ok(s.do.length >= 3, `${s.id}: has tasks`); }
for (const [id, parts] of Object.entries(built.reading)) assert.ok(parts.some((p) => p.h === 'Last reviewed') && parts.some((p) => p.h === 'How your lab is assessed'), `${id}: reading blocks present`);

/* ---- Public copy carries no competitor names ---- */
const text = JSON.stringify(live) + fs.readdirSync(new URL('../training-private/cyber-level-6/', import.meta.url)).map((f) => fs.readFileSync(new URL('../training-private/cyber-level-6/' + f, import.meta.url), 'utf8')).join('');
assert.ok(!/hack the box|htb\b|tryhackme|offsec|offensive security/i.test(text), 'no competitor is named in public course text');

/* ---- The dossier health check ---- */
const mk = (txt) => ({ text: (k) => txt[k] ?? '', started: (k) => k in txt, arc42: () => Object.values(txt).join('\n') });
const answer = 'This answer has well over twelve words so that it counts as a real answer for the check to accept it.';
const full = {}; for (const k of MAIN) full[k] = `## ${k.slice(1)}. Heading\n**Task 1.** Do it\n${answer} 7 numbers 12\n`;
full.s5 += '| 1 | a | b | c |\n| 2 | a | b | c |\n| 3 | a | b | c |\n| 4 | a | b | c |\n| 5 | a | b | c |\n| 6 | a | b | c |\n';
const good = healthChecks(mk(full)); assert.equal(good.length, 6); assert.ok(good.every((x) => x.ok), JSON.stringify(good.filter((x) => !x.ok)));
assert.equal(healthChecks(mk({ ...full, s5: `## 5. Heading\n**Task 1.** x\n${answer} 4\n| 1 | a |\n| 2 | a |\n` }))[4].ok, false, 'fewer than six inventory rows fails');
assert.equal(healthChecks(mk({ ...full, s12: `## 12. Heading\n**Task 1.** x\n${answer}\n` }))[3].ok, false, 'no numbers in the quantitative-risk section fails');
assert.equal(healthChecks(mk({ ...full, s2: full.s2 + 'password: hunter2hunter2\n' }))[5].ok, false, 'a password-looking line fails');
assert.equal(healthChecks(mk({ ...full, s6: `## 6. Heading\n**Task 1.** short\n` }))[2].ok, false, 'a short answer fails');
const hash = 'a'.repeat(64);
assert.ok(healthChecks(mk({ ...full, s3: full.s3 + `evidence hash ${hash}\n` })).every((x) => x.ok), 'a SHA-256 hash is not mistaken for a secret');
const partial = {}; for (const k of MAIN.slice(0, 3)) partial[k] = full[k];
assert.equal(healthChecks(mk(partial))[1].ok, false, 'sections not started fail');


/* ---- The academy page content: scenarios first, no competitor names, no unfinished wording ---- */
{
  const m = await import('./cyber-academy/scenarios.mjs');
  assert.equal(m.SCENARIOS.length, 6); assert.equal(Object.keys(m.LEVEL_WORK).length, 6);
  for (const sc of m.SCENARIOS) { assert.equal(sc.tasks.length, 8, 'eight tasks in scenario ' + sc.n); assert.ok(sc.evidence.length > 40); }
  const html = JSON.stringify(m);
  assert.ok(!/hack the box|htb\b|tryhackme|offsec|offensive security/i.test(html), 'no competitor named on academy pages');
  assert.ok(!/coming soon|in development|not yet|planned|first edition|being built|accredited|certified by/i.test(html), 'no unfinished or credential wording');
  const h = m.scenariosSection({ sect: (id, t, i, b) => `<section id="${id}"><h2>${t}</h2>${b}</section>`, esc: (x) => String(x) });
  assert.ok(h.startsWith('<section id="scenarios">') && (h.match(/class="sc-card sc-s\d"/g) || []).length === 6, 'six scenario cards');
  assert.ok(fs.existsSync(new URL('../site/training/cybersecurity/academy/scenarios.css', import.meta.url)), 'the stylesheet exists');
}
console.log('cyber level 6: ok');
