// Re-runs a learner's Range submission from its inputs and compares the hashes. Pure: the same file runs on a server (worker/range-api.js),
// in Node (tools/verify-range-receipts.mjs) and in tests. The learner sends only the control settings and the seed; the lab file, not the
// learner, supplies the model structure, workload, changed condition and scenarios, so a submission cannot change what is being tested.
import { simulate, variant, receipt, ENGINE_VERSION } from './engine.mjs';
import * as spike from './lunchtime-spike.mjs';
import * as desk from './agent-desk.mjs';
import * as merger from './the-merger.mjs';
import * as drift from './drift.mjs';

export const LABS = { 'lunchtime-spike': spike, 'agent-desk': desk, 'the-merger': merger, 'the-drift': drift };
export const MAX_BODY_BYTES = 4096;

export async function verifySubmission(sub, sha256hex) {
  const lab = LABS[sub?.lab]; if (!lab) return { ok: false, reason: 'unknown-lab' };
  if (typeof lab.verifyRun === 'function') return lab.verifyRun(sub, sha256hex); // rule-engine labs (The drift) re-run with their own engine
  if (!['base', 'changed'].includes(sub.kind)) return { ok: false, reason: 'unknown-run' };
  if (!Number.isInteger(sub.seed) || sub.seed < 1 || sub.seed > 999999) return { ok: false, reason: 'bad-seed' };
  if (!sub.controls || typeof sub.controls !== 'object' || Array.isArray(sub.controls)) return { ok: false, reason: 'bad-controls' };
  const c = sub.claimed || {};
  if (typeof c.inputHash !== 'string' || typeof c.resultHash !== 'string') return { ok: false, reason: 'no-claim' };
  if (sub.engine !== ENGINE_VERSION) return { ok: false, reason: 'engine-version', serverEngine: ENGINE_VERSION };
  const L = lab.LAB, controls = lab.clampControls(sub.controls), model = lab.buildModel(controls), workload = variant(L.workload, sub.seed);
  const injects = sub.kind === 'changed' ? L.changed.injects : [], scenarios = sub.kind === 'changed' ? L.changedScenarios : L.scenarios;
  const result = simulate({ model, workload, injects, seed: sub.seed });
  const rec = await receipt({ model, workload, injects, seed: sub.seed, scenarios }, result, sha256hex);
  const match = rec.inputHash === c.inputHash && rec.resultHash === c.resultHash;
  return { ok: match, reason: match ? null : 'hash-mismatch', receipt: rec, passed: rec.verdicts.every((v) => v.pass) };
}
