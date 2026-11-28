// Credential tiers and the signed credential: real worker code, real SQLite, real Ed25519 verification with Node's crypto.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { handle } from '../worker/cert-api.js';
import { didResponse } from '../worker/vc.js';

const sqlite = new DatabaseSync(':memory:');
const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), first: async () => sqlite.prepare(sql).get(...args) ?? null, run: async () => { sqlite.prepare(sql).run(...args); return {}; }, _run: () => sqlite.prepare(sql).run(...args) });
const DB = { prepare: (sql) => stmt(sql), batch: async (l) => { for (const s of l) s._run(); return []; } };
const { privateKey } = crypto.generateKeyPairSync('ed25519');
const VCKEY = privateKey.export({ format: 'der', type: 'pkcs8' }).toString('base64url');
const ENV = { DB, SECRETS: { adminKey: 'owner-key', vcKey: VCKEY }, BOARD_PROOF: 'x' };
const O = 'https://meeting-mind.com', ID = 'IC-ABCDEFGHJKMN';
const call = (path, init = {}, env = ENV) => handle({ request: new Request(O + '/api/cert/' + path, init), env });
const admin = (path, body, key = 'owner-key') => call(path, { method: 'POST', headers: { 'x-admin-key': key, 'content-type': 'application/json' }, body: JSON.stringify(body) });
const ok = (m) => console.log('ok   ' + m);

await call('IC-ZZZZZZZZZZZZ'); // creates the tables
const rec = { lessons: 19, lessonsTotal: 19, sections: 12, sectionsTotal: 12, checks: 6, checksTotal: 6, mastered: 30, questions: 34 };
sqlite.prepare('INSERT INTO certs (id, course, name, issued, record) VALUES (?, ?, ?, ?, ?)').run(ID, 'arc42', 'Ada Lovelace', Date.parse('2026-11-20T10:00:00Z'), JSON.stringify(rec));

let r = await (await call(ID)).json();
assert.equal(r.tier.tier, 'completion'); assert.equal(r.vc, true);
ok('a new certificate is tier "completion" and says credential signing is available');

const vc1 = await (await call('vc/' + ID)).json();
const [h, p, sig] = vc1.jwt.split('.'), header = JSON.parse(Buffer.from(h, 'base64url')), payload = JSON.parse(Buffer.from(p, 'base64url'));
assert.deepEqual([header.alg, header.kid], ['EdDSA', 'did:web:meeting-mind.com#key-1']);
const did = await (await didResponse({ request: new Request(O + '/.well-known/did.json'), env: ENV })).json();
assert.equal(did.id, 'did:web:meeting-mind.com');
const pub = crypto.createPublicKey({ key: did.verificationMethod[0].publicKeyJwk, format: 'jwk' });
assert.equal(crypto.verify(null, Buffer.from(h + '.' + p), pub, Buffer.from(sig, 'base64url')), true);
assert.equal(crypto.verify(null, Buffer.from(h + '.' + p + 'x'), pub, Buffer.from(sig, 'base64url')), false);
ok('the JWS verifies against the public key in did.json, and fails if one byte changes');
assert.deepEqual(payload.vc.type, ['VerifiableCredential', 'OpenBadgeCredential']);
assert.equal(payload.vc['@context'][0], 'https://www.w3.org/ns/credentials/v2');
assert.match(payload.vc.credentialSubject.achievement.criteria.narrative, /self-reported.*Nobody at Intellica marked/s);
assert.match(payload.vc.credentialSubject.achievement.criteria.narrative, /not an accredited or proctored credential/);
assert.equal(payload.vc.credentialSubject.identifier[0].identityHash, 'Ada Lovelace');
ok('the completion credential says in plain words that it is self-reported and not accredited');

// assessed tier
assert.equal((await admin('admin/assess', { id: ID, assessor: 'Damain Ramsajan', scope: 'lab steps 3, 7 and 12', score: 17, max: 20, defence: true }, 'wrong')).status, 403);
assert.equal((await admin('admin/assess', { id: ID, assessor: 'D', scope: 'lab steps 3, 7 and 12', score: 17, max: 20 })).status, 400);
assert.equal((await admin('admin/assess', { id: ID, assessor: 'Damain Ramsajan', scope: 'lab steps', score: 21, max: 20 })).status, 400);
assert.equal((await admin('admin/assess', { id: 'IC-ZZZZZZZZZZZZ', assessor: 'Damain Ramsajan', scope: 'lab steps 3, 7 and 12', score: 1, max: 2 })).status, 404);
ok('only the owner key can assess; bad names, scores and unknown IDs are refused');
assert.equal((await admin('admin/assess', { id: ID, assessor: 'Damain Ramsajan', scope: 'lab steps 3, 7 and 12', score: 17, max: 20, defence: true, note: 'Strong decision records.' })).status, 200);
r = await (await call(ID)).json();
assert.deepEqual([r.tier.tier, r.tier.score, r.tier.max, r.tier.defence], ['assessed', 17, 20, true]);
const vc2 = JSON.parse(Buffer.from((await (await call('vc/' + ID)).json()).jwt.split('.')[1], 'base64url')).vc;
assert.match(vc2.credentialSubject.achievement.criteria.narrative, /Assessed\. Damain Ramsajan.*lab steps 3, 7 and 12.*17 of 20.*live defence.*held/s);
assert.match(vc2.name, /\(assessed\)$/);
ok('assessing a certificate changes the public lookup and the signed credential');
assert.equal((await admin('admin/unassess', { id: ID })).status, 200);
assert.equal((await (await call(ID)).json()).tier.tier, 'completion');
ok('the owner can withdraw the assessed tier');

// no signing key
const NOKEY = { ...ENV, SECRETS: { adminKey: 'owner-key' } };
assert.equal((await call('vc/' + ID, {}, NOKEY)).status, 503);
assert.equal((await (await call(ID, {}, NOKEY)).json()).vc, false);
assert.equal((await didResponse({ request: new Request(O + '/.well-known/did.json'), env: NOKEY })).status, 404);
ok('without a signing key nothing is offered and nothing breaks');
console.log('credential tests passed');
