// CYB-4 patch for tools/cyber-course.mjs (checkpoint 49).
// tools/cyber-course.mjs is a SHARED file (the course engine other academies import), so this makes three small exact-match edits instead of
// replacing the whole file. It is safe to run twice, and it changes nothing if any anchor has moved.
//   1. adds applyQuizV2 (edition 2 check questions, placed so each answer position is used equally);
//   2. calls it once the lessons are loaded;
//   3. makes the cyber copy of the player say "Three questions on this lesson" (the shared player file is not touched).
// Run from the repository root:  node tools/patch-cyber-cp49.mjs
import fs from 'node:fs';

const FILE = 'tools/cyber-course.mjs';
const BLOCK = "// Check questions, edition 2 (training-private/cyber-quiz-v2.mjs). Replaces each lesson's options, keeps its stem order and `why` text,\n// and puts the correct option at a balanced, repeatable position: in every run of four questions (in lesson order) each position is used once.\nconst QUIZ_V2_FILE = path.resolve('training-private/cyber-quiz-v2.mjs');\nexport const QUIZ_V2 = fs.existsSync(QUIZ_V2_FILE) ? (await import(QUIZ_V2_FILE)).V2 : null;\nconst rng = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };\nconst shuffled = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };\nexport function applyQuizV2(lessons, v2 = QUIZ_V2) {\n  if (!v2) return lessons;\n  let g = 0;\n  for (const l of lessons.slice().sort((a, b) => Number(a.n) - Number(b.n))) {\n    const items = v2[Number(l.n)];\n    if (!items) continue;\n    if (items.length !== l.quiz.length) throw new Error(`cyber-quiz-v2: lesson ${l.n} has ${items.length} questions, the lesson has ${l.quiz.length}`);\n    const old = l.quiz;\n    l.quiz = items.map(([q, ok, ...bad], i) => {\n      if (bad.length !== 3) throw new Error(`cyber-quiz-v2: lesson ${l.n} question ${i + 1} needs one correct option and three others`);\n      const pos = shuffled([0, 1, 2, 3], rng((Math.floor(g / 4) + 1) * 7919))[g % 4];\n      const rest = shuffled(bad, rng((g + 1) * 104729));\n      const o = [...rest.slice(0, pos), ok, ...rest.slice(pos)];\n      g++;\n      return { q, o, a: pos, why: old[i].why };\n    });\n  }\n  return lessons;\n}\n";
const EDITS = [
  ['export const COPY = {', BLOCK + 'export const COPY = {'],
  ['  if (FRONTIER) src.lessons.push(...FRONTIER.LESSONS.map(fromCompact));\n', '  if (FRONTIER) src.lessons.push(...FRONTIER.LESSONS.map(fromCompact));\n  applyQuizV2(src.lessons);\n'],
  ['const cyberText = (src) => src\n', 'const cyberText = (src) => src\n    .replaceAll(\'Two questions on this lesson.\', \'Three questions on this lesson.\')\n'],
];

if (!fs.existsSync(FILE)) { console.error(FILE + ' not found. Run this from the repository root.'); process.exit(1); }
let s = fs.readFileSync(FILE, 'utf8');
if (s.includes('export function applyQuizV2')) { console.log(FILE + ': already patched, nothing to do'); process.exit(0); }
const problems = EDITS.filter(([anchor]) => s.split(anchor).length - 1 !== 1).map(([anchor]) => anchor.trim().slice(0, 60));
if (problems.length) {
  console.error(FILE + ' was NOT changed. These anchors no longer appear exactly once (the file has changed since this patch was written):');
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
for (const [anchor, replacement] of EDITS) s = s.replace(anchor, () => replacement);
fs.writeFileSync(FILE, s);
console.log(FILE + ': patched (edition 2 check questions)');
