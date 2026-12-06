#!/usr/bin/env node
// cp80 platform patch: owner answers recorded, requests answered, evidence and claims wired in, arc42 updates. Exact-match, repeatable, tolerant.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const root = process.cwd(), P = (r) => path.join(root, r);
const read = (r) => (fs.existsSync(P(r)) ? fs.readFileSync(P(r), 'utf8') : null);
const ok = (m) => console.log('ok    ' + m), warn = (m) => console.log('WARN  ' + m);
const D = '2026-12-06';

// 1. Answer requests (the answering lane edits status and fills the answer).
function answer(file, text) {
  const t = read(file);
  if (!t) return warn(file + ' not found');
  if (/^status: answered/m.test(t)) return ok(file + ' already answered');
  const ph = /\((platform|owner)[^)]*reply here[^)]*\)/;
  if (!ph.test(t) || !/^status: open/m.test(t)) return warn(file + ': expected placeholder not found; not changed');
  fs.writeFileSync(P(file), t.replace(/^status: open/m, 'status: answered').replace(ph, text));
  ok(file + ' answered');
}
answer('docs/board/REQ-0201-promote-arch-labs-to-gold.md', `platform, ${D}: done in cp80. The card test now reads the gold count from the registry, so arch may set quality to gold for both labs in tools/range/labs/arch.json. Two further rules apply from cp80: a gold lab needs a stable engine with a v1 receipt (0.2.0 is), and a card may carry a tier (micro, standard, flagship), otherwise it is derived from the minutes.`);
answer('docs/board/REQ-0202-register-drift-rule-engine.md', `platform, ${D}: accepted. drift-0.1.0 is in tools/range/engines.json as an experimental engine, pending until the module exists. Install the module (drop the .txt from the proposals folder into range/drift.mjs), put tools/test-arch-range-drift.mjs in the npm test script (the conformance test fails until you do, and says so), and the engine is checked for its exports, its version string and its lane tests. Labs on an experimental engine may be draft but not gold; ask for stable when it uses the shared generator (it does) and you are ready to freeze its behaviour, and platform adds golden values. The verify hook you describe (lab.verifyRun) is yours to add in verify.mjs.`);
answer('docs/board/REQ-0300-register-incident-engine.md', `platform, ${D}: accepted as experimental. incident-0.1.0 is in tools/range/engines.json with its divergence stated: own seeded generator and hashing, and a receipt with no result hash. You may register the lab in tools/range/labs/cyber.json as draft now, and move the card to tools/range/cards/cyber-agent-incident.json. It cannot be gold until the engine imports the shared generator and canonical form from engine.mjs and issues a v1 receipt (inputHash and resultHash); then ask for stable. The offline checker you built stays valid. The committed Level 3 site copy of the cascade lab no longer fails the conformance test (a byte-identical build copy of a registered module is allowed).`);
answer('docs/board/REQ-0004-ai-coach-and-running-cost.md', `owner, 2026-12-06: option 1 approved (authored contingent hint ladder in every new lab, no model). Option 2 stays specified, not built.`);
answer('docs/board/REQ-0002-cp66-install-order-and-state-vocabulary.md', `owner, 2026-12-06: asked platform to explain and to answer by research. Platform, ${D}: the five design states stay; cp66's list is split into two scales. Evidence levels E0 to E5 are a separate axis (Verified is E2, Operationally-validated is E4, Independently-assured is E5; its other words duplicate the design states and are dropped). See docs/platform/EVIDENCE-AND-CLAIMS.md. ADR-031 and ADR-033 stay Proposed; the owner has not yet decided them.`);

// 2. owners.json: new platform files, protected, a second risk block for platform.
{
  const o = JSON.parse(read('docs/registry/owners.json')); let n = 0;
  for (const g of ['tools/check-claims.mjs', 'tools/test-claims.mjs']) { if (!o.lanes.platform.includes(g)) { o.lanes.platform.push(g); n++; } if (o.protected && !o.protected.includes(g)) { o.protected.push(g); n++; } }
  if (o.idBlocks.R.platform[0] !== 130) { o.idBlocks.R.platform = [130, 149]; o.idBlocks.R.note = 'Platform risks R-30 to R-49 are the twenty risks cp66 wrote (renumbered at cp73); platform now numbers from R-130.'; n++; }
  fs.writeFileSync(P('docs/registry/owners.json'), JSON.stringify(o, null, 2) + '\n'); ok(`owners.json: ${n} changes`);
}
// 3. arc42: section 1.6 note, ADR-052 to ADR-054, risk R-130.
{
  const f1 = 'docs/arc42/01-introduction-and-goals.md', t1 = read(f1), a1 = '## 1.7 Truth hierarchy';
  const para = 'Evidence level (cp80) is a separate scale from the design states: E0 Claimed, E1 Demonstrated, E2 Tested, E3 Reviewed with people, E4 Operationally validated, E5 Independently assured. Design state says where a thing is; evidence level says how well it is proven. cp66\'s Target-defined, Specified and Implemented duplicate the design states and are not used; its Verified, Operationally-validated and Independently-assured are E2, E4 and E5. Public claims are gated by evidence level (`docs/platform/EVIDENCE-AND-CLAIMS.md`).\n\n';
  if (!t1) warn(f1 + ' not found'); else if (t1.includes('Evidence level (cp80)')) ok('arc42 1.6 already updated'); else if (t1.includes(a1)) { fs.writeFileSync(P(f1), t1.replace(a1, para + a1)); ok('arc42 1.6: evidence level paragraph'); } else warn('arc42 1.6: anchor not found');
  const f9 = 'docs/arc42/09-architecture-decisions.md', t9 = read(f9);
  const rows = [
    '| ADR-052 | Two scales: the owner\'s five design states say where a thing is; evidence levels E0 to E5 say how well it is proven. cp66\'s Verified, Operationally-validated and Independently-assured become E2, E4 and E5; its other words duplicate the design states and are dropped. | Accepted (platform, under owner delegation, 2026-12-06) |',
    '| ADR-053 | Public claims need evidence at the level their type requires, held in a claims register; a scan stops new risky phrases on public pages and a launch gate lists every older one for review. No claims are made before launch (owner, 2026-12-06). | Accepted |',
    '| ADR-054 | Range engines have a lifecycle: experimental (lane-tested, may change, labs may be draft) and stable (shared generator, v1 receipt, golden-tested, labs may be gold). | Accepted |'];
  if (!t9) warn(f9 + ' not found'); else if (t9.includes('| ADR-052 |')) ok('ADR-052 to 054 present');
  else { const m = /^\| ADR-051 \|.*$/m.exec(t9) || [...t9.matchAll(/^\| ADR-0\d\d \|.*$/gm)].pop(); if (m) { fs.writeFileSync(P(f9), t9.replace(m[0], m[0] + '\n' + rows.join('\n'))); ok('ADR-052 to ADR-054 added'); } else warn('ADR table not found'); }
  const f11 = 'docs/arc42/11-risks-and-technical-debt.md', t11 = read(f11);
  if (!t11) warn(f11 + ' not found'); else if (t11.includes('| R-130 |')) ok('R-130 present');
  else { fs.writeFileSync(P(f11), t11.replace(/\s*$/, '\n') + '\n## Risks added 2026-12-06 (cp80)\n\n| ID | Risk | Treatment |\n|---|---|---|\n| R-130 | Public claims outrun evidence (counts, comparisons, rankings, outcomes, credentials) | Evidence ladder, claims register with minimum evidence by type, build-time scan of public pages, launch gate review of older phrases |\n'); ok('R-130 added'); }
}
// 4. Manifest, CLAUDE.md pointer, npm test.
{
  const m = JSON.parse(read('docs/DOCS-MANIFEST.json'));
  if (!m.docs.some((d) => d.path === 'docs/platform/EVIDENCE-AND-CLAIMS.md')) { m.docs.push({ path: 'docs/platform/EVIDENCE-AND-CLAIMS.md', kind: 'rules', owner: 'platform', status: 'canonical', topic: 'evidence-and-claims', note: 'Evidence levels E0 to E5 and the claims register' }); fs.writeFileSync(P('docs/DOCS-MANIFEST.json'), JSON.stringify(m, null, 1) + '\n'); ok('manifest: evidence and claims'); }
  const t = read('CLAUDE.md'), anchor = '- Where sections 0d, 2e and 5 below mention `CHECKPOINTS.md` or the DEVLOG, this section wins.';
  const add = '- **Claims:** write no public claim of a count, comparison, ranking, outcome or credential (no "number one", "better than", "accredited", learner numbers). If `node tools/check-claims.mjs` flags a phrase, rephrase it or ask platform; evidence levels and the register are in `docs/platform/EVIDENCE-AND-CLAIMS.md`.\n';
  if (!t) warn('CLAUDE.md not found'); else if (t.includes('- **Claims:**')) ok('CLAUDE.md already has the claims bullet'); else if (t.includes(anchor)) { fs.writeFileSync(P('CLAUDE.md'), t.replace(anchor, add + anchor)); ok('CLAUDE.md: claims bullet'); } else warn('CLAUDE.md anchor not found');
  const pk = read('package.json'), mm = pk && /("test":\s*")([^"]*)(")/.exec(pk);
  const want = [' && node tools/check-claims.mjs', ' && node tools/test-claims.mjs'];
  if (!mm) warn('package.json test script not found'); else { const missing = want.filter((c) => !mm[2].includes(c.slice(4))); if (missing.length) { fs.writeFileSync(P('package.json'), pk.replace(mm[0], mm[1] + mm[2] + missing.join('') + mm[3])); ok('package.json: +' + missing.length); } else ok('package.json already wired'); }
}
// 5. The baseline of risky phrases is recorded once, from this repository as it is today.
if (!fs.existsSync(P('docs/registry/claims-baseline.json'))) { execFileSync('node', ['tools/check-claims.mjs', '--update-baseline'], { cwd: root, stdio: 'inherit' }); ok('claims baseline recorded'); } else ok('claims baseline exists');
// 6. Index files.
const { build } = await import(path.join(root, 'tools/docs-index.mjs'));
for (const [rel, text] of Object.entries(build(root))) { fs.mkdirSync(path.dirname(P(rel)), { recursive: true }); fs.writeFileSync(P(rel), text); }
ok('indexes regenerated');
console.log('cp80 platform patch done.');
