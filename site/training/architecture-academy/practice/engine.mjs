// Do-it-now engine (practice-0.1.0): small auto-checked tasks that follow each lesson. Pure functions, no page, no network.
// A task has rounds. Round 1 is the task; round 2 is the same skill under a changed condition. Each round has a kind: spot, match, lint, order or choose.
// The learner's seed picks the case for each round, so two learners see different cases and a receipt can be re-checked from the seed.
// This is not a Range lab: it has no LAB export and is not a registered range engine.
import { rng, canonical, browserSha256 } from '../range/engine.mjs';
export const ENGINE = 'practice-0.1.0';

const h32 = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0; return h; };
const shuffle = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const between = (r, [lo, hi]) => lo + Math.floor(r() * (hi - lo + 1));

// ---- lint rules: plain checks on a learner's text ----
const UNIT = /\b(ms|milliseconds?|seconds?|secs?|minutes?|mins?|hours?|days?|months?|percent|per second|requests?|appointments?|clinics?|users?|times|retries|tries)\b|%/i;
const VAGUE = /\b(fast|quick(ly)?|easy|easily|user[- ]friendly|robust(ly)?|scalable|reliabl[ey]|secure(ly)?|flexible|efficient(ly)?|intuitive|seamless(ly)?|modern|good|better|best|graceful(ly)?|highly|always|as needed|as soon as possible|appropriate(ly)?)\b/i;
export const LINT = {
  actor: { label: 'Names who or what causes it (a patient, receptionist, clinic, system, provider...)', test: (t) => /\b(patients?|receptionists?|clinics?|admin(istrator)?s?|users?|customers?|reviewers?|developers?|operators?|team|system|provider|server|service)\b/i.test(t) },
  condition: { label: 'Says when it happens (when, if, during, after, while)', test: (t) => /\b(when|if|during|while|after|under|once)\b/i.test(t) },
  number: { label: 'Contains a number', test: (t) => /\d/.test(t) },
  unit: { label: 'Gives the number a unit (seconds, minutes, %, appointments...)', test: (t) => UNIT.test(t) },
  noVague: { label: 'Avoids vague words (fast, secure, reliable, always, gracefully...)', test: (t) => !VAGUE.test(t) },
  noTech: { label: 'Names no product or technology (keep it solution free)', test: (t) => !/\b(redis|mysql|postgres(ql)?|mongodb|kafka|rabbitmq|react|kubernetes|aws|azure|graphql|oauth|nginx)\b/i.test(t) },
};
const wordCount = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
function lintRules(c) {
  const rs = (c.rules || []).map((r) => (typeof r === 'string' ? { id: r, ...LINT[r] } : { id: r.id, label: r.label, test: (t) => new RegExp(r.re, r.flags || 'i').test(t) }));
  if (c.minWords) rs.push({ id: 'minWords', label: `Is a full sentence or more (at least ${c.minWords} words)`, test: (t) => wordCount(t) >= c.minWords });
  rs.push({ id: 'keep', label: 'Stays about the same subject as the original', test: (t) => (c.keep || []).some((k) => t.toLowerCase().includes(k.toLowerCase())) });
  rs.push({ id: 'changed', label: 'Is not just a copy of the original', test: (t) => t.trim().toLowerCase() !== c.source.trim().toLowerCase() });
  return rs;
}

// ---- building a case from a round spec and the learner's seed ----
export function buildCase(round, seed, key) {
  const r = rng(h32(`${seed}:${key}`)); r(); r();
  const k = round.kind;
  if (k === 'spot') {
    const yes = shuffle(round.pool.filter((p) => p.yes), r).slice(0, between(r, round.pick.yes)), no = shuffle(round.pool.filter((p) => !p.yes), r).slice(0, between(r, round.pick.no));
    return { kind: k, ask: round.ask, change: round.change, items: shuffle([...yes, ...no], r).map((p) => ({ t: p.t, yes: !!p.yes, why: p.why })) };
  }
  if (k === 'match') {
    let items; for (let i = 0; i < 20; i++) { items = shuffle(round.pool, r).slice(0, round.pick); if (new Set(items.map((x) => x.a)).size >= Math.min(4, round.options.length)) break; }
    return { kind: k, ask: round.ask, change: round.change, options: round.options, items: items.map((p) => ({ t: p.t, a: p.a, why: p.why })) };
  }
  if (k === 'lint') {
    const s = round.sources[Math.floor(r() * round.sources.length)];
    return { kind: k, ask: round.ask, change: round.change, source: s.bad, model: s.model, keep: s.keep || round.keep || [], rules: round.rules, minWords: round.minWords };
  }
  if (k === 'order') {
    let given = shuffle(round.steps, r); for (let i = 0; i < 10 && given.every((s, j) => s === round.steps[j]); i++) given = shuffle(round.steps, r);
    return { kind: k, ask: round.ask, change: round.change, given, correct: round.steps, why: round.why };
  }
  if (k === 'choose') {
    const v = round.variants[Math.floor(r() * round.variants.length)];
    return { kind: k, ask: round.ask, change: round.change, scenario: v.scenario, options: shuffle(v.options, r), constraints: v.constraints, goal: v.goal, why: v.why };
  }
  throw new Error('unknown round kind ' + k);
}

// ---- checking an answer ----
const optionMeets = (o, c) => ('max' in c ? o.v[c.key] <= c.max : o.v[c.key] >= c.min);
export function bestOption(c) {
  const ok = c.options.filter((o) => c.constraints.every((k) => optionMeets(o, k)));
  if (!ok.length) return null;
  const s = [...ok].sort((a, b) => (c.goal.mode === 'min' ? a.v[c.goal.key] - b.v[c.goal.key] : b.v[c.goal.key] - a.v[c.goal.key]));
  return s.length > 1 && s[0].v[c.goal.key] === s[1].v[c.goal.key] ? null : s[0];
}
export function check(c, answer) {
  const V = [];
  if (c.kind === 'spot') c.items.forEach((it, i) => { const got = !!(answer && answer[i]); V.push({ id: 'i' + i, label: it.t, pass: got === it.yes, note: it.why || '' }); });
  else if (c.kind === 'match') c.items.forEach((it, i) => V.push({ id: 'i' + i, label: it.t, pass: !!answer && answer[i] === it.a, note: it.why || '' }));
  else if (c.kind === 'lint') { const t = typeof answer === 'string' ? answer : ''; for (const rule of lintRules(c)) V.push({ id: rule.id, label: rule.label, pass: !!rule.test(t), note: '' }); }
  else if (c.kind === 'order') c.correct.forEach((s, i) => V.push({ id: 's' + i, label: `Step ${i + 1}`, pass: !!answer && answer[i] === s, note: s }));
  else if (c.kind === 'choose') {
    const o = c.options.find((x) => x.id === answer);
    for (const k of c.constraints) V.push({ id: 'c:' + k.key, label: k.label, pass: !!o && optionMeets(o, k), note: o ? `Your choice: ${o.v[k.key]}` : '' });
    const best = bestOption(c); V.push({ id: 'goal', label: c.goal.label, pass: !!o && !!best && o.id === best.id, note: '' });
  }
  return { pass: V.length > 0 && V.every((v) => v.pass), verdicts: V };
}
export function solve(c) {
  if (c.kind === 'spot') return c.items.map((i) => i.yes);
  if (c.kind === 'match') return c.items.map((i) => i.a);
  if (c.kind === 'lint') return c.model;
  if (c.kind === 'order') return c.correct.slice();
  if (c.kind === 'choose') return bestOption(c)?.id ?? null;
}
// A deliberately wrong answer for each kind, used by tests as a negative control.
export function wrong(c) {
  if (c.kind === 'spot') return c.items.map((i) => !i.yes);
  if (c.kind === 'match') return c.items.map((i, j) => c.options.find((o) => o !== i.a) ?? 'x');
  if (c.kind === 'lint') return c.source;
  if (c.kind === 'order') return c.given.slice();
  if (c.kind === 'choose') return c.options.find((o) => o.id !== bestOption(c)?.id)?.id ?? null;
}

// ---- receipts: re-derivable from the task, the seed and the answers ----
export async function makeReceipt(task, seed, answers, sha = browserSha256, help = {}, accountWords = 0) {
  const cases = task.rounds.map((r, i) => buildCase(r, seed, `${task.id}:${i}`));
  const results = cases.map((c, i) => check(c, answers[i]));
  const inputHash = await sha(canonical({ engine: ENGINE, task: task.id, seed, cases }));
  const resultHash = await sha(canonical({ answers, results: results.map((r) => ({ pass: r.pass, v: r.verdicts.map((x) => [x.id, x.pass]) })) }));
  return { engine: ENGINE, task: task.id, lesson: task.lesson, seed, answers, inputHash, resultHash, passed: results.every((r) => r.pass), rounds: results.map((r) => r.pass), help, accountWords };
}
export async function verifyReceipt(task, rec, sha = browserSha256) {
  if (!rec || rec.engine !== ENGINE || rec.task !== task.id || !Array.isArray(rec.answers) || rec.answers.length !== task.rounds.length) return { ok: false, why: 'shape' };
  const again = await makeReceipt(task, rec.seed, rec.answers, sha, rec.help, rec.accountWords);
  const ok = again.inputHash === rec.inputHash && again.resultHash === rec.resultHash && again.passed === rec.passed;
  return { ok, why: ok ? '' : 'hash', passed: again.passed };
}
