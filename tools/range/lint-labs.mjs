#!/usr/bin/env node
// Lab card lint (platform, cp77). Every lab has a registry entry in tools/range/labs/<lane>.json and, from quality "draft" up,
// a card in tools/range/cards/<lane>-<id>.json. Quality levels: legacy (frozen list, three labs built before cp77), draft (structure only),
// gold (the full workshop-grade standard: docs/platform/LAB-ACCEPTANCE-CHECKLIST.md). Only gold labs count toward the public total.
//   node tools/range/lint-labs.mjs          report and fail on any error (part of npm test)
import fs from 'node:fs';
import path from 'node:path';

export const BLOOM = ['recall', 'identify', 'describe', 'explain', 'apply', 'demonstrate', 'analyse', 'analyze', 'investigate', 'diagnose', 'compare', 'evaluate', 'justify', 'design', 'decide', 'create', 'construct', 'prioritise', 'prioritize', 'triage', 'contain', 'configure', 'predict', 'distinguish'];
export const QUALITY = ['legacy', 'draft', 'gold'];
export const TIERS = { micro: [10, 20], standard: [21, 60], flagship: [61, 120] };
export const tierOf = (minutes) => Object.keys(TIERS).find((t) => minutes >= TIERS[t][0] && minutes <= TIERS[t][1]);
const str = (v, min = 1) => typeof v === 'string' && v.trim().length >= min && !/\bTODO\b/.test(v);

// Returns a list of problems; an empty list means the card meets the standard for "gold".
export function validateCard(c) {
  const p = [];
  const need = (ok, msg) => { if (!ok) p.push(msg); };
  need(c && typeof c === 'object', 'card is not an object');
  if (!c || typeof c !== 'object') return p;
  for (const k of ['id', 'title', 'lane', 'academy', 'level', 'type', 'engine']) need(str(c[k]), `"${k}" missing or still TODO`);
  need(Number.isInteger(c.minutes) && c.minutes >= 10 && c.minutes <= 120, '"minutes" must be a whole number from 10 to 120');
  need(c.tier === undefined || c.tier === tierOf(c.minutes), `"tier" must match the minutes: micro 10-20, standard 21-60, flagship 61-120 (this card is ${tierOf(c.minutes)})`);
  need(Number.isInteger(c.difficulty) && c.difficulty >= 1 && c.difficulty <= 5, '"difficulty" must be 1 to 5');
  need(Array.isArray(c.prerequisites) && c.prerequisites.every((x) => str(x)), '"prerequisites" must be a list (may be empty) of plain statements');
  need(Array.isArray(c.outcomes) && c.outcomes.length >= 2 && c.outcomes.every((o) => BLOOM.includes(String(o?.verb).toLowerCase()) && str(o?.statement, 20)), '"outcomes" needs at least two, each with a verb from the allowed list and a statement of 20+ characters');
  need(Array.isArray(c.frameworkMap) && c.frameworkMap.length >= 1 && c.frameworkMap.every((f) => str(f?.framework) && str(f?.ref)), '"frameworkMap" needs at least one { framework, ref }');
  const h = c.hints;
  need(Array.isArray(h) && h.length >= 3, '"hints" needs at least three');
  if (Array.isArray(h)) {
    need(h.every((x) => [1, 2, 3, 4].includes(x?.level) && str(x?.text, 20) && x?.unlockWhen && (x.unlockWhen.afterSeconds > 0 || x.unlockWhen.afterFailedSubmissions > 0 || x.unlockWhen.onRequest === true)), 'every hint needs level 1 to 4, text of 20+ characters and an unlockWhen with afterSeconds, afterFailedSubmissions or onRequest');
    need(h.every((x, i) => i === 0 || x.level >= h[i - 1].level), 'hint levels must not go down (1 self-explain, 2 targeted question, 3 clue, 4 partial solution)');
    need(h.length && h[h.length - 1].level === 4, 'the last hint must be level 4 (partial solution)');
    need(h.length && h[0].level <= 2, 'the first hint must be level 1 or 2 (a question, not an answer)');
  }
  need(str(c.fadeRule, 30), '"fadeRule" must say how support fades as the learner succeeds');
  need(str(c.walkthrough, 200), '"walkthrough" (worked solution, 200+ characters) is missing');
  need(c.variation && c.variation.kind === 'seeded' && str(c.variation.note, 20), '"variation" must be { kind: "seeded", note } (every gold lab varies per learner)');
  need(str(c.evidenceLabel), '"evidenceLabel" missing (for example Illustrative, Reported, Verified)');
  need(c.assessment && str(c.assessment.process, 20), '"assessment.process" must say what the receipt records about how the learner worked');
  const f = c.facilitator;
  need(f && str(f.frame, 40) && str(f.show, 40) && str(f.do, 20), '"facilitator" needs frame, show and do, each described');
  need(f && Array.isArray(f.debrief) && f.debrief.length >= 3 && f.debrief.every((x) => str(x, 15)), '"facilitator.debrief" needs at least three questions');
  need(f && Array.isArray(f.misconceptions) && f.misconceptions.length >= 2 && f.misconceptions.every((m) => str(m?.belief, 10) && str(m?.correction, 10)), '"facilitator.misconceptions" needs at least two { belief, correction }');
  const tb = f && f.timeBoxes;
  const sum = tb ? ['frame', 'show', 'do', 'debrief'].reduce((s, k) => s + (Number(tb[k]) || 0), 0) : 0;
  need(tb && ['frame', 'show', 'do', 'debrief'].every((k) => Number(tb[k]) > 0) && Math.abs(sum - c.minutes) <= Math.max(2, c.minutes * 0.1), '"facilitator.timeBoxes" (frame, show, do, debrief) must add up to "minutes" within 10%');
  return p;
}

export function loadRegistry(root) {
  const dir = path.join(root, 'tools/range/labs');
  const labs = [];
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort() : []) {
    const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (j.lane !== f.replace(/\.json$/, '')) throw new Error(`${f}: "lane" must equal the file name`);
    for (const l of j.labs) labs.push({ ...l, lane: j.lane });
  }
  return labs;
}

export function lint(root) {
  const errors = [], notes = [];
  const engines = JSON.parse(fs.readFileSync(path.join(root, 'tools/range/engines.json'), 'utf8'));
  const labs = loadRegistry(root);
  const ids = labs.map((l) => l.id);
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) errors.push(`lab id "${id}" is registered twice`);
  for (const l of labs) {
    if (!QUALITY.includes(l.quality)) errors.push(`${l.id}: quality must be legacy, draft or gold`);
    if (!engines.engines.some((e) => e.id === l.engine)) errors.push(`${l.id}: unknown engine "${l.engine}"`);
    if (l.quality === 'legacy' && !engines.legacyLabs.includes(l.id)) errors.push(`${l.id}: "legacy" is frozen to ${engines.legacyLabs.join(', ')}; new labs are draft or gold`);
    const cardRel = `tools/range/cards/${l.lane}-${l.id}.json`, cardAbs = path.join(root, cardRel);
    if (l.quality === 'legacy') continue;
    if (!fs.existsSync(cardAbs)) { errors.push(`${l.id}: no card at ${cardRel}`); continue; }
    let card; try { card = JSON.parse(fs.readFileSync(cardAbs, 'utf8')); } catch (e) { errors.push(`${cardRel}: not valid JSON`); continue; }
    if (card.id !== l.id || card.lane !== l.lane || card.engine !== l.engine) errors.push(`${cardRel}: id, lane and engine must match the registry entry`);
    if (l.quality === 'gold') { const eng = engines.engines.find((e) => e.id === l.engine); if (!eng || eng.stability !== 'stable' || eng.receipt !== 'v1') errors.push(`${l.id} (gold): engine ${l.engine} is ${eng?.stability || 'unknown'} with receipt ${eng?.receipt}; gold needs a stable engine with a v1 receipt (docs/platform/PLATFORM-CONTRACTS.md section 3)`); }
    if (l.quality === 'gold') for (const m of validateCard(card)) errors.push(`${l.id} (gold): ${m}`);
  }
  for (const f of fs.existsSync(path.join(root, 'tools/range/cards')) ? fs.readdirSync(path.join(root, 'tools/range/cards')) : []) {
    const m = /^([a-z]+)-(.+)\.json$/.exec(f);
    if (!m || !labs.some((l) => l.lane === m[1] && l.id === m[2])) errors.push(`tools/range/cards/${f} has no registry entry`);
  }
  const count = (q) => labs.filter((l) => l.quality === q).length;
  const tiers = {}; for (const l of labs.filter((x) => x.quality === 'gold')) { try { const c = JSON.parse(fs.readFileSync(path.join(root, `tools/range/cards/${l.lane}-${l.id}.json`), 'utf8')); const t = c.tier || tierOf(c.minutes); tiers[t] = (tiers[t] || 0) + 1; } catch {} }
  notes.push(`labs: ${labs.length} registered (${count('gold')} gold, ${count('draft')} draft, ${count('legacy')} legacy). Only gold labs count toward the public total. Gold by tier: ${JSON.stringify(tiers)}.`);
  return { errors, notes, labs };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = lint(process.cwd());
  for (const e of r.errors) console.log('ERROR ' + e);
  for (const n of r.notes) console.log(n);
  process.exit(r.errors.length ? 1 : 0);
}
