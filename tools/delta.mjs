#!/usr/bin/env node
// Delta checkpoints: send a small zip of only what changed, not the whole repo.
//
//   node tools/delta.mjs make <name> ["one-line summary"]   write <name>.zip with changed/added files, a DELTA.json and the new snapshot
//   node tools/delta.mjs apply <file.zip> [--force]          apply a delta made by another chat; conflicts are written as <file>.incoming
//   node tools/delta.mjs status                              what changed since the last snapshot
//   node tools/delta.mjs snapshot                            reset the snapshot to the current tree (use once on a fresh upload)
//
// The snapshot (docs/platform/SNAPSHOT.json) maps every tracked file to its SHA-256. A delta records the snapshot id it starts from
// and the one it ends at, so applying deltas out of order is detected instead of silently corrupting the repo.
// Nothing here needs npm packages. Ignored paths live in IGNORE below (secrets, generated ciphertext, build output, zips).

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';

export const SNAP = 'docs/platform/SNAPSHOT.json';
export const IGNORE = [
  /(^|\/)node_modules\//, /(^|\/)\.git\//, /^dist\//, /^\.course-key$/, /^\.pay\.json$/, /^\.codes\.log$/, /\.zip$/, /(^|\/)\.DS_Store$/,
  /^site\/training\/[^/]+\/course\/data\//, /^site\/site-manifest\.json$/, /^docs\/platform\/SNAPSHOT\.json$/,
];

const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const posix = (p) => p.split(path.sep).join('/');

const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
export const crc32 = (buf) => { let c = 0xffffffff; for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

export function writeZip(entries) { // entries: [{ name, data: Buffer }]
  const locals = [], central = []; let offset = 0;
  for (const { name, data } of entries) {
    const n = Buffer.from(name, 'utf8'), comp = zlib.deflateRawSync(data), crc = crc32(data);
    const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0x0800, 6); lh.writeUInt16LE(8, 8); lh.writeUInt16LE(0x21, 12);
    lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(comp.length, 18); lh.writeUInt32LE(data.length, 22); lh.writeUInt16LE(n.length, 26);
    const ch = Buffer.alloc(46); ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0x0800, 8); ch.writeUInt16LE(8, 10); ch.writeUInt16LE(0x21, 14);
    ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(comp.length, 20); ch.writeUInt32LE(data.length, 24); ch.writeUInt16LE(n.length, 28); ch.writeUInt32LE(offset, 42);
    locals.push(lh, n, comp); central.push(ch, n);
    offset += 30 + n.length + comp.length;
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, end]);
}

export function readZip(buf) {
  let e = -1; for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) if (buf.readUInt32LE(i) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('not a zip file');
  const count = buf.readUInt16LE(e + 10); let p = buf.readUInt32LE(e + 16); const out = [];
  for (let i = 0; i < count; i++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('bad zip directory');
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20), nlen = buf.readUInt16LE(p + 28), xlen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32), lho = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nlen);
    const start = lho + 30 + buf.readUInt16LE(lho + 26) + buf.readUInt16LE(lho + 28), raw = buf.subarray(start, start + csize);
    out.push({ name, data: method === 8 ? zlib.inflateRawSync(raw) : Buffer.from(raw) });
    p += 46 + nlen + xlen + clen;
  }
  return out;
}

export function scan(root) {
  const files = {};
  const walk = (dir) => {
    for (const ent of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const rel = posix(path.join(dir, ent.name)), test = ent.isDirectory() ? rel + '/' : rel;
      if (IGNORE.some((re) => re.test(test))) continue;
      if (ent.isDirectory()) walk(rel); else if (ent.isFile()) files[rel] = sha(fs.readFileSync(path.join(root, rel)));
    }
  };
  walk('');
  return files;
}
export const treeId = (files) => sha(Buffer.from(Object.keys(files).sort().map((k) => `${k}:${files[k]}`).join('\n'))).slice(0, 16);
const readSnap = (root) => { const f = path.join(root, SNAP); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; };
const writeSnap = (root, files) => { const f = path.join(root, SNAP); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify({ id: treeId(files), files }, null, 0) + '\n'); };

export function diff(base, now) {
  const added = [], changed = [], deleted = [];
  for (const k of Object.keys(now)) if (!(k in base)) added.push(k); else if (base[k] !== now[k]) changed.push(k);
  for (const k of Object.keys(base)) if (!(k in now)) deleted.push(k);
  return { added: added.sort(), changed: changed.sort(), deleted: deleted.sort() };
}

export function make(root, name, summary = '') {
  const snap = readSnap(root);
  if (!snap) throw new Error('No snapshot yet. Run "node tools/delta.mjs snapshot" on the checkpoint you received, then make your changes.');
  const now = scan(root), d = diff(snap.files, now);
  if (!d.added.length && !d.changed.length && !d.deleted.length) throw new Error('Nothing changed since the last snapshot.');
  const meta = { name, summary, from: snap.id, to: treeId(now), made: new Date().toISOString(), added: d.added, changed: d.changed, deleted: d.deleted,
    prev: Object.fromEntries(d.changed.concat(d.deleted).map((k) => [k, snap.files[k]])), hashes: Object.fromEntries(d.added.concat(d.changed).map((k) => [k, now[k]])) };
  const entries = [{ name: 'DELTA.json', data: Buffer.from(JSON.stringify(meta, null, 2)) }];
  for (const k of d.added.concat(d.changed)) entries.push({ name: 'files/' + k, data: fs.readFileSync(path.join(root, k)) });
  const out = path.resolve(`${name}.zip`);
  fs.writeFileSync(out, writeZip(entries));
  writeSnap(root, now); // the snapshot moves forward so the next delta starts from here
  return { out, meta };
}

export function apply(root, zipFile, { force = false } = {}) {
  const entries = readZip(fs.readFileSync(zipFile)), metaE = entries.find((e) => e.name === 'DELTA.json');
  if (!metaE) throw new Error('This zip has no DELTA.json. It is not a delta checkpoint.');
  const meta = JSON.parse(metaE.data.toString('utf8')), snap = readSnap(root), cur = scan(root), report = { applied: [], conflicts: [], deleted: [], warnings: [] };
  const here = snap ? snap.id : treeId(cur);
  if (snap && meta.to === snap.id) { report.warnings.push('This delta is already applied (snapshot matches its end state).'); return report; }
  if (meta.from !== here) report.warnings.push(`This delta starts from snapshot ${meta.from} but this repo is at ${here}. An earlier delta may be missing. Files are still checked one by one.`);
  const files = new Map(entries.filter((e) => e.name.startsWith('files/')).map((e) => [e.name.slice(6), e.data]));
  for (const k of meta.added.concat(meta.changed)) {
    const data = files.get(k); if (!data) { report.warnings.push(`Missing from zip: ${k}`); continue; }
    if (sha(data) !== meta.hashes[k]) { report.warnings.push(`Hash mismatch, skipped: ${k}`); continue; }
    const target = path.join(root, k), have = cur[k];
    const expected = meta.prev[k]; // for changed files, what the sender started from
    if (!force && have && have !== meta.hashes[k] && expected && have !== expected) { fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target + '.incoming', data); report.conflicts.push(k); continue; }
    fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, data); report.applied.push(k);
  }
  for (const k of meta.deleted) {
    const target = path.join(root, k); if (!fs.existsSync(target)) continue;
    if (!force && cur[k] && meta.prev[k] && cur[k] !== meta.prev[k]) { report.conflicts.push(k + ' (deleted by sender, edited here)'); continue; }
    fs.rmSync(target); report.deleted.push(k);
  }
  writeSnap(root, scan(root));
  report.meta = { name: meta.name, summary: meta.summary };
  return report;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [cmd, a, b] = process.argv.slice(2), root = process.cwd();
  try {
    if (cmd === 'snapshot') { const f = scan(root); writeSnap(root, f); console.log(`snapshot ${treeId(f)}: ${Object.keys(f).length} files`); }
    else if (cmd === 'status') { const s = readSnap(root); if (!s) { console.log('No snapshot. Run: node tools/delta.mjs snapshot'); process.exit(1); } const d = diff(s.files, scan(root)); console.log(`since snapshot ${s.id}: ${d.added.length} added, ${d.changed.length} changed, ${d.deleted.length} deleted`); for (const [t, l] of Object.entries(d)) l.forEach((x) => console.log(`  ${t.padEnd(7)} ${x}`)); }
    else if (cmd === 'make') { if (!a) throw new Error('Usage: node tools/delta.mjs make <name> ["summary"]'); const r = make(root, a, b || ''); console.log(`wrote ${r.out}\n  ${r.meta.added.length} added, ${r.meta.changed.length} changed, ${r.meta.deleted.length} deleted\n  from ${r.meta.from} to ${r.meta.to}`); }
    else if (cmd === 'apply') {
      if (!a) throw new Error('Usage: node tools/delta.mjs apply <file.zip> [--force]');
      const r = apply(root, a, { force: process.argv.includes('--force') });
      if (r.meta) console.log(`applied "${r.meta.name}": ${r.meta.summary}`);
      console.log(`${r.applied.length} written, ${r.deleted.length} deleted, ${r.conflicts.length} conflicts`);
      r.warnings.forEach((w) => console.log('  warn  ' + w)); r.conflicts.forEach((c) => console.log('  CONFLICT  ' + c + (c.endsWith(')') ? '' : '  (incoming copy saved as ' + c + '.incoming)')));
      if (r.conflicts.length) process.exit(2);
    } else { console.log('Usage: node tools/delta.mjs make|apply|status|snapshot'); process.exit(1); }
  } catch (e) { console.error('delta: ' + e.message); process.exit(1); }
}
