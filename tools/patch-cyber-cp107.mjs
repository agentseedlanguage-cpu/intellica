// cp107 cyber: Level 2 gains three more labs (sandbox policy simulator, supply-chain verifier, release gate).
// Exact-match edits to shared files (the engine's tool list and the Level 2 catalogue wording). All-or-nothing, safe to run twice.
// Run from the repository root:  node tools/patch-cyber-cp107.mjs
import fs from 'node:fs';

const problems = [];
const pending = new Map();
const read = (f) => { if (pending.has(f)) return pending.get(f); if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
for (const f of ['tools/cyber-l2-tools/data.mjs', 'tools/cyber-l2-tools/pages.mjs']) if (!fs.existsSync(f)) problems.push(f + ' not found (unzip the overlay first)');

/* 1. The engine: the Level 2 lab page lists eight tools. */
{
  const f = 'tools/cyber-level-course.mjs'; const s = read(f);
  if (s && !s.includes("['course/lab/sandbox/', 'Sandbox policy simulator']")) {
    const a = "['course/lab/rag/', 'RAG and memory poisoning bench']] },";
    if (count(s, a) !== 1) problems.push(`${f}: anchor not found exactly once`);
    else pending.set(f, s.replace(a, "['course/lab/rag/', 'RAG and memory poisoning bench'], ['course/lab/sandbox/', 'Sandbox policy simulator'], ['course/lab/supply/', 'Supply-chain verifier'], ['course/lab/gate/', 'Release gate']] },"));
  }
}

/* 2. The Level 2 catalogue wording (JSON edit). */
{
  const f = 'site/training/catalog.json'; const s = read(f);
  if (s) {
    const cat = JSON.parse(s);
    const e = cat.series.courses.find((c) => c.id === 'cyber-application');
    if (!e) problems.push(f + ': cyber-application is missing');
    else if (!/eight practice tools/.test(e.lead)) {
      const r = (o, k, a, b) => { if (!o[k] || count(o[k], a) !== 1) problems.push(`${f}: wording anchor missing in ${k}: ${a.slice(0, 50)}`); else o[k] = o[k].replace(a, b); };
      r(e, 'lead', 'five practice tools', 'eight practice tools');
      r(e.course, 'lead', 'Five practice tools run in your browser: test an API for authorisation flaws, tune log redaction, replay injection attacks against a toy agent, inspect MCP trust and poison-test a knowledge index.', 'Eight practice tools run in your browser: test an API for authorisation flaws, tune log redaction, replay injection attacks against a toy agent, inspect MCP trust, poison-test a knowledge index, set a sandbox policy, verify a supply chain and design a release gate.');
      const m = e.course.method.find((x) => x.title === 'Practice tools');
      if (!m) problems.push(f + ': the Practice tools method item is missing');
      else r(m, 'text', 'an MCP trust inspector and a RAG and memory poisoning bench run in your browser', 'an MCP trust inspector, a RAG and memory poisoning bench, a sandbox policy simulator, a supply-chain verifier and a release gate run in your browser');
      if (!problems.length) pending.set(f, JSON.stringify(cat, null, 2) + (s.endsWith('\n') ? '\n' : ''));
    }
  }
}

if (problems.length) { console.error('cp107 cyber patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of pending) fs.writeFileSync(f, t);
console.log(`cp107 cyber patch: ${pending.size ? 'updated ' + [...pending.keys()].join(', ') : 'already applied, nothing to do'}`);
