// cp70 cyber: hardening for Level 2. Exact-match, idempotent, all-or-nothing. Run from the repository root after the cp67 patch:
//   node tools/patch-cyber-cp70.mjs
// 1. Storage prefixes: Level 1 (iwf-) shared a browser storage key with Software Architecture Foundations, and Level 2 (iwa-) with Agentic
//    Architecture, so a learner holding both would overwrite one code with the other. Level 1 becomes iwx-, Level 2 iwy-.
// 2. Browser, payment and certificate tests for Level 2.
import fs from 'node:fs';
const problems = [], jobs = [];
const read = (f) => { if (!fs.existsSync(f)) { problems.push(f + ' not found'); return null; } return fs.readFileSync(f, 'utf8'); };
const count = (s, a) => s.split(a).length - 1;
function edit(file, done, edits) {
  const s = read(file); if (s === null) return;
  if (s.includes(done)) return;
  let t = s;
  for (const [o, n] of edits) { if (count(t, o) !== 1) { problems.push(`${file}: anchor not found exactly once: ${o.slice(0, 70)}`); return; } t = t.replace(o, () => n); }
  jobs.push([file, t]);
}
const piece = (n) => read('tools/cyber-cp70/' + n);
edit('tools/cyber-level-course.mjs', "prefix: 'iwy-'", [
  ["prefix: 'iwf-', health: 'tools/cyber-l1-health.js'", "prefix: 'iwx-', health: 'tools/cyber-l1-health.js'"],
  ["store: 'iwf-course-code', sysEx: 'e.g. Quayside Cafe", "store: 'iwx-course-code', sysEx: 'e.g. Quayside Cafe"],
  ["prefix: 'iwa-', health: 'tools/cyber-l2-health.js'", "prefix: 'iwy-', health: 'tools/cyber-l2-health.js'"],
  ["store: 'iwa-course-code', sysEx: 'e.g. Quayside Repairs", "store: 'iwy-course-code', sysEx: 'e.g. Quayside Repairs"]]);
const bt = piece('browser-level2.txt'), pt = piece('pay-level2.txt'), ct = piece('cert-level2.txt');
if (bt && pt && ct) {
  edit('tools/browser-test.mjs', 'Cyber Level 2: Application', [['/* ---------- Level 1: Software Architecture Foundations ---------- */\n', bt + '/* ---------- Level 1: Software Architecture Foundations ---------- */\n']]);
  edit('tools/test-pay-api.mjs', 'Cyber Level 2, Application', [['// Level 3, Quality, Decisions and Evaluation\n', pt + '// Level 3, Quality, Decisions and Evaluation\n']]);
  edit('tools/test-cert-api.mjs', 'cyber-application: its own derived key', [["  assert.equal(total, 84, 'quiz total in the course matches the certificate rule');\n}\n", "  assert.equal(total, 84, 'quiz total in the course matches the certificate rule');\n}\n" + ct]]);
}
{
  const entry = `# Checkpoint 70: Level 2 hardening, storage keys and tests (cyber, 2026-12-04)

**Install:** \`unzip -o Intellica_cp70_cyber_level2_hardening_overlay.zip && node tools/patch-cyber-cp70.mjs && rm Intellica_cp70_cyber_level2_hardening_overlay.zip && git add -A && git commit -m "cp70 cyber: Level 2 hardening" && git push && npm run deploy -- home\`. Needs cp67 installed first (it is). Generated files change (Level 1 and Level 2 storage prefixes), so then \`git add -A && git commit -m "cp70 cyber: Level 2 hardening generated" && git push\`.

**Next step:** Level 3 with its Range slice (cp71). **Open questions:** none new.

- **Defect fixed:** Level 1 (\`iwf-\`) stored its access code under the same browser key as Software Architecture Foundations, and Level 2 (\`iwa-\`) under the same key as Agentic Architecture, so a learner holding both would lose the first code. Level 1 now uses \`iwx-\`, Level 2 \`iwy-\`. No buyer is affected because no code has been issued for either.
- **Tests added:** Level 2 browser steps (page and price, free lessons of 12 and 5 slides, locked lesson opens only with the Level 2 code and not with a Level 1, old-course or wrong code, 14-section dossier download, both practice tools, my-courses), a payment test (TT$1,749, derived key, price matches the catalogue) and a certificate test (own key only, 14/14/6 counts).
- **Known:** \`tools/browser-test.mjs\` already has 13 failing steps on the repository before cp67 (stale assertions: Level 1 and 2 Architecture wording, header tiles, home, my-courses cybersecurity wording, certificate card selector, and a flaky view-transition console message). They are not caused by Level 2 and are left for the platform lane.

`;
  const f = 'CHECKPOINTS.md'; const s = read(f);
  if (s !== null && !s.includes('Checkpoint 70: Level 2 hardening')) jobs.push([f, entry + s]);
  const d = 'docs/platform/DEVLOG.md'; const s1 = read(d);
  if (s1 !== null && !s1.includes('cp70 cyber: Level 2 hardening')) { const line = '- 2026-12-04 cp70 cyber: Level 2 hardening (storage-key collision fixed for Levels 1 and 2; browser, pay and cert tests for Level 2). NEXT: Level 3 with its Range slice.\n'; const k = s1.search(/^- \d{4}-\d{2}-\d{2} /m); if (k < 0) problems.push(d + ': no dated line'); else jobs.push([d, s1.slice(0, k) + line + s1.slice(k)]); }
}
if (problems.length) { console.error('cp70 patch: nothing written.\n  - ' + problems.join('\n  - ')); process.exit(1); }
for (const [f, t] of jobs) fs.writeFileSync(f, t);
console.log(`cp70 patch: ${jobs.length ? 'updated ' + jobs.map((j) => j[0]).join(', ') : 'already applied, nothing to do'}`);
