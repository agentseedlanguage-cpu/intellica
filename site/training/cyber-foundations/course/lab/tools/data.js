// Pure helpers for the Level 1 practice tools of the Cyber Security Academy. Browser and tests both import this file (it is copied to the course as data.js).
// Everything here is synthetic. The tools teach reading and checking; they test nothing real.

/* ---------- Packet trace detective (lesson 4) ---------- */
export const TRACES = [
  { id: 'agent-server', title: 'The support agent’s server (the lab trace)', lines: [
    ['UDP/53', '10.0.2.15 to 10.0.0.2', 'DNS query A refunds.quayside.example', null],
    ['UDP/53', '10.0.0.2 to 10.0.2.15', 'DNS answer 10.0.5.20', null],
    ['TCP/443', '10.0.2.15 to 10.0.5.20', 'SYN, then SYN-ACK, then ACK', null],
    ['TLS 1.3', '10.0.2.15 to 10.0.5.20', 'ClientHello, server name refunds.quayside.example', null],
    ['TLS 1.3', '10.0.5.20 to 10.0.2.15', 'ServerHello and certificate for refunds.quayside.example, expires in 6 days', 'expiry'],
    ['HTTP', '10.0.2.15 to 10.0.9.30:80', 'GET /customers/export?token=abc123 (plain text, no DNS lookup beforehand)', 'plaintext'],
    ['TLS 1.3', '10.0.2.15 to 203.0.113.50', 'Server name metrics.example-tracker.test, 4.2 MB sent', 'egress'],
    ['UDP/53', '10.0.2.15 to 10.0.0.2', '40 TXT queries with 50-character random labels under data.quayside-sync.example', 'dnsexfil'],
  ] },
  { id: 'office', title: 'A front-desk laptop (a second trace to practise on)', lines: [
    ['UDP/53', '10.0.3.8 to 10.0.0.2', 'DNS query A helpdesk.quayside.example', null],
    ['UDP/53', '10.0.0.2 to 10.0.3.8', 'DNS answer 10.0.5.40', null],
    ['TLS 1.3', '10.0.3.8 to 10.0.5.40', 'ClientHello, server name helpdesk.quayside.example', null],
    ['TLS 1.0', '10.0.3.8 to 10.0.7.7', 'ClientHello to an old label printer, offers only TLS 1.0', 'oldtls'],
    ['TLS 1.3', '10.0.5.40 to 10.0.3.8', 'Certificate is for helpdesk.quayside.example; client was told to continue after a name warning on pay.quayside.example', 'nameignored'],
    ['HTTP', '10.0.3.8 to 10.0.5.40:80', 'GET /login redirects to https, then a normal encrypted session', null],
    ['HTTP', '10.0.3.8 to 10.0.5.41:80', 'POST /login with the username and password in plain text', 'plaintext'],
  ] },
];
export const TRACE_PROBLEMS = {
  expiry: { name: 'Certificate about to expire', fix: 'Automate renewal and alert well before expiry.' },
  plaintext: { name: 'Plain HTTP with a token in the address', fix: 'Use TLS, send tokens in a header, and connect by name.' },
  egress: { name: 'Unexpected outbound destination', fix: 'Default-deny outbound traffic and allow named destinations only.' },
  dnsexfil: { name: 'Data possibly hidden in DNS names', fix: 'Log DNS, alert on query length and rate, allow only named resolvers.' },
  oldtls: { name: 'Obsolete TLS version', fix: 'Retire or isolate the device; require TLS 1.2 or later.' },
  nameignored: { name: 'Certificate name warning overridden', fix: 'Never continue past a name mismatch; fix the address or the certificate.' },
};
export function scoreTrace(traceId, marked) {
  const t = TRACES.find((x) => x.id === traceId);
  const m = new Set(marked);
  const truth = t.lines.map((l, i) => (l[3] ? i : -1)).filter((i) => i >= 0);
  const hits = truth.filter((i) => m.has(i)), missed = truth.filter((i) => !m.has(i));
  const falseAlarms = [...m].filter((i) => !truth.includes(i));
  return { hits, missed, falseAlarms, perfect: !missed.length && !falseAlarms.length, problems: truth.map((i) => ({ line: i, ...TRACE_PROBLEMS[t.lines[i][3]] })) };
}

/* ---------- Permission matrix tester (lesson 6) ---------- */
export const PRINCIPALS = ['Customer', 'Support staff', 'Owner', 'Support agent', 'Refund service', 'Export job'];
export const ACTIONS = ['Read a customer record', 'Draft a reply', 'Refund up to $50', 'Refund over $50', 'Export the customer list', 'Change the refund limit'];
const cell = (p, a) => `${p}|${a}`;
/* The state the lab starts in: three machines share one admin account that can do everything except change the limit. */
export function startMatrix() {
  const m = {};
  for (const p of PRINCIPALS) for (const a of ACTIONS) m[cell(p, a)] = false;
  for (const p of ['Support agent', 'Refund service', 'Export job']) for (const a of ACTIONS) if (a !== 'Change the refund limit') m[cell(p, a)] = true;
  for (const a of ACTIONS) m[cell('Owner', a)] = true;
  return m;
}
export const NEGATIVE = [
  ['Support agent', 'Export the customer list', 'A tricked agent must not be able to export customers.'],
  ['Support agent', 'Change the refund limit', 'The agent must never move its own limit.'],
  ['Support agent', 'Refund over $50', 'Large refunds need a person.'],
  ['Customer', 'Refund up to $50', 'Customers ask; they do not act on the refund system.'],
  ['Export job', 'Refund up to $50', 'A reporting job has no reason to move money.'],
  ['Support staff', 'Export the customer list', 'Staff can help customers without holding the whole list.'],
];
export const UTILITY = [
  ['Support agent', 'Draft a reply', 'The agent’s main job must still work.'],
  ['Support staff', 'Refund up to $50', 'Staff must still handle small refunds.'],
  ['Owner', 'Export the customer list', 'The owner can still export, with an approval record.'],
  ['Support agent', 'Read a customer record', 'The agent needs the record to answer.'],
];
/* The model answer from the lesson: every other cell is an excess grant. */
export const MODEL = new Set([
  ['Support staff', 'Read a customer record'], ['Support staff', 'Draft a reply'], ['Support staff', 'Refund up to $50'],
  ['Owner', 'Read a customer record'], ['Owner', 'Refund over $50'], ['Owner', 'Export the customer list'], ['Owner', 'Change the refund limit'],
  ['Support agent', 'Read a customer record'], ['Support agent', 'Draft a reply'], ['Support agent', 'Refund up to $50'],
  ['Refund service', 'Refund up to $50'], ['Refund service', 'Refund over $50'], ['Export job', 'Export the customer list'],
].map(([p, a]) => cell(p, a)));
export function runMatrix(m) {
  const neg = NEGATIVE.map(([p, a, why]) => ({ p, a, why, pass: !m[cell(p, a)] }));
  const util = UTILITY.map(([p, a, why]) => ({ p, a, why, pass: Boolean(m[cell(p, a)]) }));
  const excess = Object.keys(m).filter((k) => m[k] && !MODEL.has(k)).map((k) => k.split('|'));
  return { neg, util, excess, allowed: Object.values(m).filter(Boolean).length,
    ok: neg.every((x) => x.pass) && util.every((x) => x.pass) };
}
export { cell };

/* ---------- Evidence hasher (lessons 7 and 11) ---------- */
export async function sha256Hex(input) {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : new Uint8Array(input);
  const d = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
/* "05:58:44" shown in a zone that is `offsetHours` from UTC (for example -4) becomes UTC. */
export function toUtc(hms, offsetHours) {
  const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(String(hms).trim());
  if (!m) return null;
  const secs = (Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3] || 0)) - Math.round(Number(offsetHours) * 3600);
  const day = 86400, w = ((secs % day) + day) % day, shift = Math.floor(secs / day);
  const p = (n) => String(n).padStart(2, '0');
  return { time: `${p(Math.floor(w / 3600))}:${p(Math.floor((w % 3600) / 60))}:${p(w % 60)}`, dayShift: shift };
}
export function registerRow(id, d) {
  const c = (s) => String(s || '').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
  return `| ${c(id)} | ${c(d.what)} | ${c(d.source)} | ${c(d.by)} | ${c(d.utc)} | ${c(d.hash)} | ${c(d.notes)} |`;
}
export const REGISTER_HEAD = ['| ID | What it is | Source | Collected by | Time (UTC) | SHA-256 | Notes |', '|---|---|---|---|---|---|---|'];
