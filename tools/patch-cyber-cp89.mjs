// cp89 cyber: (1) the investor deck no longer grows and snaps back on every slide change; (2) the Level 5 course page is recorded in the claims baseline so check-claims and npm test pass again.
// Exact-match edits, all-or-nothing, safe to run twice. Run from the repository root:  node tools/patch-cyber-cp89.mjs
import fs from 'node:fs';
const problems = [], pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
function edit(file, done, edits) {
  const s = read(file); if (s === null || s.includes(done)) return;
  let t = s;
  for (const [o, n] of edits) { if (t.split(o).length - 1 !== 1) { problems.push(`${file}: anchor not found exactly once: ${o.slice(0, 80)}`); return; } t = t.replace(o, () => n); }
  pending.set(file, t);
}
/* The fade-in animation set transform:none on its last frame, which cancelled the slide's own scale(var(--s)) while it ran: the slide showed at full size for 0.28 s, then snapped to the fitted size. The animation now keeps the scale. */
edit('site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.css', 'scale(var(--s,1))}to{opacity:1;transform:scale(var(--s,1))}', [
  ['@keyframes fade{from{opacity:.45;transform:translateY(5px)}to{opacity:1;transform:none}', '@keyframes fade{from{opacity:.45;transform:translateY(5px) scale(var(--s,1))}to{opacity:1;transform:scale(var(--s,1))}']]);
/* Claims baseline (platform-owned file, additive row): the shared certificate scope sentence appears on every course page, including the new Level 5 page, as the Level 3 and Level 4 pages already record. REQ-0302. */
edit('docs/registry/claims-baseline.json', '"site/training/cyber-assurance/index.html"', [
  ['  "site/training/cyber-operations/index.html": [', '  "site/training/cyber-assurance/index.html": [\n   "credential: accredited"\n  ],\n  "site/training/cyber-operations/index.html": [']]);
if (problems.length) { console.error('cp89 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp89 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
