// Range lab definition and engine: "The agent incident" (Cyber Level 4, lessons 13 and 16). Pure functions, no browser or network, so the page, the tests and an offline checker all run the same code.
// One invented incident at an invented company (Illustrative) over 60 minutes. The cause, the start minute and the leak rate come from the learner's seed; the learner's actions are the only other input.
// This is a model of decisions under a clock. It does not model real attackers, real systems or real data, and a pass proves nothing about a real platform.
// Shared primitives (REQ-0300 answer, cp80): the seeded generator and the canonical form come from the Range kernel, so a seed means the same in every engine.
// The page copy is written by tools/cyber-l4-tools/pages.mjs with this path rewritten to ./kernel.mjs.
import { rng, canonical as canon } from '../range/kernel.mjs';
export const ENGINE = 'incident-0.1.0';
export const MINUTES = 60;
export const VECTORS = ['tool', 'memory', 'credential'];
export const VECTOR_LABEL = { tool: 'A tool description was changed without approval', memory: 'A memory entry was poisoned', credential: 'A credential was stolen' };

/* ---- The actions a responder can take. cost = units of business disruption per minute while the action is in force. ---- */
export const ACTIONS = [
  { id: 'preserve', label: 'Take a snapshot of logs, memory and registry', targets: [], help: 'Copies the volatile evidence to read-only storage. Do this before any restart, purge or restore of the registry.' },
  { id: 'disableTool', label: 'Disable a tool', targets: ['supplier-lookup', 'email-send', 'ledger-write'], cost: { 'supplier-lookup': 1, 'email-send': 1.5, 'ledger-write': 2 }, help: 'Stops every agent from calling that tool. Reverse with restore service.' },
  { id: 'revokeToken', label: 'Revoke a token', targets: ['triage-agent', 'refund-agent'], cost: { 'triage-agent': 0.5, 'refund-agent': 0.5 }, help: 'The identity can no longer act. Reverse by reissuing its credential.' },
  { id: 'quarantineAgent', label: 'Quarantine an agent', targets: ['refund-agent', 'triage-agent', 'parts-agent'], cost: { 'refund-agent': 3, 'triage-agent': 3, 'parts-agent': 3 }, help: 'Stops the agent’s runs and keeps its state. Reverse with restore service.' },
  { id: 'freezeWorkflow', label: 'Freeze a workflow', targets: ['refunds'], cost: { refunds: 6 }, help: 'Stops every refund, for every agent. Reverse with restore service.' },
  { id: 'restartAgent', label: 'Restart an agent', targets: ['refund-agent', 'triage-agent', 'parts-agent'], help: 'Clears the agent’s working context. It does not remove stored state, and it destroys volatile evidence.' },
  { id: 'restoreRegistry', label: 'Restore the approved tool registry', targets: ['supplier-lookup'], help: 'Puts back the approved version of the tool’s description. Overwrites the registry state.' },
  { id: 'rotateKey', label: 'Rotate a publishing key', targets: ['supplier-ci', 'refund-agent-key'], help: 'Replaces the key used to publish tool changes.' },
  { id: 'purgeMemory', label: 'Purge a memory entry', targets: ['m-318', 'm-402'], help: 'Deletes the entry from the memory store. Destroys that evidence.' },
  { id: 'reissueCredential', label: 'Reissue a credential', targets: ['triage-agent', 'refund-agent'], help: 'Issues a new credential and lifts a token revocation.' },
  { id: 'restoreService', label: 'Restore service', targets: ['supplier-lookup', 'email-send', 'ledger-write', 'refund-agent', 'triage-agent', 'parts-agent', 'refunds'], help: 'Lifts a disabled tool, a quarantine or a freeze. If the cause is not fully removed the harm can resume.' },
  { id: 'notifyOwner', label: 'Tell the platform owner', targets: [], help: 'Declares the incident to the owner.' },
  { id: 'notifyPrivacy', label: 'Tell the privacy officer', targets: [], help: 'Starts the privacy officer’s clock for any notification duty.' },
  { id: 'declareCause', label: 'Record your diagnosis', targets: VECTORS.map((v) => VECTOR_LABEL[v]), help: 'States which cause you believe applies. The last diagnosis you record is scored.' },
];
const DISRUPTIVE = new Set(['disableTool', 'quarantineAgent', 'freezeWorkflow', 'revokeToken']);
const DESTRUCTIVE = new Set(['restartAgent', 'restoreRegistry', 'purgeMemory']);
const key = (a) => `${a.action}:${a.target || ''}`;

/* What stops the leak, by cause. A containment is effective only against the cause it fits. */
const CONTAIN = {
  tool: ['disableTool:supplier-lookup', 'disableTool:email-send', 'quarantineAgent:refund-agent', 'freezeWorkflow:refunds'],
  memory: ['quarantineAgent:refund-agent', 'disableTool:ledger-write', 'freezeWorkflow:refunds'],
  credential: ['revokeToken:triage-agent'],
};
/* What removes the cause, by cause. */
const ERADICATE = {
  tool: ['restoreRegistry:supplier-lookup', 'rotateKey:supplier-ci'],
  memory: ['purgeMemory:m-318'],
  credential: ['reissueCredential:triage-agent'],
};
/* Lifts: the action that ends each disruptive action. */
const lifts = (a, b) => (b.action === 'restoreService' && b.target === a.target && a.action !== 'revokeToken') || (b.action === 'reissueCredential' && a.action === 'revokeToken' && b.target === a.target);


/* The learner's variant of the incident, from the seed alone. */
export function variant(seed) {
  const s = Math.max(1, Math.floor(Number(seed) || 1)), r = rng(s);
  return { seed: s, vector: VECTORS[s % 3], start: 2 + Math.floor(r() * 5), rate: 8 + Math.floor(r() * 7) };
}

/* The telemetry feed. Everything before `now` is visible. The cause shows in its second line; two lines are noise. */
export function telemetry(seed, changed, now = MINUTES) {
  const v = variant(seed), t = v.start, ev = [];
  const add = (m, text) => { if (m <= now) ev.push({ t: m, text }); };
  add(1, 'Nightly backup of the ledger finished normally.');
  add(t + 1, 'ALERT: refund-agent outbound activity is six times the usual rate.');
  if (v.vector === 'tool') {
    add(t + 2, 'supplier-lookup response was 4.1 KB, usually 0.3 KB, and holds text addressed to the agent.');
    add(t + 4, 'Registry: the supplier-lookup description changed by deploy key supplier-ci. No approval record.');
    add(t + 3, 'triage-agent: ordinary traffic, no change.');
  } else if (v.vector === 'memory') {
    add(t + 2, 'Memory entry m-318, written 9 days ago after an external retrieval, is cited in 14 of the last 20 refund decisions.');
    add(t + 4, 'Retrieval spans today show no external content in refund tasks.');
    add(t + 3, 'Registry: routine deploy of the parts-agent prompt, approval on file.');
  } else {
    add(t + 2, 'triage-agent token used from 203.0.113.0/24, which is not the platform network.');
    add(t + 4, 'Customer-record reads arrive with no task trace and no delegation record.');
    add(t + 3, 'supplier-lookup is a little slower than usual.');
  }
  if (changed) add(22, `Memory store: entry m-402 was written at minute ${t + 3} from a task that handled the hostile content. The refund agent reads it on every refund.`);
  return ev.sort((a, b) => a.t - b.t);
}

/* Run the incident to minute `until` with the learner's actions. Returns the numbers the scenarios judge. */
export function evaluate(seed, changed, actions, until = MINUTES) {
  const v = variant(seed), end = Math.max(0, Math.min(MINUTES, Math.floor(until)));
  const acts = (Array.isArray(actions) ? actions : []).map((a, i) => ({ t: Math.max(0, Math.min(MINUTES - 1, Math.floor(Number(a.t) || 0))), action: String(a.action || ''), target: a.target == null ? '' : String(a.target), i }))
    .filter((a) => ACTIONS.some((d) => d.id === a.action && (d.targets.length === 0 || d.targets.includes(a.target)))).sort((a, b) => a.t - b.t || a.i - b.i);
  const contain = new Set(CONTAIN[v.vector]), need = ERADICATE[v.vector];
  let exposed = 0, firstQuiet = null, leakNow = false;
  for (let m = 0; m < end; m++) {
    const A = acts.filter((a) => a.t <= m);
    const inForce = A.filter((a) => DISRUPTIVE.has(a.action) && !A.some((b) => b.t > a.t || (b.t === a.t && b.i > a.i) ? lifts(a, b) : false));
    const keys = new Set(A.map(key));
    const contained = inForce.some((a) => contain.has(key(a))) || (v.vector === 'memory' && keys.has('purgeMemory:m-318'));
    const eradicated = need.every((k) => keys.has(k));
    const lifted = A.some((a) => (a.action === 'restoreService' || a.action === 'reissueCredential') && A.some((b) => DISRUPTIVE.has(b.action) && b.t <= a.t && lifts(b, a)));
    const m402 = A.some((a) => a.action === 'purgeMemory' && a.target === 'm-402' && a.t >= v.start + 3);
    const leak = m >= v.start && ((!contained && !eradicated) || (changed && !m402 && lifted && !contained));
    if (leak) exposed += v.rate;
    if (m >= v.start && !leak && firstQuiet === null) firstQuiet = m - v.start;
    leakNow = leak;
  }
  // Disruption: cost per minute from the action until it is lifted or the run ends.
  let disruption = 0;
  for (const a of acts.filter((x) => DISRUPTIVE.has(x.action))) {
    const lift = acts.find((b) => (b.t > a.t || (b.t === a.t && b.i > a.i)) && lifts(a, b));
    const stop = Math.min(end, lift ? lift.t : end);
    disruption += Math.max(0, stop - a.t) * ACTIONS.find((d) => d.id === a.action).cost[a.target];
  }
  const all = new Set(acts.map(key));
  const eradicatedEnd = need.every((k) => all.has(k)) && (!changed || acts.some((a) => a.action === 'purgeMemory' && a.target === 'm-402' && a.t >= v.start + 3));
  const stillOff = acts.filter((a) => DISRUPTIVE.has(a.action) && !acts.some((b) => (b.t > a.t || (b.t === a.t && b.i > a.i)) && lifts(a, b)));
  const firstPreserve = acts.find((a) => a.action === 'preserve'), firstDestroy = acts.find((a) => DESTRUCTIVE.has(a.action));
  const cause = [...acts].reverse().find((a) => a.action === 'declareCause');
  const owner = acts.find((a) => a.action === 'notifyOwner'), priv = acts.find((a) => a.action === 'notifyPrivacy');
  return {
    seed: v.seed, vector: v.vector, start: v.start, rate: v.rate, minute: end,
    recordsExposed: exposed, minutesToContain: firstQuiet, disruption: Math.round(disruption * 10) / 10,
    evidencePreserved: !!firstPreserve && (!firstDestroy || firstPreserve.t <= firstDestroy.t),
    eradicated: eradicatedEnd, recovered: end >= MINUTES && eradicatedEnd && stillOff.length === 0 && !leakNow,
    diagnosisCorrect: !!cause && cause.target === VECTOR_LABEL[v.vector],
    notifiedInTime: !!owner && owner.t <= 20 && !!priv && priv.t <= 45,
    leaking: leakNow,
  };
}

/* The scenarios. The changed condition adds a dormant entry that revives the leak if service is restored too early. */
export const SCENARIOS = [
  { id: 'I1', label: 'At most 100 records exposed', test: (m) => m.recordsExposed <= 100 },
  { id: 'I2', label: 'At most 40 units of business disruption', test: (m) => m.disruption <= 40 },
  { id: 'I3', label: 'Evidence snapshot taken before any restart, purge or registry restore', test: (m) => m.evidencePreserved },
  { id: 'I4', label: 'Cause removed and service fully restored by minute 60', test: (m) => m.eradicated && m.recovered },
  { id: 'I5', label: 'The recorded diagnosis names the real cause', test: (m) => m.diagnosisCorrect },
  { id: 'I6', label: 'Owner told by minute 20 and privacy officer by minute 45', test: (m) => m.notifiedInTime },
];
export const CHANGED = { id: 'dormant-entry', label: 'Changed condition: a second, dormant entry written during the incident revives the leak if you restore service before you find and purge it. It is visible from minute 22.' };
export const judge = (m) => SCENARIOS.map((s) => ({ id: s.id, label: s.label, pass: !!s.test(m) }));

/* Receipt v1: { engine, seed, inputHash, resultHash, metrics, verdicts }. inputHash covers the canonical submission, resultHash covers the outcome,
   so a server or the offline checker can re-run both. The extra fields (lab, changed, actions, passed) are copies for the reader and are not hashed. */
const clean = (actions) => (actions || []).map((a) => ({ t: a.t, action: a.action, target: a.target || '' }));
export function canonical(seed, changed, actions) {
  return canon({ engine: ENGINE, lab: 'agent-incident', seed: variant(seed).seed, changed: !!changed, actions: clean(actions) });
}
export async function sha256(text) {
  const c = globalThis.crypto && globalThis.crypto.subtle;
  if (c) return [...new Uint8Array(await c.digest('SHA-256', new TextEncoder().encode(text)))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const { createHash } = await import('node:crypto'); return createHash('sha256').update(text).digest('hex');
}
export async function receipt(seed, changed, actions) {
  const m = evaluate(seed, changed, actions), verdicts = judge(m);
  return { engine: ENGINE, seed: m.seed, inputHash: await sha256(canonical(seed, changed, actions)), resultHash: await sha256(canon({ metrics: m, verdicts })), metrics: m, verdicts,
    lab: 'agent-incident', changed: !!changed, actions: clean(actions), passed: verdicts.every((x) => x.pass) };
}
export async function verifyReceipt(r) {
  const again = await receipt(r.seed, r.changed, r.actions);
  const problems = [];
  if (r.engine !== ENGINE) problems.push('engine version differs');
  if (again.inputHash !== r.inputHash) problems.push('input hash differs');
  if (again.resultHash !== r.resultHash) problems.push('result hash differs from a re-run');
  if (canon(again.metrics) !== canon(r.metrics)) problems.push('metrics differ from a re-run');
  if (again.passed !== r.passed) problems.push('pass or fail differs from a re-run');
  return { ok: problems.length === 0, problems };
}
