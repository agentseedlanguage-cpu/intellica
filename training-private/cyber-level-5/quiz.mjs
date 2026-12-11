// Quiz helper for Level 5. A question is written as q(stem, correct, [wrong1, wrong2, wrong3], why); the correct answer's position
// is taken from a fixed balanced pattern so positions stay even across the course. Index k is the question's running number.
const PATTERN = [2, 0, 3, 1, 1, 3, 0, 2, 3, 1, 2, 0, 0, 2, 1, 3];
export function quiz(lessonNo, items) {
  return items.map(([stem, correct, wrong, why], i) => {
    const pos = PATTERN[(lessonNo * 5 + i) % PATTERN.length];
    const opts = [...wrong]; opts.splice(pos, 0, correct);
    return [stem, opts, pos, why];
  });
}
