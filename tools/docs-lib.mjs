// Shared helpers for the knowledge-protocol tools (cp70). Pure, no dependencies.
import fs from 'node:fs';
import path from 'node:path';

export const LANES = ['platform', 'arch', 'cyber', 'aibiz', 'aigov'];

// Front matter grammar (deliberately tiny so any chat can write it by hand):
//   --- ... ---   at the top of the file
//   key: value            scalar (quotes optional)
//   key: [a, b]           inline list
//   key:                  followed by lines "  - item"
export function parseFrontMatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!m) return null;
  const out = {};
  let key = null;
  for (const raw of m[1].split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    const item = /^\s+-\s+(.*)$/.exec(raw);
    if (item && key) { (out[key] ||= []).push(unq(item[1])); continue; }
    const kv = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(raw);
    if (!kv) continue;
    key = kv[1];
    const v = kv[2].trim();
    if (v === '') out[key] = [];
    else if (v.startsWith('[') && v.endsWith(']')) out[key] = v.slice(1, -1).split(',').map((s) => unq(s.trim())).filter(Boolean);
    else out[key] = unq(v);
  }
  return out;
}
const unq = (s) => s.replace(/^["']|["']$/g, '');

export function globToRegExp(g) {
  let re = '';
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === '*') {
      if (g[i + 1] === '*') { re += '.*'; i++; if (g[i + 1] === '/') i++; } else re += '[^/]*';
    } else if (c === '?') re += '[^/]';
    else re += /[.+^${}()|[\]\\]/.test(c) ? '\\' + c : c;
  }
  return new RegExp('^' + re + '$');
}
export const matchAny = (p, globs) => (globs || []).some((g) => globToRegExp(g).test(p));

export function laneOf(p, owners) {
  for (const [lane, globs] of Object.entries(owners.lanes)) if (matchAny(p, globs)) return lane;
  return null;
}
export const isShared = (p, owners) => matchAny(p, owners.shared);

export function walk(root, { skip = ['node_modules', '.git', 'dist'] } = {}) {
  const out = [];
  (function rec(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (skip.includes(e.name)) continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) rec(full);
      else out.push(path.relative(root, full).split(path.sep).join('/'));
    }
  })(root);
  return out.sort();
}
export const readJson = (root, rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
export const exists = (root, rel) => fs.existsSync(path.join(root, rel));

// ADR and risk identifiers as they appear in the first table column of arc42 chapters 9 and 11.
export function idsIn(text, prefix) {
  const re = new RegExp('^\\|\\s*(' + prefix + '-\\d{2,3})\\s*\\|', 'gm');
  const ids = []; let m;
  while ((m = re.exec(text))) ids.push(m[1]);
  return ids;
}
export const num = (id) => Number(id.split('-')[1]);
