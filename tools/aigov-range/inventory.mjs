// AI governance "inventory build" range v0.1 (Level 1, lesson 2). Same invented company and evidence as the sweep, but every AI use can be seen in one or two lines,
// so the learner must merge sightings into ONE inventory line per use, give each an owner, purpose, data class and tier, and not record decoys.
// Pure, seeded, no clock, no Math.random; hash function injected. Same conventions as sweep.mjs and tools/range/kernel.mjs.
// WHAT IT MODELS: turning scattered evidence into a clean register (one line per use). WHAT IT CANNOT PROVE: that your own register is complete, or that an owner will accept the line.
import { rng, canonical } from '../range/kernel.mjs';
import { USES, SOURCES, ROLES, shuffleWith } from './sweep.mjs';
import { lintInventory } from '../aigov-tools/data.mjs';
export const INVENTORY_VERSION = '0.1.0';
const DECOY_LINES = [
  ['card', 'Card statement: RouteRules, annual, "smart delivery routes" (fixed zone rules set by the vendor).'],
  ['sso', 'Sign-in list: SpellMate, 20 users, company login, spelling and grammar rules.'],
  ['survey', 'Survey answer (finance): "Our spreadsheet has an automatic total formula, so I do not add up by hand."'],
  ['project', 'Project list: Staff rota planner, a spreadsheet with a formula for shift limits.'],
];
export function makeInventoryCase(seed) {
  const r = rng(seed + 7919);
  const uses = shuffleWith(USES, r).slice(0, 6);
  const raw = [];
  for (const u of uses) for (const [source, text] of u.lines) raw.push({ source, text, use: u.id });
  for (const [source, text] of shuffleWith(DECOY_LINES, r).slice(0, 3)) raw.push({ source, text, use: null });
  const items = shuffleWith(raw, r).map((x, i) => ({ id: `I${String(i + 1).padStart(2, '0')}`, ...x }));
  const key = uses.map((u) => ({ use: u.id, name: u.name, owner: u.owner, data: u.data, purpose: u.purpose, items: items.filter((i) => i.use === u.id).map((i) => i.id) }));
  return { seed, version: INVENTORY_VERSION, items, key, usesTotal: uses.length };
}
export function publicInventoryCase(seed) { const c = makeInventoryCase(seed); return { seed: c.seed, version: c.version, roles: ROLES, usesTotal: c.usesTotal, items: c.items.map(({ id, source, text }) => ({ id, source, text, sourceLabel: SOURCES[source] })) }; }
export const clean = (t) => String(t || '').replace(/[.;]/g, ',').replace(/\s+/g, ' ').trim();
export function toText(lines) {
  return lines.map((l, i) => `AI-${i + 1}: ${clean(l.name) || 'unnamed use'}. OWNER: ${clean(l.owner)}. PURPOSE: ${clean(l.purpose)}. DATA: ${clean(l.data)}. TIER: ${clean(l.tier)}.`).join('\n');
}
/* lines: [{ name, owner, purpose, data, tier, items:[ids] }] */
export function score(c, lines) {
  const useOf = Object.fromEntries(c.items.map((i) => [i.id, i.use]));
  let phantom = 0, wrongMerges = 0, ownerOk = 0, dataOk = 0, clean1 = 0;
  const lineUse = [];
  for (const l of lines) {
    const uses = [...new Set((l.items || []).map((id) => useOf[id]))];
    if ((l.items || []).some((id) => useOf[id] === null)) phantom++;
    const real = uses.filter((u) => u);
    if (real.length > 1) wrongMerges++;
    if (real.length === 1 && !(l.items || []).some((id) => useOf[id] === null)) {
      clean1++; const k = c.key.find((x) => x.use === real[0]);
      if (clean(l.owner).toLowerCase() === k.owner) ownerOk++; if (clean(l.data).toLowerCase() === k.data) dataOk++;
    }
    lineUse.push(real);
  }
  const covered = c.key.filter((k) => lines.some((l) => (l.items || []).some((id) => k.items.includes(id)))).length;
  const split = c.key.filter((k) => lines.filter((l) => (l.items || []).some((id) => k.items.includes(id))).length > 1).length;
  const lint = lintInventory(toText(lines)), incomplete = lines.length - lint.finished;
  const r3 = (n) => Math.round(n * 1000) / 1000;
  return { metrics: { total: c.usesTotal, covered, coverage: r3(c.usesTotal ? covered / c.usesTotal : 1), splitUses: split, wrongMerges, phantomLines: phantom, ownerAccuracy: r3(clean1 ? ownerOk / clean1 : 0), dataAccuracy: r3(clean1 ? dataOk / clean1 : 0), incompleteLines: incomplete, lines: lines.length } };
}
export const SCENARIOS = [
  { id: 'V1', label: 'every AI use appears in the register', metric: 'coverage', op: '>=', value: 1 },
  { id: 'V2', label: 'one line per use: no use split over two lines', metric: 'splitUses', op: '<=', value: 0 },
  { id: 'V3', label: 'no line mixes two different uses', metric: 'wrongMerges', op: '<=', value: 0 },
  { id: 'V4', label: 'no decoy recorded as an AI use', metric: 'phantomLines', op: '<=', value: 0 },
  { id: 'V5', label: 'the owner is right for at least 80 percent of the lines', metric: 'ownerAccuracy', op: '>=', value: 0.8 },
  { id: 'V6', label: 'every line is finished (owner, purpose, data, tier)', metric: 'incompleteLines', op: '<=', value: 0 },
];
export function judge(result, scenarios = SCENARIOS) {
  return scenarios.map((s) => { const v = result.metrics[s.metric]; const pass = v !== null && v !== undefined && (s.op === '<=' ? v <= s.value : s.op === '>=' ? v >= s.value : false); return { id: s.id, label: s.label, value: v, pass }; });
}
export async function receipt({ seed, lines, sha256, scenarios = SCENARIOS, hints = 0 }) {
  const c = makeInventoryCase(seed), result = score(c, lines), verdicts = judge(result, scenarios);
  const modelHash = await sha256(canonical({ seed, version: INVENTORY_VERSION, lines, scenarios, hints }));
  return { kernel: `aigov-inventory-${INVENTORY_VERSION}`, seed, modelHash, metrics: result.metrics, verdicts, hints, passed: verdicts.every((v) => v.pass) };
}
export function receiptLine(rc) { const m = rc.metrics; return `INVENTORY ${rc.kernel} seed ${rc.seed} hash ${rc.modelHash.slice(0, 8)}: ${m.covered} of ${m.total} uses recorded in ${m.lines} lines, split ${m.splitUses}, mixed ${m.wrongMerges}, decoys ${m.phantomLines}, owner accuracy ${Math.round(m.ownerAccuracy * 100)} percent, ${rc.passed ? 'passed' : 'not passed'}${rc.hints ? `, hints ${rc.hints}` : ''}.`; }
export const perfectLines = (c) => c.key.map((k) => ({ name: k.name, owner: k.owner, purpose: k.purpose, data: k.data, tier: 'Medium', items: k.items }));
