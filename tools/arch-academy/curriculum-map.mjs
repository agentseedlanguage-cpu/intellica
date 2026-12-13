// Curriculum map for the Software Engineering Academy rework (arch lane, step 1). First pass, tagged by hand from lesson titles and module names: each live
// lesson gets SWEBOK V4 areas, the competencies it builds and whether its content already deals with AI agents. Planned lessons are the proposed additions.
// The tags are a working audit, to be corrected lesson by lesson as each level is reworked. They are not a coverage claim.
export const AREAS = {
  REQ: 'Software requirements', ARC: 'Software architecture', DES: 'Software design', CON: 'Software construction', TST: 'Software testing',
  OPS: 'Engineering operations', MNT: 'Software maintenance', CM: 'Configuration management', MGT: 'Engineering management', PRC: 'Engineering process',
  MOD: 'Models and methods', QUA: 'Software quality', SEC: 'Software security', PRO: 'Professional practice', ECO: 'Engineering economics', FND: 'Computing, mathematical and engineering foundations',
};
export const COMPETENCIES = { I: 'Specify intent', O: 'Orchestrate and delegate', V: 'Verify and evaluate', G: 'Govern and be accountable', L: 'Keep learning' };
// "level.number": "AREAS|COMPETENCIES|agent (1 = the lesson already deals with agents)"
export const LIVE = {
  '1.1': 'ARC,PRO|G|0', '1.2': 'REQ,ARC|I|0', '1.3': 'REQ,QUA|I,V|0', '1.4': 'DES,ARC|I|0', '1.5': 'DES|I|0', '1.6': 'DES,MOD|I|0', '1.7': 'ARC,MOD|I|0', '1.8': 'OPS,ARC|I|0',
  '1.9': 'DES,ARC|I|0', '1.10': 'MOD,ARC|I|0', '1.11': 'QUA,ARC|V|0', '1.12': 'ARC,DES|I,V|0', '1.13': 'ARC|O,V|1', '1.14': 'ARC|L|0',
  '2.1': 'MOD|I|0', '2.2': 'MOD,PRO|I|0', '2.3': 'REQ,ARC|I|0', '2.4': 'REQ,ARC|I|0', '2.5': 'REQ,ARC|I|0', '2.6': 'ARC|I|0', '2.7': 'ARC|L|0', '2.8': 'ARC,MOD|I|0', '2.9': 'ARC,MOD|I|0',
  '2.10': 'OPS,ARC,MOD|I|0', '2.11': 'DES,ARC|I|0', '2.12': 'ARC|I,V|0', '2.13': 'ARC|G|0', '2.14': 'QUA,REQ|I,V|0', '2.15': 'MGT,ARC|G|0', '2.16': 'ARC|O,V|1', '2.17': 'ARC|I,O|1', '2.18': 'ARC|L|0', '2.19': 'ARC|L|0',
  '3.1': 'QUA|I|0', '3.2': 'QUA,REQ|I,V|0', '3.3': 'QUA,ARC|V|0', '3.4': 'QUA,OPS|V|0', '3.5': 'QUA,SEC,ECO|V|0', '3.6': 'QUA,ARC|G|0', '3.7': 'ARC,REQ|I|0', '3.8': 'ARC,ECO|G|0', '3.9': 'ARC,PRO|G|0',
  '3.10': 'ARC,TST|V|0', '3.11': 'ARC|G|0', '3.12': 'DES,ARC|I|0', '3.13': 'DES|I|0', '3.14': 'DES,ARC|I|0', '3.15': 'ARC,TST,QUA|V|0', '3.16': 'ARC,MGT|V|0', '3.17': 'ARC,QUA|V|0', '3.18': 'MNT,MGT,QUA|G|0', '3.19': 'ARC|O,V|1', '3.20': 'ARC|I,O|1',
  '4.1': 'ARC|I|1', '4.2': 'ARC,DES|I|1', '4.3': 'ARC,PRO|G|1', '4.4': 'ARC|I|1', '4.5': 'ARC,TST|V|1', '4.6': 'ARC|O,V|1', '4.7': 'ARC,MOD|I,O|1', '4.8': 'ARC|O|1', '4.9': 'ARC,QUA,SEC|G,V|1', '4.10': 'TST,ARC|V|1',
  '4.11': 'MNT,ARC|V|1', '4.12': 'ARC|O|1', '4.13': 'OPS,ECO|V|1', '4.14': 'TST,OPS|V|1', '4.15': 'SEC,PRO|G|1', '4.16': 'PRO|G,L|1',
  '5.1': 'ARC,MGT|G|0', '5.2': 'MGT,PRC|G|0', '5.3': 'TST,ARC|V|0', '5.4': 'QUA,MGT|V|0', '5.5': 'MNT|I|0', '5.6': 'MNT,MGT|G|0', '5.7': 'ECO,MGT|G|1', '5.8': 'ECO,ARC|G|0', '5.9': 'MGT,SEC|G|0', '5.10': 'SEC,PRO|G|0',
  '5.11': 'PRO,SEC|G|0', '5.12': 'OPS|L|0', '5.13': 'QUA,ECO|V|0', '5.14': 'OPS,PRO|G|0', '5.15': 'PRO|G|0', '5.16': 'ARC,PRO|O,G|1',
  '6.1': 'ECO,MGT|I|0', '6.2': 'MGT,ECO|I|0', '6.3': 'ECO|G|0', '6.4': 'MGT|I|0', '6.5': 'MGT,PRO|G|0', '6.6': 'MGT|O,G|1', '6.7': 'MGT,PRO|G|0', '6.8': 'PRO|G|0', '6.9': 'MGT,ECO|G|0', '6.10': 'ECO|G|0',
  '6.11': 'MGT,OPS|O|0', '6.12': 'MNT,MGT|G|0', '6.13': 'PRO|L|1', '6.14': 'PRO|O|1', '6.15': 'MGT|O,G|1', '6.16': 'ARC,MGT|G|0', '6.17': 'MGT,SEC|G|0', '6.18': 'PRO,SEC|G|0', '6.19': 'OPS,MGT|G|0', '6.20': 'ECO,PRO|G|1',
  '6.21': 'MGT|G|0', '6.22': 'QUA,MGT|G|0', '6.23': 'MGT,QUA|L|0', '6.24': 'ARC,MGT|G|0',
};
// Proposed additions. id "P<level>.<k>". module = the new or existing module it joins. extendsLive lists lessons already in the course that this overlaps and will be widened,
// so the audit does not count them twice.
const P = (level, module, title, tags, extendsLive) => ({ level, module, title, tags, ...(extendsLive ? { extendsLive } : {}) });
export const PLANNED = [
  P(1, 'Engineering foundations and lifecycle', 'What software engineering is, and professional responsibility', 'PRO,FND|G|0'),
  P(1, 'Engineering foundations and lifecycle', 'Lifecycle models, and where agents change the loop', 'PRC|I,O|1'),
  P(1, 'Engineering foundations and lifecycle', 'Signed-off design, staged build: compared with prototype-first and MVP-first', 'PRC,ARC|G|0'),
  P(1, 'Engineering foundations and lifecycle', 'Computing, mathematical and engineering foundations: a self-check', 'FND|L|0'),
  P(1, 'Engineering foundations and lifecycle', 'Construction basics: writing and reading code well', 'CON|V|0'),
  P(1, 'Engineering foundations and lifecycle', 'Testing fundamentals', 'TST|V|0'),
  P(1, 'Engineering foundations and lifecycle', 'Version control and configuration management', 'CM,CON|G|0'),
  P(1, 'Requirements engineering', 'Eliciting requirements: interviews, observation, workshops', 'REQ|I|0'),
  P(1, 'Requirements engineering', 'Testable requirements and acceptance criteria', 'REQ,TST|I,V|0'),
  P(1, 'Requirements engineering', 'Validating, changing and tracing requirements', 'REQ,CM|V,G|0'),
  P(1, 'Requirements engineering', 'Requirements an agent can act on: the brief', 'REQ|I,O|1'),
  P(1, 'Working safely with AI tools', 'What agents can and cannot do, and what the evidence says', 'PRO,PRC|L|1'),
  P(1, 'Working safely with AI tools', 'Privacy, secrets and declared use', 'SEC,PRO|G|1'),
  P(1, 'Working safely with AI tools', 'The verify habit and comprehension debt', 'TST|V|1'),
  P(2, 'Documentation that agents and teams act on', 'Handover documents that survive the end of a session', 'MOD,CM|I,O|1'),
  P(2, 'Documentation that agents and teams act on', 'Briefs and decision records as living documents', 'MOD,ARC|I,G|1'),
  P(2, 'AI and agents', 'Agent instruction files that earn their place: test them, do not assume', 'MOD|I,V|1', ['2.17']),
  P(3, 'Verification: knowing it works', 'Test strategy for agent-built code', 'TST|V|1'),
  P(3, 'Verification: knowing it works', 'Contract tests and frozen-behaviour (golden) tests', 'TST,CM|V|1'),
  P(3, 'Verification: knowing it works', 'Testing your tests: seeded defects and negative controls', 'TST|V|1'),
  P(3, 'Verification: knowing it works', 'Reviewing generated code', 'CON,TST|V|1'),
  P(3, 'Verification: knowing it works', 'Comprehension debt: measuring it and paying it down', 'CON|V,G|1'),
  P(3, 'Secure design basics', 'Threat modelling, least privilege and trust boundaries', 'SEC,DES|I,V|1', ['3.5']),
  P(4, 'Building with agents', 'The delegation loop: plan, run, review, correct, update the instructions', 'PRC,CON|O,V|1'),
  P(4, 'Building with agents', 'Writing a brief an agent can execute: scope, files it may change, done-when, stop conditions', 'REQ,CON|I,O|1'),
  P(4, 'Building with agents', 'Bounded delegation: ownership, declared files, protected files', 'CM,SEC|O,G|1'),
  P(4, 'Building with agents', 'Review as evidence: the merge-readiness record', 'CON,QUA|V,G|1'),
  P(4, 'Building with agents', 'Change control for agent work: small, reversible, safe to run twice', 'CM,CON|O,V|1'),
  P(4, 'Building with agents', 'Coordinating several agents or teams: interfaces, requests, collisions', 'MGT,CM|O|1'),
  P(4, 'Building with agents', 'What stays human: decisions, approvals, claims', 'PRO|G|1'),
  P(4, 'Running agent systems you can trust', 'When the agent is wrong: failure modes and repair', 'OPS,CON|V|1', ['4.13']),
  P(5, 'Delivery and operations', 'Staged delivery: small live parts of a signed-off design', 'OPS,PRC|O,G|0'),
  P(5, 'Delivery and operations', 'Pipelines and the deploy gate', 'OPS,CM|V|0'),
  P(5, 'Delivery and operations', 'Observability and on-call', 'OPS|V|0'),
  P(5, 'Delivery and operations', 'Safe automated change: migrations and scripts you can run twice', 'OPS,CM|O,V|0'),
  P(5, 'Delivery and operations', 'Verify the live system, not your cache', 'OPS,TST|V|0'),
  P(5, 'The orchestrated build', 'The process as a system: lanes, handovers, checkpoints, requests, decision records', 'PRC,CM|O,G|1'),
  P(5, 'The orchestrated build', 'The evidence ladder and the claims register: say only what you can show', 'PRC,PRO|G|1'),
  P(5, 'The orchestrated build', 'Coordination failures and their fixes', 'PRC,MGT|O,G|1'),
  P(5, 'The orchestrated build', 'Auditing your own process: what the studies measured and what they did not', 'PRC|V,L|1'),
  P(5, 'The orchestrated build', 'When a signed-off design turns out to be wrong', 'PRC,ARC|G|1'),
  P(5, 'The orchestrated build', 'Adopting the method in a team of three', 'PRC,MGT|O,G|1'),
  P(6, 'AI in the practice', 'Measuring the effect of agents on a team: why productivity numbers mislead', 'MGT,ECO|V,L|1', ['6.13', '6.23']),
  P(6, 'AI in the practice', 'The cost of agents: tokens, review time and rework', 'ECO,OPS|G|1', ['6.3']),
  P(6, 'AI in the practice', 'Accountability and audit trail when agents act', 'PRO,SEC|G|1', ['5.11']),
  P(6, 'AI in the practice', 'How juniors learn when agents write the code', 'PRO|L|1', ['6.6']),
];
export const NEW_LABS = [
  { level: 1, id: 'the-brief', title: 'The brief', idea: 'Turn an ambiguous requirement into a brief; a deterministic stand-in agent builds from it, and seeded misreadings show what the brief left open.' },
  { level: 2, id: 'cold-start', title: 'Cold start', idea: 'The stand-in agent gets only your documents and must answer five questions about the system; the score shows what the documents did not say.' },
  { level: 3, id: 'test-the-tests', title: 'Test the tests', idea: 'Seeded defects in a small system; your tests must catch them and must not fail a correct change (negative controls).' },
  { level: 4, id: 'the-hand-over', title: 'The hand-over', idea: 'Delegate a change to the stand-in agent with a brief, files it may touch and done-when; review its merge-readiness record and find what it missed.' },
  { level: 5, id: 'the-board', title: 'The board', idea: 'A staged build with a signed-off design: choose the next stage, handle a collision and a changed requirement, keep the evidence honest.' },
];
export const parse = (s) => { const [a, c, g] = s.split('|'); return { areas: a.split(','), comps: c.split(','), agent: g === '1' }; };
