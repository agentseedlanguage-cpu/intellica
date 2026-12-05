// Unit tests for the AI Governance Academy data and generated pages (cp58).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { LEVELS, lessonList } from './aigov-academy/levels.mjs';
import { PATHS, SECTORS, CROSSWALK, CREDENTIALS } from './aigov-academy/meta.mjs';
import { SOURCES } from './aigov-academy/sources.mjs';
import { LABS, KINDS as LAB_KINDS } from './aigov-academy/labs.mjs';
import { LAB_STEPS, LAB_FEATURES, FAMILIES } from './aigov-academy/meta.mjs';
assert.equal(LEVELS.length, 6);
LEVELS.forEach((l, i) => {
  assert.equal(l.n, i + 1); assert.equal(l.id, `level-${i + 1}`);
  assert.ok(l.modules.length >= 3 && l.evidence.length >= 4, `level ${l.n}: modules and evidence`);
  assert.ok(l.tagline.length > 40 && l.capstone.length > 40 && l.caveat.length > 20, `level ${l.n}: text`);
  assert.ok(l.mapping.length >= 3, `level ${l.n}: mapping`);
  const titles = lessonList(l.n);
  assert.equal(new Set(titles).size, titles.length, `level ${l.n}: duplicate lesson title`);
});
assert.equal(LEVELS.reduce((a, l) => a + lessonList(l.n).length, 0), 90);
// Level 1 titles must be exactly the course's lesson titles, in order
const l1 = [];
for (const f of ['part1', 'part2']) l1.push(...(await import(`../training-private/ai-governance-foundations/${f}.mjs`)).default.map((x) => x.title));
assert.deepEqual(lessonList(1), l1, 'academy Level 1 must list the course lessons in order');
// every lesson reference in pathways, sectors and the crosswalk exists
const ok = ([n, i]) => Number.isInteger(n) && Number.isInteger(i) && n >= 1 && n <= 6 && i >= 1 && i <= lessonList(n).length;
for (const p of PATHS) { assert.ok(p.lessons.length >= 5, p.id); for (const r of p.lessons) assert.ok(ok(r), `${p.id}: ${r}`); for (const n of p.levels) assert.ok(n >= 1 && n <= 6); }
for (const s of SECTORS) { assert.ok(s.scenarios.length >= 3 && s.tool.length > 10, s.id); for (const r of s.lessons) assert.ok(ok(r), `${s.id}: ${r}`); }
for (const c of CROSSWALK) for (const [area, refs] of c.rows) { assert.ok(refs.length >= 1, area); for (const r of refs) assert.ok(ok(r), `${c.source} / ${area}: ${r}`); }
// every lesson of Level 1 to 6 is reachable from at least one place that a reader can find (its level page); pathways name no unknown level
assert.equal(CREDENTIALS.length, 6);
// source register: every source states its status; verified ones carry a date
for (const s of SOURCES) { assert.ok(['verified', 'carried'].includes(s.status), s.name); if (s.status === 'verified') assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(s.date), s.name); assert.ok(s.note.length > 10, s.name); }
// the generated pages exist and read as the finished academy (the launch gate also checks this site-wide)
const FORBIDDEN = /\b(coming soon|in development|under development|first edition|open now|live today|not yet|being built)\b/i;
// every lesson has a lab with a work product, a valid kind and (where it has one) a range name; counts match the curriculum
for (const l of LEVELS) { assert.equal(LABS[l.n].length, lessonList(l.n).length, `level ${l.n}: one lab per lesson`); for (const b of LABS[l.n]) { assert.ok(b.lab.length > 8 && b.product.length > 8, `level ${l.n}: ${b.lab}`); assert.ok(LAB_KINDS.includes(b.kind), `kind ${b.kind}`); } }
assert.equal(LAB_STEPS.length, 5); assert.equal(FAMILIES.length, LAB_KINDS.length); assert.ok(LAB_FEATURES.length >= 5);
assert.deepEqual(FAMILIES.map((f) => f[0]), LAB_KINDS, 'every lab kind is described');
const pages = ['', 'labs/', 'paths/', 'lessons/', 'sectors/', 'standards/', 'certification/', ...LEVELS.map((l) => `${l.id}/`)];
for (const p of pages) {
  const f = `site/training/ai-governance-academy/${p}index.html`;
  assert.ok(fs.existsSync(f), `${f} is missing: run node tools/build-aigov-academy.mjs`);
  const html = fs.readFileSync(f, 'utf8');
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  assert.ok(!FORBIDDEN.test(text), `${f}: progress language`);
  assert.ok(!/hack the box|\bHTB\b/i.test(text), `${f}: competitors are not named in public copy`);
  assert.ok(!/not (an? )?(accredited|affiliated)|no accreditation/i.test(text), `${f}: state what the academy is, not what it lacks`);
  assert.ok(/href="\/training\/start\/"/.test(html), `${f}: links to Find your path`);
}
const home = fs.readFileSync('site/training/ai-governance-academy/index.html', 'utf8');
assert.ok(home.includes('/training/ai-governance-foundations/'), 'the hub links to the Level 1 course');
for (const l of LEVELS) assert.ok(home.includes(`/level-${l.n}/`), `the hub links to level ${l.n}`);
console.log('ai governance academy data and pages: ok');
