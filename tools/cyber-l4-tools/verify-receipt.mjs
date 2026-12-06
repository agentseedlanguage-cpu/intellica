// Offline checker for a downloaded Agent incident receipt: node tools/cyber-l4-tools/verify-receipt.mjs <file.json>
// It re-runs the incident from the seed, the run kind and the actions, and compares the hash and the results.
import fs from 'node:fs';
import { verifyReceipt } from './incident.mjs';
const f = process.argv[2];
if (!f) { console.error('usage: node tools/cyber-l4-tools/verify-receipt.mjs <receipt.json>'); process.exit(2); }
const r = JSON.parse(fs.readFileSync(f, 'utf8'));
const v = await verifyReceipt(r);
console.log(v.ok ? `ok: the receipt re-runs to the same result (seed ${r.seed}, ${r.changed ? 'changed condition' : 'first incident'}, ${r.passed ? 'passed' : 'not passed'})` : 'FAILED: ' + v.problems.join('; '));
process.exit(v.ok ? 0 : 1);
