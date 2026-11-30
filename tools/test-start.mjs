// Tests for "Find your path" (site/training/start/start-core.js). Run: node tools/test-start.mjs
import assert from 'node:assert/strict';
import { goalsAvailable, recommend } from '../site/training/start/start-core.js';

const o = (t) => [{ title: t, text: `Do ${t}.` }, { title: t + '2', text: `Do ${t}2.` }];
const courses = [1, 2, 3, 4, 5].map((n) => ({ id: `a${n}`, academy: 'architecture', n, title: `Level ${n}`, path: `/a${n}/`, open: n !== 5, lessons: 10, needs: `Needs ${n - 1}.`, outcomes: o('x' + n) }))
  .concat([{ id: 'c2', academy: 'cybersecurity', n: 2, title: 'Cyber 2', path: '/c2/', open: true, lessons: 28, needs: 'Some IT.', outcomes: o('c') },
           { id: 'b1', academy: 'aibusiness', n: 1, title: 'Biz 1', path: '/b1/', open: false, lessons: 0, needs: '', outcomes: [] }]);
let n = 0; const t = (name, f) => { f(); n++; console.log('ok', name); };

t('a goal is offered only when its academy has an open course', () => {
  const ids = goalsAvailable(courses).map((g) => g.id);
  assert.ok(ids.includes('ship') && ids.includes('secure'));
  assert.ok(!ids.includes('work'));
});
t('a new builder starts at Level 1 and sees the next two levels', () => {
  const r = recommend('ship', 'new', courses);
  assert.equal(r.start.id, 'a1'); assert.deepEqual(r.then.map((c) => c.id), ['a2', 'a3']); assert.equal(r.skip.length, 0);
  assert.deepEqual(r.later.map((l) => l.course.id), ['a4']);
});
t('an experienced designer skips earlier levels, with the outcomes to check', () => {
  const r = recommend('lead', 'designs', courses);
  assert.equal(r.start.id, 'a3'); assert.deepEqual(r.skip.map((s) => s.course.id), ['a1', 'a2']);
  assert.equal(r.skip[0].check.length, 2);
});
t('the exam goal is Level 1 only', () => {
  const r = recommend('exam', 'leads', courses);
  assert.equal(r.start.id, 'a1'); assert.equal(r.then.length, 0);
});
t('a level that is not open is never recommended', () => {
  const r = recommend('lead', 'leads', courses);
  assert.notEqual(r.start.id, 'a5'); assert.equal(r.start.id, 'a4');
});
t('cyber has one open course and it is the start', () => {
  const r = recommend('secure', 'builds', courses); assert.equal(r.start.id, 'c2'); assert.equal(r.lessons, 28);
});
t('a goal whose academy has nothing open gives no route', () => assert.equal(recommend('work', 'new', courses), null));
t('unknown answers give no route', () => assert.equal(recommend('x', 'new', courses), null));
console.log(`${n} tests passed`);
