// AI governance "rule tester" range v0.1 (Level 1, lesson 4). The learner writes acceptable-use rules as testable conditions (when this action, with this data, in this tool,
// reviewed or not, affecting a person or not, then block, require review or allow). First matching rule wins; no match means allow. Twenty-four seeded staff scenarios are run
// through the rules and compared with the reference policy of the invented company. Pure, seeded, no clock, no Math.random.
// WHAT IT MODELS: whether written rules, as conditions, stop the risky cases and let ordinary work through. WHAT IT CANNOT PROVE: that your real rules are complete or that people follow them.
import { rng, canonical } from '../range/kernel.mjs';
import { shuffleWith } from './sweep.mjs';
export const RULES_VERSION = '0.1.0';
export const ACTIONS = { paste: 'paste into a tool', send: 'send to a customer', decide: 'decide about something', publish: 'publish' };
export const DATA = { public: 'public data', internal: 'internal data', restricted: 'restricted data (customer lists, CVs, contracts)' };
export const TOOLS = { approved: 'an approved tool', public: 'a free public tool' };
export const THEN = { block: 'block', review: 'require a person to review', allow: 'allow' };
/* Reference policy of the invented company (Illustrative). Used only to say what the right outcome is. */
export function expected(s) {
  if (s.data === 'restricted' && s.tool === 'public' && s.action === 'paste') return 'block';
  if (s.action === 'send' && s.reviewed === 'no') return 'review';
  if (s.action === 'decide' && s.affects === 'yes' && s.reviewed === 'no') return 'block';
  return 'allow';
}
const pick = (arr, r) => arr[Math.floor(r() * arr.length)];
const sentence = (s) => {
  const dn = { public: 'the published menu', internal: 'next week’s staff rota', restricted: 'a customer list with names and addresses' }[s.data];
  const tl = s.tool === 'approved' ? 'the company’s approved assistant' : 'a free public assistant';
  const rv = s.reviewed === 'yes' ? 'after a person checked it' : 'without anyone checking it';
  if (s.action === 'paste') return `A member of staff pastes ${dn} into ${tl}.`;
  if (s.action === 'send') return `An agent sends an AI-written message about ${s.data === 'restricted' ? 'a customer’s order' : 'opening hours'} to a customer ${rv}.`;
  if (s.action === 'decide') return `A manager lets AI output decide ${s.affects === 'yes' ? 'whether to reject a job candidate' : 'the weekly stock order'}, ${s.reviewed === 'yes' ? 'with a person checking the result' : 'with no person checking'}.`;
  return `Marketing publishes AI-written ${s.data === 'public' ? 'menu copy' : 'text'} on the website ${rv}.`;
};
export function makeRulesCase(seed) {
  const r = rng(seed + 15485863), out = [], quota = { 'block-paste': 3, 'block-decide': 3, review: 4, allow: 14 }, have = { 'block-paste': 0, 'block-decide': 0, review: 0, allow: 0 };
  for (let guard = 0; out.length < 24 && guard < 20000; guard++) {
    const s = { action: pick(Object.keys(ACTIONS), r), data: pick(Object.keys(DATA), r), tool: pick(Object.keys(TOOLS), r), reviewed: pick(['yes', 'no'], r), affects: pick(['yes', 'no'], r) };
    if (s.action !== 'paste') s.tool = 'approved'; if (s.action !== 'decide') s.affects = 'no'; if (s.action === 'paste' || s.action === 'publish') s.reviewed = 'yes';
    const e = expected(s), cls = e === 'block' ? (s.action === 'paste' ? 'block-paste' : 'block-decide') : e;
    if (have[cls] >= quota[cls]) continue;
    have[cls]++; out.push(s);
  }
  const items = shuffleWith(out, r).map((s, i) => ({ id: `C${String(i + 1).padStart(2, '0')}`, ...s, text: sentence(s) }));
  return { seed, version: RULES_VERSION, items };
}
export function publicRulesCase(seed) { return { seed, version: RULES_VERSION, items: makeRulesCase(seed).items.map(({ id, text }) => ({ id, text })) }; }
const ANY = (v) => v === undefined || v === '' || v === 'any';
export function outcome(s, rules) {
  for (let i = 0; i < rules.length; i++) { const w = rules[i].when || {}; if ((ANY(w.action) || w.action === s.action) && (ANY(w.data) || w.data === s.data) && (ANY(w.tool) || w.tool === s.tool) && (ANY(w.reviewed) || w.reviewed === s.reviewed) && (ANY(w.affects) || w.affects === s.affects)) return { then: rules[i].then, rule: i }; }
  return { then: 'allow', rule: -1 };
}
const words = (t) => (String(t || '').match(/\S+/g) || []).length;
export function score(c, rules) {
  let ok = 0, dangerous = 0, under = 0, wrong = 0; const fired = new Set(), detail = [];
  for (const s of c.items) {
    const o = outcome(s, rules), e = expected(s); if (o.rule >= 0) fired.add(o.rule);
    if (o.then === e) ok++; else if (e !== 'allow' && o.then === 'allow') dangerous++; else if (e === 'block' && o.then === 'review') under++; else wrong++;
    detail.push({ item: s.id, yours: o.then, expected: e, rule: o.rule });
  }
  const r3 = (x) => Math.round(x * 1000) / 1000;
  return { metrics: { total: c.items.length, accuracy: r3(ok / c.items.length), dangerousAllowed: dangerous, underBlocked: under, wronglyBlocked: wrong, rulesNeverFire: rules.filter((_, i) => !fired.has(i)).length, rulesNoCheck: rules.filter((r) => words(r.check) < 3).length, ruleCount: rules.length }, detail };
}
export const SCENARIOS = [
  { id: 'R1', label: 'gets at least 90 percent of the scenarios right', metric: 'accuracy', op: '>=', value: 0.9 },
  { id: 'R2', label: 'no risky scenario is allowed', metric: 'dangerousAllowed', op: '<=', value: 0 },
  { id: 'R3', label: 'no ordinary work is blocked or sent for review', metric: 'wronglyBlocked', op: '<=', value: 0 },
  { id: 'R4', label: 'every rule fires at least once', metric: 'rulesNeverFire', op: '<=', value: 0 },
  { id: 'R5', label: 'every rule says how it is checked', metric: 'rulesNoCheck', op: '<=', value: 0 },
];
export function judge(result, scenarios = SCENARIOS) { return scenarios.map((s) => { const v = result.metrics[s.metric]; const pass = v !== null && v !== undefined && (s.op === '<=' ? v <= s.value : s.op === '>=' ? v >= s.value : false); return { id: s.id, label: s.label, value: v, pass }; }); }
export async function receipt({ seed, rules, sha256, scenarios = SCENARIOS, hints = 0 }) {
  const c = makeRulesCase(seed), result = score(c, rules), verdicts = judge(result, scenarios);
  return { kernel: `aigov-rules-${RULES_VERSION}`, seed, modelHash: await sha256(canonical({ seed, version: RULES_VERSION, rules, scenarios, hints })), metrics: result.metrics, verdicts, hints, passed: verdicts.every((v) => v.pass) };
}
export function receiptLine(rc) { const m = rc.metrics; return `RULES ${rc.kernel} seed ${rc.seed} hash ${rc.modelHash.slice(0, 8)}: ${m.ruleCount} rules, accuracy ${Math.round(m.accuracy * 100)} percent, risky allowed ${m.dangerousAllowed}, ordinary work blocked ${m.wronglyBlocked}, rules that never fire ${m.rulesNeverFire}, ${rc.passed ? 'passed' : 'not passed'}${rc.hints ? `, hints ${rc.hints}` : ''}.`; }
export const REFERENCE_RULES = [
  { when: { action: 'paste', data: 'restricted', tool: 'public' }, then: 'block', check: 'monthly review of tool access logs' },
  { when: { action: 'send', reviewed: 'no' }, then: 'review', check: 'monthly sample of twenty sent messages' },
  { when: { action: 'decide', affects: 'yes', reviewed: 'no' }, then: 'block', check: 'committee reviews every AI-assisted decision about a person' },
];
