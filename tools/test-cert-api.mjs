// Runs the real certificate API against a real SQLite database (node:sqlite) wearing a D1-shaped wrapper.
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { handle } from '../worker/cert-api.js';

const sqlite = new DatabaseSync(':memory:');
const stmt = (sql, args = []) => ({
  bind: (...a) => stmt(sql, a),
  first: async () => sqlite.prepare(sql).get(...args) ?? null,
  run: async () => { sqlite.prepare(sql).run(...args); return {}; },
  _run: () => sqlite.prepare(sql).run(...args),
});
const DB = { prepare: (sql) => stmt(sql), batch: async (l) => { for (const s of l) s._run(); return []; } };
const env = { DB, BOARD_PROOF: 'p1' };
const call = async (method, path, body, e = env) => {
  const res = await handle({ request: new Request('https://x.test' + path, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }), env: e });
  return { status: res.status, body: await res.json() };
};
const good = { course: 'arc42', name: 'Ada Lovelace', proof: 'p1', record: { lessons: 19, sections: 12, checks: 6, mastered: 30 } };

assert.equal((await call('POST', '/api/cert/issue', good, {})).status, 503, 'no database: says so');
assert.equal((await call('POST', '/api/cert/issue', { ...good, proof: 'no' })).status, 403, 'wrong proof');
assert.equal((await call('POST', '/api/cert/issue', good, { DB })).status, 403, 'no proof configured: nobody can claim');
assert.equal((await call('POST', '/api/cert/issue', { ...good, course: 'data-analytics' })).status, 404, 'courses that are not open issue nothing');
assert.equal((await call('POST', '/api/cert/issue', { ...good, name: '<script>' })).status, 400, 'markup in a name is refused');
assert.equal((await call('POST', '/api/cert/issue', { ...good, name: 'A' })).status, 400);
for (const bad of [{ lessons: 18 }, { sections: 11 }, { checks: 5 }, { mastered: 23 }]) {
  assert.equal((await call('POST', '/api/cert/issue', { ...good, record: { ...good.record, ...bad } })).status, 422, 'the criteria are enforced: ' + JSON.stringify(bad));
}
const r = await call('POST', '/api/cert/issue', good);
assert.equal(r.status, 200); assert.match(r.body.id, /^IC-[2-9A-HJ-NP-Z]{12}$/);
const got = await call('GET', '/api/cert/' + r.body.id);
assert.equal(got.status, 200); assert.equal(got.body.name, 'Ada Lovelace'); assert.equal(got.body.course, 'arc42');
assert.deepEqual(got.body.record, { lessons: 19, lessonsTotal: 19, sections: 12, sectionsTotal: 12, checks: 6, checksTotal: 6, mastered: 30, questions: 34 }, 'the record shows the real totals, not what the browser claimed');
assert.equal((await call('GET', '/api/cert/IC-AAAAAAAAAAAA')).status, 404, 'unknown id');
assert.equal((await call('GET', '/api/cert/not-an-id')).status, 404);
const two = await call('POST', '/api/cert/issue', good);
assert.notEqual(two.body.id, r.body.id, 'every certificate has its own ID');
console.log('certificate api: all checks passed');

// cybersecurity: its proof comes from its own derived key, and the arc42 proof does not open it
{
  const crypto = await import('node:crypto');
  const master = crypto.randomBytes(32);
  const derived = crypto.createHmac('sha256', master).update('course:cybersecurity').digest('base64url');
  const proof = (k) => crypto.createHash('sha256').update('board-v1:' + k).digest('base64url');
  const e2 = { DB, BOARD_PROOF: proof(master.toString('base64url')), SECRETS: { courseKey: master.toString('base64url') } };
  const cy = { course: 'cybersecurity', name: 'Cy Buyer', proof: proof(derived), record: { lessons: 28, sections: 28, checks: 5, mastered: 59 } };
  const ok = await call('POST', '/api/cert/issue', cy, e2);
  assert.equal(ok.status, 200, JSON.stringify(ok.body));
  assert.equal((await call('POST', '/api/cert/issue', { ...cy, proof: proof(master.toString('base64url')) }, e2)).status, 403, 'the arc42 key does not claim a cybersecurity certificate');
  assert.equal((await call('POST', '/api/cert/issue', { ...cy, record: { ...cy.record, lessons: 27 } }, e2)).status, 422);
  assert.equal((await call('POST', '/api/cert/issue', { ...good, proof: e2.BOARD_PROOF }, e2)).status, 200, 'arc42 still works with secrets present');
  const total = JSON.parse((await import('node:fs')).readFileSync('site/training/cybersecurity/course/data/board-index.json', 'utf8')).total;
  assert.equal(total, 84, 'quiz total in the course matches the certificate rule');
}
// cyber-operations: its own derived key, its own counts
{
  const crypto = await import('node:crypto');
  const master = crypto.randomBytes(32);
  const key = (id) => crypto.createHmac('sha256', master).update('course:' + id).digest('base64url');
  const proof = (k) => crypto.createHash('sha256').update('board-v1:' + k).digest('base64url');
  const e3 = { DB, BOARD_PROOF: proof(master.toString('base64url')), SECRETS: { courseKey: master.toString('base64url') } };
  const ca = { course: 'cyber-operations', name: 'Ops Buyer', proof: proof(key('cyber-operations')), record: { lessons: 18, sections: 18, checks: 6, mastered: 60 } };
  const ok = await call('POST', '/api/cert/issue', ca, e3);
  assert.equal(ok.status, 200, JSON.stringify(ok.body));
  for (const other of ['cybersecurity', 'cyber-foundations', 'cyber-application', 'cyber-architect']) assert.equal((await call('POST', '/api/cert/issue', { ...ca, proof: proof(key(other)) }, e3)).status, 403, other + ' key does not claim a Level 4 certificate');
  assert.equal((await call('POST', '/api/cert/issue', { ...ca, record: { ...ca.record, lessons: 17 } }, e3)).status, 422);
  // the 84 questions are counted from source in test-cyber-l4.mjs, which runs before any build
}
// cyber-assurance: its own derived key, its own counts
{
  const crypto = await import('node:crypto');
  const master = crypto.randomBytes(32);
  const key = (id) => crypto.createHmac('sha256', master).update('course:' + id).digest('base64url');
  const proof = (k) => crypto.createHash('sha256').update('board-v1:' + k).digest('base64url');
  const e3 = { DB, BOARD_PROOF: proof(master.toString('base64url')), SECRETS: { courseKey: master.toString('base64url') } };
  const ca = { course: 'cyber-assurance', name: 'Assure Buyer', proof: proof(key('cyber-assurance')), record: { lessons: 20, sections: 20, checks: 6, mastered: 70 } };
  const ok = await call('POST', '/api/cert/issue', ca, e3);
  assert.equal(ok.status, 200, JSON.stringify(ok.body));
  for (const other of ['cybersecurity', 'cyber-foundations', 'cyber-application', 'cyber-architect', 'cyber-operations']) assert.equal((await call('POST', '/api/cert/issue', { ...ca, proof: proof(key(other)) }, e3)).status, 403, other + ' key does not claim a Level 5 certificate');
  assert.equal((await call('POST', '/api/cert/issue', { ...ca, record: { ...ca.record, lessons: 19 } }, e3)).status, 422);
  // the question total is counted from source in test-cyber-l5.mjs, which runs before any build
}
// cyber-governance: its own derived key, its own counts
{
  const crypto = await import('node:crypto');
  const master = crypto.randomBytes(32);
  const key = (id) => crypto.createHmac('sha256', master).update('course:' + id).digest('base64url');
  const proof = (k) => crypto.createHash('sha256').update('board-v1:' + k).digest('base64url');
  const e3 = { DB, BOARD_PROOF: proof(master.toString('base64url')), SECRETS: { courseKey: master.toString('base64url') } };
  const ca = { course: 'cyber-governance', name: 'Govern Buyer', proof: proof(key('cyber-governance')), record: { lessons: 22, sections: 22, checks: 6, mastered: 80 } };
  const ok = await call('POST', '/api/cert/issue', ca, e3);
  assert.equal(ok.status, 200, JSON.stringify(ok.body));
  for (const other of ['cybersecurity', 'cyber-foundations', 'cyber-application', 'cyber-architect', 'cyber-operations', 'cyber-assurance']) assert.equal((await call('POST', '/api/cert/issue', { ...ca, proof: proof(key(other)) }, e3)).status, 403, other + ' key does not claim a Level 6 certificate');
  assert.equal((await call('POST', '/api/cert/issue', { ...ca, record: { ...ca.record, lessons: 21 } }, e3)).status, 422);
  // the question total is counted from source in test-cyber-l5.mjs, which runs before any build
}
// cyber-architect: its own derived key, its own counts
{
  const crypto = await import('node:crypto');
  const master = crypto.randomBytes(32);
  const key = (id) => crypto.createHmac('sha256', master).update('course:' + id).digest('base64url');
  const proof = (k) => crypto.createHash('sha256').update('board-v1:' + k).digest('base64url');
  const e3 = { DB, BOARD_PROOF: proof(master.toString('base64url')), SECRETS: { courseKey: master.toString('base64url') } };
  const ca = { course: 'cyber-architect', name: 'Arch Buyer', proof: proof(key('cyber-architect')), record: { lessons: 16, sections: 16, checks: 6, mastered: 50 } };
  const ok = await call('POST', '/api/cert/issue', ca, e3);
  assert.equal(ok.status, 200, JSON.stringify(ok.body));
  for (const other of ['cybersecurity', 'cyber-foundations', 'cyber-application']) assert.equal((await call('POST', '/api/cert/issue', { ...ca, proof: proof(key(other)) }, e3)).status, 403, other + ' key does not claim a Level 3 certificate');
  assert.equal((await call('POST', '/api/cert/issue', { ...ca, record: { ...ca.record, lessons: 15 } }, e3)).status, 422);
  // the 68 questions are counted from source in test-cyber-l3.mjs, which runs before any build
}
// cyber-application: its own derived key, its own counts
{
  const crypto = await import('node:crypto');
  const master = crypto.randomBytes(32);
  const key = (id) => crypto.createHmac('sha256', master).update('course:' + id).digest('base64url');
  const proof = (k) => crypto.createHash('sha256').update('board-v1:' + k).digest('base64url');
  const e2 = { DB, BOARD_PROOF: proof(master.toString('base64url')), SECRETS: { courseKey: master.toString('base64url') } };
  const ca = { course: 'cyber-application', name: 'App Buyer', proof: proof(key('cyber-application')), record: { lessons: 14, sections: 14, checks: 6, mastered: 40 } };
  const ok = await call('POST', '/api/cert/issue', ca, e2);
  assert.equal(ok.status, 200, JSON.stringify(ok.body));
  for (const other of ['cybersecurity', 'cyber-foundations']) assert.equal((await call('POST', '/api/cert/issue', { ...ca, proof: proof(key(other)) }, e2)).status, 403, other + ' key does not claim a Level 2 certificate');
  assert.equal((await call('POST', '/api/cert/issue', { ...ca, record: { ...ca.record, lessons: 13 } }, e2)).status, 422);
  // the 54 questions are counted from source in test-cyber-l2.mjs, which runs before any build
}
{
  const crypto = await import('node:crypto');
  const master = crypto.randomBytes(32);
  const derived = crypto.createHmac('sha256', master).update('course:quality-decisions').digest('base64url');
  const proof = (k) => crypto.createHash('sha256').update('board-v1:' + k).digest('base64url');
  const e2 = { DB, BOARD_PROOF: proof(master.toString('base64url')), SECRETS: { courseKey: master.toString('base64url') } };
  const q = { course: 'quality-decisions', name: 'Q Buyer', proof: proof(derived), record: { lessons: 20, sections: 20, checks: 6, mastered: 70 } };
  assert.equal((await call('POST', '/api/cert/issue', q, e2)).status, 200);
  assert.equal((await call('POST', '/api/cert/issue', { ...q, record: { ...q.record, checks: 5 } }, e2)).status, 422);
  assert.equal((await call('POST', '/api/cert/issue', { ...q, proof: proof(master.toString('base64url')) }, e2)).status, 403);
  const total = JSON.parse((await import('node:fs')).readFileSync('site/training/quality-decisions/course/data/board-index.json', 'utf8')).total;
  assert.equal(total, 100, 'quiz total in the Level 3 course matches the certificate rule');
}
{
  // Policy: what a certificate attests is a self-reported record. The public copy and the ledger must say so, and the worker must not claim more.
  const fs = await import('node:fs');
  const cat = JSON.parse(fs.readFileSync('site/training/catalog.json', 'utf8'));
  assert.match(cat.certificate.scope, /self-reported/, 'the certificate scope says the record is self-reported');
  assert.match(cat.certificate.scope, /not accredited/, 'the certificate scope says it is not accredited');
  const claims = JSON.parse(fs.readFileSync('training-private/cybersecurity-claims.json', 'utf8'));
  assert.match(claims.certificate.attests, /self-reported/, 'the claims ledger says what the certificate attests');
  const w = fs.readFileSync('worker/cert-api.js', 'utf8');
  assert.ok(!/proctor|independently (assessed|verified)|accredited by/i.test(w.replace(/not (proctored|accredited)/gi, '')), 'the worker never claims proctoring or independent assessment');
}
console.log('certificate api (cybersecurity, quality-decisions): ok');
