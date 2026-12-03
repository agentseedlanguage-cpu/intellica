#!/usr/bin/env node
// platform lane, design-state documentation update (2026-12-02).
// Replaces CLAUDE.md only if it is byte-identical to the version this was written against (else writes CLAUDE.md.proposed),
// and adds lines to ROADMAP, DEVLOG and CHECKPOINTS by exact-match insert. Safe to run twice.
// Usage: node tools/patch-platform-design-state.mjs   (from the repo root, right after unzip)
import fs from 'node:fs';
import crypto from 'node:crypto';
const BASE_SHA = 'c3e3e71f624c1b984e251a8dd035c59ef02918e1686fbee4004f14f3b541847d';
let failed = 0;
const rd = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null);

// 1. CLAUDE.md
{
  const next = rd('docs/platform/CLAUDE.md.next');
  const cur = rd('CLAUDE.md');
  if (next === null) { console.error('PATCH FAILED: docs/platform/CLAUDE.md.next missing'); failed++; }
  else if (cur !== null && cur.includes('the constitution and index for every chat')) console.log('already patched CLAUDE.md');
  else if (cur !== null && crypto.createHash('sha256').update(cur).digest('hex') === BASE_SHA) {
    fs.writeFileSync('CLAUDE.md', next); console.log('replaced CLAUDE.md (base matched)');
  } else {
    fs.writeFileSync('CLAUDE.md.proposed', next);
    console.warn('CLAUDE.md has changed since this was written: wrote CLAUDE.md.proposed. Merge it by hand, then delete it.');
  }
}

// 2. exact-match inserts
function edit(file, mark, fn) {
  const s = rd(file);
  if (s === null) { console.error(`PATCH FAILED: ${file} missing`); failed++; return; }
  if (s.includes(mark)) { console.log(`already patched ${file}`); return; }
  const t = fn(s);
  if (t === null) { console.error(`PATCH FAILED: anchor not found in ${file}; nothing changed there`); failed++; return; }
  fs.writeFileSync(file, t); console.log(`patched ${file}`);
}

const rows = [
  '| Subscriptions per academy (accounts, entitlement Worker releases course key, prepaid terms for Trinidad and Tobago) | Accounts, ADR-021/022, owner terms | Specified (arc42 5.7, 6.8; open item 1) |',
  '| Browser machine lab prototype gate (v86, one chunked image, seed injection, challenge token) | Owner approval | Decision needed (CYBER-RANGE-PLAN.md section 6) |',
  '| Cyber Range: lab families by level, machine catalogue, tiers T0 to T4 | Kernel v0, prototype gate | Specified (CYBER-RANGE-PLAN.md) |',
  '| Hosted cohort live-fire (tier T5) | Revenue trigger, owner decision | Planned, revenue-gated |',
  '| Universe bible (Asterion Group, Doubles-to-Go, ClinicBook) in `docs/platform/UNIVERSE.md` | none | Specified (ADR-026), document to write |',
  '| Design-state register and process docs (arc42 A3, A4; CLAUDE.md constitution) | none | Built (platform, 2026-12-02) |',
];
edit('docs/platform/ROADMAP.md', 'Subscriptions per academy (accounts, entitlement', (s) => {
  const t = s.replace(/\n*$/, '\n');
  return t + rows.join('\n') + '\n';
});

edit('docs/platform/DEVLOG.md', '2026-12-02 platform: design-state docs', (s) => {
  const m = s.match(/^- 20\d\d-\d\d-\d\d /m);
  if (!m) return null;
  const line = '- 2026-12-02 platform: design-state docs (arc42 updated with ADR-021 to ADR-029, A3 register, A4 how-we-work, CLAUDE.md rewritten as constitution and index) and the cyber Range plan (browser machines, HTB parity). NEXT: owner decisions on subscription terms and the prototype gate, then the Level 2 cyber course.\n';
  return s.slice(0, m.index) + line + s.slice(m.index);
});

edit('CHECKPOINTS.md', '# Checkpoint: Design state docs and cyber Range plan (platform, 2026-12-02)', (s) => {
  const entry = `# Checkpoint: Design state docs and cyber Range plan (platform, 2026-12-02)

**Install:** \`unzip -o Intellica_platform_design-state_overlay.zip && node tools/patch-platform-design-state.mjs && rm Intellica_platform_design-state_overlay.zip && git add -A && git commit -m "platform: design-state docs and cyber Range plan" && git push && npm run deploy -- home\`. Docs only; the deploy republishes the same site. Needs the repository at the Level 1 cyber commit or later.

**Next step:** owner decisions in \`docs/arc42/A2-open-items.md\` (subscription terms, revenue trigger for hosted live-fire, approval of the browser-machine prototype gate, Google sign-in, card or prepaid terms for Trinidad and Tobago); then the Level 2 cyber course. **Open questions:** as A2.

- **arc42:** objectives O1 to O9, state vocabulary, constraints, ADR-021 to ADR-029, risks R-20 to R-28, runtime and deployment views for subscriptions and the Range, glossary, amendment log.
- **New:** \`A3-design-state-register.md\`, \`A4-how-we-work.md\`, \`docs/platform/CYBER-RANGE-PLAN.md\`.
- **CLAUDE.md** rewritten as constitution and index (guarded by a hash of the previous file; otherwise written as \`CLAUDE.md.proposed\`). Old deploy, commands and where-things-are sections kept; stale academy table and pending-work list replaced by pointers to A3 and the ROADMAP.
- **Not verified:** no code changed; the machine-lab figures in the Range plan are read facts or inference as labelled there.

`;
  return entry + s;
});

if (failed) process.exit(1);
