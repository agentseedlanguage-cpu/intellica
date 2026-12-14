// Item-writing lint for lesson quizzes (cp56). Rules come from the item-writing research read 2026-11-30 (Haladyna and Downing; the CMU summary of the research):
// no "all/none of the above", options of similar length (length is a guessing cue), answer positions spread, no duplicate options, an explanation for every item.
// a1 (Level 4 repair): also flags repeated stems, and the per-course limit for a clearly longest correct option is now 35% (report v7, section 44.4).
// Usage: node tools/lint-quiz.mjs [--strict]    Prints a report per course; with --strict exits 1 when any course is over a limit.
import fs from 'node:fs';
const COURSES = { 'cyber-level-1': 'Cyber Level 1 (new lessons)', 'cyber-level-2': 'Cyber Level 2 (new lessons)', 'cyber-level-3': 'Cyber Level 3 (new lessons)', 'cyber-level-4': 'Cyber Level 4 (new lessons)', 'cyber-level-5': 'Cyber Level 5 (new lessons)', 'cyber-level-6': 'Cyber Level 6 (new lessons)', 'quality-decisions': 'Level 3', 'agentic-architecture': 'Level 4', 'architecture-governance': 'Level 5', 'lead-architect': 'Level 6' };
export function lintItems(items) {
  const r = { total: items.length, longest: 0, aota: 0, dup: 0, dupStem: 0, noWhy: 0, pos: [0, 0, 0, 0], skew: 0, ratioSum: 0 };
  const stems = new Set();
  for (const [stem, opts, ans, why] of items) {
    const key = String(stem).trim().toLowerCase(); if (stems.has(key)) r.dupStem++; stems.add(key); // a repeated stem means two items test the same thing
    const len = opts.map((o) => o.length), max = Math.max(...len);
    const second = [...len].sort((a, b) => b - a)[1];
    if (len[ans] === max && max >= second * 1.15) r.longest++; // clearly longest: at least 15% over the next option
    r.ratioSum += len[ans] / (len.reduce((a, b) => a + b, 0) / len.length);
    if (opts.some((o) => /\b(all|none) of the above\b/i.test(o))) r.aota++;
    if (new Set(opts.map((o) => o.trim().toLowerCase())).size !== opts.length) r.dup++;
    if (!why || why.length < 20) r.noWhy++;
    r.pos[ans]++;
  }
  r.skew = Math.max(...r.pos) / (r.total / 4);
  r.avgRatio = r.ratioSum / r.total;
  return r;
}
async function load(dir) {
  const out = [];
  for (const f of fs.readdirSync(dir).filter((x) => /^(part|lessons)[-\d]/.test(x) && x.endsWith('.mjs')).sort()) { const m = await import(`${process.cwd()}/${dir}/${f}`); if (Array.isArray(m.default)) for (const l of m.default) out.push(...(l.quiz || [])); }
  return out;
}
const strict = process.argv.includes('--strict');
let bad = 0;
if (process.argv[1] && process.argv[1].endsWith('lint-quiz.mjs')) {
  for (const [dir, name] of Object.entries(COURSES)) {
    const r = lintItems(await load(`training-private/${dir}`));
    const pct = Math.round((100 * r.longest) / r.total);
    console.log(`${name}: ${r.total} items; correct option is clearly longest (15% over the next) in ${pct}% (chance is 25%); correct length vs average ${r.avgRatio.toFixed(2)}; "all/none of the above" ${r.aota}; duplicates ${r.dup}; short explanations ${r.noWhy}; repeated stems ${r.dupStem}; positions ${r.pos.join('/')}`);
    if (r.aota || r.dup || r.dupStem || r.noWhy || r.skew > 1.4 || pct > 35) bad++;
  }
  if (strict && bad) { console.error('quiz lint: over a limit'); process.exit(1); }
}
