// Investigation lab: "Phish to payroll". The company, people and addresses are invented (Illustrative). Domains use the reserved .example name.
// Authoring note: scenario text may be drafted with a language model, then it is frozen here and checked by tools/range/test-investigation.mjs.
export const LAB = {
  id: 'phish-to-payroll', title: 'Phish to payroll', engine: 'inv-0.1.0', date: '2026-03-02',
  brief: 'Harbour and Vine Ltd (invented) reports that finance data may have left the company on the morning of 2 March. You have that morning\'s mail, sign-in, proxy, mailbox and file server records. Find what happened and cite the records that prove each finding.',
  pools: {
    users: ['asha.ramkissoon', 'dev.mohammed', 'keisha.joseph', 'marcus.baptiste', 'nadia.khan', 'ryan.charles', 'tiana.lewis', 'omar.ali'],
    domains: ['invoice-portal-hv.example', 'supplier-docs-hv.example', 'pay-review-hv.example', 'billing-update-hv.example'],
    files: ['payroll_2026_Q1.xlsx', 'payroll_2026_Q2.xlsx', 'staff_bank_details.csv'],
    exfil: ['files-share-temp.example', 'drop-archive-hv.example', 'quick-transfer-hv.example'],
    sites: ['news.example', 'docs.example', 'mail.example', 'maps.example', 'wiki.example'],
    docs: ['rota.xlsx', 'minutes.docx', 'price-list.pdf', 'orders.csv'],
    subjects: ['Weekly rota', 'Lunch order', 'Maintenance window', 'Supplier visit'],
  },
  vars: { user: { pool: 'users' }, phishDomain: { pool: 'domains' }, file: { pool: 'files' }, exfil: { pool: 'exfil' }, ip: { ip: 'attacker' } },
  story: [
    { id: 's1', t: [482, 490], src: 'mail', text: 'Message "Invoice overdue" from billing@{phishDomain} delivered to {user}@harbourvine.example' },
    { id: 's2', t: [494, 510], src: 'proxy', text: '{user} requested https://{phishDomain}/login (HTTP 200)' },
    { id: 's3', t: [540, 555], src: 'idp', text: 'Sign-in for {user} succeeded from {ip} (new country, no MFA prompt)' },
    { id: 's4', t: [556, 560], src: 'mailbox', text: 'Inbox rule created on {user}: forward all mail containing "payroll" to an external address' },
    { id: 's5', t: [570, 590], src: 'fileserver', text: '{user} downloaded {file} (2.1 MB) from \\\\fs01\\finance' },
    { id: 's6', t: [592, 605], src: 'proxy', text: '{user} POST 2.1 MB to https://{exfil}/upload (HTTP 200)' },
  ],
  noise: {
    count: 140, spanMinutes: 720,
    templates: [
      { src: 'idp', text: 'Sign-in for {pool:users} succeeded from {ip:office} (MFA ok)' },
      { src: 'idp', text: 'Sign-in for {pool:users} failed from {ip:office} (wrong password)' },
      { src: 'proxy', text: '{pool:users} requested https://{pool:sites}/ (HTTP 200)' },
      { src: 'proxy', text: '{user} requested https://{pool:sites}/ (HTTP 200)' },
      { src: 'fileserver', text: '{pool:users} opened {pool:docs} from \\\\fs01\\shared' },
      { src: 'mail', text: 'Message "{pool:subjects}" delivered to {pool:users}@harbourvine.example' },
    ],
  },
  objectives: [
    { id: 'o1', ask: 'Which account was compromised?', answerVar: 'user', supportedBy: ['s3', 's4', 's5', 's6'] },
    { id: 'o2', ask: 'Which address did the attacker sign in from?', answerVar: 'ip', supportedBy: ['s3'] },
    { id: 'o3', ask: 'Which domain did the phishing link point to?', answerVar: 'phishDomain', supportedBy: ['s1', 's2'] },
    { id: 'o4', ask: 'Which file was downloaded?', answerVar: 'file', supportedBy: ['s5'] },
    { id: 'o5', ask: 'Where was the data sent?', answerVar: 'exfil', supportedBy: ['s6'] },
  ],
};
