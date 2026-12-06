#!/usr/bin/env node
// cp76 platform patch: request-number blocks, REQ-0005 collision repair, investigation test in npm test. Exact-match, repeatable.
import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd(), P = (r) => path.join(root, r);
const read = (r) => (fs.existsSync(P(r)) ? fs.readFileSync(P(r), 'utf8') : null);
const ok = (m) => console.log('ok    ' + m), warn = (m) => console.log('WARN  ' + m);

// 1. owners.json: request-number blocks (merge, never replace).
{
  const o = JSON.parse(read('docs/registry/owners.json'));
  if (o.idBlocks.REQ) ok('owners.json already has request blocks');
  else {
    o.idBlocks.REQ = { note: 'REQ-0001 to REQ-0005 are the first requests. Each lane numbers new requests from its own block.', platform: [100, 199], arch: [200, 299], cyber: [300, 399], aigov: [400, 499], aibiz: [500, 599] };
    fs.writeFileSync(P('docs/registry/owners.json'), JSON.stringify(o, null, 2) + '\n'); ok('owners.json: request blocks added');
  }
}
// 2. Platform's REQ-0005 collided with arch's REQ-0005 (training home redesign). Arch's stays; platform's becomes REQ-0101.
{
  const old = 'docs/board/REQ-0005-investigation-labs-and-threat-cadence.md', t = read(old);
  if (t && /^from: platform/m.test(t)) { fs.unlinkSync(P(old)); ok('removed ' + old + ' (now REQ-0101)'); }
  for (const f of ['docs/research/platform-competitive-round-2026-12-04.md', 'docs/handoffs/cp74-platform.md']) {
    const x = read(f);
    if (x && x.includes('REQ-0005')) { fs.writeFileSync(P(f), x.replace(/REQ-0005/g, 'REQ-0101')); ok(f + ': REQ-0005 -> REQ-0101'); }
  }
}
// 3. Protocol text.
{
  const f = 'docs/platform/KNOWLEDGE-PROTOCOL.md', t = read(f);
  const a = 'Request numbers: list the folder and take the next free four-digit number; if two lanes pick the same, `check-docs` reports it and the later one renumbers.';
  const b = 'Request numbers: REQ-0001 to REQ-0005 are the first requests. From cp76 each lane numbers its requests from its own block (platform 0100 to 0199, arch 0200 to 0299, cyber 0300 to 0399, aigov 0400 to 0499, aibiz 0500 to 0599; recorded in `docs/registry/owners.json`), so two chats can never collide. `check-docs` fails a request numbered outside its sender\'s block.';
  if (!t) warn(f + ' not found'); else if (t.includes('From cp76 each lane numbers')) ok('protocol already updated'); else if (t.includes(a)) { fs.writeFileSync(P(f), t.replace(a, b)); ok('protocol section 6 updated'); } else warn('protocol: expected sentence not found');
}
// 4. npm test.
{
  const t = read('package.json'), m = t && /("test":\s*")([^"]*)(")/.exec(t);
  if (!m) warn('package.json test script not found');
  else if (m[2].includes('test-investigation.mjs')) ok('package.json already wired');
  else { fs.writeFileSync(P('package.json'), t.replace(m[0], m[1] + m[2] + ' && node tools/range/test-investigation.mjs' + m[3])); ok('package.json: +investigation test'); }
}
// 5. Index files.
const { build } = await import(path.join(root, 'tools/docs-index.mjs'));
for (const [rel, text] of Object.entries(build(root))) { fs.mkdirSync(path.dirname(P(rel)), { recursive: true }); fs.writeFileSync(P(rel), text); ok('wrote ' + rel); }
console.log('cp76 platform patch done.');
