#!/usr/bin/env node
// Offline reviewer check: re-runs the runs in a receipts file a learner downloaded from a Range lab and compares the hashes.
// Usage: node tools/arch-academy/verify-range-receipts.mjs range-lunchtime-spike-receipts.json [more files]   Exit code 0 only if every run matches.
import fs from 'node:fs';
import crypto from 'node:crypto';
import { verifySubmission } from '../../site/training/architecture-academy/range/verify.mjs';

const sha = async (s) => crypto.createHash('sha256').update(s).digest('hex');
const files = process.argv.slice(2);
if (!files.length) { console.error('Usage: node tools/arch-academy/verify-range-receipts.mjs <receipts.json> [...]'); process.exit(2); }
let bad = 0;
for (const f of files) {
  let d; try { d = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.error(`${f}: cannot read (${e.message})`); bad++; continue; }
  console.log(`${f}: lab ${d.lab}, engine ${d.engine}, seed ${d.seed}, hints used ${d.hintsUsed ?? 'not recorded'}`);
  for (const [kind, r] of Object.entries(d.runs || {})) {
    const out = await verifySubmission({ lab: d.lab, kind, engine: d.engine, seed: d.seed, controls: r.controls, claimed: { inputHash: r.receipt?.inputHash, resultHash: r.receipt?.resultHash } }, sha);
    if (out.ok) console.log(`  ${kind}: MATCH. Re-run ${out.passed ? 'passes' : 'fails'} every scenario (${out.receipt.verdicts.map((v) => v.id + (v.pass ? ' pass' : ' fail')).join(', ')}).`);
    else { bad++; console.log(`  ${kind}: DOES NOT MATCH (${out.reason}). Do not accept this receipt.`); }
  }
}
process.exit(bad ? 1 : 0);
