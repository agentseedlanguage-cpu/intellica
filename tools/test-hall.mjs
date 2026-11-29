// Hall of Achievement: opt-in listing of verified certificates, real worker code against real SQLite.
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { handle } from '../worker/cert-api.js';

const sqlite = new DatabaseSync(':memory:');
const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), first: async () => sqlite.prepare(sql).get(...args) ?? null, all: async () => ({ results: sqlite.prepare(sql).all(...args) }), run: async () => { sqlite.prepare(sql).run(...args); return {}; }, _run: () => sqlite.prepare(sql).run(...args) });
const DB = { prepare: (sql) => stmt(sql), batch: async (l) => { for (const s of l) s._run(); return []; } };
const env = { DB, BOARD_PROOF: 'p1' };
const call = async (method, path, body) => { const res = await handle({ request: new Request('https://x.test' + path, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }), env }); return { status: res.status, body: await res.json() }; };
const rec = { lessons: 19, sections: 12, checks: 6, mastered: 30 };
const claim = (name, listed) => call('POST', '/api/cert/issue', { course: 'arc42', name, proof: 'p1', record: rec, ...(listed === undefined ? {} : { listed }) });
let n = 0; const ok = (m) => console.log('ok   ' + m + (n++ ? '' : ''));

assert.deepEqual((await call('GET', '/api/cert/hall')).body.people, []);
ok('an empty hall is an empty list');

const a = await claim('Ada Lovelace', true), b = await claim('Grace Hopper'), c = await claim('Edsger Dijkstra', 'yes');
let h = (await call('GET', '/api/cert/hall')).body;
assert.equal(h.people.length, 1); assert.equal(h.people[0].name, 'Ada Lovelace'); assert.equal(h.people[0].certs[0].id, a.body.id);
assert.equal((await call('GET', '/api/cert/' + b.body.id)).body.record.listed, undefined);
ok('only a certificate claimed with listed = true is listed (a truthy string is not consent)');
assert.deepEqual(Object.keys(h.people[0].certs[0]).sort(), ['assessed', 'course', 'id', 'issued']);
assert.equal(JSON.stringify(h).includes('lessons'), false);
ok('the hall publishes name, course, date and ID only, never the learner record');

assert.equal((await call('POST', '/api/cert/list', { id: b.body.id, proof: 'bad', listed: true })).status, 403);
assert.equal((await call('POST', '/api/cert/list', { id: 'IC-AAAAAAAAAAAA', proof: 'p1', listed: true })).status, 404);
assert.equal((await call('POST', '/api/cert/list', { id: 'nope', proof: 'p1', listed: true })).status, 400);
assert.equal((await call('POST', '/api/cert/list', { id: b.body.id, proof: 'p1', listed: true })).status, 200);
assert.equal((await call('GET', '/api/cert/hall')).body.people.length, 2);
ok('listing later needs the same proof that issued the certificate');

assert.equal((await call('POST', '/api/cert/list', { id: a.body.id, proof: 'p1', listed: false })).status, 200);
h = (await call('GET', '/api/cert/hall')).body;
assert.deepEqual(h.people.map((p) => p.name), ['Grace Hopper']);
ok('a learner can withdraw, and the entry disappears');

// ranking: more distinct courses first, assessed breaks ties, an earlier finisher beats a later one
sqlite.prepare("INSERT INTO certs (id, course, name, issued, record) VALUES (?, ?, ?, ?, ?)").run('IC-QQQQQQQQQQQQ', 'quality-decisions', 'grace  HOPPER', 5e12, JSON.stringify({ listed: 1 }));
sqlite.prepare("INSERT INTO certs (id, course, name, issued, record) VALUES (?, ?, ?, ?, ?)").run('IC-RRRRRRRRRRRR', 'arc42', 'Linus T', 1, JSON.stringify({ listed: 1 }));
h = (await call('GET', '/api/cert/hall')).body;
assert.equal(h.people[0].name, 'Grace Hopper'); assert.equal(h.people[0].count, 2);
assert.equal(h.people[1].name, 'Linus T');
ok('people rank by distinct courses completed; spacing and case in a name do not split them');

sqlite.prepare("INSERT INTO cert_tier (id, assessor, scope, score, max, defence, note, at) VALUES (?, 'X Y', 'steps 1-3', 3, 4, 0, '', 1)").run('IC-RRRRRRRRRRRR');
sqlite.prepare("INSERT INTO certs (id, course, name, issued, record) VALUES (?, ?, ?, ?, ?)").run('IC-SSSSSSSSSSSS', 'arc42', 'Tie Person', 2, JSON.stringify({ listed: 1 }));
h = (await call('GET', '/api/cert/hall')).body;
assert.equal(h.people.find((p) => p.name === 'Linus T').assessed, 1);
assert.ok(h.people.findIndex((p) => p.name === 'Linus T') < h.people.findIndex((p) => p.name === 'Tie Person'));
ok('an assessed certificate ranks above an equal self-reported one');
// owner privacy routes: unlist and redact (for a learner who lost their access code, or asks for removal)
const envA = { DB, BOARD_PROOF: 'p1', SECRETS: { adminKey: 'secret-admin-key' } };
const adm = async (path, body, key = 'secret-admin-key') => { const res = await handle({ request: new Request('https://x.test/api/cert/' + path, { method: 'POST', headers: { 'content-type': 'application/json', 'x-admin-key': key }, body: JSON.stringify(body) }), env: envA }); return { status: res.status, body: await res.json() }; };
const d = await claim('Dennis Ritchie', true);
assert.equal((await adm('admin/unlist', { id: d.body.id }, 'wrong')).status, 403);
assert.equal((await adm('admin/unlist', { id: 'nope' })).status, 400);
assert.equal((await adm('admin/unlist', { id: 'IC-AAAAAAAAAAAA' })).status, 404);
assert.ok((await call('GET', '/api/cert/hall')).body.people.some((p) => p.name === 'Dennis Ritchie'));
assert.equal((await adm('admin/unlist', { id: d.body.id })).status, 200);
assert.ok(!(await call('GET', '/api/cert/hall')).body.people.some((p) => p.name === 'Dennis Ritchie'));
assert.equal((await call('GET', '/api/cert/' + d.body.id)).body.name, 'Dennis Ritchie');
ok('the owner can unlist a certificate, and it still verifies under its name');
await call('POST', '/api/cert/list', { id: d.body.id, proof: 'p1', listed: true });
assert.equal((await adm('admin/redact', { id: d.body.id })).status, 200);
const red = (await call('GET', '/api/cert/' + d.body.id)).body;
assert.equal(red.name, 'Name withdrawn'); assert.equal(red.course, 'arc42'); assert.equal(red.record.listed, undefined);
assert.ok(!(await call('GET', '/api/cert/hall')).body.people.some((p) => /Dennis|withdrawn/.test(p.name)));
ok('redact replaces the printed name, removes the listing, and the certificate still verifies as issued');
console.log('hall tests passed');
