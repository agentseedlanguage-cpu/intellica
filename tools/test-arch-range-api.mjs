// Tests for the Range server re-run route, the shared verifier and the offline receipt checker.
// Positive control: an honest receipt verifies. Negative cases: tampered hash, different design claiming another design's hashes, wrong seed,
// engine version mismatch, unknown lab, oversize body, bad JSON, wrong method, switched off, and a tampered receipts file refused by the CLI.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { handle } from '../worker/range-api.js';
import { simulate, variant, receipt, ENGINE_VERSION } from '../site/training/architecture-academy/range/engine.mjs';
import { LAB, defaults, buildModel } from '../site/training/architecture-academy/range/lunchtime-spike.mjs';

let n = 0; const ok = async (name, fn) => { await fn(); n++; console.log('ok ' + name); };
const sha = async (s) => crypto.createHash('sha256').update(s).digest('hex');
const ON = { RANGE_VERIFY: '1' };
const call = async (method, p, body, env = ON, raw) => { const res = await handle({ request: new Request('https://x.test' + p, { method, headers: { 'content-type': 'application/json' }, body: raw ?? (body ? JSON.stringify(body) : undefined) }), env }); return { status: res.status, body: await res.json() }; };
const CONTROLS = { ...defaults(), webReplicas: 4, apiReplicas: 5, cacheHit: 0.6, dbTimeoutMs: 400, breaker: true, fallback: true };
const honest = async (kind = 'base', seed = 4242, controls = CONTROLS) => {
  const model = buildModel(controls), workload = variant(LAB.workload, seed), injects = kind === 'changed' ? LAB.changed.injects : [], scenarios = kind === 'changed' ? LAB.changedScenarios : LAB.scenarios;
  const rec = await receipt({ model, workload, injects, seed, scenarios }, simulate({ model, workload, injects, seed }), sha);
  return { lab: LAB.id, kind, engine: ENGINE_VERSION, seed, controls, claimed: { inputHash: rec.inputHash, resultHash: rec.resultHash } };
};

await ok('status says whether re-running is on, and which labs exist', async () => { const on = await call('GET', '/api/range/status'); assert.equal(on.body.enabled, true); assert.deepEqual(on.body.labs, [LAB.id, 'agent-desk', 'the-merger', 'the-drift']); const off = await call('GET', '/api/range/status', null, {}); assert.equal(off.body.enabled, false); assert.equal((await call('POST', '/api/range/status')).status, 405); });
await ok('switched off: verify answers 503 and does no work (negative)', async () => { const r = await call('POST', '/api/range/verify', await honest(), {}); assert.equal(r.status, 503); assert.match(r.body.error, /not switched on/); });
await ok('an honest receipt verifies, for the spike and the changed condition (positive control)', async () => { for (const kind of ['base', 'changed']) { const r = await call('POST', '/api/range/verify', await honest(kind)); assert.equal(r.status, 200); assert.equal(r.body.verified, true); assert.equal(r.body.passed, true); assert.equal(r.body.receipt.inputHash.length, 64); } });
await ok('a tampered hash does not verify (negative)', async () => { const s = await honest(); s.claimed.resultHash = s.claimed.resultHash.replace(/^./, (c) => (c === 'a' ? 'b' : 'a')); const r = await call('POST', '/api/range/verify', s); assert.equal(r.body.verified, false); assert.equal(r.body.reason, 'hash-mismatch'); });
await ok('claiming a stronger design\'s hashes for a weaker design does not verify (negative)', async () => { const s = await honest(); s.controls = defaults(); const r = await call('POST', '/api/range/verify', s); assert.equal(r.body.verified, false); assert.equal(r.body.passed, false); });
await ok('a different seed does not verify (negative)', async () => { const s = await honest(); s.seed = 4243; assert.equal((await call('POST', '/api/range/verify', s)).body.verified, false); });
await ok('an engine version mismatch is refused with 409 (negative)', async () => { const s = await honest(); s.engine = '0.0.1'; const r = await call('POST', '/api/range/verify', s); assert.equal(r.status, 409); });
await ok('bad input is refused: unknown lab, bad seed, bad run kind, no claim, oversize, invalid JSON, wrong method', async () => {
  assert.equal((await call('POST', '/api/range/verify', { ...(await honest()), lab: 'nope' })).status, 404);
  assert.equal((await call('POST', '/api/range/verify', { ...(await honest()), seed: -3 })).status, 400);
  assert.equal((await call('POST', '/api/range/verify', { ...(await honest()), kind: 'hidden' })).status, 400);
  assert.equal((await call('POST', '/api/range/verify', { ...(await honest()), claimed: {} })).status, 400);
  assert.equal((await call('POST', '/api/range/verify', null, ON, 'x'.repeat(5000))).status, 413);
  assert.equal((await call('POST', '/api/range/verify', null, ON, '{not json')).status, 400);
  assert.equal((await call('GET', '/api/range/verify')).status, 405);
  assert.equal((await call('GET', '/api/range/nothing')).status, 404);
});
await ok('a submission cannot choose the model, scenarios or workload, only the controls and seed', async () => { const s = await honest(); s.model = { entry: 'x' }; s.scenarios = []; s.workload = { baseRps: 1 }; const r = await call('POST', '/api/range/verify', s); assert.equal(r.body.verified, true); });
await ok('the offline checker accepts honest receipts and rejects a tampered file', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'range-')), mk = async (kind) => { const s = await honest(kind); const model = buildModel(s.controls); return { controls: s.controls, receipt: { inputHash: s.claimed.inputHash, resultHash: s.claimed.resultHash } }; };
  const good = { lab: LAB.id, engine: ENGINE_VERSION, seed: 4242, hintsUsed: 1, runs: { base: await mk('base'), changed: await mk('changed') } };
  const f1 = path.join(dir, 'good.json'), f2 = path.join(dir, 'bad.json'); fs.writeFileSync(f1, JSON.stringify(good));
  const tam = structuredClone(good); tam.runs.changed.controls.cacheHit = 0.1; fs.writeFileSync(f2, JSON.stringify(tam));
  const cli = (f) => spawnSync(process.execPath, [path.join(import.meta.dirname, 'arch-academy', 'verify-range-receipts.mjs'), f], { encoding: 'utf8' });
  const a = cli(f1), b = cli(f2); assert.equal(a.status, 0, a.stdout + a.stderr); assert.match(a.stdout, /base: MATCH/); assert.equal(b.status, 1); assert.match(b.stdout, /changed: DOES NOT MATCH/); assert.equal(spawnSync(process.execPath, [path.join(import.meta.dirname, 'arch-academy', 'verify-range-receipts.mjs')]).status, 2);
});
console.log(`${n} tests passed`);
