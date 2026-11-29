// Credential tiers and a signed, machine-verifiable credential.
//
// Tiers (what the certificate page and the credential say, in plain words):
//   completion  the learner's own browser reported finishing the course (the default; self-reported, not marked by anyone at Intellica)
//   assessed    a named Intellica assessor marked a sample of the learner's lab work against the published rubric, and says so
//               (scope, score, and whether a live defence was held). Set only by the owner, from the admin route below.
// The credential is a W3C Verifiable Credential in the Open Badges 3.0 shape, signed as a compact JWS (EdDSA, Ed25519), so anyone can
// check it against the public key published at /.well-known/did.json (did:web). It proves WHO ISSUED the statement and that it was not
// altered. It does not prove who sat at the keyboard.
// Not verified yet: acceptance by the 1EdTech Open Badges validator, and whether LinkedIn shows OB 3.0 (it takes a certificate entry only).
//
// Secrets: VC_KEY (or SECRETS.vcKey) = Ed25519 private key, PKCS8 DER, base64url. Make one with `node tools/vc-keygen.mjs`.

import { OFFERS } from './pay-api.js';

const json = (o, status = 200, cache = 'no-store') => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache, 'x-content-type-options': 'nosniff', 'access-control-allow-origin': '*' } });
const bad = (m, s = 400) => json({ error: m }, s);
const ID = /^IC-[2-9A-HJ-NP-Z]{12}$/;
const b64u = (u8) => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), (c) => c.charCodeAt(0));
const utf8 = (s) => new TextEncoder().encode(s);
const same = (a, b) => a.length === b.length && [...a].reduce((x, ch, i) => x | (ch.charCodeAt(0) ^ b.charCodeAt(i)), 0) === 0;

const TIER_TABLE = `CREATE TABLE IF NOT EXISTS cert_tier (
  id TEXT PRIMARY KEY, assessor TEXT NOT NULL, scope TEXT NOT NULL, score INTEGER NOT NULL, max INTEGER NOT NULL, defence INTEGER NOT NULL, note TEXT, at INTEGER NOT NULL)`;
let ready = null;
const ensure = (db) => ready || (ready = db.prepare(TIER_TABLE).run().catch((e) => { ready = null; throw e; }));

export async function tierOf(db, id) {
  await ensure(db);
  const r = await db.prepare('SELECT * FROM cert_tier WHERE id = ?').bind(id).first();
  return r ? { tier: 'assessed', assessor: r.assessor, scope: r.scope, score: r.score, max: r.max, defence: !!r.defence, note: r.note || '', at: r.at } : { tier: 'completion' };
}

let cached = null;
async function signer(env) {
  const k = env.VC_KEY || (env.SECRETS && env.SECRETS.vcKey);
  if (!k) return null;
  if (cached && cached.k === k) return cached;
  const key = await crypto.subtle.importKey('pkcs8', b64d(k), { name: 'Ed25519' }, true, ['sign']);
  const jwk = await crypto.subtle.exportKey('jwk', key);
  return (cached = { k, key, x: jwk.x });
}
export const vcEnabled = (env) => Boolean(env.VC_KEY || (env.SECRETS && env.SECRETS.vcKey));
const didOf = (origin) => 'did:web:' + new URL(origin).host.replace(':', '%3A');

export async function didDocument(env, origin) {
  const s = await signer(env);
  if (!s) return null;
  const did = didOf(origin);
  return { '@context': ['https://www.w3.org/ns/did/v1', 'https://w3id.org/security/suites/jws-2020/v1'], id: did,
    verificationMethod: [{ id: did + '#key-1', type: 'JsonWebKey2020', controller: did, publicKeyJwk: { kty: 'OKP', crv: 'Ed25519', x: s.x } }],
    assertionMethod: [did + '#key-1'], authentication: [did + '#key-1'] };
}
export async function didResponse({ request, env }) {
  const doc = await didDocument(env, new URL(request.url).origin);
  return doc ? json(doc, 200, 'public, max-age=3600') : bad('Credential signing is not set up.', 404);
}

const iso = (ms) => new Date(ms).toISOString();
export function credentialFor(cert, tier, origin) {
  const course = (OFFERS[cert.course] && OFFERS[cert.course].title) || cert.course;
  const page = `${origin}/training/certificate/?id=${cert.id}`, rec = JSON.parse(cert.record);
  const assessed = tier.tier === 'assessed';
  const narrative = assessed
    ? `Assessed. ${tier.assessor} (Intellica Training) marked ${tier.scope} against the published rubric: ${tier.score} of ${tier.max}. A live defence of the work was ${tier.defence ? 'held' : 'not held'}. The learner's course record was also reported by their own browser (${rec.lessons} of ${rec.lessonsTotal} lessons).`
    : `Completion, self-reported. The learner's own browser reported ${rec.lessons} of ${rec.lessonsTotal} lessons, ${rec.checks} of ${rec.checksTotal} health checks and ${rec.mastered} questions mastered. Nobody at Intellica marked this work. This is not an accredited or proctored credential.`;
  return {
    '@context': ['https://www.w3.org/ns/credentials/v2', 'https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json'],
    id: `${origin}/api/cert/vc/${cert.id}`,
    type: ['VerifiableCredential', 'OpenBadgeCredential'],
    name: course + (assessed ? ' (assessed)' : ' (completion)'),
    issuer: { id: didOf(origin), type: ['Profile'], name: 'Intellica Training', url: origin },
    validFrom: iso(cert.issued),
    credentialSubject: {
      type: ['AchievementSubject'],
      identifier: [{ type: 'IdentityObject', hashed: false, identityHash: cert.name, identityType: 'name' }],
      achievement: { id: page, type: ['Achievement'], achievementType: 'Certificate', name: course, description: `${assessed ? 'Assessed' : 'Self-reported completion'} credential for ${course}, issued by Intellica Training.`, criteria: { narrative } },
    },
    evidence: [{ id: page, type: ['Evidence'], name: 'Public verification page' }],
  };
}

export async function signJwt(env, credential, origin, cert) {
  const s = await signer(env);
  if (!s) return null;
  const did = didOf(origin), header = { alg: 'EdDSA', typ: 'JWT', kid: did + '#key-1' };
  const payload = { iss: did, jti: credential.id, sub: `${did}:cert:${cert.id}`, nbf: Math.floor(cert.issued / 1000), iat: Math.floor(Date.now() / 1000), vc: credential };
  const input = b64u(utf8(JSON.stringify(header))) + '.' + b64u(utf8(JSON.stringify(payload)));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'Ed25519' }, s.key, utf8(input)));
  return input + '.' + b64u(sig);
}

const intIn = (v, lo, hi) => { const n = Number(v); return Number.isInteger(n) && n >= lo && n <= hi ? n : null; };

async function assess(db, env, request, body, now) {
  const key = (env.SECRETS && env.SECRETS.adminKey) || '', given = request.headers.get('x-admin-key') || '';
  if (!key || !same(given, key)) return bad('Wrong key.', 403);
  const id = String(body.id || '');
  if (!ID.test(id)) return bad('That is not a credential ID.');
  if (!(await db.prepare('SELECT id FROM certs WHERE id = ?').bind(id).first())) return bad('No certificate has this ID.', 404);
  const assessor = String(body.assessor || '').trim(), scope = String(body.scope || '').trim(), note = String(body.note || '').trim().slice(0, 400);
  const score = intIn(body.score, 0, 1000), max = intIn(body.max, 1, 1000);
  if (assessor.length < 2 || assessor.length > 60 || /[<>{}\\]/.test(assessor)) return bad('Enter the assessor name (2 to 60 characters).');
  if (scope.length < 5 || scope.length > 200 || /[<>{}\\]/.test(scope)) return bad('Say what was marked, for example "lab steps 3, 7 and 12" (5 to 200 characters).');
  if (score === null || max === null || score > max) return bad('Score must be a whole number from 0 up to the maximum.');
  await db.prepare('INSERT OR REPLACE INTO cert_tier (id, assessor, scope, score, max, defence, note, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(id, assessor, scope, score, max, body.defence ? 1 : 0, note, now).run();
  return json({ ok: true, id, tier: 'assessed' });
}

export async function handleVc({ db, env, request, route, now, origin }) {
  await ensure(db);
  if (request.method === 'POST' && route === 'admin/assess') return await assess(db, env, request, await request.json(), now);
  if (request.method === 'POST' && route === 'admin/unassess') {
    const key = (env.SECRETS && env.SECRETS.adminKey) || '';
    if (!key || !same(request.headers.get('x-admin-key') || '', key)) return bad('Wrong key.', 403);
    const { id } = await request.json();
    if (!ID.test(String(id))) return bad('That is not a credential ID.');
    await db.prepare('DELETE FROM cert_tier WHERE id = ?').bind(id).run();
    return json({ ok: true, id, tier: 'completion' });
  }
  // Owner-only privacy routes, for a learner who lost their access code or asks for removal. Same key as assess.
  if (request.method === 'POST' && (route === 'admin/unlist' || route === 'admin/redact')) {
    const key = (env.SECRETS && env.SECRETS.adminKey) || '';
    if (!key || !same(request.headers.get('x-admin-key') || '', key)) return bad('Wrong key.', 403);
    const { id } = await request.json();
    if (!ID.test(String(id))) return bad('That is not a credential ID.');
    const row = await db.prepare('SELECT record FROM certs WHERE id = ?').bind(id).first();
    if (!row) return bad('No certificate has this ID.', 404);
    const rec = JSON.parse(row.record); delete rec.listed;
    // redact also replaces the printed name; the certificate still verifies as issued, so the record of the award stays honest
    if (route === 'admin/redact') await db.prepare('UPDATE certs SET name = ?, record = ? WHERE id = ?').bind('Name withdrawn', JSON.stringify(rec), id).run();
    else await db.prepare('UPDATE certs SET record = ? WHERE id = ?').bind(JSON.stringify(rec), id).run();
    return json({ ok: true, id, action: route.slice(6) });
  }
  const m = route.match(/^vc\/(IC-[2-9A-HJ-NP-Z]{12})$/);
  if (request.method === 'GET' && m) {
    if (!vcEnabled(env)) return bad('Credential signing is not set up yet.', 503);
    const cert = await db.prepare('SELECT * FROM certs WHERE id = ?').bind(m[1]).first();
    if (!cert) return bad('No certificate has this ID.', 404);
    const credential = credentialFor(cert, await tierOf(db, cert.id), origin);
    return json({ credential, jwt: await signJwt(env, credential, origin, cert), keys: origin + '/.well-known/did.json' }, 200, 'public, max-age=300');
  }
  return bad('Not found.', 404);
}
