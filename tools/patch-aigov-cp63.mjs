#!/usr/bin/env node
// cp63 (AI governance chat): applies this chat's small edits to the files every academy shares, so the overlay never replaces another chat's lines.
// Every edit is an exact-match replace and is skipped when already applied. A missing or repeated anchor stops that file with a message and changes nothing in it.
// Usage: node tools/patch-aigov-cp63.mjs   (run from the repo root; the install line in CHECKPOINTS-AIGOV.md runs it)
import fs from 'node:fs';
const read = (f) => fs.readFileSync(f, 'utf8');
let failed = 0;
function edit(file, steps) {
  let src = read(file), changed = false;
  for (const { mark, find, replace } of steps) {
    if (src.includes(mark)) continue;
    const at = src.indexOf(find);
    if (at < 0) { console.error(`PATCH FAILED in ${file}: anchor not found:\n  ${find.slice(0, 160)}`); failed++; return; }
    if (at !== src.lastIndexOf(find)) { console.error(`PATCH FAILED in ${file}: anchor is not unique:\n  ${find.slice(0, 160)}`); failed++; return; }
    src = src.replace(find, () => replace); changed = true;
  }
  if (changed) { fs.writeFileSync(file, src); console.log(`patched ${file}`); } else console.log(`already patched ${file}`);
}

/* catalog.json: academy card, track, and the Level 1 course (series.courses, as the cyber course is) */
{
  const f = 'site/training/catalog.json'; const raw = read(f), c = JSON.parse(raw);
  const course = (await import('./aigov-academy/catalog-entry.mjs')).default;
  let changed = false;
  if (!c.academies.some((a) => a.id === 'aigovernance')) {
    const at = c.academies.findIndex((a) => a.id === 'aibusiness');
    c.academies.splice(at < 0 ? c.academies.length : at, 0, { id: 'aigovernance', title: 'AI Governance Academy', tag: 'Govern AI across the organisation', path: '/training/ai-governance-academy/', courses: ['ai-governance-foundations'], levels: 6, status: 'Six levels', lead: 'Six levels for governing AI across a whole organisation, from inventory and risk to assurance and board practice. A lab and a working tool follow every lesson.' }); changed = true;
  }
  if (!c.tracks.some((t) => t.id === 'aigov')) { c.tracks.push({ id: 'aigov', title: 'AI Governance', lead: 'Six levels for governing AI across a whole organisation. Level 1 is the complete 12-lesson online course.' }); changed = true; }
  const have = c.series.courses.findIndex((x) => x.id === course.id);
  if (have < 0) { c.series.courses.push(course); changed = true; }
  else if (JSON.stringify(c.series.courses[have]) !== JSON.stringify(course)) { c.series.courses[have] = course; changed = true; }
  if (changed) { fs.writeFileSync(f, JSON.stringify(c, null, 2) + (raw.endsWith('\n') ? '\n' : '')); console.log(`patched ${f}`); } else console.log(`already patched ${f}`);
}

edit('tools/build-catalog.mjs', [
  { mark: "AI Governance Academy · Level 1", find: "kindLabel: c.id === 'cybersecurity' ? 'Cyber Security Academy · Level 2' : 'The agentic era'", replace: "kindLabel: c.id === 'cybersecurity' ? 'Cyber Security Academy · Level 2' : c.id === 'ai-governance-foundations' ? 'AI Governance Academy · Level 1' : 'The agentic era'" },
  { mark: 'aigovLevels', find: "const aibiz = catalog.academies.find((a) => a.id === 'aibusiness');", replace: "const aibiz = catalog.academies.find((a) => a.id === 'aibusiness');\nconst aigovLevels = (await import('./aigov-academy/levels.mjs')).LEVELS;" },
  { mark: "slug: 'ai-governance/'", find: "  { slug: 'ai-for-business/', academy:", replace: "  { slug: 'ai-governance/', academy: { id: 'aigovernance', name: 'AI Governance Academy', home: '/training/ai-governance-academy/', credential: 'AI Governance' },\n    levels: aigovLevels.map((l) => ({ n: l.n, id: l.course, title: l.title, short: l.short, path: `/training/ai-governance-academy/${l.id}/`, capstone: l.capstone || '' })) },\n  { slug: 'ai-for-business/', academy:" },
  { mark: "c.id === 'ai-governance-foundations' ? 'aigovernance'", find: "academy: c.id === 'cybersecurity' ? 'cybersecurity' : 'aibusiness', n: c.id === 'cybersecurity' ? 2 : aibiz.courses.indexOf(c.id) + 1,", replace: "academy: c.id === 'cybersecurity' ? 'cybersecurity' : c.id === 'ai-governance-foundations' ? 'aigovernance' : 'aibusiness', n: c.id === 'cybersecurity' ? 2 : c.id === 'ai-governance-foundations' ? 1 : aibiz.courses.indexOf(c.id) + 1," },
]);
edit('tools/catalog-html.mjs', [
  { mark: 'AI Governance Academy</a>', find: "</a></p>`\n      : `<p class=\"crumb\"><a href=\"/training/\">Training</a><span aria-hidden=\"true\"> / </span><a href=\"/training/ai-business-academy/\">AI for Business Academy</a>", replace: "</a></p>`\n      : c.id === 'ai-governance-foundations'\n        ? `<p class=\"crumb\"><a href=\"/training/\">Training</a><span aria-hidden=\"true\"> / </span><a href=\"/training/ai-governance-academy/\">AI Governance Academy</a><span aria-hidden=\"true\"> / </span><a href=\"/training/ai-governance-academy/level-1/\">Level 1</a></p>`\n      : `<p class=\"crumb\"><a href=\"/training/\">Training</a><span aria-hidden=\"true\"> / </span><a href=\"/training/ai-business-academy/\">AI for Business Academy</a>" },
]);
edit('site/training/start/start-core.js', [
  { mark: "id: 'govern'", find: "  { id: 'work', label: 'Put AI agents to work in my business or my job', academy: 'aibusiness', from: { new: 1, builds: 1, designs: 1, leads: 1 } },", replace: "  { id: 'govern', label: 'Govern AI use across my organisation and show it is under control', academy: 'aigovernance', from: { new: 1, builds: 1, designs: 1, leads: 1 } },\n  { id: 'work', label: 'Put AI agents to work in my business or my job', academy: 'aibusiness', from: { new: 1, builds: 1, designs: 1, leads: 1 } }," },
]);
edit('tools/build-course.mjs', [
  { mark: "aigov-course.mjs", find: "buildOne({ w: ld.w, c: ld.c, deck: ld.deck, quiz: ld.quiz, lab: ld.lab, key: deriveKey(master, l6.ID), engine: (out) => l6.writeEngine(out, ld.w, SITE), reading: ld.reading });\n  }\n", replace: "buildOne({ w: ld.w, c: ld.c, deck: ld.deck, quiz: ld.quiz, lab: ld.lab, key: deriveKey(master, l6.ID), engine: (out) => l6.writeEngine(out, ld.w, SITE), reading: ld.reading });\n  }\n  // AI Governance Academy, Level 1 AI Governance Foundations: built from training-private/ai-governance-foundations (see tools/aigov-course.mjs)\n  const aigc = await import('./aigov-course.mjs');\n  const aigd = aigc.load(SITE);\n  if (aigd) {\n    EXAMPLES = {};\n    COPY = aigc.COPY;\n    buildOne({ w: aigd.w, c: aigd.c, deck: aigd.deck, quiz: aigd.quiz, lab: aigd.lab, key: deriveKey(master, aigc.ID), engine: (out) => aigc.writeEngine(out, aigd.w, SITE), reading: aigd.reading });\n  }\n" },
]);
edit('worker/pay-api.js', [
  { mark: "'ai-governance-foundations'", find: "'lead-architect': { ttd: 2799, usd: 399, title: 'Lead Architect Practice, online course', welcome: '/training/lead-architect/course/welcome/', learn: '/training/lead-architect/course/learn/' } };", replace: "'lead-architect': { ttd: 2799, usd: 399, title: 'Lead Architect Practice, online course', welcome: '/training/lead-architect/course/welcome/', learn: '/training/lead-architect/course/learn/' },\n  'ai-governance-foundations': { ttd: 1399, usd: 199, title: 'AI Governance Foundations, online course', welcome: '/training/ai-governance-foundations/course/welcome/', learn: '/training/ai-governance-foundations/course/learn/' } };" },
]);
edit('worker/cert-api.js', [
  { mark: "'ai-governance-foundations'", find: "'lead-architect': { lessons: 24, sections: 24, checks: 6, questions: 72 } };", replace: "'lead-architect': { lessons: 24, sections: 24, checks: 6, questions: 72 }, 'ai-governance-foundations': { lessons: 12, sections: 12, checks: 6, questions: 60 } };" },
]);
edit('tools/code.mjs', [
  { mark: "'ai-governance-foundations'", find: "  'lead-architect': { title: 'Lead Architect Practice, online course', path: '/training/lead-architect/course/' },", replace: "  'lead-architect': { title: 'Lead Architect Practice, online course', path: '/training/lead-architect/course/' },\n  'ai-governance-foundations': { title: 'AI Governance Foundations, online course', path: '/training/ai-governance-foundations/course/' }," },
]);
edit('tools/test-code.mjs', [
  { mark: "'ai-governance-foundations'", find: "'architecture-governance', 'lead-architect']);", replace: "'architecture-governance', 'lead-architect', 'ai-governance-foundations']);" },
]);
edit('site/kit/shell.js', [
  { mark: "/training/ai-governance-academy/", find: "  { label: 'AI for Business', href: '/training/ai-business-academy/',", replace: "  { label: 'AI Governance', href: '/training/ai-governance-academy/', own: ['/training/ai-governance-academy/', '/training/ai-governance-foundations/'] },\n  { label: 'AI for Business', href: '/training/ai-business-academy/'," },
]);
edit('package.json', [
  { mark: 'build-aigov-academy.mjs', find: '"training": "node tools/build-training.mjs && node tools/build-catalog.mjs && node tools/build-cyber-academy.mjs && node tools/build-arch-academy.mjs && node tools/build-ai-business-academy.mjs"', replace: '"training": "node tools/build-training.mjs && node tools/build-catalog.mjs && node tools/build-cyber-academy.mjs && node tools/build-arch-academy.mjs && node tools/build-aigov-academy.mjs && node tools/build-ai-business-academy.mjs"' },
  { mark: 'node tools/build-arch-academy.mjs && node tools/build-aigov-academy.mjs && node tools/build-ai-business-academy.mjs && node tools/build-consulting.mjs', find: 'node tools/build-arch-academy.mjs && node tools/build-ai-business-academy.mjs && node tools/build-consulting.mjs', replace: 'node tools/build-arch-academy.mjs && node tools/build-aigov-academy.mjs && node tools/build-ai-business-academy.mjs && node tools/build-consulting.mjs' },
  { mark: 'check-aigov-academy.mjs', find: 'node tools/check-arch-academy.mjs && node tools/build-ai-business-academy.mjs --check', replace: 'node tools/check-arch-academy.mjs && node tools/check-aigov-academy.mjs && node tools/build-ai-business-academy.mjs --check' },
  { mark: 'test-aigov.mjs', find: 'node tools/test-lead.mjs && ', replace: 'node tools/test-lead.mjs && node tools/test-aigov.mjs && node tools/test-aigov-academy.mjs && node tools/test-aigov-inspect.mjs && ' },
]);
edit('CLAUDE.md', [
  { mark: 'course id `ai-governance-foundations`, prefix `iag-`', find: '| AI Business Academy, consulting, industries |', replace: '| AI Governance Academy (`tools/aigov-academy/`, `build-aigov-academy.mjs`, `aigov-course.mjs`, `aigov-health.js`, `aigov-tools/`, `training-private/ai-governance-foundations/`, course id `ai-governance-foundations`, prefix `iag-`, pack `ai-governance-pack.md`) | Built in cp63 by the AI governance chat: academy hub, six level pages, pathways, sector overlays, crosswalk and source register; Level 1 course of 12 lessons, US$199 / TT$1,399, lessons 1 and 2 free, six-check health (inventory, obligations and controls registers), two checkers. Levels 2 to 6 are designed (90 lessons in all, curricula in `tools/aigov-academy/levels.mjs`); their courses come in later checkpoints. Inspection range v0.1 in `tools/aigov-range/` (seeded, deterministic, receipts; reuses `tools/range/kernel.mjs` rng and canonical JSON). Master spec: `docs/ai-governance-academy/MASTER-SPEC.md`. Not the same as Arch Level 5 `architecture-governance` (`iwg-`). Notes: `CHECKPOINTS-AIGOV.md`, `docs/ai-governance-academy/`. |\n| AI Business Academy, consulting, industries |' },
]);
if (failed) { console.error(`\n${failed} file(s) not patched. Nothing in those files was changed. Send the failing anchor text to the AI governance chat.`); process.exit(1); }
console.log('cp63 shared-file patch complete');
