// AI Governance inspection range v0.1: a seeded, deterministic inspector for a governance pack, in the style of the Architecture Range kernel
// (tools/range/kernel.mjs: same rng, canonical JSON, variant and receipt ideas; spec docs/platform/RANGE-KERNEL-BRIEF.md, row "AI Governance").
// Pure functions: no I/O, no clock, no Math.random. Dates are YYYY-MM-DD strings compared as text; time inside a scenario is in minutes from the start.
// WHAT IT MODELS: whether a pack's own records line up (obligation to control to evidence, high-risk use to approval, review dates) and whether a stated clock was met.
// WHAT IT CANNOT PROVE: that a control works, that the law says what the pack says it says, or that a regulator would accept the evidence. Clocks and thresholds are the learner's own inputs, never legal dates.
import { rng, canonical } from '../range/kernel.mjs';
export const INSPECT_VERSION = '0.1.0';
const round = (n, d = 3) => Math.round(n * 10 ** d) / 10 ** d;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/* pack: { uses:[{id,tier,owner}], obligations:[{id,owner,clocks?:[{party,hours}]}], controls:[{id,owner,covers:[ids],review:'YYYY-MM-DD',retrieveMinutes}], evidence:[{id,control,date}], approvals:[{use,date,by}] } */
export function validatePack(pack) {
  const errs = [];
  for (const k of ['uses', 'obligations', 'controls', 'evidence', 'approvals']) if (!Array.isArray(pack && pack[k])) errs.push(`${k} must be a list`);
  if (errs.length) return errs;
  const ids = new Set();
  for (const x of [...pack.uses, ...pack.obligations, ...pack.controls, ...pack.evidence]) { if (!x.id) errs.push('every record needs an id'); else if (ids.has(x.id)) errs.push(`duplicate id ${x.id}`); ids.add(x.id); }
  for (const u of pack.uses) if (!['High', 'Medium', 'Low'].includes(u.tier)) errs.push(`${u.id}: tier must be High, Medium or Low`);
  for (const c of pack.controls) { if (!DATE.test(c.review || '')) errs.push(`${c.id}: review must be YYYY-MM-DD`); for (const t of c.covers || []) if (!pack.uses.some((u) => u.id === t) && !pack.obligations.some((o) => o.id === t)) errs.push(`${c.id}: covers ${t}, which is not a use or an obligation`); }
  for (const e of pack.evidence) if (!pack.controls.some((c) => c.id === e.control)) errs.push(`${e.id}: evidence belongs to ${e.control}, which is not a control`);
  return errs;
}

/* request: { controls:[ids], deadlineMinutes, staff }   incident: { detectedAt, notified:[{party,at}] } (minutes)   asOf: 'YYYY-MM-DD' */
export function inspect({ pack, request = null, incident = null, asOf }) {
  const errs = validatePack(pack); if (!DATE.test(asOf || '')) errs.push('asOf must be YYYY-MM-DD');
  if (errs.length) return { errors: errs };
  const flags = [], has = (set, x) => set.some((y) => y === x);
  const withEvidence = new Set(pack.evidence.map((e) => e.control));
  const covered = (id) => pack.controls.filter((c) => (c.covers || []).includes(id));
  // traceability: obligation -> control -> evidence
  for (const o of pack.obligations) {
    const cs = covered(o.id);
    if (!cs.length) flags.push({ kind: 'OBLIGATION_UNCOVERED', item: o.id, message: `${o.id} has no control that covers it` });
    else if (!cs.some((c) => withEvidence.has(c.id))) flags.push({ kind: 'EVIDENCE_MISSING', item: o.id, message: `${o.id} is covered by ${cs.map((c) => c.id).join(', ')} but none has dated evidence` });
  }
  for (const u of pack.uses.filter((x) => x.tier === 'High')) {
    if (!pack.approvals.some((a) => a.use === u.id)) flags.push({ kind: 'HIGH_USE_UNAPPROVED', item: u.id, message: `${u.id} is High and has no approval record` });
    if (!covered(u.id).length) flags.push({ kind: 'HIGH_USE_NO_CONTROL', item: u.id, message: `${u.id} is High and no control covers it` });
  }
  for (const c of pack.controls) {
    if (!(c.covers || []).length) flags.push({ kind: 'CONTROL_ORPHAN', item: c.id, message: `${c.id} covers nothing` });
    if (c.review < asOf) flags.push({ kind: 'REVIEW_OVERDUE', item: c.id, message: `${c.id} review date ${c.review} is before ${asOf}` });
    if (c.owner === undefined || !String(c.owner).trim()) flags.push({ kind: 'CONTROL_NO_OWNER', item: c.id, message: `${c.id} has no owner` });
  }
  // evidence request: controls are fetched in parallel by `staff` people; time is the longest staff share
  let requestMinutes = null, requestOverrun = null;
  if (request) {
    const unknown = request.controls.filter((id) => !pack.controls.some((c) => c.id === id));
    for (const id of unknown) flags.push({ kind: 'REQUEST_UNKNOWN_CONTROL', item: id, message: `request names ${id}, which is not a control` });
    const times = request.controls.map((id) => (pack.controls.find((c) => c.id === id) || { retrieveMinutes: 0 }).retrieveMinutes).sort((a, b) => b - a);
    const lanes = Array.from({ length: Math.max(1, request.staff || 1) }, () => 0);
    for (const t of times) { lanes[lanes.indexOf(Math.min(...lanes))] += t; }
    requestMinutes = Math.max(...lanes);
    requestOverrun = Math.max(0, requestMinutes - request.deadlineMinutes);
    if (requestMinutes > request.deadlineMinutes) flags.push({ kind: 'REQUEST_LATE', item: 'request', message: `retrieving the evidence takes ${requestMinutes} minutes against a deadline of ${request.deadlineMinutes}` });
  }
  // notification clocks: each obligation clock names a party and hours from detection
  let late = 0, missing = 0;
  if (incident) for (const o of pack.obligations) for (const k of o.clocks || []) {
    const sent = incident.notified.find((n) => n.party === k.party);
    if (!sent) { missing++; flags.push({ kind: 'NOTICE_MISSING', item: `${o.id}/${k.party}`, message: `${k.party} was never notified (clock ${k.hours} h from detection)` }); }
    else if (sent.at - incident.detectedAt > k.hours * 60) { late++; flags.push({ kind: 'NOTICE_LATE', item: `${o.id}/${k.party}`, message: `${k.party} was notified ${sent.at - incident.detectedAt} minutes after detection against a clock of ${k.hours * 60}` }); }
  }
  const n = (kind) => flags.filter((f) => f.kind === kind).length;
  const metrics = {
    obligationsUncovered: n('OBLIGATION_UNCOVERED'), evidenceMissing: n('EVIDENCE_MISSING'), highUsesUnapproved: n('HIGH_USE_UNAPPROVED'), highUsesNoControl: n('HIGH_USE_NO_CONTROL'),
    controlsOrphan: n('CONTROL_ORPHAN'), reviewsOverdue: n('REVIEW_OVERDUE'), controlsNoOwner: n('CONTROL_NO_OWNER'), requestMinutes, requestOverrun, noticesLate: late, noticesMissing: missing,
    traceability: round(pack.obligations.length ? 1 - (n('OBLIGATION_UNCOVERED') + n('EVIDENCE_MISSING')) / pack.obligations.length : 1),
  };
  void has;
  return { flags, metrics, version: INSPECT_VERSION };
}

/* scenario: { id, label, metric, op, value }. A metric that is null (no request or incident given) fails, as in the kernel. */
export function judge(result, scenarios) {
  return scenarios.map((s) => { const v = result.metrics[s.metric]; const pass = v !== null && v !== undefined && (s.op === '<=' ? v <= s.value : s.op === '>=' ? v >= s.value : s.op === '==' ? v === s.value : false); return { id: s.id, label: s.label, value: v, pass }; });
}

/* variant: perturb the request deadline and retrieval times by up to 15%, deterministically, so assessed runs differ per learner and verify the same way. */
export function variant(base, seed) {
  const r = rng(seed), jig = (x) => Math.max(1, Math.round(x * (0.85 + r() * 0.3)));
  const pack = { ...base.pack, controls: base.pack.controls.map((c) => ({ ...c, retrieveMinutes: jig(c.retrieveMinutes || 1) })) };
  return { ...base, pack, request: base.request ? { ...base.request, deadlineMinutes: jig(base.request.deadlineMinutes) } : null };
}

export async function receipt({ pack, request, incident, asOf, seed, scenarios, sha256 }) {
  const input = { pack, request, incident, asOf, scenarios };
  const result = inspect({ pack, request, incident, asOf });
  const verdicts = result.errors ? [] : judge(result, scenarios);
  return { kernel: `aigov-inspect-${INSPECT_VERSION}`, seed, modelHash: await sha256(canonical(input)), metrics: result.metrics || null, verdicts, passed: verdicts.length > 0 && verdicts.every((v) => v.pass) };
}
