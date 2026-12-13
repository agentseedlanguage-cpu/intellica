// Tests for the curriculum map: every live lesson is tagged exactly once, tags use known codes, planned lessons are well formed, and the generated files are current.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildMap, renderMd } from './build-arch-curriculum-map.mjs';
import { AREAS, COMPETENCIES, LIVE, PLANNED, NEW_LABS } from './arch-academy/curriculum-map.mjs';
let n = 0; const ok = async (name, fn) => { await fn(); n++; console.log('ok ' + name); };
const m = await buildMap();

await ok('every live lesson in the course data is tagged, and no tag points at a lesson that does not exist', () => {
  assert.equal(m.live.length, 109); assert.ok(m.live.every((l) => l.tagged), 'untagged: ' + m.live.filter((l) => !l.tagged).map((l) => l.id));
  const ids = new Set(m.live.map((l) => l.id)); for (const k of Object.keys(LIVE)) assert.ok(ids.has(k), 'tag for missing lesson ' + k);
  assert.equal(new Set(m.live.map((l) => l.id)).size, m.live.length);
});
await ok('tags use only known SWEBOK area and competency codes, and every lesson has at least one of each', () => {
  for (const l of [...m.live, ...m.planned]) {
    assert.ok(l.areas.length >= 1 && l.comps.length >= 1, l.id);
    for (const a of l.areas) assert.ok(AREAS[a], `${l.id}: unknown area ${a}`); for (const c of l.comps) assert.ok(COMPETENCIES[c], `${l.id}: unknown competency ${c}`);
  }
  assert.equal(Object.keys(AREAS).length, 16);
});
await ok('planned lessons are well formed: level 1 to 6, a module, a title, unique ids, overlaps point at real live lessons', () => {
  const ids = new Set(m.live.map((l) => l.id)), seen = new Set();
  for (const p of m.planned) { assert.ok(p.level >= 1 && p.level <= 6 && p.module && p.title.length > 10, p.id); assert.ok(!seen.has(p.id), 'duplicate ' + p.id); seen.add(p.id); for (const e of p.extendsLive || []) assert.ok(ids.has(e), `${p.id} overlaps missing ${e}`); }
  assert.equal(PLANNED.length, 46);
});
await ok('every SWEBOK area has at least one live or planned lesson, and the areas with no live lesson are the ones the plan fills', () => {
  for (const [k, c] of Object.entries(m.coverage)) assert.ok(c.live + c.planned >= 1, 'no lesson for ' + k);
  const gaps = Object.entries(m.coverage).filter(([, c]) => c.live === 0).map(([k]) => k).sort(); assert.deepEqual(gaps, ['CM', 'CON', 'FND']);
  for (const g of gaps) assert.ok(m.coverage[g].planned >= 2, g + ' not filled');
});
await ok('every level that has no Range lab today gets a planned lab, five in all', () => {
  assert.deepEqual(NEW_LABS.map((l) => l.level), [1, 2, 3, 4, 5]); for (const l of NEW_LABS) assert.ok(l.id && l.idea.length > 40);
  assert.equal(new Set(NEW_LABS.map((l) => l.id)).size, 5);
});
await ok('the generated files on disk are current and say they are not a coverage claim', () => {
  assert.equal(fs.readFileSync('docs/architecture-academy/curriculum-map.json', 'utf8'), JSON.stringify(m, null, 1) + '\n');
  const md = fs.readFileSync('docs/architecture-academy/CURRICULUM-MAP.md', 'utf8'); assert.equal(md, renderMd(m)); assert.match(md, /not a coverage claim/);
  assert.equal(m.byLevel[1].total, 28); assert.equal(Object.values(m.byLevel).reduce((s, v) => s + v.total, 0), 155);
});
console.log(`${n} tests passed`);
