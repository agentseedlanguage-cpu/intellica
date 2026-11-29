// Pathway rules: Practitioner at 3 levels, Master at all 6, name matching, one certificate per level.
import assert from 'node:assert/strict';
import { standing, norm, tierText, standingLabel, PRACTITIONER_AT } from '../site/training/my-pathway/pathway-core.js';

const levels = ['software-architecture-foundations', 'arc42', 'quality-decisions', 'agentic-architecture', 'architecture-governance', 'lead-architect'].map((id, i) => ({ n: i + 1, id, title: id }));
let t = 1000; const cert = (course, name = 'Ada Lovelace') => ({ id: 'IC-' + course.slice(0, 4), course, name, issued: (t += 1000), record: {}, tier: { tier: 'completion' } });
let n = 0; const ok = (m) => console.log('ok   ' + m + (n++ ? '' : ''));

assert.equal(PRACTITIONER_AT, 3);
let s = standing(levels, []);
assert.equal(s.count, 0); assert.equal(s.practitioner, false); assert.equal(s.master, false); assert.equal(s.next.n, 1); assert.equal(s.toPractitioner, 3); assert.equal(s.toMaster, 6);
ok('no certificates: nothing reached, next is level 1');

s = standing(levels, [cert('arc42'), cert('quality-decisions')]);
assert.equal(s.count, 2); assert.equal(s.practitioner, false); assert.equal(s.toPractitioner, 1); assert.equal(s.next.n, 1);
s = standing(levels, [cert('arc42'), cert('quality-decisions'), cert('agentic-architecture')]);
assert.equal(s.practitioner, true); assert.equal(s.master, false); assert.deepEqual(s.held, [2, 3, 4]); assert.ok(s.practitionerDate); assert.equal(s.masterDate, null); assert.equal(s.toMaster, 3);
ok('any three levels, in any order, reach Practitioner');

const six = levels.map((l) => cert(l.id));
s = standing(levels, six);
assert.equal(s.master, true); assert.equal(s.count, 6); assert.equal(s.next, null); assert.equal(s.masterDate, six[5].issued); assert.equal(s.practitionerDate, six[2].issued);
assert.equal(standingLabel(s), 'Master standing: all levels completed');
ok('all six reach Master; dates come from the 3rd and 6th certificate issued');

s = standing(levels, [cert('arc42'), cert('quality-decisions'), cert('agentic-architecture', 'Someone Else')]);
assert.equal(s.count, 2); assert.equal(s.mismatched.length, 1); assert.equal(s.practitioner, false);
ok('a certificate in another name is shown but not counted');

assert.equal(norm('  ADA   Lovelace '), 'ada lovelace');
s = standing(levels, [cert('arc42', 'Ada Lovelace'), cert('quality-decisions', '  ada  LOVELACE'), cert('agentic-architecture', 'Ada Lovelace')]);
assert.equal(s.count, 3); assert.equal(s.practitioner, true);
ok('names match ignoring case and spacing');

s = standing(levels, [cert('arc42'), cert('arc42'), cert('not-a-level')]);
assert.equal(s.count, 1);
ok('a repeated course counts once and unknown courses are ignored');

const withPlanned = [{ n: 1, id: null }, { n: 2, id: 'cybersecurity' }, { n: 3, id: null }];
s = standing(withPlanned, [cert('cybersecurity')]);
assert.equal(s.count, 1); assert.equal(s.next.n, 1); assert.equal(s.total, 3);
assert.equal(standing(withPlanned, [cert('cybersecurity')], 3).master, false);
ok('a planned level (no course yet) cannot be counted and keeps Master out of reach');

assert.match(tierText({ tier: 'completion' }), /self-reported/);
assert.match(tierText({ tier: 'assessed', assessor: 'D. R.', scope: 'lab steps 3, 7', score: 8, max: 10, defence: true }), /Assessed by D\. R\.: lab steps 3, 7, 8 of 10; live defence held/);
ok('tier text says plainly whether the work was marked');
console.log('pathway tests passed');
