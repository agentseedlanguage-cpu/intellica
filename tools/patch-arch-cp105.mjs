#!/usr/bin/env node
// cp105 (arch lane): Level 1 grows from 21 to 28 lessons (lessons 22 to 28, software engineering in practice, beyond the exam syllabus).
// Shared edits, as in cp104 and on the owner's instruction of 2026-12-14 to stop waiting for other chats: site/training/catalog.json (data edit) and the single
// Level 1 line of worker/cert-api.js (exact match). Idempotent: safe to run twice; a missing anchor warns. Run from the repo root, then: npm run training
import fs from 'node:fs';
let bad = 0;
const NEW = ['Code Review and Quality Practices', 'Delivery Pipelines, Environments and Safe Releases', 'Estimation, Planning and Working in a Team', 'Observability, Incidents and Learning from Failure', 'Interfaces, Data and Contracts That Last', 'Professional Practice: Ethics, Privacy and Communication', 'Capstone: Plan a Staged Build from a Signed-off Design'];
const MOD = 'Software engineering at work';
{
  const f = 'site/training/catalog.json';
  const raw = fs.readFileSync(f, 'utf8'), j = JSON.parse(raw);
  const e = j.ladder && j.ladder.levels.find((x) => x.id === 'software-architecture-foundations');
  if (!e) { console.warn('skipped catalog.json: Level 1 entry not found'); bad++; }
  else {
    let changed = false;
    if (!e.modules.some((m) => m.title === MOD)) { e.modules.push({ title: MOD, note: 'Beyond the exam syllabus: review, delivery, planning, operations, interfaces, professional practice and a capstone staged build plan.', lessons: NEW }); changed = true; }
    NEW.forEach((t, i) => { const s = `Lesson ${22 + i}: ${t}`; if (!e.lab.steps.includes(s)) { e.lab.steps.push(s); changed = true; } });
    const sub = (o, k, a, b) => { if (o && typeof o[k] === 'string' && o[k].includes(a)) { o[k] = o[k].split(a).join(b); changed = true; } };
    sub(e.lab, 'text', '21 sections in all', '28 sections in all');
    e.lab.checks = e.lab.checks.map((c) => { if (c === 'All 21 section headings are present') { changed = true; return 'All 28 section headings are present'; } return c; });
    sub(e, 'lead', 'Twenty-one lessons, a hands-on lab', 'Twenty-eight lessons, a hands-on lab');
    sub(e.course, 'lead', 'Twenty-one lessons: fourteen follow the topics of the iSAQB Foundation curriculum, and seven on software engineering in practice go beyond the exam syllabus.', 'Twenty-eight lessons: fourteen follow the topics of the iSAQB Foundation curriculum, and fourteen on software engineering in practice go beyond the exam syllabus.');
    (e.course.method || []).forEach((m) => sub(m, 'text', 'The 21 sections join into one file', 'The 28 sections join into one file'));
    sub(j.ladder, 'lead', 'a 21-lesson foundations course', 'a 28-lesson foundations course');
    const ac = (j.academies || []).find((a) => a.id === 'architecture'); if (ac) sub(ac, 'lead', 'a 21-lesson foundations course', 'a 28-lesson foundations course');
    if (changed) { fs.writeFileSync(f, JSON.stringify(j, null, 2) + (raw.endsWith('\n') ? '\n' : '')); console.log('patched ' + f); } else console.log('already patched ' + f);
  }
}
{
  const f = 'worker/cert-api.js';
  if (!fs.existsSync(f)) { console.warn('skipped ' + f); bad++; }
  else {
    let s = fs.readFileSync(f, 'utf8');
    const a = "'software-architecture-foundations': { lessons: 21, sections: 21, checks: 6, questions: 105 }", b = "'software-architecture-foundations': { lessons: 28, sections: 28, checks: 6, questions: 140 }";
    if (s.includes(b)) console.log('already patched ' + f);
    else if (!s.includes(a)) { console.warn('skipped ' + f + ': anchor not found (cp104 patch not applied?)'); bad++; }
    else { fs.writeFileSync(f, s.replace(a, b)); console.log('patched ' + f); }
  }
}
process.exit(bad ? 1 : 0);
