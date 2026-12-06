#!/usr/bin/env node
// Checks the non-code documents against the knowledge protocol. Run from the repository root.
//   node tools/check-docs.mjs [--strict]     (--strict turns warnings into errors)
// Why each check exists: docs/platform/KNOWLEDGE-PROTOCOL.md section 8 (evidence: stale instructions beat the code,
// one fact needs one home, structured shared state beats free-form overwrites).
import fs from 'node:fs';
import path from 'node:path';
import { walk, readJson, exists, idsIn, num, parseFrontMatter, matchAny, globToRegExp, laneOf } from './docs-lib.mjs';
import { stateViolations } from './check-overlay.mjs';

const KINDS = ['rules', 'state', 'decision', 'spec', 'plan', 'register', 'research', 'log', 'guide', 'brief', 'generated', 'archive', 'handoff', 'request', 'template'];
const STATUSES = ['canonical', 'supporting', 'superseded', 'archive', 'generated'];
const CLAUDE_MAX_BYTES = 26 * 1024; // hard ceiling; the target in the protocol is much smaller

export function checkDocs(root, { strict = false } = {}) {
  const errors = [], warnings = [];
  const err = (r, m) => errors.push(`[${r}] ${m}`);
  const warn = (r, m) => (strict ? errors : warnings).push(`[${r}] ${m}`);
  const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

  const owners = readJson(root, 'docs/registry/owners.json');
  const manifest = readJson(root, 'docs/DOCS-MANIFEST.json');
  const ids = readJson(root, 'docs/registry/ids.json');

  // 1. Every document has a home in the manifest.
  const all = walk(root);
  const isDoc = (f) => (f.startsWith('docs/') && /\.(md|txt)$/.test(f)) || (!f.includes('/') && /\.(md|txt)$/.test(f));
  const patterns = (manifest.patterns || []).map((p) => ({ ...p, re: globToRegExp(p.glob) }));
  const listed = new Map(manifest.docs.map((d) => [d.path, d]));
  for (const f of all.filter(isDoc)) {
    if (listed.has(f) || patterns.some((p) => p.re.test(f))) continue;
    if (!f.includes('/')) continue; // root files are judged in step 5
    const own = laneOf(f, owners);
    if (own && own !== 'platform') continue; // documents inside a lane's own folder need no manifest row (no shared-file edit needed)
    err('manifest', `${f} is not listed in docs/DOCS-MANIFEST.json (give it a kind, an owner and a status, or put it where a pattern already covers it)`);
  }
  for (const d of manifest.docs) {
    if (!KINDS.includes(d.kind)) err('manifest', `${d.path}: unknown kind "${d.kind}"`);
    if (!STATUSES.includes(d.status)) err('manifest', `${d.path}: unknown status "${d.status}"`);
    if (!['platform', 'arch', 'cyber', 'aibiz', 'aigov', 'owner'].includes(d.owner)) err('manifest', `${d.path}: unknown owner "${d.owner}"`);
    if (!exists(root, d.path) && !d.pending && d.status !== 'archive') (d.status === 'canonical' ? err : warn)('manifest', `${d.path} is listed but does not exist (mark "pending": true if an overlay not yet installed brings it; archive entries may be deleted)`);
    if (d.status === 'superseded' && !(d.supersededBy && (exists(root, d.supersededBy) || listed.get(d.supersededBy)?.pending))) err('manifest', `${d.path}: superseded needs an existing supersededBy`);
  }
  // 2. One canonical document per topic.
  const byTopic = {};
  for (const d of manifest.docs) if (d.topic && d.status === 'canonical') (byTopic[d.topic] ||= []).push(d.path);
  for (const [t, ps] of Object.entries(byTopic)) if (ps.length > 1) err('topic', `topic "${t}" has ${ps.length} canonical documents (${ps.join(', ')}); one fact, one home`);

  // 2b. Request ids are unique and every handoff names its own lane.
  const reqIds = {};
  for (const f of all.filter((x) => /^docs\/board\/REQ-\d+-.*\.md$/.test(x))) {
    const id = /REQ-(\d+)/.exec(f)[1];
    (reqIds[id] ||= []).push(f);
    const fm = parseFrontMatter(read(f));
    if (!fm) err('request', `${f} has no front matter`);
    else for (const k of ['id', 'from', 'to', 'status', 'title', 'date']) if (!(k in fm)) err('request', `${f} is missing "${k}"`);
  }
  // New request numbers come from the sender's block (owners.json idBlocks.REQ); REQ-0001 to REQ-0005 are grandfathered.
  const reqBlocks = owners.idBlocks?.REQ || {};
  for (const [id, fs2] of Object.entries(reqIds)) for (const f of fs2) {
    const fm = parseFrontMatter(read(f)), n = Number(id), blk = reqBlocks[fm?.from];
    if (n > 5 && blk && (n < blk[0] || n > blk[1])) err('request', `${f}: the ${fm.from} lane numbers requests ${blk[0]} to ${blk[1]}`);
  }
  for (const [id, fs2] of Object.entries(reqIds)) if (fs2.length > 1) err('request', `REQ-${id} is used by ${fs2.join(' and ')}`);
  for (const f of all.filter((x) => /^docs\/handoffs\/cp\d+-[a-z]+\.md$/.test(x))) {
    const fm = parseFrontMatter(read(f));
    if (!fm) { err('handoff', `${f} has no front matter`); continue; }
    if (fm.lane && !f.endsWith(`-${fm.lane}.md`)) err('handoff', `${f}: front matter lane "${fm.lane}" does not match the file name`);
  }

  // 3. Identifiers never dropped, reused or duplicated.
  const chapters = { ADR: 'docs/arc42/09-architecture-decisions.md', R: 'docs/arc42/11-risks-and-technical-debt.md' };
  for (const [prefix, rel] of Object.entries(chapters)) {
    if (!exists(root, rel)) continue;
    const found = idsIn(read(rel), prefix);
    const dup = found.filter((id, i) => found.indexOf(id) !== i);
    if (dup.length) err('ids', `${rel} repeats ${[...new Set(dup)].join(', ')}`);
    const known = (ids.known[prefix] || []).flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => `${prefix}-${String(a + i).padStart(prefix === 'ADR' ? 3 : 2, '0')}`));
    const missing = known.filter((id) => !found.includes(id));
    if (missing.length) err('ids', `${rel} no longer contains ${missing.join(', ')} (identifiers are never removed)`);
  }

  // 4. Design-state vocabulary in the state register.
  const a3 = 'docs/arc42/A3-design-state-register.md';
  if (exists(root, a3)) for (const b of stateViolations(read(a3))) err('vocabulary', `${a3}: state "${b}" is not one of Built live / Built not live / Specified / Planned / Decision needed / Dropped`);

  // 5. Root folder stays clean.
  for (const f of fs.readdirSync(root, { withFileTypes: true }).filter((e) => e.isFile()).map((e) => e.name)) {
    if (f.startsWith('.') || !/\.(md|txt|json)$/.test(f) || owners.rootAllowed.includes(f)) continue; // dotfiles (such as local payment settings) are not documents
    if (owners.rootLegacy.includes(f)) warn('root', `${f} is legacy clutter at the root (move to docs/archive/ in a platform checkpoint)`);
    else err('root', `${f}: not allowed at the repository root`);
  }

  // 6. The rules file stays small and says the code wins.
  if (exists(root, 'CLAUDE.md')) {
    const c = read('CLAUDE.md');
    const bytes = Buffer.byteLength(c);
    if (bytes > CLAUDE_MAX_BYTES) err('claude-size', `CLAUDE.md is ${bytes} bytes; the ceiling is ${CLAUDE_MAX_BYTES}. Move detail into the document it points to.`);
    if (!/follow the code/i.test(c)) err('claude-precedence', 'CLAUDE.md lacks the precedence sentence ("follow the code and say so")');
  }

  // 7. Referential rot (Treude and Baltes 2026): paths named in the rules and protocol must exist.
  const allow = exists(root, 'docs/registry/rot-allow.json') ? readJson(root, 'docs/registry/rot-allow.json').paths : [];
  const baseNames = new Set(all.map((f) => f.split('/').pop()));
  const strictRot = ['CLAUDE.md', 'docs/platform/KNOWLEDGE-PROTOCOL.md'];
  const softRot = ['docs/arc42/A4-how-we-work.md', 'docs/platform/WORKING-AGREEMENT.md'];
  for (const rel of [...strictRot, ...softRot]) {
    if (!exists(root, rel)) continue;
    const text = read(rel).replace(/```[\s\S]*?```/g, '');
    const seen = new Set();
    for (const m of text.matchAll(/`([^`\s]+)`/g)) {
      const t = m[1].replace(/[.,;:]+$/, '');
      if (seen.has(t) || !looksLikePath(t) || allow.includes(t)) continue;
      seen.add(t);
      const p = t.replace(/\/$/, '');
      const found = p.includes('/') ? exists(root, p) : baseNames.has(p); // a bare file name is shorthand: it must exist somewhere
      if (!found) (strictRot.includes(rel) ? err : warn)('rot', `${rel} names \`${t}\` which does not exist`);
    }
  }
  return { errors, warnings, docs: manifest.docs.length };
}

function looksLikePath(t) {
  if (/[<>*{}$|=()'"!?]|NN|^https?:|^\.|^~|^@|^npm |^node |--/.test(t)) return false;
  if (/^(dist|node_modules)\//.test(t)) return false;
  if (/^\/(api|training|verify|consulting|hall|my)/.test(t) || t.startsWith('/')) return false; // site routes, not repo paths
  return /^[\w.-]+(\/[\w.-]+)+\/?$/.test(t) || /^[\w.-]+\.(md|mjs|js|json|txt|html|css|yml)$/.test(t);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const strict = process.argv.includes('--strict');
  const r = checkDocs(process.cwd(), { strict });
  for (const w of r.warnings) console.log('warn  ' + w);
  for (const e of r.errors) console.log('ERROR ' + e);
  console.log(`docs check: ${r.docs} listed documents, ${r.errors.length} error(s), ${r.warnings.length} warning(s)`);
  process.exit(r.errors.length ? 1 : 0);
}
