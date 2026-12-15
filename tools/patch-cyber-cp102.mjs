// cp102 cyber: Level 2 gains three replay labs (injection replay, MCP trust inspector, RAG and memory poisoning bench).
// Exact-match edits to shared files (the engine's tool list and the Level 2 catalogue wording). All-or-nothing, safe to run twice.
// Run from the repository root:  node tools/patch-cyber-cp102.mjs
import fs from 'node:fs';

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
for (const f of ['tools/cyber-l2-tools/labs.js', 'tools/cyber-l2-tools/data.mjs', 'tools/cyber-l2-tools/pages.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');

/* 1. The engine: the Level 2 lab page lists five tools. */
edit('tools/cyber-level-course.mjs', "['course/lab/inject/', 'Injection replay']", [[
  "['course/lab/redact/', 'Log redaction workbench']] },",
  "['course/lab/redact/', 'Log redaction workbench'], ['course/lab/inject/', 'Injection replay'], ['course/lab/mcp/', 'MCP trust inspector'], ['course/lab/rag/', 'RAG and memory poisoning bench']] },"]]);

/* 2. The Level 2 catalogue wording (JSON edit, so no stray characters). */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s) {
    const cat = JSON.parse(s);
    const e = cat.series.courses.find((c) => c.id === 'cyber-application');
    if (!e) problems.push(f + ': cyber-application is missing');
    else if (!/five practice tools/.test(e.lead)) {
      const r = (o, k, a, b) => { if (!o[k] || count(o[k], a) !== 1) problems.push(`${f}: wording anchor missing in ${k}: ${a.slice(0, 50)}`); else o[k] = o[k].replace(a, b); };
      r(e, 'lead', 'two practice tools', 'five practice tools');
      r(e.course, 'lead', 'Two practice tools let you test an API for authorisation flaws and tune log redaction in your browser.', 'Five practice tools run in your browser: test an API for authorisation flaws, tune log redaction, replay injection attacks against a toy agent, inspect MCP trust and poison-test a knowledge index.');
      const m = e.course.method.find((x) => x.title === 'Practice tools');
      if (!m) problems.push(f + ': the Practice tools method item is missing'); else r(m, 'text', 'An API authorisation test bench and a log redaction workbench run in your browser', 'An API authorisation test bench, a log redaction workbench, an injection replay, an MCP trust inspector and a RAG and memory poisoning bench run in your browser');
      if (!problems.length) pending.set(f, JSON.stringify(cat, null, 2) + (s.endsWith('\n') ? '\n' : ''));
    }
  }
}

if (problems.length) { console.error('cp102 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp102 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
