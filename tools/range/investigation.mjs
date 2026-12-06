// Range investigation engine 0.1.0 (platform, cp76; REQ-0101). Pure: no dependencies, runs in Node, a browser and a Worker.
// Idea (Model-Based Authoring of SOC Simulation Exercises, arXiv 2611.14227; ScenarioForge, arXiv 2611.21579):
// a declarative scenario model, deterministic evidence generation, deterministic judging. Any language model writes scenario text
// at authoring time only; nothing generative runs when a learner plays, so it costs nothing to run and every run can be re-run.
// Learner view: events (id, time, source, text). Findings: { objective, answer, cites: [event ids] }.
// An objective passes only if the answer is right AND at least one cited event really supports it (process, not just outcome).
// LIMIT: generate() derives the answers too, so in a browser the answers can be found by a determined learner. Practice labs accept that;
// anything that counts (an assessment) must be judged by the server re-running receipt() from the seed and the findings.
import { rng, canonical } from './kernel.mjs';
export { rng, canonical };
export const ENGINE_VERSION = 'inv-0.1.0';

const pad = (n) => String(n).padStart(2, '0');
const clock = (date, minute) => `${date}T${pad(Math.floor(minute / 60))}:${pad(minute % 60)}`;
const norm = (s) => String(s ?? '').trim().toLowerCase();
const between = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
const choose = (r, arr) => arr[Math.floor(r() * arr.length)];
const address = (r, kind) => (kind === 'office' ? `10.20.0.${between(r, 10, 240)}` : `${choose(r, [185, 45, 91, 103])}.${between(r, 1, 254)}.${between(r, 1, 254)}.${between(r, 1, 254)}`);

function resolveVars(lab, seed) {
  const r = rng((seed * 2 + 1) >>> 0), out = {};
  for (const [k, v] of Object.entries(lab.vars)) out[k] = v.pool ? choose(r, lab.pools[v.pool]) : address(r, v.ip);
  return out;
}
function fill(text, lab, vars, r) {
  return text.replace(/\{(\w+)(?::(\w+))?\}/g, (_, a, b) => (b === undefined ? vars[a] : a === 'pool' ? choose(r, lab.pools[b]) : address(r, b)));
}

export function generate(lab, seed) {
  if (!Number.isInteger(seed) || seed < 1 || seed > 999999) throw new Error('bad seed');
  const vars = resolveVars(lab, seed), rTime = rng((seed * 5 + 11) >>> 0), rNoise = rng((seed * 3 + 7) >>> 0);
  const raw = [];
  for (const s of lab.story) raw.push({ story: s.id, minute: between(rTime, s.t[0], s.t[1]), src: s.src, text: fill(s.text, lab, vars, rNoise) });
  for (let i = 0; i < lab.noise.count; i++) {
    const tpl = choose(rNoise, lab.noise.templates);
    raw.push({ story: null, minute: between(rNoise, 0, lab.noise.spanMinutes), src: tpl.src, text: fill(tpl.text, lab, vars, rNoise) });
  }
  raw.sort((a, b) => a.minute - b.minute || (a.story ? 0 : 1) - (b.story ? 0 : 1) || (a.text < b.text ? -1 : a.text > b.text ? 1 : 0));
  const idOf = {};
  const events = raw.map((e, i) => { const id = 'E' + String(i + 1).padStart(4, '0'); if (e.story) idOf[e.story] = id; return { id, t: clock(lab.date, e.minute), src: e.src, text: e.text }; });
  const truth = {};
  for (const o of lab.objectives) truth[o.id] = { answer: vars[o.answerVar], support: o.supportedBy.map((s) => idOf[s]) };
  return { events, truth };
}

export function judge(lab, seed, findings = []) {
  const { truth } = generate(lab, seed);
  const list = Array.isArray(findings) ? findings : [];
  const verdicts = lab.objectives.map((o) => {
    const f = list.find((x) => x && x.objective === o.id);
    const answerCorrect = !!f && norm(f.answer) === norm(truth[o.id].answer);
    const evidenceCited = !!f && Array.isArray(f.cites) && f.cites.some((c) => truth[o.id].support.includes(c));
    return { id: o.id, pass: answerCorrect && evidenceCited, answerCorrect, evidenceCited };
  });
  const passes = verdicts.filter((v) => v.pass).length;
  return { verdicts, metrics: { score: Math.round((passes / verdicts.length) * 1000) / 1000, passed: passes, total: verdicts.length, uncited: verdicts.filter((v) => v.answerCorrect && !v.evidenceCited).length, wrong: verdicts.filter((v) => !v.answerCorrect).length } };
}

// Same receipt shape as engine 0.2.0 (v1): a server re-runs it and compares both hashes. The hash function is injected.
export async function receipt(lab, seed, findings, sha256hex) {
  const { events } = generate(lab, seed), { verdicts, metrics } = judge(lab, seed, findings);
  const list = Array.isArray(findings) ? findings : [];
  const clean = list.map((f) => ({ objective: String(f?.objective ?? ''), answer: norm(f?.answer), cites: [...new Set((f?.cites || []).map(String))].sort() })).sort((a, b) => (a.objective < b.objective ? -1 : a.objective > b.objective ? 1 : 0));
  return {
    engine: ENGINE_VERSION, seed,
    inputHash: await sha256hex(canonical({ engine: ENGINE_VERSION, lab: lab.id, seed, findings: clean })),
    resultHash: await sha256hex(canonical({ verdicts, evidence: await sha256hex(canonical(events)) })),
    metrics, verdicts,
  };
}

// Answer key for tests and for the authoring check: the findings a perfect learner would submit.
export function solve(lab, seed) {
  const { truth } = generate(lab, seed);
  return lab.objectives.map((o) => ({ objective: o.id, answer: truth[o.id].answer, cites: [truth[o.id].support[0]] }));
}
