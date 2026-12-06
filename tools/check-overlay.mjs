#!/usr/bin/env node
// Checks an overlay zip (or an unpacked folder) against the knowledge protocol (docs/platform/KNOWLEDGE-PROTOCOL.md).
//   node tools/check-overlay.mjs <zip|folder> [--base <repo folder>] [--legacy]
// --base   the repository the overlay will be installed on (default: current folder); used for ids and ownership.
// --legacy overlays built before cp70: missing handoff file is a warning, not an error.
// Exit 1 on any error. Everything it checks is a rule in CLAUDE.md or the protocol, so a failure names the rule.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { LANES, parseFrontMatter, matchAny, laneOf, isShared, readJson, idsIn, exists } from './docs-lib.mjs';

const HANDOFF_REQUIRED = ['checkpoint', 'lane', 'work', 'date', 'base', 'install', 'state-changes', 'touches-shared', 'next'];
const FORBIDDEN = [/^dist\//, /(^|\/)\.course-key$/, /(^|\/)site-manifest\.json$/, /(^|\/)\.codes\.log$/];

export function checkOverlay({ name, files, read, owners, baseRead = () => null, legacy = false }) {
  const errors = [], warnings = [];
  const err = (rule, msg) => errors.push(`[${rule}] ${msg}`);
  const warn = (rule, msg) => warnings.push(`[${rule}] ${msg}`);

  const nm = /^Intellica_cp(\d+)_([a-z]+)_/.exec(path.basename(name));
  const cp = nm ? Number(nm[1]) : null;
  const lane = nm ? nm[2] : null;
  if (!nm) err('naming', `zip name must be Intellica_cpNN_<lane>_<work>_overlay.zip (got ${path.basename(name)})`);
  else if (!LANES.includes(lane)) err('naming', `lane "${lane}" is not one of ${LANES.join(', ')}`);

  const handoffPath = cp != null ? `docs/handoffs/cp${cp}-${lane}.md` : null;
  let handoff = null;
  if (handoffPath && files.includes(handoffPath)) {
    handoff = parseFrontMatter(read(handoffPath) || '');
    if (!handoff) err('handoff', `${handoffPath} has no front matter block`);
    else {
      for (const k of HANDOFF_REQUIRED) if (!(k in handoff)) err('handoff', `${handoffPath} is missing "${k}"`);
      if (handoff.lane && handoff.lane !== lane) err('handoff', `front matter lane "${handoff.lane}" differs from the zip name lane "${lane}"`);
      if (handoff.checkpoint && Number(handoff.checkpoint) !== cp) err('handoff', `front matter checkpoint ${handoff.checkpoint} differs from the zip name cp${cp}`);
    }
  } else if (handoffPath) {
    (legacy ? warn : err)('handoff', `no ${handoffPath} (one handoff file per checkpoint is required)`);
  }
  const declaredLine = new Map([].concat(handoff?.['touches-shared'] || []).map((s) => [String(s).split(/\s+/)[0], String(s)]));
  const declared = new Set(declaredLine.keys());
  const hasPatch = files.some((f) => f === `tools/patch-${lane}-cp${cp}.mjs` || /^tools\/patch-[a-z-]+\.mjs$/.test(f));

  for (const f of files) {
    if (FORBIDDEN.some((re) => re.test(f))) { err('secrets', `${f} must never ship (keys, dist, manifest, ciphertext logs)`); continue; }
    if (!f.includes('/')) {
      if (!owners.rootAllowed.includes(f)) err('root', `${f}: new files at the repository root are not allowed (install lines go in the handoff file; manifests are not shipped)`);
      else if (isShared(f, owners)) err('shared', `${f} is a shared file; ship a patch script, never the whole file`);
      continue;
    }
    if (matchAny(f, owners.everyLaneMayAdd.map((g) => g.replace('<lane>', lane || '*')))) continue;
    if (isShared(f, owners)) { err('shared', `${f} is a shared file; ship an exact-match patch script, never the whole file`); continue; }
    const owner = laneOf(f, owners);
    if (!owner) { warn('owner', `${f} matches no lane in docs/registry/owners.json (platform should add it)`); continue; }
    if (owner !== lane) {
      if (!declared.has(f)) err('cross-lane', `${f} is owned by the ${owner} lane; send a request (docs/board/) or declare it under touches-shared`);
      else if (matchAny(f, owners.protected || []) && !/REQ-\d+/.test(declaredLine.get(f))) err('protected', `${f} is a protected platform file (docs/platform/PLATFORM-CONTRACTS.md); name the answered request that allows this change, for example "${f} (patch, REQ-0xxx)"`);
      else warn('cross-lane', `${f} is owned by ${owner}; declared in touches-shared (check ${owner} was told)`);
    }
  }
  if (declared.size && !hasPatch) warn('patch', 'touches-shared is not empty but there is no tools/patch-<lane>-cpNN.mjs');

  // Identifier stability: an overlay that carries an arc42 chapter must not drop or duplicate ADR or risk numbers.
  for (const [rel, prefix] of [['docs/arc42/09-architecture-decisions.md', 'ADR'], ['docs/arc42/11-risks-and-technical-debt.md', 'R']]) {
    if (!files.includes(rel)) continue;
    const mine = idsIn(read(rel) || '', prefix);
    const before = idsIn(baseRead(rel) || '', prefix);
    const dup = mine.filter((id, i) => mine.indexOf(id) !== i);
    if (dup.length) err('ids', `${rel} repeats ${[...new Set(dup)].join(', ')}`);
    const dropped = before.filter((id) => !mine.includes(id));
    if (dropped.length) err('ids', `${rel} drops ${dropped.join(', ')} that exist in the repository (identifiers are never removed or reused)`);
  }
  // Meaning drift: an id kept but given a different title is also a reuse.
  const r11 = 'docs/arc42/11-risks-and-technical-debt.md';
  if (files.includes(r11) && baseRead(r11)) {
    const title = (t) => Object.fromEntries([...t.matchAll(/^\|\s*(R-\d{2,3})\s*\|\s*([^|]*)\|/gm)].map((m) => [m[1], m[2].replace(/\*\*/g, '').trim().slice(0, 30).toLowerCase()]));
    const a = title(baseRead(r11)), b = title(read(r11));
    for (const id of Object.keys(a)) if (b[id] && b[id] !== a[id]) err('ids', `${id} now means something else ("${b[id]}" instead of "${a[id]}")`);
  }
  // Vocabulary: design-state words are fixed (arc42 1.5).
  const a3 = 'docs/arc42/A3-design-state-register.md';
  if (files.includes(a3)) for (const bad of stateViolations(read(a3) || '')) err('vocabulary', `A3 row state "${bad}" is not one of the five design states`);

  return { errors, warnings, lane, cp };
}

export const STATES = ['Built, live', 'Built, not live', 'Built', 'Specified', 'Planned', 'Decision needed', 'Dropped'];
// Cells in a column headed "State" must start with a design state (older rows add detail after the state word).
export function stateViolations(md) {
  const bad = [];
  let col = -1;
  for (const line of md.split(/\r?\n/)) {
    if (!line.startsWith('|')) { col = -1; continue; }
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue;
    const h = cells.findIndex((c) => /^state$/i.test(c));
    if (h >= 0) { col = h; continue; }
    if (col >= 0 && cells[col] && !STATES.some((s) => cells[col].startsWith(s))) bad.push(cells[col].slice(0, 40));
  }
  return bad;
}

function main() {
  const args = process.argv.slice(2);
  const target = args.find((a) => !a.startsWith('--'));
  const bi = args.indexOf('--base');
  const baseDir = path.resolve(bi >= 0 ? args[bi + 1] : '.');
  const legacy = args.includes('--legacy');
  if (!target) { console.error('usage: node tools/check-overlay.mjs <zip|folder> [--base <repo>] [--legacy]'); process.exit(2); }
  const owners = readJson(baseDir, 'docs/registry/owners.json');
  let files, read;
  if (fs.statSync(target).isDirectory()) {
    const walkDir = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walkDir(path.join(d, e.name)) : [path.join(d, e.name)]);
    files = walkDir(target).map((p) => path.relative(target, p).split(path.sep).join('/'));
    read = (rel) => fs.readFileSync(path.join(target, rel), 'utf8');
  } else {
    files = execFileSync('unzip', ['-Z1', target], { encoding: 'utf8' }).split('\n').filter((l) => l && !l.endsWith('/'));
    read = (rel) => execFileSync('unzip', ['-p', target, rel], { encoding: 'utf8', maxBuffer: 1 << 28 });
  }
  const baseRead = (rel) => (exists(baseDir, rel) ? fs.readFileSync(path.join(baseDir, rel), 'utf8') : null);
  const r = checkOverlay({ name: target, files, read, owners, baseRead, legacy });
  console.log(`${path.basename(target)}: ${files.length} files, lane ${r.lane || '?'}, cp ${r.cp ?? '?'}`);
  for (const w of r.warnings) console.log('  warn  ' + w);
  for (const e of r.errors) console.log('  ERROR ' + e);
  console.log(r.errors.length ? `  => ${r.errors.length} error(s): do not install as is` : '  => ok to install');
  process.exit(r.errors.length ? 1 : 0);
}
if (import.meta.url === `file://${process.argv[1]}`) main();
