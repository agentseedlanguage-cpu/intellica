// cp90 cyber: six more cyber slides in the investor deck (capability ladder, how the academy runs, lesson-to-work loop, a Level 5 engagement diagram, the Level 5 syllabus, how the academy is different) with inline diagrams.
// Exact-match edits. All-or-nothing, safe to run twice, and it changes nothing if an anchor has moved. Needs cp88 (the first four cyber slides) installed.
// Run from the repository root:  node tools/patch-cyber-cp90.mjs
import fs from 'node:fs';
const problems = [], pending = new Map();
const DECK = 'site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026';
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
function edit(file, done, edits) {
  const s = read(file); if (s === null || s.includes(done)) return;
  let t = s;
  for (const [o, n] of edits) { if (t.split(o).length - 1 !== 1) { problems.push(`${file}: anchor not found exactly once: ${o.slice(0, 80)}`); return; } t = t.replace(o, () => n); }
  pending.set(file, t);
}
const B = 'tools/cyber-cp90/deck-slides-b.html', C = 'tools/cyber-cp90/deck-slides-c.html';
for (const f of [B, C]) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');
const MARK = 'Each level adds one professional ability';
{
  const f = DECK + '.html', s = read(f);
  if (s && !s.includes(MARK) && problems.length === 0) {
    const secs = s.match(/<section[\s\S]*?<\/section>/g) || [];
    const after = (title) => secs.findIndex((x) => x.includes(`data-title="${title}`));
    const i1 = after('The Cyber Security Academy teaches six levels of agent security'), i2 = after('Level 5 teaches testers to prove what they tested');
    if (i1 < 0 || i2 < 0) problems.push(f + ': the cp88 cyber slides were not found (install cp88 first)');
    else {
      let t = s;
      // later insertion first so earlier offsets stay valid
      const at2 = t.indexOf(secs[i2]) + secs[i2].length; t = t.slice(0, at2) + '\n' + fs.readFileSync(C, 'utf8').trim() + t.slice(at2);
      const at1 = t.indexOf(secs[i1]) + secs[i1].length; t = t.slice(0, at1) + '\n' + fs.readFileSync(B, 'utf8').trim() + t.slice(at1);
      let i = 0; const pad = (n) => String(n).padStart(2, '0');
      t = t.replace(/<section[\s\S]*?<\/section>/g, (sec) => { i++; sec = sec.replace(/(<div class="slide-no">INTELLICA <span> \/ <\/span>)\d+/, (_, a) => a + pad(i)); return sec.replace(/(<div class="kicker">)\d{2}( · )/, (_, a, b) => a + pad(i - 1) + b); });
      pending.set(f, t);
    }
  }
}
edit(DECK + '.html', 'cyber slides 21 to 30', [['cyber slides 21 to 24 added in cp88', 'cyber slides 21 to 30 added in cp88 and cp90']]);
edit(DECK + '.css', '.diagram{', [['.mission-card{min-height:112px}', '.mission-card{min-height:112px}.diagram{display:block;width:100%;height:auto;max-height:100%}.mission-grid.three{grid-template-columns:repeat(3,1fr)}.mission-card .syl{margin:7px 0 0;padding-left:16px;font-size:10.5px;line-height:1.42;color:#a9bec4}.competitor-grid.three{grid-template-columns:.9fr 1.5fr 1.1fr}']]);
if (problems.length) { console.error('cp90 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp90 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
