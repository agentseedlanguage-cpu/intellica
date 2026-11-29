// Pure helpers for the Level 6 practice tools. Browser and tests both import this file (it is copied to the course as data.js).
// They check STRUCTURE only: whether a memo leads with an ask and a deadline, whether a roadmap item has a horizon, an owner and a review date. They cannot tell if a decision is wise.
const words = (t) => (String(t || '').match(/\S+/g) || []).length;
const DATE = /\d{4}-\d{2}-\d{2}/;
export const HORIZONS = ['now', 'next', 'later'];
const field = (body, name) => (body.match(new RegExp(`\\b${name}:\\s*([^.;]*(?:\\.\\d[^.;]*)*)`, 'i')) || [, ''])[1].trim();

/* A decision memo, one per line:  MEMO-1: Title. ASK: what you need. RECOMMENDATION: what you advise. DEADLINE: 2027-01-15. */
export function lintMemos(text) {
  const rows = String(text || '').split('\n').map((l) => l.trim()).filter((l) => /^(?:[-*]\s*)?(?:\*\*)?MEMO-\d+/i.test(l)).map((l) => {
    const id = (l.match(/MEMO-\d+/i) || [''])[0].toUpperCase();
    const problems = [];
    if (words(field(l, 'ASK')) < 3) problems.push('No ASK. Say in a sentence what decision or resource you need.');
    if (words(field(l, 'RECOMMENDATION')) < 3) problems.push('No RECOMMENDATION. Say which option you advise.');
    if (!new RegExp(`\\bDEADLINE:\\s*${DATE.source}`, 'i').test(l)) problems.push('No DEADLINE in the form YYYY-MM-DD.');
    return { id, problems, finished: problems.length === 0 };
  });
  const finished = rows.filter((r) => r.finished).length;
  return { rows, finished, total: rows.length, ok: rows.length > 0 && finished === rows.length };
}
export const MEMO_CASES = [
  { text: 'MEMO-1: We have been looking at payments for some time and there is a lot of background to share.', finished: false, why: 'No ask, no recommendation and no deadline. A reader cannot act on it.' },
  { text: 'MEMO-2: Shared payments service. ASK: 14 engineer-weeks and a provider contract change. RECOMMENDATION: option B, a service for two systems. DEADLINE: 2027-01-15.', finished: true, why: 'It leads with the ask, says which option is advised and gives a date.' },
  { text: 'MEMO-3: Notification ownership. ASK: name one owner for notifications. DEADLINE: 2027-02-01.', finished: false, why: 'No recommendation. Say who you advise should own it.' },
  { text: 'MEMO-4: Fallback provider. ASK: 10 engineer-weeks. RECOMMENDATION: fund the fallback. DEADLINE: next quarter.', finished: false, why: '"Next quarter" is not a date. Use YYYY-MM-DD.' }
];
export const MEMO_EXAMPLE = MEMO_CASES[1].text;

/* A roadmap, one item per line:  ROAD-1: Title. OUTCOME: a change the business sees. MEASURE: how you know. HORIZON: now. OWNER: payments lead. REVIEW: 2027-04-01. */
export function lintRoad(text) {
  const rows = String(text || '').split('\n').map((l) => l.trim()).filter((l) => /^(?:[-*]\s*)?(?:\*\*)?ROAD-\d+/i.test(l)).map((l) => {
    const id = (l.match(/ROAD-\d+/i) || [''])[0].toUpperCase();
    const problems = [];
    const hz = (l.match(/\bHORIZON:\s*([a-z]+)/i) || [, ''])[1].toLowerCase();
    if (words(field(l, 'OUTCOME')) < 3) problems.push('No OUTCOME. Say what changes for the business, not what you will build.');
    if (!HORIZONS.includes(hz)) problems.push('HORIZON must be now, next or later.');
    if (words(field(l, 'OWNER')) < 1) problems.push('No OWNER. Name one person or role who can act.');
    if (!new RegExp(`\\bREVIEW:\\s*${DATE.source}`, 'i').test(l)) problems.push('No REVIEW date in the form YYYY-MM-DD.');
    return { id, horizon: hz, problems, finished: problems.length === 0 };
  });
  const finished = rows.filter((r) => r.finished).length;
  const count = (h) => rows.filter((r) => r.horizon === h).length;
  const notes = [];
  if (rows.length && count('now') > count('later') + count('next')) notes.push('More items are in now than in next and later together. Certainty falls with distance, so now should be the shortest list.');
  return { rows, finished, total: rows.length, notes, ok: rows.length > 0 && finished === rows.length };
}
export const ROAD_CASES = [
  { text: 'ROAD-1: Build payments service v2.', finished: false, why: 'An output with no outcome, horizon, owner or review date.' },
  { text: 'ROAD-2: Shared payments. OUTCOME: a new payment method in 7 weeks. MEASURE: weeks to add a method. HORIZON: now. OWNER: payments lead. REVIEW: 2027-04-01.', finished: true, why: 'An outcome, a horizon, an owner and a review date are all present.' },
  { text: 'ROAD-3: Notification service. OUTCOME: incidents from 4 to 1 a quarter. HORIZON: soon. OWNER: platform lead. REVIEW: 2027-07-01.', finished: false, why: 'The horizon must be now, next or later.' },
  { text: 'ROAD-4: Retire four copies. OUTCOME: four copies down to none. HORIZON: next. REVIEW: 2027-10-01.', finished: false, why: 'No owner. A roadmap item nobody owns will not move.' }
];
export const ROAD_EXAMPLE = ROAD_CASES[1].text;
