#!/usr/bin/env node
// Session brief for one lane: what to read, in what order, and what the other lanes have just said.
//   node tools/docs-brief.mjs <platform|arch|cyber|aibiz|aigov>
// Output is short on purpose (a few screens). It replaces "read all the markdown files".
import fs from 'node:fs';
import path from 'node:path';
import { LANES, parseFrontMatter, readJson, exists, walk } from './docs-lib.mjs';

const kb = (root, rel) => (exists(root, rel) ? Math.round(fs.statSync(path.join(root, rel)).size / 102.4) / 10 + ' KB' : 'missing');

export function brief(root, lane) {
  const manifest = readJson(root, 'docs/DOCS-MANIFEST.json');
  const owners = readJson(root, 'docs/registry/owners.json');
  const out = [];
  out.push(`SESSION BRIEF for lane "${lane}"  (generated; do not edit)`, '');

  out.push('1. READ THESE, IN THIS ORDER (nothing else is needed to start)');
  const path1 = manifest.readPaths?.[lane] || manifest.readPaths?.all || [];
  path1.forEach((p, i) => out.push(`   ${i + 1}. ${p}  (${kb(root, p)})`));
  out.push('');

  // Handoffs: newest per lane, then newest overall.
  const hand = walk(root).filter((f) => /^docs\/handoffs\/cp\d+-[a-z]+\.md$/.test(f)).map((f) => {
    const fm = parseFrontMatter(fs.readFileSync(path.join(root, f), 'utf8')) || {};
    return { f, cp: Number(/cp(\d+)/.exec(f)[1]), fm };
  }).sort((a, b) => b.cp - a.cp);
  out.push('2. LATEST HANDOFF FROM EACH LANE');
  for (const l of LANES) {
    const h = hand.find((x) => x.fm.lane === l || x.f.endsWith(`-${l}.md`));
    if (!h) { out.push(`   ${l}: no handoff file yet (older work is in CHECKPOINTS.md)`); continue; }
    out.push(`   ${l}: cp${h.cp} ${h.fm.work || ''} (${h.fm.date || '?'})`);
    for (const k of ['state-changes', 'needs', 'next']) {
      const v = [].concat(h.fm[k] || []);
      if (v.length) out.push(`      ${k}: ${v.join(' | ')}`);
    }
  }
  out.push('');

  // Open requests addressed to this lane.
  const reqs = walk(root).filter((f) => /^docs\/board\/REQ-.*\.md$/.test(f)).map((f) => ({ f, fm: parseFrontMatter(fs.readFileSync(path.join(root, f), 'utf8')) || {} }));
  const mine = reqs.filter((r) => r.fm.status === 'open' && [].concat(r.fm.to || []).includes(lane));
  out.push(`3. OPEN REQUESTS TO YOU (${mine.length})`);
  for (const r of mine) out.push(`   ${r.fm.id}: ${r.fm.title || r.f}  (from ${r.fm.from}, ${r.fm.date || '?'})  -> ${r.f}`);
  const theirs = reqs.filter((r) => r.fm.status === 'open' && [].concat(r.fm.from || []).includes(lane));
  out.push(`   You are waiting on: ${theirs.length ? theirs.map((r) => r.fm.id + ' (to ' + r.fm.to + ')').join(', ') : 'nothing'}`, '');

  out.push('4. YOUR DOCUMENTS (you may edit these; everything else only by patch or request)');
  for (const d of manifest.docs.filter((d) => d.owner === lane && d.status !== 'archive' && d.status !== 'superseded')) out.push(`   ${d.kind.padEnd(8)} ${d.status.padEnd(10)} ${d.path}`);
  out.push('');

  const b = (owners.idBlocks.ADR || {})[lane], r = (owners.idBlocks.R || {})[lane];
  out.push('5. YOUR NUMBERS', `   ADR ${b ? b[0] + ' to ' + b[1] : 'none'}; risks R-${r ? r[0] + ' to ' + r[1] : 'none'}; checkpoint number comes from the owner.`, '');
  out.push('6. RULES THAT FAIL A ZIP: one handoff file, no whole-file replacement of a shared file, no new root files,',
    '   no dropped or reused ADR/risk numbers, five design-state words only. Check before sending:',
    '   node tools/check-overlay.mjs <your zip> --base .');
  return out.join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const lane = process.argv[2];
  if (!LANES.includes(lane)) { console.error('usage: node tools/docs-brief.mjs <' + LANES.join('|') + '>'); process.exit(2); }
  console.log(brief(process.cwd(), lane));
}
