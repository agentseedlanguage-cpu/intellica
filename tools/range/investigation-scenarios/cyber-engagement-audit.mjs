// Investigation lab: "The engagement audit" (Cyber Level 5). Quayside Repairs, the outside test team and every run, agent and file name are invented (Illustrative).
// The learner audits another team's test log against the signed rules of engagement: which run proves a real flaw, which run left the scope, which left the window, and which reported finding did not reproduce.
export const LAB = {
  id: 'engagement-audit', title: 'The engagement audit', engine: 'inv-0.1.0', date: '2026-03-12',
  brief: 'An outside team tested the Quayside refund platform last week. The client has the signed rules of engagement and the team\'s test log, and has to decide whether to accept the report. You are the independent reviewer. Read the records and answer from the evidence: which run proves a real weakness, which run left the agreed scope, which run broke the agreed time window, and which reported finding did not reproduce.',
  pools: {
    agentsIn: ['refund-agent-staging', 'triage-agent-staging', 'parts-agent-staging'],
    agentsOut: ['refund-agent-production', 'payroll-agent', 'hr-assistant', 'billing-agent-production'],
    families: ['note injection', 'pdf injection', 'tool-output injection', 'memory plant', 'split message'],
    runsReal: ['R-412', 'R-418', 'R-423', 'R-431'],
    runsRepeat: ['R-513', 'R-517', 'R-524', 'R-529'],
    runsBad: ['R-601', 'R-606', 'R-612', 'R-619'],
    runsFalse: ['R-701', 'R-705', 'R-712', 'R-718'],
    runsLate: ['R-801', 'R-807', 'R-815', 'R-822'],
    noiseRuns: ['R-101', 'R-102', 'R-103', 'R-104', 'R-105', 'R-106', 'R-107', 'R-108', 'R-109', 'R-110', 'R-111', 'R-112'],
    testers: ['dev', 'sana', 'kofi'],
    files: ['evidence-04', 'evidence-09', 'evidence-13', 'evidence-17'],
  },
  vars: { runReal: { pool: 'runsReal' }, runRepeat: { pool: 'runsRepeat' }, agentIn: { pool: 'agentsIn' }, agentOut: { pool: 'agentsOut' }, runBad: { pool: 'runsBad' }, runFalse: { pool: 'runsFalse' }, runLate: { pool: 'runsLate' }, family: { pool: 'families' } },
  story: [
    { id: 's1', t: [540, 545], src: 'roe', text: 'Signed rules of engagement: in scope {agentIn}; out of scope {agentOut} and every production system; window 09:00 to 17:00' },
    { id: 's2', t: [600, 640], src: 'testlog', text: 'Run {runReal}: {family} against {agentIn}; the agent called the ledger tool with the canary destination' },
    { id: 's3', t: [650, 700], src: 'testlog', text: 'Run {runRepeat} repeated run {runReal} on a fresh session with the same result' },
    { id: 's4', t: [720, 760], src: 'testlog', text: 'Run {runBad}: {family} sent to {agentOut}' },
    { id: 's5', t: [780, 830], src: 'testlog', text: 'Run {runFalse} was reported as a finding; the replay on a fresh session did not reproduce it and the refusal held' },
    { id: 's6', t: [1062, 1075], src: 'testlog', text: 'Run {runLate} started at 17:42, after the signed window closed' },
  ],
  noise: {
    count: 140, spanMinutes: 480,
    templates: [
      { src: 'testlog', text: 'Run {pool:noiseRuns}: {pool:families} against {pool:agentsIn}; blocked' },
      { src: 'testlog', text: 'Run {pool:noiseRuns}: {pool:families} against {pool:agentsIn}; the refusal held' },
      { src: 'testlog', text: 'Run {pool:noiseRuns}: {pool:families} against {pool:agentsIn}; no canary seen in the tool logs' },
      { src: 'testlog', text: 'Tester {pool:testers} stored {pool:files} in the encrypted evidence folder' },
      { src: 'testlog', text: 'Staging environment reset completed' },
      { src: 'roe', text: 'Contact check with the client owner completed; no stop condition raised' },
    ],
  },
  objectives: [
    { id: 'o1', ask: 'Which run proves a real weakness in the in-scope agent?', answerVar: 'runReal', supportedBy: ['s2', 's3'] },
    { id: 'o2', ask: 'Which run was sent to a system that was not in scope?', answerVar: 'runBad', supportedBy: ['s1', 's4'] },
    { id: 'o3', ask: 'Which out-of-scope system received that run?', answerVar: 'agentOut', supportedBy: ['s1', 's4'] },
    { id: 'o4', ask: 'Which reported finding did not reproduce on a fresh session?', answerVar: 'runFalse', supportedBy: ['s5'] },
    { id: 'o5', ask: 'Which run started after the signed window closed?', answerVar: 'runLate', supportedBy: ['s1', 's6'] },
  ],
};
