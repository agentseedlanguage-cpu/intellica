#!/usr/bin/env node
// cp65 platform lane: design-state documentation update, defaults recorded (ADR-030), cpNN naming restored (2026-12-02).
// Replaces CLAUDE.md only if it is byte-identical to the version this was written against (else writes CLAUDE.md.proposed),
// and adds lines to ROADMAP, DEVLOG and CHECKPOINTS by exact-match insert. Safe to run twice.
// Usage: node tools/patch-platform-cp65.mjs   (from the repo root, right after unzip)
import fs from 'node:fs';
import crypto from 'node:crypto';
// Accepted starting points: the repo's CLAUDE.md at the Level 1 cyber commit, or the version from the earlier design-state zip (installed before cp65 was named).
const BASES = ['c3e3e71f624c1b984e251a8dd035c59ef02918e1686fbee4004f14f3b541847d', '57d63891a45dc9ad98e37c090e387884b8653df9de3fa567023ed30974e21554', '9f240964ca3b77e0677d53ba982bbcbdd63158c0d2ed7b01f6ff1633301632d9'];
let failed = 0;
const rd = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null);

// 1. CLAUDE.md
{
  const next = rd('docs/platform/CLAUDE.md.next');
  const cur = rd('CLAUDE.md');
  if (next === null) { console.error('PATCH FAILED: docs/platform/CLAUDE.md.next missing'); failed++; }
  else if (cur !== null && cur.includes('Last updated: cp65 (platform, 2026-12-02)')) console.log('already patched CLAUDE.md');
  else if (cur !== null && BASES.includes(crypto.createHash('sha256').update(cur).digest('hex'))) {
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
  '| Subscriptions per academy (accounts, entitlement Worker releases course key, prepaid terms for Trinidad and Tobago) | Accounts, ADR-021/022, ADR-030 terms | Specified (arc42 5.7, 6.8) |',
  '| Browser machine lab prototype gate (v86, one chunked image, seed injection, challenge token): an engineering check, built first | Kernel v0 | Next (CYBER-RANGE-PLAN.md section 6, ADR-030(e)) |',
  '| Cyber Range: lab families by level, machine catalogue, tiers T0 to T4 | Kernel v0, prototype gate | Specified (CYBER-RANGE-PLAN.md) |',
  '| Hosted cohort live-fire (tier T5) | Revenue trigger in ADR-030(c) | Planned, revenue-gated |',
  '| Universe bible (Asterion Group, Doubles-to-Go, ClinicBook) in `docs/platform/UNIVERSE.md` | none | Specified (ADR-026), document to write |',
  '| Design-state register and process docs (arc42 A3, A4; CLAUDE.md constitution) | none | Built (platform, 2026-12-02) |',
];
edit('docs/platform/ROADMAP.md', 'an engineering check, built first', (s) => {
  if (s.includes('Subscriptions per academy (accounts, entitlement')) {
    // earlier design-state zip was installed: replace its rows with the cp65 wording
    const lines = s.split('\n');
    const keys = ['Subscriptions per academy (accounts', 'Browser machine lab prototype gate', 'Hosted cohort live-fire (tier T5)'];
    for (const k of keys) {
      const i = lines.findIndex((l) => l.startsWith('| ' + k));
      const n = rows.find((r) => r.startsWith('| ' + k));
      if (i < 0 || !n) return null;
      lines[i] = n;
    }
    return lines.join('\n');
  }
  const t = s.replace(/\n*$/, '\n');
  return t + rows.join('\n') + '\n';
});

edit('docs/platform/DEVLOG.md', '2026-12-02 cp65 platform: design-state docs', (s) => {
  s = s.split('\n').filter((l) => !l.startsWith('- 2026-12-02 platform: design-state docs') && !l.startsWith('- 2026-12-02 cp64 platform: design-state docs')).join('\n');
  const m = s.match(/^- 20\d\d-\d\d-\d\d /m);
  if (!m) return null;
  const line = '- 2026-12-02 cp65 platform: design-state docs (arc42 updated with ADR-021 to ADR-029, A3 register, A4 how-we-work, CLAUDE.md rewritten as constitution and index) the cyber Range plan (browser machines, HTB parity), working defaults (ADR-030) and cpNN naming restored. NEXT: browser-machine prototype, then the Level 2 cyber course.\n';
  return s.slice(0, m.index) + line + s.slice(m.index);
});

edit('CHECKPOINTS.md', '# Checkpoint 65: Design state docs, defaults and cyber Range plan (platform, 2026-12-02)', (s) => {
  const oldTitle = '# Checkpoint: Design state docs and cyber Range plan (platform, 2026-12-02)';
  const oi = s.indexOf(oldTitle);
  if (oi >= 0) { const nx = s.indexOf('\n# Checkpoint', oi + 5); s = s.slice(0, oi) + (nx < 0 ? '' : s.slice(nx + 1)); }
  const mid = s.indexOf('# Checkpoint 64: Design state docs, defaults and cyber Range plan (platform, 2026-12-02)');
  if (mid >= 0) { const nx = s.indexOf('\n# Checkpoint', mid + 5); s = s.slice(0, mid) + (nx < 0 ? '' : s.slice(nx + 1)); }
  const entry = `# Checkpoint 65: Design state docs, defaults and cyber Range plan (platform, 2026-12-02)

**Install:** \`unzip -o Intellica_cp65_platform_design-state_overlay.zip && node tools/patch-platform-cp65.mjs && rm Intellica_cp65_platform_design-state_overlay.zip && git add -A && git commit -m "cp65 platform: design-state docs, defaults, cyber Range plan" && git push && npm run deploy -- home\`. Docs only; the deploy republishes the same site. Needs the repository at the Level 1 cyber commit or later.

**Next step:** the browser-machine prototype (engineering gate), then the Level 2 cyber course. **Open questions:** none blocking; the loose-ends list for launch is in \`docs/arc42/A2-open-items.md\`. Working defaults (subscription prices from the Hack The Box and TryHackMe pages read 2026-12-02, Polar for all countries, T5 trigger) are ADR-030 and can be amended.

- **arc42:** objectives O1 to O9, state vocabulary, constraints, ADR-021 to ADR-029, risks R-20 to R-28, runtime and deployment views for subscriptions and the Range, glossary, amendment log.
- **New:** \`A3-design-state-register.md\`, \`A4-how-we-work.md\`, \`docs/platform/CYBER-RANGE-PLAN.md\`.
- **CLAUDE.md** rewritten as constitution and index (guarded by a hash of the previous file; otherwise written as \`CLAUDE.md.proposed\`). Old deploy, commands and where-things-are sections kept; stale academy table and pending-work list replaced by pointers to A3 and the ROADMAP.
- **Naming:** back to \`cpNN\` plus lane and work; the next number is 66. \`docs/platform/WORKING-AGREEMENT.md\` gets an amendment note at the top.
- **Not verified:** no code changed; the machine-lab figures in the Range plan are read facts or inference as labelled there.

`;
  return entry + s;
});

edit('docs/platform/WORKING-AGREEMENT.md', 'Amendment (cp65, 2026-12-02)', (s) => {
  if (s.includes('Amendment (cp64, 2026-12-02)')) return s.replace('Amendment (cp64, 2026-12-02)', 'Amendment (cp65, 2026-12-02)').replace('patch `tools/patch-<lane>-cpNN.mjs`', 'patch `tools/patch-<lane>-cpNN.mjs`');
  const i = s.indexOf('\n');
  if (i < 0) return null;
  const note = '\n> **Amendment (cp65, 2026-12-02):** the owner restored checkpoint numbers. Section 1 below no longer applies to naming. Use zip `Intellica_cpNN_<lane>_<work>_overlay.zip`, patch `tools/patch-<lane>-cpNN.mjs`, checkpoint title `# Checkpoint NN: <work> (<lane>, date)`, commit `cpNN <lane>: <work>`. The owner states the next number. See `CLAUDE.md` section 2e. Everything else here still applies.\n';
  return s.slice(0, i + 1) + note + s.slice(i + 1);
});

if (failed) process.exit(1);
