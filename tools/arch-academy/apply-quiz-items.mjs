#!/usr/bin/env node
// Replaces the quiz arrays of whole lessons in training-private/<course>/part*.mjs from an authoring file (cp71 method, kept for the next repair).
// Usage: node tools/arch-academy/apply-quiz-items.mjs <repo-root> <course-dir> <items-file.mjs> <number-of-parts>
// Items file: export default [[lessonNumber, stem, correctAnswer, [wrong1, wrong2, wrong3], whyRightAndWhyOthersFail], ...]. The correct answer is placed by rotating
// position blocks so every position is used evenly; then run node tools/lint-quiz.mjs (correct option longest at most 35% per course, no repeated stems).
import path from 'node:path';
const [root, dir, itemsFile, parts] = process.argv.slice(2);
const items = (await import(path.resolve(itemsFile))).default;
const blocks = [[1,3,0,2],[2,0,3,1],[3,2,1,0],[0,1,2,3]];
const pos = []; for (let b = 0; b * 4 < items.length; b++) pos.push(...blocks[(b + Math.floor(b / 4)) % 4]);
const q = (s) => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const byLesson = {}; items.forEach((it, k) => { (byLesson[it[0]] ||= []).push([it, pos[k]]); });
let done = 0;
for (let i = 1; i <= Number(parts); i++) {
  const file = `${root}/training-private/${dir}/part${i}.mjs`; let s = fs.readFileSync(file, 'utf8');
  for (const n of Object.keys(byLesson)) {
    const at = s.indexOf(`n: ${n},`); if (at < 0) continue;
    const a = s.indexOf('  quiz: [\n', at), b = s.indexOf('\n  ],\n  sources', a);
    if (a < 0 || b < 0) throw new Error('block ' + n);
    const lines = byLesson[n].map(([[, stem, ok, ds, why], p]) => { const o = [...ds]; o.splice(p, 0, ok); return `    [${q(stem)}, [${o.map(q).join(', ')}], ${p}, ${q(why)}]`; });
    s = s.slice(0, a) + '  quiz: [\n' + lines.join(',\n') + s.slice(b); done++;
  }
  fs.writeFileSync(file, s);
}
console.log(dir, 'lessons rewritten', done);
