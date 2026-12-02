// Pathways, sector overlays, crosswalk and policy text for the AI Governance Academy. Lesson references are [level, lesson number] and are checked by tools/check-aigov-academy.mjs.
export const THESIS = [
  ['Governance is who decides, on what evidence', 'AI governance is the set of decisions, rules, roles and evidence that keep AI use inside what an organisation has chosen to accept.'],
  ['You cannot govern what you cannot see', 'Every control starts from an inventory of the AI uses in the organisation, including features switched on inside tools it already owns.'],
  ['The business owns the risk', 'IT runs the tools. The people who own the process, the customer and the consequence decide what risk is acceptable and answer for it.'],
  ['A control has an owner and evidence', 'A rule nobody checks is advice. Each control names who does it, what record shows it and when it is reviewed.'],
  ['Rules move, so record when you looked', 'Laws, standards and guidance on AI change often. Every obligation carries the date it was checked and a reason to check it again.'],
  ['Fast enough to be used', 'A slow approval route pushes use out of sight. Paths are short for low risk, careful for high risk, and measured.'],
];
export const ASSESSMENT = [
  ['Labs marked against a rubric', 'Each lesson ends in a lab with a model solution and four criteria. You score your own work 0, 1 or 2 on each, then close the gaps.'],
  ['One growing pack with a health check', 'The lab sections join into one governance pack. A health check confirms the pack is complete, that registers have the right fields and that nothing confidential is in it.'],
  ['Recall questions with reasons', 'Five application questions follow each lesson, each with the reason for the right answer. Progress is stored in your browser.'],
];
export const POLICY = [
  'Intellica is independent of IAPP, ISACA, ISO, IEC, NIST, the OECD, the European Union and every regulator named in the academy. We do not claim affiliation, endorsement, credit, accreditation or preparation equivalence.',
  'Mappings show how our lessons relate to published topics. They are our own reading, they are dated, and they do not predict any exam result.',
  'Every lesson teaches in our own words and cites identifiers, titles and dates, not protected text. Case figures are invented and labelled Illustrative.',
  'A rule or date that moves is recorded with the day it was checked. Where a source was seen only in a summary, the lesson says so and the source register marks it.',
  'The academy teaches method. It is not legal advice, and uses that carry legal risk need a qualified adviser in your jurisdiction.',
];
export const KINDS = [
  ['Professional certification', 'A body certifies that an individual met its own exam, experience and renewal rules.', 'We map public topics and never award or claim another body’s credential.'],
  ['Management-system certification', 'A certification body audits an organisation against a standard such as ISO/IEC 42001.', 'Level 4 teaches the structure; certification is a separate audit of your organisation.'],
  ['Training accreditation', 'A body accredits a provider and its course against its own rules.', 'Intellica works independently of every such body.'],
  ['Framework or guidance', 'Material such as COBIT 7, the NIST AI RMF or an OECD principle set.', 'Source material and vocabulary, taught in our own words.'],
];
export const CREDENTIALS = [[1, 'Foundations in AI Governance'], [2, 'Applied AI Governance'], [3, 'AI Governance Practitioner'], [4, 'AI Governance Systems Professional'], [5, 'AI Assurance Professional'], [6, 'Principal AI Governance Leader']];

export const PATHS = [
  { id: 'owner', title: 'Owner or manager', who: 'You run a business or a team and need AI used safely without slowing the work.', note: 'The shortest route to a working programme.', levels: [1], lessons: [[1, 1], [1, 2], [1, 3], [1, 4], [1, 6], [1, 10], [1, 12]] },
  { id: 'compliance', title: 'Compliance, risk and legal', who: 'You must show that AI use meets law, contracts and standards.', note: 'Rules first, then assessment and management system.', levels: [1, 2, 3, 4], lessons: [[1, 2], [1, 7], [2, 1], [2, 2], [2, 4], [2, 13], [3, 1], [3, 2], [4, 5]] },
  { id: 'audit', title: 'Audit and assurance', who: 'You test whether controls work and report to those who rely on them.', note: 'Method, evidence and incidents.', levels: [1, 4, 5], lessons: [[1, 10], [1, 11], [4, 12], [5, 1], [5, 3], [5, 4], [5, 8], [5, 10], [5, 14]] },
  { id: 'data', title: 'Data, IT and security leaders', who: 'You run the platforms and data behind AI use and must govern them.', note: 'Data, suppliers, lifecycle and agents.', levels: [1, 3, 4], lessons: [[1, 8], [1, 9], [3, 6], [3, 9], [3, 12], [4, 6], [4, 7], [4, 8], [4, 10]] },
  { id: 'public', title: 'Public sector and regulators', who: 'You set or apply AI rules for public bodies or a whole sector.', note: 'Obligations, assurance and public accountability.', levels: [1, 2, 5, 6], lessons: [[1, 5], [2, 4], [2, 11], [5, 13], [6, 8], [6, 9]] },
  { id: 'board', title: 'Board and executive', who: 'You oversee AI governance and decide what the organisation accepts.', note: 'Strategy, duties, appetite and reporting.', levels: [1, 6], lessons: [[1, 1], [1, 6], [1, 12], [6, 1], [6, 2], [6, 3], [6, 4]] },
];

export const SECTORS = [
  { id: 'finance', title: 'Financial services and insurance', regulators: 'Prudential and conduct supervisors, central banks and insurance supervisors', lessons: [[6, 5], [2, 11], [3, 10]],
    focus: 'Model risk, credit and pricing decisions, fraud, customer communication and outsourcing to AI suppliers.',
    scenarios: ['A lending model drifts after a data change and approval rates fall for one group', 'A claims assistant writes a denial that nobody can explain', 'A critical supplier changes its model without notice'],
    note: 'In April 2026 the US bank regulators replaced their long-standing model risk guidance and left generative and agentic AI outside its scope, so firms govern those uses with their own governance. The page for this sector teaches how to do that.', tool: 'Model and use inventory with materiality tiers; supplier concentration map' },
  { id: 'energy', title: 'Energy, utilities and critical infrastructure', regulators: 'Energy and utility regulators, network and market operators, infrastructure security agencies', lessons: [[6, 6], [5, 8], [5, 9]],
    focus: 'Forecasting, network operation, asset maintenance, customer service and the safety of systems that cannot fail.',
    scenarios: ['A load forecast fails in a cold snap and reserves are short', 'An asset-health model misses a failure mode in older equipment', 'An operator trusts an automated switching suggestion without a check'],
    note: 'Ofgem opened an AI assurance consultation on 18 November 2026, closing 15 January 2027, built on outcomes and on joined-up evidence. NIST’s 2026 work on a critical-infrastructure profile names energy and water.', tool: 'Assurance case builder joining tests, approvals, monitoring and bias checks' },
  { id: 'health', title: 'Health and life sciences', regulators: 'Medicines and device regulators, health data authorities, accreditation bodies', lessons: [[6, 7], [3, 3], [3, 7]],
    focus: 'Clinical decision support, triage, documentation, imaging and patient communication.',
    scenarios: ['A documentation assistant inserts a finding that was never examined', 'A triage tool under-prioritises a patient group', 'A device vendor updates its model and changes the intended use'],
    note: 'Health AI sits across data protection, device regulation and professional standards. Governance bodies in health publish lifecycle guidance that the level reads at source.', tool: 'Clinical use register with change-control and monitoring fields' },
  { id: 'public', title: 'Public sector', regulators: 'Public administration ministries, data protection authorities, audit offices and ombuds', lessons: [[6, 8], [2, 11], [1, 7]],
    focus: 'Eligibility, benefits, licensing, case handling and citizen contact, where decisions must be explained and challenged.',
    scenarios: ['An eligibility tool rejects applicants with a data error and no route to appeal', 'A chatbot gives a wrong answer about a deadline', 'A procurement of a foundation-model service lacks an exit clause'],
    note: 'Singapore’s model framework for agentic AI (version 1.5, May 2026) and the 2026 Caribbean AI task force report give public bodies two different starting points for accountability.', tool: 'Public algorithm register with notice, explanation and appeal fields' },
];

/* Crosswalk: where each published topic is taught. The first column names the external structure and its area; the second lists lessons as [level, number]. */
export const CROSSWALK = [
  { source: 'IAPP AI Governance Professional outline v2.1 (read 2026-11-30)', rows: [
    ['Domain I: Foundations of AI governance', [[1, 1], [1, 2], [1, 4], [1, 5], [4, 2]]],
    ['Domain II: How laws, standards and frameworks apply', [[1, 7], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [2, 8], [2, 9], [2, 13]]],
    ['Domain III: Governing AI development', [[1, 8], [3, 1], [3, 2], [3, 3], [3, 4], [3, 6], [3, 9], [3, 14], [3, 15]]],
    ['Domain IV: Governing AI deployment and use', [[1, 9], [1, 10], [1, 11], [3, 10], [3, 11], [4, 6], [4, 8], [5, 9], [5, 13]]]] },
  { source: 'ISO/IEC 42001:2023 (structure only; not re-read in this edition)', rows: [
    ['Clause 4: Context of the organisation', [[4, 1]]],
    ['Clause 5: Leadership and policy', [[1, 4], [1, 5], [4, 2]]],
    ['Clause 6: Planning, risk and objectives', [[1, 3], [3, 1], [4, 5]]],
    ['Clause 7: Support, competence and documented information', [[4, 4], [4, 11], [1, 10]]],
    ['Clause 8: Operation', [[4, 6], [4, 7], [4, 8], [3, 14]]],
    ['Clause 9: Performance evaluation', [[4, 9], [4, 12], [4, 13], [5, 3]]],
    ['Clause 10: Improvement', [[4, 14], [1, 12]]]] },
  { source: 'ISACA COBIT 7 (release of 19 November 2026, read 2026-11-30)', rows: [
    ['Governance system design and design factors', [[4, 3], [1, 4]]],
    ['Decision rights and organisational structures', [[1, 5], [4, 4], [6, 2]]],
    ['AI risk scenarios', [[1, 1], [1, 3], [4, 5]]],
    ['Performance management and assessment', [[1, 12], [4, 9], [6, 4]]]] },
  { source: 'ISACA AAIG areas (read 2026-11-30)', rows: [
    ['AI enterprise governance', [[1, 4], [1, 5], [1, 6], [6, 1], [6, 3]]],
    ['Data and AI architecture principles', [[3, 6], [3, 7], [3, 9], [4, 6]]],
    ['Enterprise integration and performance monitoring', [[4, 9], [4, 15], [4, 16], [5, 9]]]] },
  { source: 'NIST AI RMF 1.0 functions (not re-read in this edition)', rows: [
    ['Govern', [[1, 4], [1, 5], [1, 6], [4, 2]]],
    ['Map', [[1, 3], [3, 1], [3, 2]]],
    ['Measure', [[3, 14], [5, 7], [5, 8]]],
    ['Manage', [[1, 11], [5, 10], [5, 11], [5, 13]]]] },
];
