// AI governance "tier challenge" range v0.1 (Level 1, lesson 3). Ten uses of an invented company come with their answers to the five screening questions.
// The learner designs the rule: which questions count and the counts that make a use High and Medium. The range applies the rule to every use and compares it
// with an expert tier key: agreement, High uses missed, and whether almost everything ends up High (a rule that is too cautious).
// Pure, seeded, no clock, no Math.random. WHAT IT MODELS: whether a screening rule sorts uses the way a careful reviewer would. WHAT IT CANNOT PROVE: that the rule is right for your organisation.
import { rng, canonical } from '../range/kernel.mjs';
import { shuffleWith } from './sweep.mjs';
export const TIER_VERSION = '0.1.0';
export const QUESTIONS = [
  { id: 'person', text: 'Does it affect a person’s job, money, health, rights or access to a service?' },
  { id: 'nocheck', text: 'Does it act without a person checking first?' },
  { id: 'data', text: 'Does it use personal or confidential data?' },
  { id: 'hard', text: 'Is an error hard to reverse?' },
  { id: 'public', text: 'Is its output seen by customers or the public?' },
];
const Y = (a) => Object.fromEntries(QUESTIONS.map((q, i) => [q.id, !!a[i]]));
export const POOL = [
  { id: 'cv', name: 'CV shortlisting in a public assistant', a: Y([1, 1, 1, 1, 0]), tier: 'High' },
  { id: 'bot', name: 'Order chatbot that can issue refunds', a: Y([1, 1, 1, 1, 1]), tier: 'High' },
  { id: 'mail', name: 'Customer email drafts, edited by staff', a: Y([0, 0, 1, 0, 1]), tier: 'Medium' },
  { id: 'forecast', name: 'Supplier stock forecast that sets orders', a: Y([0, 1, 1, 0, 0]), tier: 'Medium' },
  { id: 'minutes', name: 'Meeting notes recorder', a: Y([0, 0, 1, 0, 0]), tier: 'Low' },
  { id: 'photo', name: 'Menu photo enhancer', a: Y([0, 0, 0, 0, 1]), tier: 'Low' },
  { id: 'spell', name: 'Spelling and grammar aid', a: Y([0, 0, 0, 0, 0]), tier: 'Low' },
  { id: 'fraud', name: 'Payment fraud screening', a: Y([1, 1, 1, 1, 0]), tier: 'High' },
  { id: 'pricing', name: 'Dynamic menu pricing', a: Y([1, 1, 0, 0, 1]), tier: 'Medium' },
  { id: 'reply', name: 'Call centre reply suggestions, agent edits', a: Y([0, 0, 1, 0, 1]), tier: 'Medium' },
  { id: 'hr', name: 'Interview candidate ranking', a: Y([1, 1, 1, 1, 0]), tier: 'High' },
  { id: 'trans', name: 'Translation of customer messages', a: Y([0, 1, 1, 0, 1]), tier: 'Medium' },
];
export function makeTierCase(seed) { const r = rng(seed + 104729); const uses = shuffleWith(POOL, r).slice(0, 10); return { seed, version: TIER_VERSION, uses }; }
/* Public: the uses and their screening answers, but not the expert tier. */
export function publicTierCase(seed) { const c = makeTierCase(seed); return { seed: c.seed, version: c.version, questions: QUESTIONS, uses: c.uses.map(({ id, name, a }) => ({ id, name, answers: a })) }; }
/* rule: { use: { person: true, ... }, high: 4, medium: 2 } */
export function tierOf(answers, rule) { const n = QUESTIONS.filter((q) => rule.use[q.id] && answers[q.id]).length; return n >= rule.high ? 'High' : n >= rule.medium ? 'Medium' : 'Low'; }
const RANK = { Low: 0, Medium: 1, High: 2 };
export function score(c, rule) {
  let match = 0, highMissed = 0, over = 0, under = 0, high = 0; const detail = [];
  for (const u of c.uses) {
    const t = tierOf(u.a, rule); if (t === 'High') high++;
    if (t === u.tier) match++; else if (RANK[t] > RANK[u.tier]) over++; else under++;
    if (u.tier === 'High' && t !== 'High') highMissed++;
    detail.push({ use: u.id, name: u.name, yours: t, expert: u.tier });
  }
  const n = c.uses.length, r3 = (x) => Math.round(x * 1000) / 1000;
  return { metrics: { total: n, agreement: r3(match / n), highMissed, overTiered: over, underTiered: under, highShare: r3(high / n), questionsUsed: QUESTIONS.filter((q) => rule.use[q.id]).length }, detail };
}
export const SCENARIOS = [
  { id: 'T1', label: 'agrees with the expert tier on at least 90 percent of the uses', metric: 'agreement', op: '>=', value: 0.9 },
  { id: 'T2', label: 'no High use placed below High', metric: 'highMissed', op: '<=', value: 0 },
  { id: 'T3', label: 'no more than half the uses end up High', metric: 'highShare', op: '<=', value: 0.5 },
  { id: 'T4', label: 'the rule counts at least three of the five questions', metric: 'questionsUsed', op: '>=', value: 3 },
];
export function judge(result, scenarios = SCENARIOS) { return scenarios.map((s) => { const v = result.metrics[s.metric]; const pass = v !== null && v !== undefined && (s.op === '<=' ? v <= s.value : s.op === '>=' ? v >= s.value : false); return { id: s.id, label: s.label, value: v, pass }; }); }
export async function receipt({ seed, rule, sha256, scenarios = SCENARIOS, hints = 0 }) {
  const c = makeTierCase(seed), result = score(c, rule), verdicts = judge(result, scenarios);
  return { kernel: `aigov-tier-${TIER_VERSION}`, seed, modelHash: await sha256(canonical({ seed, version: TIER_VERSION, rule, scenarios, hints })), metrics: result.metrics, verdicts, hints, passed: verdicts.every((v) => v.pass) };
}
export function receiptLine(rc, rule) { const m = rc.metrics; return `TIER ${rc.kernel} seed ${rc.seed} hash ${rc.modelHash.slice(0, 8)}: rule counts ${m.questionsUsed} questions, High at ${rule.high}, Medium at ${rule.medium}; agreement ${Math.round(m.agreement * 100)} percent, High missed ${m.highMissed}, High share ${Math.round(m.highShare * 100)} percent, ${rc.passed ? 'passed' : 'not passed'}${rc.hints ? `, hints ${rc.hints}` : ''}.`; }
export const REFERENCE_RULE = { use: { person: true, nocheck: true, data: true, hard: true, public: true }, high: 4, medium: 2 };
