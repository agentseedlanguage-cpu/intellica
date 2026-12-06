#!/usr/bin/env node
// cp77 platform patch: protected files, per-lane lab folders, manifest rows and reading paths, CLAUDE.md pointer, npm test. Exact-match, repeatable.
import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd(), P = (r) => path.join(root, r);
const read = (r) => (fs.existsSync(P(r)) ? fs.readFileSync(P(r), 'utf8') : null);
const ok = (m) => console.log('ok    ' + m), warn = (m) => console.log('WARN  ' + m);
const LANES = ['platform', 'arch', 'cyber', 'aigov', 'aibiz'];

// 1. owners.json: protected platform files, and each lane's own registry, cards and scenarios inside the Range folder.
{
  const o = JSON.parse(read('docs/registry/owners.json'));
  let n = 0;
  if (!o.protected) { o.protected = ['tools/range/**', 'tools/docs-*.mjs', 'tools/check-docs.mjs', 'tools/check-overlay.mjs', 'docs/registry/**', 'docs/DOCS-MANIFEST.json', 'worker/range-api.js', 'functions/api/range/**', 'site/kit/**']; n++; }
  for (const lane of LANES.filter((l) => l !== 'platform')) for (const g of [`tools/range/labs/${lane}.json`, `tools/range/cards/${lane}-*.json`, `tools/range/investigation-scenarios/${lane}-*.mjs`]) if (!o.lanes[lane].includes(g)) { o.lanes[lane].push(g); n++; }
  fs.writeFileSync(P('docs/registry/owners.json'), JSON.stringify(o, null, 2) + '\n'); ok(`owners.json: ${n} additions`);
}
// 2. Manifest: two new documents, and the platform contracts replace the kernel brief in the lane reading paths.
{
  const m = JSON.parse(read('docs/DOCS-MANIFEST.json'));
  for (const d of [
    { path: 'docs/platform/PLATFORM-CONTRACTS.md', kind: 'rules', owner: 'platform', status: 'canonical', topic: 'platform-contracts', note: 'What lanes can rely on, who may change it, what guards it' },
    { path: 'docs/platform/LAB-ACCEPTANCE-CHECKLIST.md', kind: 'guide', owner: 'platform', status: 'canonical', topic: 'lab-quality', note: 'Workshop-grade lab standard; the owner tests against it' }]) {
    if (!m.docs.some((x) => x.path === d.path)) { m.docs.push(d); ok('manifest: ' + d.path); }
  }
  const brief = 'docs/platform/RANGE-KERNEL-BRIEF.md', pc = 'docs/platform/PLATFORM-CONTRACTS.md';
  for (const [lane, list] of Object.entries(m.readPaths || {})) {
    if (list.includes(pc)) continue;
    if (list.includes(brief)) list[list.indexOf(brief)] = pc; else list.push(pc);
  }
  fs.writeFileSync(P('docs/DOCS-MANIFEST.json'), JSON.stringify(m, null, 1) + '\n'); ok('manifest: reading paths updated');
}
// 3. CLAUDE.md: one bullet in section 0e.
{
  const t = read('CLAUDE.md');
  const anchor = '- Where sections 0d, 2e and 5 below mention `CHECKPOINTS.md` or the DEVLOG, this section wins.';
  const add = '- **Platform contracts:** before touching `tools/range/`, `functions/`, `worker/`, `site/kit/` or writing a Range lab, read `docs/platform/PLATFORM-CONTRACTS.md`. If a platform check fails for you, undo or open a request; never edit a check or run `--update` on the golden test. Start a lab with `node tools/range/new-lab.mjs`; register it in your own lane file `tools/range/labs/<lane>.json`.\n';
  if (!t) warn('CLAUDE.md not found');
  else if (t.includes('**Platform contracts:**')) ok('CLAUDE.md already has the pointer');
  else if (t.includes(anchor)) { fs.writeFileSync(P('CLAUDE.md'), t.replace(anchor, add + anchor)); ok('CLAUDE.md: platform contracts bullet'); }
  else warn('CLAUDE.md: anchor not found; pointer not added');
}
// 4. npm test.
{
  const t = read('package.json'), m = t && /("test":\s*")([^"]*)(")/.exec(t);
  const want = [' && node tools/range/test-golden.mjs', ' && node tools/range/test-lab-cards.mjs', ' && node tools/range/lint-labs.mjs'];
  if (!m) warn('package.json test script not found');
  else { const add = want.filter((c) => !m[2].includes(c.slice(4))); if (!add.length) ok('package.json already wired'); else { fs.writeFileSync(P('package.json'), t.replace(m[0], m[1] + m[2] + add.join('') + m[3])); ok('package.json: +' + add.length + ' commands'); } }
}
// 5. Index files.
const { build } = await import(path.join(root, 'tools/docs-index.mjs'));
for (const [rel, text] of Object.entries(build(root))) { fs.mkdirSync(path.dirname(P(rel)), { recursive: true }); fs.writeFileSync(P(rel), text); ok('wrote ' + rel); }
console.log('cp77 platform patch done.');
