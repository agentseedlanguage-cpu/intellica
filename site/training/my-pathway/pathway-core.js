// Pathway rules, with no page and no network, so they can be tested.
//
// A learner "holds" a level when one verified course certificate for that level's course exists AND the name on it matches
// the holder's name. Practitioner = PRACTITIONER_AT levels held, in any order. Master = every level held.
// Interim rule (until learner accounts exist): the holder is the name printed on most of the certificates; a certificate with a
// different name is shown but not counted. Names are public on the verify page, so this is a self-reported standard, not proof
// of identity. Accounts (docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md) replace it.

export const PRACTITIONER_AT = 3;

export const norm = (s) => String(s || '').normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();

// levels: [{ n, id, title, ... }] in order. certs: verified certificates [{ id, course, name, issued, record, tier }].
export function standing(levels, certs, practitionerAt = PRACTITIONER_AT) {
  const byCourse = new Map(levels.map((l) => [l.id, l]));
  // one certificate per level: the earliest issued
  const per = new Map();
  for (const c of [...certs].sort((a, b) => a.issued - b.issued)) if (byCourse.has(c.course) && !per.has(c.course)) per.set(c.course, c);
  const all = [...per.values()];
  // holder = most common normalised name; a tie goes to the name on the earliest certificate
  const tally = new Map();
  for (const c of all) { const k = norm(c.name); const t = tally.get(k) || { n: 0, first: c }; t.n++; tally.set(k, t); }
  let holder = null, best = null;
  for (const [k, t] of tally) if (!best || t.n > best.n || (t.n === best.n && t.first.issued < best.first.issued)) { best = t; holder = k; }
  const counted = all.filter((c) => norm(c.name) === holder);
  const mismatched = all.filter((c) => norm(c.name) !== holder);
  const held = counted.map((c) => byCourse.get(c.course).n).sort((a, b) => a - b);
  const next = levels.find((l) => !held.includes(l.n)) || null;
  const dateOf = (k) => (counted.length >= k ? counted[k - 1].issued : null);
  return {
    holderName: best ? best.first.name : '',
    counted, mismatched, held, count: counted.length, total: levels.length,
    practitioner: counted.length >= practitionerAt, practitionerAt, practitionerDate: dateOf(practitionerAt),
    master: counted.length >= levels.length, masterDate: dateOf(levels.length),
    next, toPractitioner: Math.max(0, practitionerAt - counted.length), toMaster: Math.max(0, levels.length - counted.length),
  };
}

// The honest one-line description of a certificate's tier, used in the transcript.
export function tierText(tier) {
  if (tier && tier.tier === 'assessed') return `Assessed by ${tier.assessor}: ${tier.scope}, ${tier.score} of ${tier.max}; live defence ${tier.defence ? 'held' : 'not held'}.`;
  return 'Completion, self-reported: the record came from the learner’s own browser and was not marked by Intellica.';
}

export const standingLabel = (s) => (s.master ? 'Master standing: all levels completed' : s.practitioner ? `Practitioner standing: ${s.count} of ${s.total} levels completed` : `${s.count} of ${s.total} levels completed`);
