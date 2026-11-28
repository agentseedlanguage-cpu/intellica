// Self-test for tools/delta.mjs: make, apply, conflicts, ordering warnings, ignore rules.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { make, apply, scan, treeId, writeZip, readZip, crc32, SNAP } from './delta.mjs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'delta-'));
const A = path.join(tmp, 'a'), B = path.join(tmp, 'b');
const put = (root, rel, txt) => { const f = path.join(root, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
const get = (root, rel) => fs.readFileSync(path.join(root, rel), 'utf8');
let n = 0; const ok = (m) => console.log('ok   ' + m + (++n ? '' : ''));

// zip round trip, including binary and unicode names
const bin = Buffer.from([0, 1, 2, 255, 254, 0, 9]);
const z = readZip(writeZip([{ name: 'x/é.txt', data: Buffer.from('héllo') }, { name: 'b.bin', data: bin }]));
assert.equal(z[0].name, 'x/é.txt'); assert.equal(z[0].data.toString(), 'héllo'); assert.deepEqual(z[1].data, bin);
assert.equal(crc32(Buffer.from('123456789')), 0xcbf43926);
ok('zip writer and reader round-trip; CRC-32 check value');

// two copies of the same repo
for (const r of [A, B]) { put(r, 'README.md', 'one'); put(r, 'docs/a.md', 'alpha'); put(r, 'docs/gone.md', 'bye'); put(r, '.course-key', 'SECRET'); put(r, 'site/training/x/course/data/l.json', 'cipher'); put(r, 'x.zip', 'zip'); }
const sA = scan(A); assert.ok(!('.course-key' in sA) && !('x.zip' in sA) && !('site/training/x/course/data/l.json' in sA));
ok('secrets, zips and encrypted course data are never tracked');
for (const r of [A, B]) fs.mkdirSync(path.join(r, 'docs/platform'), { recursive: true });
fs.writeFileSync(path.join(A, SNAP), JSON.stringify({ id: treeId(sA), files: sA })); fs.writeFileSync(path.join(B, SNAP), JSON.stringify({ id: treeId(sA), files: sA }));

// chat A edits and makes a delta
put(A, 'docs/a.md', 'alpha v2'); put(A, 'docs/new.md', 'new'); fs.rmSync(path.join(A, 'docs/gone.md'));
const cwd = process.cwd(); process.chdir(tmp);
const r1 = make(A, 'cp-a1', 'test delta'); process.chdir(cwd);
assert.deepEqual([r1.meta.added, r1.meta.changed, r1.meta.deleted], [['docs/new.md'], ['docs/a.md'], ['docs/gone.md']]);
ok('make finds added, changed and deleted files');
assert.throws(() => { process.chdir(tmp); try { make(A, 'again'); } finally { process.chdir(cwd); } }, /Nothing changed/);
ok('make refuses an empty delta, and the snapshot moved forward after make');

// chat B applies it
const out = apply(B, path.join(tmp, 'cp-a1.zip'));
assert.equal(out.conflicts.length, 0); assert.equal(get(B, 'docs/a.md'), 'alpha v2'); assert.equal(get(B, 'docs/new.md'), 'new'); assert.ok(!fs.existsSync(path.join(B, 'docs/gone.md')));
assert.equal(JSON.parse(fs.readFileSync(path.join(B, SNAP), 'utf8')).id, JSON.parse(fs.readFileSync(path.join(A, SNAP), 'utf8')).id);
ok('apply reproduces the sender tree and snapshot id');
assert.match(apply(B, path.join(tmp, 'cp-a1.zip')).warnings[0], /already applied/);
ok('applying twice is harmless');

// conflict: B edits a file locally, then a later delta from A touches the same file
put(B, 'docs/a.md', 'alpha LOCAL'); fs.writeFileSync(path.join(B, SNAP), JSON.stringify({ id: treeId(scan(B)), files: scan(B) }));
fs.writeFileSync(path.join(A, 'docs/a.md'), 'alpha v3'); process.chdir(tmp); make(A, 'cp-a2'); process.chdir(cwd);
const c = apply(B, path.join(tmp, 'cp-a2.zip'));
assert.equal(c.conflicts.length, 1); assert.equal(get(B, 'docs/a.md'), 'alpha LOCAL'); assert.equal(get(B, 'docs/a.md.incoming'), 'alpha v3');
ok('an edited file is never overwritten: the incoming copy is saved next to it');

// out of order warning
put(A, 'docs/z.md', 'z'); process.chdir(tmp); make(A, 'cp-a3'); put(A, 'docs/y.md', 'y'); make(A, 'cp-a4'); process.chdir(cwd);
const w = apply(B, path.join(tmp, 'cp-a4.zip')); assert.ok(w.warnings.some((x) => /earlier delta may be missing/.test(x)));
ok('a delta applied out of order raises a warning');
fs.rmSync(tmp, { recursive: true, force: true });
console.log('delta tests passed');
