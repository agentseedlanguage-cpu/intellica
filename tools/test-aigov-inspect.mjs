// Tests for the AI Governance inspection range v0.1. Positive control plus negative cases for every flag, determinism, variants and the receipt.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { inspect, judge, variant, receipt, validatePack } from './aigov-range/inspect.mjs';
const sha256 = async (s) => createHash('sha256').update(s).digest('hex');
// Illustrative pack (invented): a small food-ordering business. Clocks are the pack's own inputs, not legal dates.
const clean = () => ({
  uses: [{ id: 'AI-1', tier: 'High', owner: 'recruiting lead' }, { id: 'AI-2', tier: 'Medium', owner: 'finance lead' }],
  obligations: [{ id: 'OBL-1', owner: 'head of product', clocks: [{ party: 'regulator', hours: 72 }, { party: 'partner', hours: 24 }] }, { id: 'OBL-2', owner: 'finance lead' }],
  controls: [
    { id: 'CTRL-1', owner: 'recruiting lead', covers: ['AI-1', 'OBL-1'], review: '2027-03-01', retrieveMinutes: 20 },
    { id: 'CTRL-2', owner: 'finance lead', covers: ['AI-2', 'OBL-2'], review: '2027-06-01', retrieveMinutes: 15 },
  ],
  evidence: [{ id: 'E-1', control: 'CTRL-1', date: '2026-11-20' }, { id: 'E-2', control: 'CTRL-2', date: '2026-11-21' }],
  approvals: [{ use: 'AI-1', date: '2026-10-01', by: 'operations director' }],
});
const base = () => ({ pack: clean(), request: { controls: ['CTRL-1', 'CTRL-2'], deadlineMinutes: 60, staff: 2 }, incident: { detectedAt: 0, notified: [{ party: 'regulator', at: 600 }, { party: 'partner', at: 300 }] }, asOf: '2026-12-01' });
const scenarios = [
  { id: 'T1', label: 'every obligation traced to a control with evidence', metric: 'traceability', op: '>=', value: 1 },
  { id: 'T2', label: 'no high-risk use without approval', metric: 'highUsesUnapproved', op: '==', value: 0 },
  { id: 'T3', label: 'evidence produced within the deadline', metric: 'requestOverrun', op: '<=', value: 0 },
  { id: 'T4', label: 'no late or missing notices', metric: 'noticesLate', op: '==', value: 0 },
];
const kinds = (b) => inspect(b).flags.map((f) => f.kind);
// positive control: the clean pack raises no flags and passes every scenario
const r0 = inspect(base());
assert.deepEqual(r0.flags, [], JSON.stringify(r0.flags));
assert.ok(judge(r0, scenarios).every((v) => v.pass));
assert.equal(r0.metrics.requestMinutes, 20, 'two staff share the work: the longest lane is 20 minutes');
// negative cases, one per flag
let b = base(); b.pack.controls[1].covers = ['AI-2']; assert.ok(kinds(b).includes('OBLIGATION_UNCOVERED'), 'an obligation with no control');
b = base(); b.pack.evidence = b.pack.evidence.filter((e) => e.control !== 'CTRL-2'); assert.ok(kinds(b).includes('EVIDENCE_MISSING'), 'a control with no evidence');
b = base(); b.pack.approvals = []; assert.ok(kinds(b).includes('HIGH_USE_UNAPPROVED') && !judge(inspect(b), scenarios)[1].pass, 'a High use with no approval');
b = base(); b.pack.controls[0].covers = ['OBL-1']; assert.ok(kinds(b).includes('HIGH_USE_NO_CONTROL'), 'a High use no control covers');
b = base(); b.pack.controls.push({ id: 'CTRL-3', owner: 'x', covers: [], review: '2027-01-01', retrieveMinutes: 5 }); assert.ok(kinds(b).includes('CONTROL_ORPHAN'), 'an orphan control');
b = base(); b.pack.controls[0].review = '2026-11-30'; assert.ok(kinds(b).includes('REVIEW_OVERDUE'), 'an overdue review');
b = base(); b.pack.controls[0].owner = ' '; assert.ok(kinds(b).includes('CONTROL_NO_OWNER'), 'a control with no owner');
b = base(); b.request.staff = 1; assert.equal(inspect(b).metrics.requestMinutes, 35, 'one person fetches both: 35 minutes'); assert.ok(!kinds(b).includes('REQUEST_LATE'), '35 minutes is inside a 60 minute deadline');
b = base(); b.request.staff = 1; b.request.deadlineMinutes = 30; assert.ok(kinds(b).includes('REQUEST_LATE') && !judge(inspect(b), scenarios)[2].pass, 'a request answered too late');
b = base(); b.request.controls.push('CTRL-9'); assert.ok(kinds(b).includes('REQUEST_UNKNOWN_CONTROL'), 'a request for a control that does not exist');
b = base(); b.incident.notified[0].at = 5000; assert.ok(kinds(b).includes('NOTICE_LATE') && !judge(inspect(b), scenarios)[3].pass, 'a late notice');
b = base(); b.incident.notified = b.incident.notified.slice(1); assert.ok(kinds(b).includes('NOTICE_MISSING'), 'a missing notice');
// a scenario on a metric that was not measured fails rather than passing silently
assert.equal(judge(inspect({ ...base(), request: null }), [{ id: 'X', label: 'x', metric: 'requestOverrun', op: '<=', value: 0 }])[0].pass, false);
// validation refuses a broken pack with plain messages
assert.ok(validatePack({ uses: [], obligations: [], controls: [{ id: 'C', review: 'soon', covers: ['Z'] }], evidence: [], approvals: [] }).length >= 2);
assert.ok(inspect({ ...base(), asOf: 'today' }).errors.length >= 1);
assert.ok(validatePack({ ...clean(), uses: [{ id: 'AI-1', tier: 'Critical' }, { id: 'AI-1', tier: 'High' }] }).some((e) => /duplicate/.test(e)));
// determinism and variants
assert.deepEqual(inspect(base()), inspect(base()));
const v1 = variant(base(), 7), v2 = variant(base(), 7), v3 = variant(base(), 8);
assert.deepEqual(v1, v2); assert.notDeepEqual(v1, v3);
for (const c of v1.pack.controls) { const o = base().pack.controls.find((x) => x.id === c.id); assert.ok(c.retrieveMinutes >= o.retrieveMinutes * 0.84 && c.retrieveMinutes <= o.retrieveMinutes * 1.16 + 1, 'within 15 percent'); }
assert.ok(judge(inspect(v1), scenarios).every((v) => v.pass), 'a clean pack still passes a variant, so assessed runs verify the same way');
// receipt: stable hash, changes when the input changes, fails when a scenario fails
const a = await receipt({ ...base(), seed: 7, scenarios, sha256 }), a2 = await receipt({ ...base(), seed: 7, scenarios, sha256 });
assert.deepEqual(a, a2); assert.equal(a.passed, true); assert.match(a.modelHash, /^[0-9a-f]{64}$/);
b = base(); b.pack.approvals = [];
const bad = await receipt({ ...b, seed: 7, scenarios, sha256 }); assert.notEqual(bad.modelHash, a.modelHash); assert.equal(bad.passed, false);
console.log('ai governance inspection range: ok');
