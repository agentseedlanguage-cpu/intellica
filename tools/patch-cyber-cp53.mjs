// CYB-5 patch (checkpoint 53). Exact-match edits to files other chats also touch, plus an append to the shared research ledger.
// Safe to run twice; changes nothing if an anchor has moved. Run from the repository root:  node tools/patch-cyber-cp53.mjs
import fs from 'node:fs';

const problems = [];
const jobs = [];
const read = (f) => { if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const once = (s, anchor) => s.split(anchor).length - 1 === 1;

// 1. Lesson 3 gets a 2026 update (OWASP Top 10 for LLM Applications 2026).
{
  const f = 'training-private/frontier.mjs'; const s = read(f);
  if (s && !s.includes('OWASP Top 10 for LLM Applications 2026 was published')) {
    const a = 'export const UPDATES = {\n';
    if (!once(s, a)) problems.push(f + ': anchor "export const UPDATES = {" not found exactly once');
    else jobs.push([f, s.replace(a, () => a + "  3: 'The OWASP Top 10 for LLM Applications 2026 was published on 4 August 2026 and replaces the 2025 list. Its ten entries are LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM03 Excessive Agency, LLM04 Supply Chain, LLM05 Data and Model Poisoning, LLM06 Unbounded Consumption, LLM07 Misinformation, LLM08 Hidden Context Exposure, LLM09 Vector and Embedding Weaknesses and LLM10 Improper Output Handling. Reports on the release say it should be read with the Top 10 for Agentic Applications (lesson 4) where a model has tools, memory and execution rights. Add it to the taxonomies your threat model maps to, and check the OWASP GenAI Security Project page for the current edition. OWASP also publishes a separate Machine Learning Security Top 10 for classical machine learning systems.',\n")]);
  }
}

// 2. Correct three SecAI+ crosswalk notes (the first search missed the 2026 update text).
{
  const f = 'tools/cyber-academy/meta.mjs'; const s0 = read(f);
  if (s0) {
    let s = s0; const pairs = [
      ["Lesson 3 adapts STRIDE and uses MITRE ATLAS; lesson 4 teaches the OWASP agentic risk taxonomy. The OWASP LLM Top 10, the ML Security Top 10 and the MIT AI Risk Repository are not taught, so a crosswalk to them is needed.",
       "Lesson 3 adapts STRIDE and uses MITRE ATLAS, and its 2026 update lists the OWASP Top 10 for LLM Applications 2026. Lesson 4 teaches the OWASP agentic risk taxonomy. The ML Security Top 10 and the MIT AI Risk Repository are not taught."],
      ["Accountability, human oversight and sector risk are taught. Fairness, differential privacy and shadow AI are not covered.",
       "Accountability, human oversight and sector risk are taught, and automation bias and biased fine-tuning data appear in scenarios (lessons 4 and 11). Fairness as a topic, differential privacy and shadow AI are not covered."],
      ["The NIST AI RMF, privacy, residency and sector obligations are taught. The EU AI Act, OECD principles and ISO AI standards are not taught in the lessons.",
       "The NIST AI RMF, privacy, residency and sector obligations are taught, and the 2026 update to lesson 18 gives the EU AI Act timetable under the Digital Omnibus amendments. OECD principles and ISO AI standards such as ISO/IEC 42001 are not covered; ISO 27001 appears as an existing framework to extend."],
    ];
    if (s.includes(pairs[2][1])) { /* already applied */ }
    else {
      for (const [o] of pairs) if (!once(s, o)) problems.push(f + ': note anchor not found exactly once: ' + o.slice(0, 50));
      if (!problems.length) { for (const [o, n] of pairs) s = s.replace(o, () => n); jobs.push([f, s]); }
    }
  }
}

// 3. Source register: OWASP Top 10 for LLM Applications 2026.
{
  const f = 'tools/cyber-academy/sources.mjs'; const s = read(f);
  if (s && !s.includes("id: 'S53'")) {
    const a = '\n];';
    const i = s.lastIndexOf(a);
    if (i < 0) problems.push(f + ': closing "];" not found');
    else jobs.push([f, s.slice(0, i + 1) + "  { id: 'S53', name: 'OWASP Top 10 for LLM Applications 2026', owner: 'OWASP GenAI Security Project', role: 'Risk taxonomy for LLM applications; threat-model crosswalk target for lessons 3 and 4 and SecAI+ objective 2.1.', status: 'carried', pin: 'OWASP’s GenAI-Security-Project repository lists the 2026 release as published on 4 August 2026 and replacing the 2025 list: LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM03 Excessive Agency, LLM04 Supply Chain, LLM05 Data and Model Poisoning, LLM06 Unbounded Consumption, LLM07 Misinformation, LLM08 Hidden Context Exposure, LLM09 Vector and Embedding Weaknesses, LLM10 Improper Output Handling. Seen in search results on 29 November 2026; one secondary source gave 3 August.', url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/README.md', note: 'Read OWASP’s own publication page before a lesson quotes it further. The separate Top 10 for Agentic Applications is already in the course references.' },\n" + s.slice(i + 1)]);
  }
}

// 4. Research ledger (shared): append one section; the number is the next free one.
{
  const f = 'docs/platform/research/RESEARCH-LEDGER.md'; const s = read(f);
  if (s && !s.includes('Cyber Security Academy: exams, standards and currency')) {
    const nums = [...s.matchAll(/^## (\d+)\./gm)].map((m) => Number(m[1]));
    const n = (nums.length ? Math.max(...nums) : 0) + 1;
    const rows = [
      ['GIAC GAIPS: proctored 2-hour exam, 54 questions, 65% pass mark for versions from 25 July 2026; GIAC beta FAQ: multiple-choice plus CyberLive hands-on questions, open book, valid four years, structure subject to change', 'sans.org GAIPS page; giac.org GAIPS beta FAQ', 'read'],
      ['One secondary guide claimed a four-hour GAIPS practical; neither SANS nor GIAC pages say so', 'onlinecybersecurity.org vs sans.org and giac.org', 'contradicted by owner pages'],
      ['GIAC GAIPT: CyberLive exam, 120 days to complete an attempt after activation, objectives include agents, orchestration and MCP servers; affiliated course SEC536', 'giac.org and sans.org GAIPT pages', 'read'],
      ['CompTIA SecAI+ CY0-001 V1: launched 17 Feb 2026; max 60 questions in 60 minutes; pass 600 of 900; domains 17% / 40% / 24% / 19%; 15 objectives (objectives document version 4.0)', 'comptia.org SecAI+ page and exam objectives PDF', 'read'],
      ['CompTIA announced ANAB accreditation for SecAI+', 'comptia.org press release (title seen in search)', 'snippet only'],
      ['ISC2 AI security certification in development: pilot exam expected by end of 2026; press says first certification early 2027', 'isc2.org July 2026 post; infosecurity-magazine.com', 'partly read'],
      ['ISACA AAISM management-level credential open to CISM or CISSP holders; CSA TAISE a 2026 SC Awards winner; Hack The Box AI Red Teamer path (with Google) and COAE exam; OffSec AI red teaming upskill programme', 'isaca.org, cloudsecurityalliance.org, hackthebox.com, offsec.com', 'snippet only'],
      ['OWASP Top 10 for LLM Applications 2026 published 4 Aug 2026, replacing the 2025 list; prompt injection stays LLM01; Excessive Agency moves to LLM03. One secondary source says 3 Aug', 'github.com/GenAI-Security-Project/GenAI-LLM-Top10 (2026 README)', 'read in search result'],
      ['MCP specification 2026-07-28 is the latest revision found', 'modelcontextprotocol.io; descope.com blog', 'snippet only'],
      ['Own course audit: check questions had the correct option longest in 83 of 84 and in position B in 74 of 84 (fixed in cp49); SecAI+ coverage rated from lesson text: 2 covered, 9 in part, 4 not taught', 'this repo', 'built'],
      ['OPEN: GAIPT general purchase date; MIT AI Risk Repository current version; ISO/IEC 42001 and OECD principles for lesson 18; whether a person-marked practical assessment can be added to cyber labs', '-', 'open'],
    ];
    const block = `\n## ${n}. Cyber Security Academy: exams, standards and currency (2026-11-29)\n\n| Finding | Source | Confidence |\n|---|---|---|\n` + rows.map((r) => `| ${r.join(' | ')} |`).join('\n') + '\n';
    jobs.push([f, s.replace(/\s*$/, '\n') + block]);
  }
}

if (problems.length) {
  console.error('Nothing was changed. Problems:'); for (const p of problems) console.error('  - ' + p); process.exit(1);
}
for (const [f, s] of jobs) { fs.writeFileSync(f, s); console.log('patched ' + f); }
if (!jobs.length) console.log('already patched, nothing to do');
