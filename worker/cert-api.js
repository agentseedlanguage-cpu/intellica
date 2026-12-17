// Certificates: a Cloudflare Pages Function on the free plan, same origin (/api/cert/...).
// A learner who holds a valid access code and whose course record meets the criteria claims a certificate.
// It gets a credential ID, and anyone can look the ID up (the verify page does) to see who it was issued to and when.
// As with the leaderboard, learners are trusted: the record comes from the learner's own device.

import { courseKeyFor } from './pay-api.js';
import { handleVc, tierOf, vcEnabled } from './vc.js';
const ISSUABLE = { arc42: { lessons: 19, sections: 12, checks: 6, questions: 34 }, cybersecurity: { lessons: 28, sections: 28, checks: 5, questions: 84 }, 'cyber-foundations': { lessons: 15, sections: 15, checks: 6, questions: 67 }, 'cyber-application': { lessons: 14, sections: 14, checks: 6, questions: 54 }, 'cyber-architect': { lessons: 16, sections: 16, checks: 6, questions: 68 }, 'cyber-operations': { lessons: 18, sections: 18, checks: 6, questions: 84 }, 'cyber-assurance': { lessons: 20, sections: 20, checks: 6, questions: 92 }, 'cyber-governance': { lessons: 22, sections: 22, checks: 6, questions: 104 }, 'software-architecture-foundations': { lessons: 28, sections: 28, checks: 6, questions: 140 }, 'quality-decisions': { lessons: 20, sections: 20, checks: 6, questions: 100 }, 'agentic-architecture': { lessons: 16, sections: 16, checks: 6, questions: 48 }, 'architecture-governance': { lessons: 16, sections: 16, checks: 6, questions: 48 }, 'lead-architect': { lessons: 24, sections: 24, checks: 6, questions: 72 }, 'ai-governance-foundations': { lessons: 12, sections: 12, checks: 6, questions: 60 } }; // add a course here when it opens
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS certs (
    id TEXT PRIMARY KEY, course TEXT NOT NULL, name TEXT NOT NULL, issued INTEGER NOT NULL, record TEXT NOT NULL)`,
];
const json = (o, status = 200, cache = 'no-store') => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache, 'x-content-type-options': 'nosniff' } });
const bad = (m, s = 400) => json({ error: m }, s);
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // no 0/O/1/I
const newId = () => 'IC-' + [...crypto.getRandomValues(new Uint8Array(12))].map((b) => ALPHABET[b % 32]).join('');
const int = (v) => { const n = Math.floor(Number(v)); return Number.isFinite(n) && n >= 0 && n <= 100000 ? n : 0; };
const NAME = /^[^<>{}\\\u0000-\u001f]{2,60}$/u;

// The proof a browser sends is sha256('board-v1:' + the course key in its access code). arc42's key is the master key (compared with
// BOARD_PROOF); every other course has its own key derived from the master (see courseKeyFor), so its proof is worked out here.
async function proofFor(env, course) {
  if (course === 'arc42' || !env.SECRETS || !env.SECRETS.courseKey) return course === 'arc42' ? env.BOARD_PROOF : null;
  const key = await courseKeyFor(env.SECRETS.courseKey, course);
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('board-v1:' + key)));
  return btoa(String.fromCharCode(...h)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

let ready = null;
const ensure = (db) => ready || (ready = db.batch(SCHEMA.map((s) => db.prepare(s))).catch((e) => { ready = null; throw e; }));

async function issue(db, env, body, now) {
  const rule = ISSUABLE[body.course];
  if (!rule) return bad('This course does not issue certificates yet.', 404);
  const want = await proofFor(env, body.course);
  if (!want || body.proof !== want) return bad('This browser does not hold a valid access code.', 403);
  const name = String(body.name || '').trim().replace(/\s+/g, ' ');
  if (!NAME.test(name)) return bad('Enter the name to print on the certificate (2 to 60 characters).');
  const r = body.record || {};
  const rec = { lessons: int(r.lessons), lessonsTotal: rule.lessons, sections: int(r.sections), sectionsTotal: rule.sections, checks: int(r.checks), checksTotal: rule.checks, mastered: int(r.mastered), questions: rule.questions };
  if (body.listed === true) rec.listed = 1; // the learner's own opt-in to the public Hall of Achievement; nothing else is published
  if (rec.lessons < rule.lessons || rec.sections < rule.sections || rec.checks < rule.checks || rec.mastered < Math.ceil(0.7 * rule.questions)) return bad('The course record does not meet the criteria yet.', 422);
  const id = newId();
  await db.prepare('INSERT INTO certs (id, course, name, issued, record) VALUES (?, ?, ?, ?, ?)').bind(id, body.course, name, now, JSON.stringify(rec)).run();
  return json({ id, issued: now });
}

// Hall of Achievement: the learner opts in (or out) by holding the same proof that issued the certificate. The flag lives in the record
// JSON, so no schema change. Only name, course, date and ID are published, and every entry links to its public verify page.
async function setListed(db, env, body) {
  const id = String(body.id || '');
  if (!/^IC-[2-9A-HJ-NP-Z]{12}$/.test(id)) return bad('That is not a credential ID.');
  const r = await db.prepare('SELECT course, record FROM certs WHERE id = ?').bind(id).first();
  if (!r) return bad('No certificate has this ID.', 404);
  const want = await proofFor(env, r.course);
  if (!want || body.proof !== want) return bad('This browser does not hold a valid access code for that course.', 403);
  const rec = JSON.parse(r.record);
  if (body.listed === true) rec.listed = 1; else delete rec.listed;
  await db.prepare('UPDATE certs SET record = ? WHERE id = ?').bind(JSON.stringify(rec), id).run();
  return json({ id, listed: body.listed === true });
}

export async function hall(db, now = Date.now()) {
  const { results } = await db.prepare("SELECT id, course, name, issued FROM certs WHERE json_extract(record, '$.listed') = 1 ORDER BY issued ASC LIMIT 2000").all();
  const assessed = new Set(((await db.prepare('SELECT id FROM cert_tier').all().catch(() => ({ results: [] }))).results || []).map((x) => x.id));
  const by = new Map();
  for (const c of results) {
    const key = c.name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
    const e = by.get(key) || { name: c.name, certs: [] };
    if (!e.certs.some((x) => x.course === c.course)) e.certs.push({ id: c.id, course: c.course, issued: c.issued, assessed: assessed.has(c.id) });
    by.set(key, e);
  }
  const people = [...by.values()].map((e) => ({ name: e.name, count: e.certs.length, assessed: e.certs.filter((x) => x.assessed).length, last: Math.max(...e.certs.map((x) => x.issued)), certs: e.certs }));
  people.sort((a, b) => b.count - a.count || b.assessed - a.assessed || a.last - b.last);
  return { people: people.slice(0, 50), listed: results.length, at: now };
}

async function lookup(db, id, env) {
  if (!/^IC-[2-9A-HJ-NP-Z]{12}$/.test(id)) return bad('That is not a credential ID.', 404);
  const r = await db.prepare('SELECT * FROM certs WHERE id = ?').bind(id).first();
  if (!r) return bad('No certificate has this ID.', 404);
  return json({ id: r.id, course: r.course, name: r.name, issued: r.issued, record: JSON.parse(r.record), tier: await tierOf(db, r.id), vc: vcEnabled(env) }, 200, 'public, max-age=300');
}

export async function handle({ request, env }) {
  const db = env.DB;
  const route = new URL(request.url).pathname.replace(/^\/api\/cert\/?/, '').replace(/\/$/, '');
  if (!db) return bad('Certificates are not set up yet.', 503);
  try {
    await ensure(db);
    if (request.method === 'POST' && route === 'issue') return await issue(db, env, await request.json(), Date.now());
    if (request.method === 'GET' && route === 'hall') return json(await hall(db), 200, 'public, max-age=60');
    if (request.method === 'POST' && route === 'list') return await setListed(db, env, await request.json());
    if (route.startsWith('admin/') || route.startsWith('vc/')) return await handleVc({ db, env, request, route, now: Date.now(), origin: new URL(request.url).origin });
    if (request.method === 'GET' && route) return await lookup(db, route, env);
    return bad('Not found.', 404);
  } catch {
    return bad('Certificates are busy. Please try again in a moment.', 503);
  }
}
