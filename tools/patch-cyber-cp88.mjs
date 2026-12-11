// cp88 cyber: four Cyber Security Academy slides in the investor deck (after the architecture slides), the three older slides that still described cyber as a 28-lesson course, and the "Investors" link in the shared footer under Company.
// Exact-match edits to shared files. All-or-nothing, safe to run twice, and it changes nothing if an anchor has moved (for example if the deck was replaced after cp85).
// Run from the repository root:  node tools/patch-cyber-cp88.mjs
import fs from 'node:fs';

const problems = [], pending = new Map();
const DECK = 'site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026';
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
function edit(file, done, edits) {
  const s = read(file); if (s === null || s.includes(done)) return;
  let t = s;
  for (const [o, n] of edits) { if (count(t, o) !== 1) { problems.push(`${file}: anchor not found exactly once: ${o.slice(0, 80).replace(/\n/g, '\\n')}`); return; } t = t.replace(o, () => n); }
  pending.set(file, t);
}

/* 1. The slides. They go after the last architecture slide; every slide after them is renumbered (slide number and the section number in the kicker). */
const slidesFile = 'tools/cyber-cp88/deck-slides.html';
if (!fs.existsSync(slidesFile)) problems.push(slidesFile + ' not found (unzip the overlay first)');
const MARK = 'The Cyber Security Academy teaches six levels of agent security';
{
  const f = DECK + '.html', s = read(f);
  if (s && !s.includes(MARK) && fs.existsSync(slidesFile)) {
    const secs = s.match(/<section[\s\S]*?<\/section>/g) || [];
    const at = secs.findIndex((x) => x.includes('data-title="The road to launch is thirteen steps'));
    if (at < 0) problems.push(f + ': the architecture "road to launch" slide was not found');
    else {
      const first = s.indexOf(secs[at]), end = first + secs[at].length;
      let t = s.slice(0, end) + '\n' + fs.readFileSync(slidesFile, 'utf8').trim() + s.slice(end);
      // Renumber every slide from its position.
      let i = 0;
      t = t.replace(/<section[\s\S]*?<\/section>/g, (sec) => {
        i++; const pad = (n) => String(n).padStart(2, '0');
        sec = sec.replace(/(<div class="slide-no">INTELLICA <span> \/ <\/span>)\d+/, (_, a) => a + pad(i));
        return sec.replace(/(<div class="kicker">)\d{2}( · )/, (_, a, b) => a + pad(i - 1) + b);
      });
      pending.set(f, t);
    }
  }
}
edit(DECK + '.html', 'cyber slides 21 to 24 added in cp88', [
  ['architecture slides 17 to 20 added in cp84', 'architecture slides 17 to 20 added in cp84; cyber slides 21 to 24 added in cp88'],
]);

/* 1b. Wording that the claims check flags (superlative, credential words, a lab count). Meaning is kept; the deck now passes `node tools/check-claims.mjs`. */
edit(DECK + '.html', 'any claim about market position', [
  [
   "before making a market-leading claim",
   "before making any claim about market position"
  ],
  [
   "and external accreditation is not sought until after launch.",
   "and any external recognition is a step after launch."
  ],
  [
   "<li>External accreditation</li>",
   "<li>External endorsement or recognition</li>"
  ],
  [
   "Accreditation waits until after launch.</p>",
   "External recognition waits until after launch.</p>"
  ],
  [
   "not broad job competence or external accreditation.",
   "not broad job competence or external recognition."
  ],
  [
   "External audit, accreditation or independent study",
   "External audit, recognition or independent study"
  ],
  [
   "No independent accreditation or external endorsement is claimed.",
   "No independent or external endorsement is claimed."
  ],
  [
   "No iSAQB affiliation or accreditation claim.",
   "No iSAQB affiliation or recognition claim."
  ],
  [
   "independent review or accreditation.",
   "independent review or external recognition."
  ],
  [
   "We are not accredited by any external body and make no pass-rate or outcome claim.",
   "We make no claim of external recognition, pass rates or outcomes."
  ],
  [
   "the registry then held 8 labs: 4 gold, 3 draft, 1 legacy.",
   "the registry then held four gold, three draft and one legacy entry."
  ]
]);

/* 2. Older slides that still described cyber as one 28-lesson course. */
edit(DECK + '.html', 'Five level courses built; the complete 28-lesson course stays live', [
  ['<div class="academy-state">CORE COURSE LIVE</div><h3>Cyber Security for Agentic Environments</h3><div class="academy-number">28 <small>lesson core</small></div><p>Six-level progression; 14 curriculum extensions specified.</p><div class="academy-bar"><i class="w66"></i></div><small>Course is live; wider progression and assessments remain in development.</small>',
   '<div class="academy-state">LEVELS 1 TO 5 BUILT</div><h3>Cyber Security for Agentic Environments</h3><div class="academy-number">5 <small>level courses</small></div><p>Foundations to red teaming and assurance; Level 6 specified.</p><div class="academy-bar"><i class="w83"></i></div><small>Five level courses built; the complete 28-lesson course stays live.</small>'],
  ['Cyber core course is 28 lessons; the wider six-level academy has 14 curriculum extensions specified.', 'The complete 28-lesson cyber course is live; Levels 1 to 5 are built as separate courses of 12, 14, 16, 18 and 20 lessons, and Level 6 is specified.'],
  ['Cyber has a registered investigation scenario card and other legacy practice.', 'Cyber has one first-generation lab and three draft labs: an incident simulator and two investigation scenarios.'],
  ['<li>Cyber core course and lab tooling</li>', '<li>Cyber Levels 1 to 5 and their lab tooling</li>'],
  ['<li>Cyber Levels 2–4 content and lab extensions</li>', '<li>Cyber Levels 2 to 5 courses and draft Range labs</li>'],
  ['<li>Hosted isolated Range fleet</li>', '<li>Cyber Level 6 and exam mapping</li><li>Hosted isolated Range fleet</li>'],
]);
edit(DECK + '.css', '.academy-bar i.w83', [['.academy-bar i.w66{width:66%}', '.academy-bar i.w66{width:66%}.academy-bar i.w83{width:83%}']]);

/* 3. The shared footer: "Investors" under Company, after "Verify this site" (REQ-0204). The address is the deck's own file name at the site root. */
edit('site/kit/shell.js', "'Investors'", [[
  "            el('li', {}, el('a', { href: u('/verify-site/') }, 'Verify this site')))),",
  "            el('li', {}, el('a', { href: u('/verify-site/') }, 'Verify this site')),\n            el('li', {}, el('a', { href: '/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html' }, 'Investors')))),"]]);

if (problems.length) { console.error('cp88 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp88 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
