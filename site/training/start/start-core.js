// "Find your path": picks the shortest useful route through the catalogue for a goal and an experience level.
// Pure rules (no page, no network) so they can be tested: tools/test-start.mjs. Course facts (order, prerequisites, outcomes, whether a
// course is open) come from start.json, which tools/build-catalog.mjs writes from catalog.json, so this file holds no course facts.
// The "skip" and "not yet" lines quote each course's own published outcomes and prerequisites; nothing here is a score or a guess.

export const GOALS = [
  { id: 'ship', label: 'Build and ship software with AI tools, and keep it understandable as it grows', academy: 'architecture', from: { new: 1, builds: 1, designs: 2, leads: 4 } },
  { id: 'lead', label: 'Design systems for a team, or lead architecture', academy: 'architecture', from: { new: 1, builds: 1, designs: 3, leads: 4 } },
  { id: 'exam', label: 'Prepare for the iSAQB Foundation exam', academy: 'architecture', from: { new: 1, builds: 1, designs: 1, leads: 1 }, only: 1 },
  { id: 'secure', label: 'Secure AI agents and the systems around them', academy: 'cybersecurity', from: { new: 1, builds: 1, designs: 1, leads: 1 } },
  { id: 'govern', label: 'Govern AI use across my organisation and show it is under control', academy: 'aigovernance', from: { new: 1, builds: 1, designs: 1, leads: 1 } },
  { id: 'work', label: 'Put AI agents to work in my business or my job', academy: 'aibusiness', from: { new: 1, builds: 1, designs: 1, leads: 1 } },
];

export const EXPERIENCE = [
  { id: 'new', label: 'I am new to building software' },
  { id: 'builds', label: 'I build software, mostly by myself or by following examples' },
  { id: 'designs', label: 'I design or document systems that a team builds' },
  { id: 'leads', label: 'I lead architecture or engineering across teams' },
];

// A goal is offered only when its academy has at least one open course.
export function goalsAvailable(courses) {
  return GOALS.filter((g) => courses.some((c) => c.academy === g.academy && c.open));
}

// courses: [{ id, academy, n, title, short, path, open, lessons, needs, outcomes: [{title, text}] }] in catalogue order.
export function recommend(goalId, expId, courses) {
  const goal = GOALS.find((g) => g.id === goalId), exp = EXPERIENCE.find((e) => e.id === expId);
  if (!goal || !exp) return null;
  const route = courses.filter((c) => c.academy === goal.academy && c.open).sort((a, b) => a.n - b.n);
  if (!route.length) return null;
  const want = goal.from[exp.id];
  const start = route.find((c) => c.n >= want) || route[route.length - 1];
  const scoped = goal.only ? route.filter((c) => c.n === goal.only) : route;
  const first = scoped.includes(start) ? start : scoped[0];
  const before = scoped.filter((c) => c.n < first.n);
  const after = scoped.filter((c) => c.n > first.n);
  const then = after.slice(0, 2);
  return {
    goal, exp, start: first,
    reason: `For “${goal.label}” and “${exp.label}”, begin with ${first.title}.${first.needs ? ` It expects: ${first.needs}` : ''}`,
    then,
    skip: before.map((c) => ({ course: c, check: (c.outcomes || []).slice(0, 2).map((o) => o.text) })),
    later: after.slice(then.length).map((c) => ({ course: c, needs: c.needs })),
    lessons: [first, ...then].reduce((n, c) => n + (c.lessons || 0), 0),
  };
}
