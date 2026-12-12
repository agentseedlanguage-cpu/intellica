// Never-stuck layer, pure logic (no page, no storage): what counts as progress, when hints and the worked solution open, what the learner should do next.
// Shared by the lab pages and the tests. Nothing here blocks a learner for good: every gate has a time fallback, and the worked solution can always be opened.
export const GATES = { hint0Ms: 180000, hintStepMs: 240000, solutionMs: 20 * 60000, solutionFails: 3, solutionHints: 3 };
export const blank = () => ({ v: 1, activeMs: 0, hints: 0, fails: 0, runs: 0, solutionShown: false, solutionLoaded: false, passed: { base: false, changed: false, both: false }, lastFailed: [] });
export function normalise(p) {
  const b = blank(); if (!p || typeof p !== 'object') return b;
  const n = (x) => (Number.isFinite(x) && x >= 0 ? Math.floor(x) : 0);
  return { v: 1, activeMs: n(p.activeMs), hints: n(p.hints), fails: n(p.fails), runs: n(p.runs), solutionShown: !!p.solutionShown, solutionLoaded: !!p.solutionLoaded,
    passed: { base: !!p.passed?.base, changed: !!p.passed?.changed, both: !!p.passed?.both }, lastFailed: Array.isArray(p.lastFailed) ? p.lastFailed.filter((x) => typeof x === 'string').slice(0, 8) : [] };
}
// Contingent hints, with a time fallback so a learner who does not know what to try still moves: hint 1 after 3 minutes of work, hint 2 after a failed run or 7 minutes,
// hint 3 after two failed runs or 11 minutes, later hints when asked once the third has been seen.
export function hintUnlocked(i, p) {
  if (i === 0) return p.activeMs >= GATES.hint0Ms;
  if (i === 1) return p.fails >= 1 || p.activeMs >= GATES.hint0Ms + GATES.hintStepMs;
  if (i === 2) return p.fails >= 2 || p.activeMs >= GATES.hint0Ms + 2 * GATES.hintStepMs;
  return p.hints >= 3;
}
export function hintRule(i) { return ['after 3 minutes of work on this page', 'after a run that does not pass, or 7 minutes of work', 'after two runs that do not pass, or 11 minutes of work', 'when you ask, once you have seen the third hint'][Math.min(i, 3)]; }
// The worked solution is offered when the learner has really tried; before that it still opens, after one extra confirmation, and the use is recorded.
export function solutionReady(p, hintTotal) { return (p.fails >= GATES.solutionFails && p.hints >= Math.min(GATES.solutionHints, hintTotal)) || p.activeMs >= GATES.solutionMs; }
export function checklist(p, recordWords = 0) {
  return [
    { id: 'run1', label: 'Run your design once as it is and read which target fails first', done: p.runs >= 1 },
    { id: 'base', label: 'Pass the first run', done: p.passed.base },
    { id: 'changed', label: 'Run the changed condition and see what it exposes', done: p.passed.changed || p.runs >= 2 },
    { id: 'both', label: 'Pass both runs with one design', done: p.passed.both },
    { id: 'record', label: 'Write your decision record (about 200 words)', done: recordWords >= 120 },
    { id: 'receipt', label: 'Download your receipts', done: !!p.exported },
  ];
}
export const nextStep = (items) => items.find((x) => !x.done) || null;
export function summary(p) { return { activeMinutes: Math.round(p.activeMs / 6000) / 10, hintsUsed: p.hints, failedRuns: p.fails, runs: p.runs, solutionShown: p.solutionShown, solutionLoaded: p.solutionLoaded, passedBoth: p.passed.both }; }
// The stuck measure used by the pilot: failed three or more times, or worked 15 minutes, without yet passing both runs.
export const isStuck = (p) => !p.passed.both && (p.fails >= 3 || p.activeMs >= 15 * 60000);
