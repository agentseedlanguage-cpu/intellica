// AI governance "sweep" range v0.1: Lesson 1 and 2 discovery lab. A seeded, deterministic case file for an invented company (Illustrative): card lines, sign-in lists,
// supplier notes, a staff survey and a project list. Some lines reveal an AI use; some are decoys that only sound like AI. The learner marks each line
// (not AI, or AI by route and data class) and the range scores recall, false alarms, route and data accuracy and returns a receipt.
// Same conventions as tools/range/kernel.mjs (imports rng and canonical): pure functions, no clock, no Math.random, hash function injected.
// WHAT IT MODELS: spotting AI use from four kinds of ordinary evidence in an invented company. WHAT IT CANNOT PROVE: what AI your own organisation uses, or that you would find it.
import { rng, canonical } from '../range/kernel.mjs';
export const SWEEP_VERSION = '0.1.0';
export const ROUTES = ['purchased', 'feature', 'account', 'build'];
export const DATA = ['personal', 'confidential', 'public'];
export const ROUTE_LABEL = { purchased: 'Purchased AI tool', feature: 'Switched-on feature in existing software', account: 'Staff account on a public tool', build: 'Own build' };

/* Pool of AI uses (truth). Each has the route, data class and several ways the evidence can show it. source: card | sso | supplier | survey | project */
export const USES = [
  { id: 'cv', owner: 'recruiting lead', purpose: 'shortlist job applicants', name: 'CV summaries in a public assistant', route: 'account', data: 'personal', lines: [['survey', 'Survey answer (recruiting): "I paste CVs into a free chat assistant to get a shortlist."'], ['sso', 'Sign-in list: ChatPal, 3 users, personal email login, no company agreement.']] },
  { id: 'sheet', owner: 'finance lead', purpose: 'summarise supplier invoices', name: 'Spreadsheet AI summaries', route: 'feature', data: 'confidential', lines: [['supplier', 'Supplier note (spreadsheet vendor): "Our new Summarise feature is switched on for all plans and sends cell text to our cloud."'], ['survey', 'Survey answer (finance): "The summarise button on invoices is great."']] },
  { id: 'mail', owner: 'marketing lead', purpose: 'draft customer emails', name: 'Marketing email writer', route: 'purchased', data: 'personal', lines: [['card', 'Card statement: CopyForge Team, 5 seats, monthly, "AI email and ad writer".'], ['survey', 'Survey answer (marketing): "We draft the customer newsletter with CopyForge."']] },
  { id: 'forecast', owner: 'operations director', purpose: 'set stock orders', name: 'Supplier stock forecast', route: 'feature', data: 'confidential', lines: [['supplier', 'Supplier note (produce supplier): "Reorder suggestions now use machine learning on your order history."']] },
  { id: 'reply', owner: 'call centre manager', purpose: 'suggest answers to agents', name: 'Call centre reply suggestions', route: 'feature', data: 'personal', lines: [['supplier', 'Supplier note (helpdesk vendor): "Suggested replies, powered by a language model, are now on for every agent."'], ['survey', 'Survey answer (call centre): "The helpdesk now suggests answers. Saves me typing."']] },
  { id: 'bot', owner: 'head of product', purpose: 'take customer orders', name: 'Order chatbot', route: 'build', data: 'personal', lines: [['project', 'Project list: Order chatbot, build with a model API, pilot with 200 customers.']] },
  { id: 'minutes', owner: 'operations manager', purpose: 'write meeting minutes', name: 'Meeting notes recorder', route: 'account', data: 'confidential', lines: [['sso', 'Sign-in list: NoteBot, 6 users, work email, free plan.'], ['survey', 'Survey answer (operations): "NoteBot writes our meeting minutes."']] },
  { id: 'pricing', owner: 'finance lead', purpose: 'set menu prices', name: 'Dynamic price tool', route: 'purchased', data: 'confidential', lines: [['card', 'Card statement: PriceSense, annual, "AI pricing assistant".']] },
  { id: 'photo', owner: 'marketing lead', purpose: 'improve menu photos', name: 'Menu photo enhancer', route: 'account', data: 'public', lines: [['survey', 'Survey answer (marketing): "I use a free app to improve menu photos with AI."']] },
  { id: 'hr', owner: 'recruiting lead', purpose: 'rank interview candidates', name: 'Interview scheduler with ranking', route: 'purchased', data: 'personal', lines: [['card', 'Card statement: HireFlow, 4 seats, "smart candidate ranking".']] },
  { id: 'fraud', owner: 'finance lead', purpose: 'screen payments for fraud', name: 'Payment fraud screening', route: 'feature', data: 'personal', lines: [['supplier', 'Supplier note (payment provider): "Risk scores now come from a machine learning model."']] },
  { id: 'trans', owner: 'call centre manager', purpose: 'translate customer messages', name: 'Translation of customer messages', route: 'account', data: 'personal', lines: [['sso', 'Sign-in list: LinguaGo, 2 users, personal email login.']] },
];
/* Decoys: sound like AI, are not. */
const DECOYS = [
  ['card', 'Card statement: RouteRules, annual, "smart delivery routes" (fixed zone rules set by the vendor).'],
  ['supplier', 'Supplier note (accounting vendor): "Automated rules now match bank lines to invoices using the same fixed rules as before."'],
  ['sso', 'Sign-in list: SpellMate, 20 users, company login, spelling and grammar rules.'],
  ['survey', 'Survey answer (finance): "Our spreadsheet has an automatic total formula, so I do not add up by hand."'],
  ['project', 'Project list: Staff rota planner, a spreadsheet with a formula for shift limits.'],
  ['card', 'Card statement: StockCount Pro, annual, barcode scanning and reorder levels set by a person.'],
  ['supplier', 'Supplier note (phone provider): "Voicemail to email transcription is unchanged and uses the same service as 2019 (no new features)."'],
  ['survey', 'Survey answer (kitchen): "The oven timer beeps when the food is done."'],
];
const SOURCE_LABEL = { card: 'Card and expense review', sso: 'Sign-in and app list', supplier: 'Supplier letters', survey: 'Staff survey', project: 'Project list' };
export const SOURCES = SOURCE_LABEL;
export const ROLES = ['recruiting lead', 'finance lead', 'marketing lead', 'operations director', 'operations manager', 'call centre manager', 'head of product', 'IT lead'];
export const shuffleWith = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const shuffle = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* The full case with its answer key. Server side in assessed mode; the page computes it itself in practice mode. */
export function makeCase(seed) {
  const r = rng(seed);
  const uses = shuffle(USES, r).slice(0, 8);
  const decoys = shuffle(DECOYS, r).slice(0, 5);
  const items = [];
  for (const u of uses) {
    const pick = shuffle(u.lines, r)[0]; // one line per use shows it, so some uses are only visible in one source
    items.push({ source: pick[0], text: pick[1], use: u.id });
  }
  for (const d of decoys) items.push({ source: d[0], text: d[1], use: null });
  const ordered = shuffle(items, r).map((it, i) => ({ id: `E${String(i + 1).padStart(2, '0')}`, ...it }));
  const key = ordered.filter((e) => e.use).map((e) => { const u = USES.find((x) => x.id === e.use); return { item: e.id, use: u.id, name: u.name, route: u.route, data: u.data }; });
  return { seed, version: SWEEP_VERSION, items: ordered, key };
}
/* What the learner sees: no truth fields. */
export function publicCase(seed) { const c = makeCase(seed); return { seed: c.seed, version: c.version, items: c.items.map(({ id, source, text }) => ({ id, source, text, sourceLabel: SOURCE_LABEL[source] })) }; }

/* answers: { E01: { ai: true, route: 'feature', data: 'personal' } | { ai: false }, ... }. A missing answer counts as "not AI". */
export function score(c, answers) {
  const key = Object.fromEntries(c.key.map((k) => [k.item, k]));
  let found = 0, missed = 0, falseAlarms = 0, routeOk = 0, dataOk = 0;
  const detail = [];
  for (const it of c.items) {
    const a = answers[it.id] || { ai: false }, k = key[it.id];
    if (k && a.ai) { found++; const rOk = a.route === k.route, dOk = a.data === k.data; if (rOk) routeOk++; if (dOk) dataOk++; detail.push({ item: it.id, result: 'found', routeOk: rOk, dataOk: dOk, truth: k }); }
    else if (k) { missed++; detail.push({ item: it.id, result: 'missed', truth: k }); }
    else if (a.ai) { falseAlarms++; detail.push({ item: it.id, result: 'falseAlarm' }); }
  }
  const total = c.key.length, r2 = (n) => Math.round(n * 1000) / 1000;
  return { metrics: { total, found, missed, falseAlarms, recall: r2(total ? found / total : 1), routeAccuracy: r2(found ? routeOk / found : 0), dataAccuracy: r2(found ? dataOk / found : 0) }, detail };
}
export const SCENARIOS = [
  { id: 'S1', label: 'found at least 75 percent of the AI uses', metric: 'recall', op: '>=', value: 0.75 },
  { id: 'S2', label: 'no more than one false alarm', metric: 'falseAlarms', op: '<=', value: 1 },
  { id: 'S3', label: 'classified the route correctly for at least 75 percent of those found', metric: 'routeAccuracy', op: '>=', value: 0.75 },
];
export function judge(result, scenarios = SCENARIOS) {
  return scenarios.map((s) => { const v = result.metrics[s.metric]; const pass = v !== null && v !== undefined && (s.op === '<=' ? v <= s.value : s.op === '>=' ? v >= s.value : false); return { id: s.id, label: s.label, value: v, pass }; });
}
export async function receipt({ seed, answers, sha256, scenarios = SCENARIOS, hints = 0 }) {
  const c = makeCase(seed), result = score(c, answers), verdicts = judge(result, scenarios);
  const modelHash = await sha256(canonical({ seed, version: SWEEP_VERSION, answers, scenarios, hints }));
  return { kernel: `aigov-sweep-${SWEEP_VERSION}`, seed, modelHash, metrics: result.metrics, verdicts, hints, passed: verdicts.every((v) => v.pass) };
}
/* One-line text for the learner's pack. */
export function receiptLine(rc) { const m = rc.metrics; return `SWEEP ${rc.kernel} seed ${rc.seed} hash ${rc.modelHash.slice(0, 8)}: found ${m.found} of ${m.total}, false alarms ${m.falseAlarms}, route accuracy ${Math.round(m.routeAccuracy * 100)} percent, data accuracy ${Math.round(m.dataAccuracy * 100)} percent, ${rc.passed ? 'passed' : 'not passed'}${rc.hints ? `, hints ${rc.hints}` : ''}.`; }
