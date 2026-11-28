// Pure helpers for the Level 5 practice tools. Browser and tests both import this file (it is copied to the course as data.js).
// They check STRUCTURE only: whether decision-record links agree, whether a risk has a cause, an owner and a date. They cannot tell if a decision is wise.
const words = (t) => (String(t || '').match(/\S+/g) || []).length;
const DATE = /\d{4}-\d{2}-\d{2}/;
export const STATUSES = ['proposed', 'accepted', 'rejected', 'superseded', 'deprecated'];

/* A decision log, one record per line:  ADR-0012: Title. Status: accepted. Date: 2026-01-10. Supersedes: ADR-0003. Superseded by: ADR-0031. */
export function lintLog(text) {
  const recs = String(text || '').split('\n').map((l) => l.trim()).filter((l) => /^(?:[-*]\s*)?ADR-\d+/i.test(l)).map((l) => {
    const id = (l.match(/ADR-\d+/i) || [''])[0].toUpperCase();
    const status = ((l.match(/\bStatus:\s*([a-z]+)/i) || [, ''])[1] || '').toLowerCase();
    const date = (l.match(/\bDate:\s*(\d{4}-\d{2}-\d{2})/i) || [, ''])[1];
    const sup = (l.match(/\bSupersedes:\s*((?:ADR-\d+[,\s]*)+)/i) || [, ''])[1].match(/ADR-\d+/gi) || [];
    const by = (l.match(/\bSuperseded by:\s*(ADR-\d+)/i) || [, ''])[1].toUpperCase();
    return { id, status, date, supersedes: sup.map((x) => x.toUpperCase()), by };
  });
  const byId = new Map(recs.map((r) => [r.id, r]));
  const problems = [];
  const add = (id, msg) => problems.push({ id, msg });
  const seen = new Set();
  for (const r of recs) {
    if (seen.has(r.id)) add(r.id, 'Duplicate number. Numbers are never reused.'); seen.add(r.id);
    if (!STATUSES.includes(r.status)) add(r.id, `Status must be one of ${STATUSES.join(', ')}.`);
    if (!DATE.test(r.date)) add(r.id, 'No date. Add Date: YYYY-MM-DD.');
    if (r.status === 'superseded' && !r.by) add(r.id, 'Superseded, but no "Superseded by" link.');
    if (r.by && r.status !== 'superseded') add(r.id, `Has "Superseded by ${r.by}" but its status is ${r.status || 'missing'}.`);
    if (r.by) {
      const n = byId.get(r.by);
      if (!n) add(r.id, `Superseded by ${r.by}, which is not in the log.`);
      else if (!n.supersedes.includes(r.id)) add(r.id, `${r.by} does not say it supersedes ${r.id}. Links must agree both ways.`);
      else if (n.status === 'rejected' || n.status === 'proposed') add(r.id, `Superseded by ${r.by}, which is only ${n.status}. Keep the old record accepted until the new one is.`);
    }
    for (const s of r.supersedes) {
      const o = byId.get(s);
      if (!o) add(r.id, `Supersedes ${s}, which is not in the log.`);
      else if (o.by !== r.id) add(r.id, `Supersedes ${s}, but ${s} does not say it is superseded by ${r.id}.`);
      if (s === r.id) add(r.id, 'A record cannot supersede itself.');
    }
  }
  // two current records in one chain: an accepted record that is superseded by nobody but supersedes an accepted one
  for (const r of recs) for (const s of r.supersedes) { const o = byId.get(s); if (o && o.status === 'accepted') add(r.id, `${s} is still accepted although ${r.id} supersedes it.`); }
  // cycles
  for (const r of recs) { const path = new Set([r.id]); let c = r; while (c && c.by) { if (path.has(c.by)) { add(r.id, 'Supersession forms a loop.'); break; } path.add(c.by); c = byId.get(c.by); } }
  return { records: recs, problems, total: recs.length, ok: recs.length > 0 && problems.length === 0 };
}
export const LOG_EXAMPLE = [
  'ADR-0003: Use one shared database host. Status: superseded. Date: 2024-02-10. Superseded by: ADR-0031.',
  'ADR-0031: Give payouts its own database host. Status: accepted. Date: 2026-10-20. Supersedes: ADR-0003.',
  'ADR-0032: Add a disk space alert at 80 percent. Status: accepted. Date: 2026-10-21.'
].join('\n');
export const LOG_CASES = [
  { text: 'ADR-0003: Shared host. Status: superseded. Date: 2024-02-10.\nADR-0031: Own host. Status: accepted. Date: 2026-10-20. Supersedes: ADR-0003.', ok: false, why: 'ADR-0003 says it is superseded but does not name ADR-0031. The link must exist on both records.' },
  { text: LOG_EXAMPLE, ok: true, why: 'Statuses, dates and links agree both ways.' },
  { text: 'ADR-0007: Use queue. Status: accepted. Date: 2025-05-01.\nADR-0008: Use table. Status: accepted. Date: 2026-01-12. Supersedes: ADR-0007.', ok: false, why: 'ADR-0007 is still accepted and has no "Superseded by" link, so two records claim to be current.' },
  { text: 'ADR-0010: Use provider X. Status: accepted. Date: 2025-03-03.\nADR-0010: Use provider Y. Status: accepted. Date: 2026-03-03.', ok: false, why: 'Numbers are never reused. A change of mind is a new number that supersedes the old one.' }
];

/* A risk register, one risk per line:  RISK-1: Because <cause>, <event> may happen, leading to <effect>. Likelihood medium, impact high. RESPONSE: reduce. OWNER: Finance lead. REVIEW: 2027-01-15. */
export function lintRisks(text) {
  const rows = String(text || '').split('\n').map((l) => l.trim()).filter((l) => /^(?:[-*]\s*)?(?:\*\*)?RISK-\d+/i.test(l)).map((l) => {
    const id = (l.match(/RISK-\d+/i) || [''])[0].toUpperCase();
    const body = l.replace(/^(?:[-*]\s*)?(?:\*\*)?RISK-\d+\s*(?:\*\*)?\s*[:.\-]?\s*/i, '');
    const problems = [];
    if (!/\bbecause\b/i.test(body)) problems.push('No cause. Start with "Because ...".');
    if (!/\bleading to\b|\bresulting in\b|\bwhich would\b/i.test(body)) problems.push('No effect. Add "leading to ..." so the cost is clear.');
    if (!/\blikelihood\s+(low|medium|high)\b/i.test(body) || !/\bimpact\s+(low|medium|high|very high)\b/i.test(body)) problems.push('Rate "Likelihood low|medium|high, impact low|medium|high".');
    if (!/\bRESPONSE:\s*(reduce|accept|transfer|avoid)/i.test(body)) problems.push('Add RESPONSE: reduce, accept, transfer or avoid.');
    if (words((body.match(/\bOWNER:\s*([^.]*)/i) || [, ''])[1]) < 1) problems.push('No OWNER. Name one person or role who can act.');
    if (!new RegExp(`\\bREVIEW:\\s*${DATE.source}`, 'i').test(body)) problems.push('No REVIEW date in the form YYYY-MM-DD.');
    return { id, problems, finished: problems.length === 0 };
  });
  const finished = rows.filter((r) => r.finished).length;
  return { rows, finished, total: rows.length, ok: rows.length > 0 && finished === rows.length };
}
export const RISK_CASES = [
  { text: 'RISK-1: The payouts batch is fragile.', finished: false, why: 'No cause, effect, rating, response, owner or date.' },
  { text: 'RISK-2: Because one person understands the payouts batch, an absence over three days may stop vendor payouts, leading to late payments. Likelihood medium, impact high. RESPONSE: reduce. OWNER: Finance Tech lead. REVIEW: 2027-01-15.', finished: true, why: 'Cause, event, effect, rating, response, owner and date are all present.' },
  { text: 'RISK-3: Because the host has no disk alert, the disk may fill, leading to an outage. Likelihood low, impact high. RESPONSE: reduce. REVIEW: 2027-02-01.', finished: false, why: 'No owner. A risk nobody owns will not be acted on.' },
  { text: 'RISK-4: Because the contract ends in October, terms may rise, leading to higher cost. Likelihood medium, impact low. RESPONSE: accept. OWNER: Orders lead. REVIEW: soon.', finished: false, why: '"Soon" is not a date. Use YYYY-MM-DD.' }
];
export const RISK_EXAMPLE = RISK_CASES[1].text;
