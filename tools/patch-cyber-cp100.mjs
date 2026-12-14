// cp100 cyber: Level 1 (cyber-foundations) grows from 12 to 15 lessons. Three new lessons on current threats (impersonation, stolen sessions, untrusted content for agents) go in at 11 to 13; the evidence lesson and the capstone move to 14 and 15.
// Exact-match edits to shared files. All-or-nothing, safe to run twice, and it changes nothing if an anchor has moved.
// Run from the repository root:  node tools/patch-cyber-cp100.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
function edit(file, done, edits) {
  const s = read(file); if (s === null) return;
  if (s.includes(done)) return;
  let t = s;
  for (const [o, n] of edits) {
    if (count(t, o) !== 1) { problems.push(`${file}: anchor not found exactly once: ${o.slice(0, 70).replace(/\n/g, '\\n')}`); return; }
    t = t.replace(o, () => n);
  }
  pending.set(file, t);
}
for (const f of ['training-private/cyber-level-1/part4.mjs', 'tools/cyber-l1-health.js']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');

/* 1. The catalogue entry: lesson list, wording and lab, read from the course files so titles cannot drift. */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s && problems.length === 0) {
    const cat = JSON.parse(s);
    const e = cat.series.courses.find((c) => c.id === 'cyber-foundations');
    if (!e) problems.push(f + ': cyber-foundations is missing');
    else if (e.modules.flatMap((m) => m.lessons).length !== 15) {
      const old = e.modules.flatMap((m) => m.lessons);
      if (old.length !== 12) problems.push(f + `: expected 12 lessons before the change, found ${old.length}`);
      else {
        const dir = path.resolve('training-private/cyber-level-1');
        const fresh = [];
        for (const p of fs.readdirSync(dir).filter((x) => /^part\d+\.mjs$/.test(x)).sort()) for (const l of (await import(pathToFileURL(path.join(dir, p)).href)).default) fresh.push({ n: l.n, title: l.title, lab: l.lab.title });
        const lab = Object.fromEntries(e.lab.steps.map((t) => { const m = /^Lesson (\d+): (.*)$/.exec(t); return [Number(m[1]), m[2]]; }));
        const byTitle = Object.fromEntries(fresh.map((l) => [l.title, l.n]));
        // keep every existing lesson's title and lab step; renumber the last two and add the three new ones
        const T = [...old.slice(0, 10), ...fresh.filter((l) => l.n >= 11 && l.n <= 13).map((l) => l.title), old[10], old[11]];
        const L = [...Array.from({ length: 10 }, (_, i) => lab[i + 1]), ...fresh.filter((l) => l.n >= 11 && l.n <= 13).map((l) => l.lab), lab[11], lab[12]];
        if (T.length !== 15 || L.some((x) => !x) || fresh.length !== 11) problems.push(f + ': lesson list did not come out at 15');
        else {
          const [mod1, mod2, mod3, mod4] = e.modules;
          mod4.lessons = [old[8], old[9], T[10], T[11], T[12], old[10], old[11]];
          mod4.title = 'Threats, people and evidence';
          mod4.note = 'Model the attacker, meet current attacks on people, sessions and agents, keep the evidence, then do a whole review.';
          e.lead = e.lead.replace('Twelve lessons', 'Fifteen lessons');
          e.needs = e.needs.replace('lessons 3 to 8 teach', 'lessons 3 to 8 and 12 teach');
          e.outcomes.splice(4, 0, { title: 'Resist attacks on people and sessions', text: 'Verify a sensitive request through a channel the sender does not control, contain a stolen session in the right order and mark the boundary where untrusted text could steer an agent.' });
          e.lab.text = e.lab.text.replace('twelve in all', 'fifteen in all');
          e.lab.steps = L.map((t, i) => `Lesson ${i + 1}: ${t}`);
          e.lab.checks = ['All 15 section headings are present', 'Every section has been started', 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', 'Vulnerability, incident, evidence and review sections contain numbers', 'Section 14 has an evidence register with at least five rows and two SHA-256 hashes', 'Nothing in the dossier looks confidential'];
          e.course.lead = e.course.lead.replace('Twelve concise lessons across four modules', 'Fifteen concise lessons across four modules').replace('The twelve lab steps', 'The fifteen lab steps');
          for (const m of e.course.method) m.text = m.text.replace('The twelve sections join', 'The fifteen sections join');
          for (const q of e.course.faq) q.a = q.a.replace('Lessons 3 to 8 teach', 'Lessons 3 to 8 and 12 teach');
          if (byTitle[old[10]] !== 14 && byTitle[old[10]] !== undefined) problems.push(f + ': unexpected numbering of the evidence lesson');
          pending.set(f, JSON.stringify(cat, null, 2) + (s.endsWith('\n') ? '\n' : ''));
        }
      }
    }
  }
}

/* 2. Certificate counts for Level 1: 15 lessons, 15 sections, 67 questions (4 reused lessons with 3, eleven new with 5). */
edit('worker/cert-api.js', "'cyber-foundations': { lessons: 15, sections: 15, checks: 6, questions: 67 }", [[
  "'cyber-foundations': { lessons: 12, sections: 12, checks: 6, questions: 52 }", "'cyber-foundations': { lessons: 15, sections: 15, checks: 6, questions: 67 }"]]);

/* 2b. The engine: Level 1 has 15 sections. */
edit('tools/cyber-level-course.mjs', "sections: 15, reuse: { 1: 1, 2: 2, 3: 9, 4: 10 }", [[
  "sections: 12, reuse: { 1: 1, 2: 2, 3: 9, 4: 10 }", "sections: 15, reuse: { 1: 1, 2: 2, 3: 9, 4: 10 }"]]);

/* 3. State register row (own row). */
edit('docs/arc42/A3-design-state-register.md', 'Level 1 course `cyber-foundations` (15 lessons', [[
  "| Level 1 course `cyber-foundations` (12 lessons, 52 questions, dossier lab, three practice tools) |",
  "| Level 1 course `cyber-foundations` (15 lessons, 67 questions, dossier lab, three practice tools; lessons 11 to 13 cover impersonation, stolen sessions and untrusted content) |"]]);

if (problems.length) { console.error('cp100 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp100 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
