#!/usr/bin/env node
// cp104 (arch lane): adds Level 1 lessons 15 to 21 (software engineering in practice, beyond the exam syllabus) to the shared catalogue data and the certificate
// rule for the Level 1 course. Written with the owner's explicit instruction of 2026-12-14 ("you can't wait for anything from any other chat, you do what you
// need to do here and make notes for them to read and adjust"): worker/cert-api.js is a platform file, so only the one Level 1 line is changed, by exact match.
// Idempotent: safe to run twice. A missing anchor warns and changes nothing in that file. Run from the repo root, then run: npm run training
import fs from 'node:fs';
let bad = 0;
const NEW = ['The Software Lifecycle and Process Choices', 'Requirements Engineering: Eliciting, Specifying and Validating', 'Software Testing and Verification Basics', 'Secure Software Basics: Threats, Controls and Secure Defaults', 'Version Control, Configuration and Change Management', 'Maintenance, Technical Debt and Software Evolution', 'Working with AI Agents: Specify, Delegate, Verify'];
const MOD = 'Software engineering in practice';

// 1. catalogue (JSON, round-trips exactly; edited as data)
{
  const f = 'site/training/catalog.json';
  const raw = fs.readFileSync(f, 'utf8'), j = JSON.parse(raw);
  const e = j.ladder && j.ladder.levels.find((x) => x.id === 'software-architecture-foundations');
  if (!e) { console.warn('skipped catalog.json: Level 1 entry not found'); bad++; }
  else {
    let changed = false;
    if (!e.modules.some((m) => m.title === MOD)) { e.modules.push({ title: MOD, note: 'Beyond the exam syllabus: process, requirements, testing, security, change, maintenance and working with agents.', lessons: NEW }); changed = true; }
    NEW.forEach((t, i) => { const s = `Lesson ${15 + i}: ${t}`; if (!e.lab.steps.includes(s)) { e.lab.steps.push(s); changed = true; } });
    const sub = (o, k, a, b) => { if (typeof o[k] === 'string' && o[k].includes(a)) { o[k] = o[k].split(a).join(b); changed = true; } };
    sub(e.lab, 'text', '14 sections in all', '21 sections in all');
    e.lab.checks = e.lab.checks.map((c) => { if (c === 'All 14 section headings are present') { changed = true; return 'All 21 section headings are present'; } return c; });
    sub(e, 'lead', 'Fourteen lessons, a hands-on lab', 'Twenty-one lessons, a hands-on lab');
    sub(e.course, 'lead', 'Fourteen lessons that follow the topics of the iSAQB Foundation curriculum.', 'Twenty-one lessons: fourteen follow the topics of the iSAQB Foundation curriculum, and seven on software engineering in practice go beyond the exam syllabus.');
    (e.course.method || []).forEach((m) => sub(m, 'text', 'The 14 sections join into one file', 'The 21 sections join into one file'));
    sub(j.ladder, 'lead', 'a 14-lesson foundations course', 'a 21-lesson foundations course');
    const ac = (j.academies || []).find((a) => a.id === 'architecture'); if (ac) sub(ac, 'lead', 'a 14-lesson foundations course', 'a 21-lesson foundations course');
    if (changed) { fs.writeFileSync(f, JSON.stringify(j, null, 2) + (raw.endsWith('\n') ? '\n' : '')); console.log('patched ' + f); } else console.log('already patched ' + f);
  }
}
// 2. text edits by exact match
const edit = (f, pairs) => {
  if (!fs.existsSync(f)) { console.warn(`skipped ${f}: does not exist`); bad++; return; }
  let s = fs.readFileSync(f, 'utf8'), changed = false;
  for (const [a, b] of pairs) {
    if (s.includes(b)) continue;
    if (!s.includes(a)) { console.warn(`skipped in ${f}: anchor not found: ${a.slice(0, 70)}`); bad++; continue; }
    s = s.split(a).join(b); changed = true;
  }
  if (changed) { fs.writeFileSync(f, s); console.log(`patched ${f}`); } else console.log(`already patched ${f}`);
};
edit('worker/cert-api.js', [["'software-architecture-foundations': { lessons: 14, sections: 14, checks: 6, questions: 70 }", "'software-architecture-foundations': { lessons: 21, sections: 21, checks: 6, questions: 105 }"]]);
edit('site/training/my-pathway/levels.json', [['built across all 14 lessons, and a mock-exam readiness report.', 'built across the lessons, with a section for each, and a mock-exam readiness report.']]);

// 3. training home and catalogue pages: say Software Engineering (display text only; ids, addresses and certificate records unchanged)
edit('tools/catalog-html.mjs', [
  ["'Software Architecture', '/training/architecture-academy/', 'Six levels, from foundations to architecture leadership.'", "'Software Engineering', '/training/architecture-academy/', 'Six levels, from engineering foundations to leading engineering with AI agents.'"],
  ["const architecture = architectureLevels.map((l) => tile(l.path, `L${l.n}`, l.short, ''));", "const SE_SHORT = ['Foundations', 'Documentation', 'Quality and decisions', 'Engineering with agents', 'Delivery and evolution', 'Lead engineer'];\n  const architecture = architectureLevels.map((l) => tile(l.path, `L${l.n}`, SE_SHORT[l.n - 1] || l.short, ''));"],
]);
{
  const f = 'tools/build-training.mjs';
  if (fs.existsSync(f)) {
    let t = fs.readFileSync(f, 'utf8'); const o = t;
    t = t.split("'Software Architecture \\u00b7 Level ").join("'Software Engineering \\u00b7 Level ");
    t = t.split('levels of the Software Architecture Academy and the Cyber Security Academy').join('levels of the Software Engineering Academy and the Cyber Security Academy');
    t = t.split('six-level software architecture path').join('six-level software engineering path');
    t = t.split('four academies: software architecture, cyber security').join('four academies: software engineering, cyber security');
    if (t !== o) { fs.writeFileSync(f, t); console.log('patched ' + f); } else console.log('already patched ' + f);
  } else { console.warn('skipped ' + f); bad++; }
}
// 4. CLAUDE.md: process notes and the new-chat start commands (inserted after section 0e; one stale line corrected)
edit('CLAUDE.md', [
  ["Five academies: Architecture (six levels built as courses, 109 lessons, Levels 4 to 6 still need question repair)", "Five academies: Software Engineering (renamed from Architecture in December 2026; six levels built as courses; Level 1 has 21 lessons, 14 on the exam syllabus and 7 beyond it; address and ids unchanged for now)"],
  ["- Where sections 0d, 2e and 5 below mention `CHECKPOINTS.md` or the DEVLOG, this section wins.\n", `- Where sections 0d, 2e and 5 below mention \`CHECKPOINTS.md\` or the DEVLOG, this section wins.

## 0f. How the owner and chats work together (owner-confirmed, December 2026)

- **Numbers:** the owner says which \`cpNN\` is next, after he has uploaded the previous one. Use the number after the highest uploaded checkpoint of any lane. If another chat took your number while you waited, renumber (zip, patch script, handoff, commit message) and carry on.
- **Do not wait on other chats.** If something belongs to another lane and the owner says do it yourself, do it by an exact-match patch script, quote his words in your handoff, and leave a \`docs/board/REQ-NNNN-*.md\` note so that lane can read and adjust. Never leave a lane's work blocked on a reply.
- **Git:** everything is on \`main\`. Never create or suggest a branch. Never copy a file out of an old commit with \`git checkout <ref> -- file\`. Local-only files (\`.pay.json\`, \`.course-key\`) are never deleted, committed or shipped.
- **Every message ends with one copy-paste command block** run in the GitHub Codespace at \`/workspaces/intellica\` with the zip in that folder. If something breaks, give the simplest next command, not an explanation.
- **Say plainly what was checked and what was not.** Plain words, US$ with TT$, no jargon, no question the repo can answer.
- **Research every round:** read the latest papers and offers for what you build; save a dated note \`docs/research/<lane>-*\` labelling each source (read, abstract, title only, known).
- **Method:** signed-off design first, built in stages that are each a working part of that design. Not prototypes and not MVPs. Agents draft; a named person decides and answers for the result.
- **Handoff:** one \`docs/handoffs/cpNN-<lane>.md\` per checkpoint, front matter as in the template.

## 0g. Starting a new chat (copy and paste)

1. In the Codespace, make the start pack (no secrets):

       cd /workspaces/intellica && git pull --rebase origin main && rm -f ../start_pack.zip && zip -rq ../start_pack.zip CLAUDE.md package.json docs tools site/training/catalog.json worker/cert-api.js -x "docs/archive/*" "*.zip" && ls -lh ../start_pack.zip

2. Download \`start_pack.zip\` from the folder above the repo (right-click, Download) and attach it to the new chat. For lesson work add a lane pack:

       cd /workspaces/intellica && rm -f ../lane_pack.zip && zip -rq ../lane_pack.zip training-private -x "*.zip" && ls -lh ../lane_pack.zip

3. Attach other lanes' newest zips if they shipped since your last upload.
4. First message to paste (change the lane and the number):

       New chat for lane <arch|cyber|aigov|aibiz|platform>. start_pack.zip is attached. Read CLAUDE.md first, then run node tools/docs-brief.mjs <lane> and read only what it prints. The latest checkpoint I have uploaded is cp<NN>, so your first zip is cp<NN+1>. Tell me in one sentence what you will do, then start.
`],
]);
process.exit(bad ? 1 : 0);
