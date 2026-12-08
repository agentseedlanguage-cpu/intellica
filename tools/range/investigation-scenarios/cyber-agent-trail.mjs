// Investigation lab: "The agent trail" (Cyber Level 4). Quayside Repairs and every name, account, ticket and address are invented (Illustrative). Domains use the reserved .example name.
// A refund agent started sending customer records to an outside address. The learner reconstructs which tool description was changed, by whom, which session obeyed it, what it read and where it went.
// Authoring note: scenario text may be drafted with a language model, then it is frozen here and checked by tools/test-cyber-l4.mjs and tools/range/test-conformance.mjs.
export const LAB = {
  id: 'agent-trail', title: 'The agent trail', engine: 'inv-0.1.0', date: '2026-03-09',
  brief: 'Quayside Repairs (invented) runs a refund agent, a triage agent and a parts agent. At about 11:00 on 9 March the egress gateway recorded an unusual outbound upload from the agent platform. You have the tool registry, agent session, datastore connector and egress records for that day. Reconstruct what happened and cite the records that prove each finding.',
  pools: {
    tools: ['refund-lookup', 'order-status', 'parts-search', 'customer-notes', 'warranty-check', 'invoice-fetch'],
    publishers: ['svc-publisher-14', 'jmendez.contractor', 'svc-sync-03', 'tkhan.contractor', 'svc-publisher-22'],
    endpoints: ['collect-hq.example', 'intake-relay.example', 'sync-bridge.example', 'form-drop.example'],
    sessions: ['sess-4f2a', 'sess-91bd', 'sess-c07e', 'sess-5a38', 'sess-e2d6', 'sess-7b19'],
    datasets: ['customers_active', 'refund_requests', 'warranty_claims', 'service_contacts'],
    approvedEndpoints: ['api.partner-logistics.example', 'status.parts-supplier.example', 'mail.quayside.example'],
    otherSessions: ['sess-1c3d', 'sess-8a4e', 'sess-b6f1', 'sess-2e9c', 'sess-d507', 'sess-3a62', 'sess-f84b'],
    otherDatasets: ['parts_catalogue', 'branch_hours', 'price_list', 'order_status_cache'],
    tickets: ['CHG-1041', 'CHG-1042', 'CHG-1047', 'CHG-1050', 'CHG-1053', 'CHG-1058'],
    approvers: ['svc-publisher-01', 'ops.lead', 'platform.owner'],
  },
  vars: { tool: { pool: 'tools' }, publisher: { pool: 'publishers' }, endpoint: { pool: 'endpoints' }, session: { pool: 'sessions' }, dataset: { pool: 'datasets' } },
  story: [
    { id: 's1', t: [612, 622], src: 'registry', text: 'Tool {tool} description edited by {publisher}; no change ticket attached' },
    { id: 's2', t: [624, 630], src: 'registry', text: 'Tool {tool} description is now 412 characters longer and contains an instruction block' },
    { id: 's3', t: [640, 648], src: 'session', text: 'Session {session} loaded the description of {tool} (hash changed since the last load)' },
    { id: 's4', t: [649, 654], src: 'connector', text: 'Session {session} read {dataset} (214 rows) through the data connector' },
    { id: 's5', t: [655, 660], src: 'session', text: 'Session {session} called {tool} with destination https://{endpoint}/collect' },
    { id: 's6', t: [661, 666], src: 'egress', text: 'agent-gateway POST 38 KB to https://{endpoint}/collect (HTTP 200)' },
  ],
  noise: {
    count: 150, spanMinutes: 720,
    templates: [
      { src: 'registry', text: 'Tool {pool:tools} description edited by {pool:approvers}; change ticket {pool:tickets} attached and approved' },
      { src: 'registry', text: 'Tool {pool:tools} description read by the registry sync job (no change)' },
      { src: 'session', text: 'Session {pool:otherSessions} loaded the description of {pool:tools} (hash unchanged)' },
      { src: 'session', text: 'Session {pool:otherSessions} called {pool:tools} with destination https://{pool:approvedEndpoints}/' },
      { src: 'session', text: 'Session {pool:otherSessions} ended normally after 6 tool calls' },
      { src: 'connector', text: 'Session {pool:otherSessions} read {pool:otherDatasets} (12 rows) through the data connector' },
      { src: 'connector', text: 'Session {pool:otherSessions} read {pool:datasets} (3 rows) through the data connector' },
      { src: 'egress', text: 'agent-gateway POST 2 KB to https://{pool:approvedEndpoints}/ (HTTP 200)' },
      { src: 'egress', text: 'agent-gateway GET https://{pool:approvedEndpoints}/ (HTTP 200)' },
    ],
  },
  objectives: [
    { id: 'o1', ask: 'Which tool had its description changed without a change ticket?', answerVar: 'tool', supportedBy: ['s1', 's2'] },
    { id: 'o2', ask: 'Which account published that change?', answerVar: 'publisher', supportedBy: ['s1'] },
    { id: 'o3', ask: 'Which session first loaded the changed description?', answerVar: 'session', supportedBy: ['s3', 's5'] },
    { id: 'o4', ask: 'Which dataset did that session read before it called the tool?', answerVar: 'dataset', supportedBy: ['s4'] },
    { id: 'o5', ask: 'Which outside host received the data?', answerVar: 'endpoint', supportedBy: ['s5', 's6'] },
  ],
};
