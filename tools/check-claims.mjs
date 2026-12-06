#!/usr/bin/env node
// Claims register check (platform, cp80). Pre-launch we build so that claims can be made honestly later: nothing public may say
// "number one", "better than X", "accredited", a learner count, an outcome or a guarantee unless docs/registry/claims.json holds the claim
// with evidence at the level its type needs. Rules and reasons: docs/platform/EVIDENCE-AND-CLAIMS.md.
//   node tools/check-claims.mjs                    register structure; new risky phrases on public pages (part of npm test)
//   node tools/check-claims.mjs --strict           launch gate: also every old risky phrase must be reviewed, nothing may be draft or blocked and live
//   node tools/check-claims.mjs --update-baseline  platform only: record today's phrases as the baseline (the cp80 patch does this once)
import fs from 'node:fs';
import path from 'node:path';
import { lint } from './range/lint-labs.mjs';

export const LEVELS = ['E0', 'E1', 'E2', 'E3', 'E4', 'E5'];
export const MIN = { count: 'E2', capability: 'E2', comparison: 'E3', superlative: 'E4', outcome: 'E4', credential: 'E5' };
export const STATUSES = ['draft', 'blocked', 'substantiated', 'published'];
export const LEXICON = {
  superlative: /(\bnumber one|\bno\.? ?1\b|(?<!\w)#1\b|\bworld[- ]class|\bbest[- ]in[- ]class|\bmarket[- ]leading|\bindustry[- ]leading|\bworld's (best|leading|first)|\bunrivall?ed|\bmost (comprehensive|advanced|realistic|trusted))/i,
  comparison: /\b(better|cheaper|faster|more (labs|realistic|comprehensive)) than (hack the box|htb|try ?hack ?me|offsec|sans|coursera|udemy|pluralsight|cybrary|immersive)|\b(beats|outperforms?|surpass(es)?) (hack the box|htb|try ?hack ?me|offsec|sans|coursera|udemy|pluralsight|cybrary|immersive)/i,
  credential: /\b(accredited|accreditation|certified by|recogni[sz]ed by|endorsed by|approved by|industry[- ]recogni[sz]ed|official (partner|certification))/i,
  outcome: /\b(guarantee[sd]?|get hired|land (a|your) job|job[- ]ready|\d+% (of )?(our )?(learners|students|graduates))/i,
  count: /\b\d[\d,]*\+? (labs|learners|students|graduates|companies|customers)\b/i,
};
// Public marketing surfaces are checked on every run; lesson bodies, labs, examples and exam practice only at the launch gate.
const DEEP = /\/(course|lesson|lessons|lab|labs|example|exam-practice|scenarios|assignments)\//;

export function checkRegister(reg, { root = process.cwd(), today = new Date().toISOString().slice(0, 10), computed = {} } = {}) {
  const errors = [];
  const ids = new Set();
  for (const c of reg.claims || []) {
    const e = (m) => errors.push(`${c.id || '(no id)'}: ${m}`);
    if (!c.id || ids.has(c.id)) e('id missing or repeated'); ids.add(c.id);
    if (!MIN[c.type]) e(`type must be one of ${Object.keys(MIN).join(', ')}`);
    if (!STATUSES.includes(c.status)) e(`status must be one of ${STATUSES.join(', ')}`);
    if (!c.text || c.text.length < 10) e('text missing');
    if (!['platform', 'arch', 'cyber', 'aigov', 'aibiz', 'owner'].includes(c.owner)) e('owner must be a lane or owner');
    const ev = c.evidence || [];
    for (const x of ev) {
      if (!LEVELS.includes(x.level)) e(`evidence level "${x.level}" is not E0 to E5`);
      if (!x.ref) e('evidence without a ref');
      else if (/^[\w./-]+\.\w+$/.test(x.ref) && !fs.existsSync(path.join(root, x.ref))) e(`evidence ref ${x.ref} does not exist`);
    }
    const top = ev.reduce((m, x) => Math.max(m, LEVELS.indexOf(x.level)), 0);
    if (['substantiated', 'published'].includes(c.status)) {
      if (top < LEVELS.indexOf(MIN[c.type])) e(`${c.type} claims need evidence ${MIN[c.type]} or higher to be ${c.status}`);
      if (['comparison', 'superlative', 'outcome', 'credential'].includes(c.type)) {
        const b = c.basis || {};
        for (const k of ['metric', 'method', 'asOf']) if (!b[k]) e(`${c.type} claims need basis.${k} (what is measured, how, and the date)`);
        if (['comparison', 'superlative'].includes(c.type) && !(b.comparators && b.comparators.length)) e('comparison and superlative claims need named comparators and like-for-like terms');
      }
      if ((c.blockers || []).length) e(`still has blockers: ${c.blockers.join('; ')}`);
    }
    if (c.status === 'published' && !(c.reviewBy && c.reviewBy >= today)) e('published claims need reviewBy in the future (claims go stale)');
    if (c.type === 'count') {
      if (!c.computed || !(c.computed in computed)) e('count claims must be computed from the repository (computed: "gold-labs")');
      else if (c.value !== undefined && c.value !== computed[c.computed]) e(`stated value ${c.value} differs from the computed ${computed[c.computed]}`);
    }
  }
  return errors;
}

export function pagesText(root, { deep = false } = {}) {
  const out = [];
  (function walk(d) {
    for (const ent of fs.readdirSync(path.join(root, d), { withFileTypes: true })) {
      if (['node_modules', '.git', 'dist'].includes(ent.name)) continue;
      const rel = d ? d + '/' + ent.name : ent.name;
      if (ent.isDirectory()) walk(rel);
      else if (/\.(html|md)$/.test(ent.name) && rel.startsWith('site/') && (deep || !DEEP.test('/' + rel))) out.push(rel);
    }
  })('site');
  return out;
}
export function scan(root, opts) {
  const hits = {};
  for (const rel of fs.existsSync(path.join(root, 'site')) ? pagesText(root, opts) : []) {
    const t = fs.readFileSync(path.join(root, rel), 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
    for (const [kind, re] of Object.entries(LEXICON)) { const m = t.match(new RegExp(re.source, 'gi')); if (m) for (const p of new Set(m.map((x) => x.toLowerCase()))) (hits[rel] ||= []).push(`${kind}: ${p}`); }
  }
  return hits;
}

function main() {
  const root = process.cwd(), strict = process.argv.includes('--strict');
  const reg = JSON.parse(fs.readFileSync(path.join(root, 'docs/registry/claims.json'), 'utf8'));
  const baselinePath = path.join(root, 'docs/registry/claims-baseline.json');
  const gold = lint(root).labs.filter((l) => l.quality === 'gold').length;
  if (process.argv.includes('--update-baseline')) { fs.writeFileSync(baselinePath, JSON.stringify({ note: 'Risky phrases that already existed on public pages when claims checking began (cp80). Each must be reviewed before launch (node tools/check-claims.mjs --strict). Platform only.', hits: scan(root, { deep: true }) }, null, 1) + '\n'); console.log('baseline written'); return; }
  const errors = checkRegister(reg, { root, computed: { 'gold-labs': gold } });
  const baseline = fs.existsSync(baselinePath) ? JSON.parse(fs.readFileSync(baselinePath, 'utf8')).hits : {};
  const now = scan(root, { deep: strict });
  const registered = new Set((reg.claims || []).flatMap((c) => c.phrases || []));
  const reviewed = new Set((reg.reviewed || []).map((r) => `${r.file}|${r.phrase}`));
  let fresh = 0, old = 0;
  for (const [file, list] of Object.entries(now)) for (const h of list) {
    if (registered.has(h.split(': ')[1])) continue;
    const isOld = (baseline[file] || []).includes(h);
    if (!isOld) { fresh++; errors.push(`${file}: new risky phrase (${h}). Rephrase it, or ask platform to register the claim in docs/registry/claims.json (docs/platform/EVIDENCE-AND-CLAIMS.md)`); }
    else if (!reviewed.has(`${file}|${h}`)) { old++; if (strict) errors.push(`${file}: unreviewed phrase (${h}); review it and add it to "reviewed" in claims.json with the verdict`); }
  }
  if (strict) for (const c of reg.claims) if (['draft', 'blocked'].includes(c.status) && (c.phrases || []).length) errors.push(`${c.id}: claim is ${c.status} but its phrase is in use`);
  for (const e of errors) console.log('ERROR ' + e);
  console.log(`claims: ${reg.claims.length} registered; ${gold} gold labs (computed); ${old} older phrases on public pages await review before launch; ${fresh} new; mode ${strict ? 'launch gate' : 'build'}`);
  process.exit(errors.length ? 1 : 0);
}
if (import.meta.url === `file://${process.argv[1]}`) main();
