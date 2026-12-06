#!/usr/bin/env node
// Range conformance: every engine must agree on the seeded generator and canonical form; every registered lab on the shared engine
// must build a valid model, be deterministic, and produce a v1 receipt; every lab file in the repository must be registered.
// Part of npm test. Registries: tools/range/engines.json (engines) and tools/range/labs/<lane>.json (labs).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { loadRegistry } from './lint-labs.mjs';

const root = process.cwd();
const reg = JSON.parse(fs.readFileSync(path.join(root, 'tools/range/engines.json'), 'utf8'));
reg.labs = loadRegistry(root); // per-lane files: tools/range/labs/<lane>.json
const load = (rel) => import(pathToFileURL(path.join(root, rel)).href);
const sha = async (s) => crypto.createHash('sha256').update(s).digest('hex');
let n = 0; const info = [];
const t = async (name, fn) => { try { await fn(); n++; } catch (e) { console.error('FAIL ' + name + ': ' + e.message); process.exit(1); } };

const V = await load('site/training/architecture-academy/range/verify.mjs');
const engines = {};
for (const e of reg.engines) {
  if (!fs.existsSync(path.join(root, e.module))) { if (e.pending) { info.push(`engine ${e.id}: module not installed yet (pending)`); continue; } console.error(`FAIL engine ${e.id}: module ${e.module} does not exist (mark "pending": true in engines.json if an overlay brings it)`); process.exit(1); }
  engines[e.id] = await load(e.module);
}
const shared = reg.engines.filter((e) => e.sharedPrimitives && engines[e.id]);
const ids = shared.filter((e) => typeof engines[e.id].rng === 'function' && typeof engines[e.id].canonical === 'function').map((e) => e.id);
await t('engines that claim the shared generator either export it or import it from the shared module', () => {
  for (const e of shared.filter((x) => !ids.includes(x.id))) assert.match(fs.readFileSync(path.join(root, e.module), 'utf8'), /import\s*\{[^}]*\brng\b[^}]*\}\s*from\s*'\.\/(engine|kernel)\.mjs'/, `${e.id}: claims sharedPrimitives but neither exports nor imports rng from the shared module`);
});

await t('rng agrees across engines (2000 draws, three seeds)', () => {
  for (const seed of [1, 42, 999983]) {
    const gens = ids.map((i) => engines[i].rng(seed));
    for (let k = 0; k < 2000; k++) { const v = gens.map((g) => g()); assert.ok(v.every((x) => x === v[0]), `seed ${seed} draw ${k}`); }
  }
});
await t('canonical JSON agrees across engines', () => {
  const fixtures = [{ b: [3, 1, { z: 1, a: 2 }], a: 1.5, c: 'x', d: null, e: true, f: -0, g: 1e21 }, [], {}, { 'é': 'ü', n: { m: [] } }, 7, 'text'];
  for (const f of fixtures) { const out = ids.map((i) => engines[i].canonical(f)); assert.ok(out.every((x) => x === out[0]), JSON.stringify(f)); }
});

await t('every engine declares its lifecycle and a receipt kind; experimental engines cannot claim v1 without shared primitives', () => {
  for (const e of reg.engines) {
    assert.ok(['experimental', 'stable'].includes(e.stability), `${e.id}: stability`);
    assert.ok(['v1', 'legacy', 'incident-v0'].includes(e.receipt), `${e.id}: receipt kind`);
    if (e.receipt === 'v1') assert.equal(e.sharedPrimitives, true, `${e.id}: a v1 receipt needs the shared generator and canonical form`);
  }
});
await t('engines outside the core three: exports present, version matches, their lane tests exist and run in npm test', () => {
  const pkg = fs.readFileSync(path.join(root, 'package.json'), 'utf8');
  for (const e of reg.engines.filter((x) => x.requiredExports)) {
    for (const test of e.laneTests || []) {
      if (e.pending && !fs.existsSync(path.join(root, test))) continue;
      assert.ok(fs.existsSync(path.join(root, test)), `${e.id}: lane test ${test} does not exist`);
      assert.ok(pkg.includes(test), `${e.id}: lane test ${test} is not in the npm test script, so nothing guards this engine`);
    }
    const m = engines[e.id]; if (!m) continue;
    for (const x of e.requiredExports) assert.ok(x in m, `${e.id}: module does not export ${x}`);
    assert.equal(m.ENGINE ?? m.ENGINE_VERSION, e.id, `${e.id}: the module's version string differs from the registry id`);
  }
});
const E = engines['0.2.0'];
for (const lab of reg.labs.filter((l) => l.engine === '0.2.0')) {
  const L = await load(lab.module);
  await t(`${lab.id}: declares the engine it runs on`, () => assert.equal(L.LAB.engine, E.ENGINE_VERSION));
  await t(`${lab.id}: default controls build a valid model`, () => { const m = L.buildModel(L.clampControls(L.defaults())); const v = E.validateModel(m); assert.ok(v === undefined || v.ok !== false && !(Array.isArray(v) && v.length), JSON.stringify(v)); });
  await t(`${lab.id}: deterministic, v1 receipt, seed changes the input hash`, async () => {
    const model = L.buildModel(L.clampControls(L.defaults()));
    const run = async (seed) => { const workload = E.variant(L.LAB.workload, seed); const result = E.simulate({ model, workload, injects: [], seed }); return E.receipt({ model, workload, injects: [], seed, scenarios: L.LAB.scenarios }, result, sha); };
    const a = await run(7), b = await run(7), c = await run(8);
    assert.deepEqual(a, b);
    for (const k of ['engine', 'seed', 'inputHash', 'resultHash', 'metrics', 'verdicts']) assert.ok(k in a, 'receipt lacks ' + k);
    assert.equal(a.engine, E.ENGINE_VERSION); assert.notEqual(a.inputHash, c.inputHash);
  });
  await t(`${lab.id}: changed condition runs`, async () => {
    const model = L.buildModel(L.clampControls(L.defaults())), workload = E.variant(L.LAB.workload, 11);
    const r = E.simulate({ model, workload, injects: L.LAB.changed.injects, seed: 11 });
    assert.ok(r.metrics); assert.ok(Array.isArray(E.judge(r.metrics, L.LAB.changedScenarios)));
  });
}
for (const lab of reg.labs.filter((l) => !['0.2.0', 'inv-0.1.0'].includes(l.engine))) {
  const eng = reg.engines.find((x) => x.id === lab.engine);
  if (eng?.pending && !fs.existsSync(path.join(root, lab.module))) continue;
  await t(`${lab.id}: module loads (engine ${lab.engine}, ${eng?.stability})`, async () => { await load(lab.module); });
}
await t('serverVerified flags match the verify route', () => {
  for (const lab of reg.labs) assert.equal(lab.serverVerified, lab.id in V.LABS, `${lab.id}: registry says ${lab.serverVerified}, verify route says ${lab.id in V.LABS}`);
  for (const id of Object.keys(V.LABS)) assert.ok(reg.labs.some((l) => l.id === id), `verify route accepts unregistered lab ${id}`);
});
for (const lab of reg.labs.filter((l) => l.engine === 'inv-0.1.0')) {
  const L = await load(lab.module);
  await t(`${lab.id}: declares the investigation engine`, () => assert.equal(L.LAB.engine, engines['inv-0.1.0'].ENGINE_VERSION));
}
for (const lab of reg.labs.filter((l) => !l.serverVerified)) info.push(`${lab.id}: not server-verifiable yet`);

await t('every lab file in the repository is registered', () => {
  const found = [];
  (function walk(d) { for (const e of fs.readdirSync(path.join(root, d), { withFileTypes: true })) { if (['node_modules', '.git', 'dist'].includes(e.name)) continue; const rel = d ? d + '/' + e.name : e.name; if (e.isDirectory()) { if (['tools', 'site', 'training-private'].includes(rel.split('/')[0])) walk(rel); } else if (/\.mjs$/.test(e.name) && /^export const LAB = \{/m.test(fs.readFileSync(path.join(root, rel), 'utf8'))) found.push(rel); } })('');
  const listed = new Set(reg.labs.map((l) => l.module));
  const known = [...listed, ...reg.engines.map((e) => e.module)].filter((f) => fs.existsSync(path.join(root, f))).map((f) => fs.readFileSync(path.join(root, f), 'utf8'));
  const missing = found.filter((f) => !listed.has(f) && !known.includes(fs.readFileSync(path.join(root, f), 'utf8'))); // a byte-identical build copy of a registered module is not a new lab
  assert.deepEqual(missing, [], 'unregistered lab files (add to tools/range/engines.json): ' + missing.join(', '));
});
for (const e of reg.engines.filter((x) => x.knownDivergence)) info.push(`engine ${e.id}: ${e.knownDivergence}`);
console.log(`range conformance: ${n} checks passed`);
for (const i of info) console.log('  note: ' + i);
