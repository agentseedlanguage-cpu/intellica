#!/usr/bin/env node
// Start a lab the supported way (cp77). Creates a card to fill in and a draft registry entry in YOUR lane's file; touches nothing else.
//   node tools/range/new-lab.mjs <lane> <lab-id> <capacity|investigation>
// Next steps are printed. A draft lab passes npm test; it becomes gold when its card passes `node tools/range/lint-labs.mjs`.
import fs from 'node:fs';
import path from 'node:path';

const [lane, id, type] = process.argv.slice(2);
const LANES = ['platform', 'arch', 'cyber', 'aigov', 'aibiz'];
if (!LANES.includes(lane) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id || '') || !['capacity', 'investigation'].includes(type)) { console.error('usage: node tools/range/new-lab.mjs <' + LANES.join('|') + '> <lab-id-in-kebab-case> <capacity|investigation>'); process.exit(2); }
const root = process.cwd();
const engine = type === 'capacity' ? '0.2.0' : 'inv-0.1.0';
const regPath = path.join(root, `tools/range/labs/${lane}.json`);
const cardPath = path.join(root, `tools/range/cards/${lane}-${id}.json`);
const reg = fs.existsSync(regPath) ? JSON.parse(fs.readFileSync(regPath, 'utf8')) : { lane, labs: [] };
if (reg.labs.some((l) => l.id === id) || fs.existsSync(cardPath)) { console.error(`lab "${id}" already exists`); process.exit(1); }
const module = type === 'investigation' ? `tools/range/investigation-scenarios/${lane}-${id}.mjs` : 'TODO: path of the lab module (copy an existing capacity lab)';
reg.labs.push({ id, engine, module, serverVerified: false, quality: 'draft' });
fs.mkdirSync(path.dirname(cardPath), { recursive: true });
const T = 'TODO';
fs.writeFileSync(regPath, JSON.stringify(reg, null, 2) + '\n');
fs.writeFileSync(cardPath, JSON.stringify({
  id, title: T, lane, academy: T, level: T, type, engine, tier: 'standard', minutes: 45, difficulty: 2, prerequisites: [],
  outcomes: [{ verb: 'apply', statement: T }, { verb: 'justify', statement: T }],
  frameworkMap: [{ framework: T, ref: T }],
  hints: [{ level: 1, text: T, unlockWhen: { afterSeconds: 180 } }, { level: 2, text: T, unlockWhen: { afterFailedSubmissions: 1 } }, { level: 4, text: T, unlockWhen: { onRequest: true } }],
  fadeRule: T, walkthrough: T, variation: { kind: 'seeded', note: T }, evidenceLabel: T, assessment: { process: T },
  facilitator: { frame: T, show: T, do: T, debrief: [T, T, T], misconceptions: [{ belief: T, correction: T }, { belief: T, correction: T }], timeBoxes: { frame: 5, show: 8, do: 25, debrief: 7 } },
}, null, 2) + '\n');
if (type === 'investigation') {
  const src = fs.readFileSync(path.join(root, 'tools/range/investigation-scenarios/phish-to-payroll.mjs'), 'utf8').replace("id: 'phish-to-payroll', title: 'Phish to payroll'", `id: '${id}', title: 'TODO title'`);
  fs.writeFileSync(path.join(root, module), '// TODO: replace the story, pools, noise and objectives. Copied from the reference scenario; keep the structure.\n' + src);
}
console.log(`created: tools/range/cards/${lane}-${id}.json, entry in tools/range/labs/${lane}.json${type === 'investigation' ? ', ' + module : ''}
next:
  1. build the lab module (${type === 'capacity' ? 'copy a capacity lab such as the agent desk and keep its exports: LAB, defaults, clampControls, buildModel' : 'edit the scenario file; keep engine inv-0.1.0 and the structure'})
  2. choose the tier (micro 10-20 minutes, standard 21-60, flagship 61-120), set minutes to match, and fill every TODO in the card (the standard: docs/platform/LAB-ACCEPTANCE-CHECKLIST.md)
  3. set "quality": "gold" in tools/range/labs/${lane}.json when  node tools/range/lint-labs.mjs  passes
  4. npm test must pass. Declare nothing in touches-shared: these are all your lane's own files.`);
