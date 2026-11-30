// Tests for the launch gate matcher. Run: node tools/test-finished.mjs
import assert from 'node:assert/strict';
import { scan } from './check-finished.mjs';
let n = 0; const t = (name, f) => { f(); n++; console.log('ok', name); };
t('progress language is found', () => { for (const s of ['Coming soon', 'This level is in development', 'Planned lessons', 'not yet published', 'first edition', 'Level 3 · Planned']) assert.ok(scan(`<p>${s}</p>`).length, s); });
t('finished wording passes', () => { for (const s of ['28 lessons, each with a lab', 'Plan your 90 days', 'The roadmap to a board paper', 'A planner for your week']) assert.equal(scan(`<p>${s}</p>`).length, 0, s); });
t('scripts and styles are ignored', () => assert.equal(scan('<script>var a="coming soon"</script><style>.x{}/* planned lessons */</style><p>ok</p>').length, 0));
console.log(`${n} tests passed`);
