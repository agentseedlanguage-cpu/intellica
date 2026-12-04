// The catalogue entry for Level 1, "AI Governance Foundations" (series.courses in site/training/catalog.json). Lab step titles come from the lesson files so the page cannot disagree with the course.
// Copy for the page follows docs/platform/POSITIONING.md: what you can do afterwards, no progress language, no negative self-description.
import fs from 'node:fs';
import path from 'node:path';
import { LEVELS } from './levels.mjs';
const DIR = path.resolve('training-private/ai-governance-foundations');
const lessons = [];
for (const f of fs.readdirSync(DIR).filter((x) => /^part\d+\.mjs$/.test(x)).sort()) lessons.push(...(await import(path.join(DIR, f))).default);
const L1 = LEVELS[0];
export default {
  id: 'ai-governance-foundations', title: 'AI Governance Foundations', short: 'AI Governance Foundations',
  lead: 'A 12-lesson course that takes you from not knowing where AI is used in your organisation to a working governance pack: inventory, risk tiers, charter, decision rights, rules, controls, monitoring and a leader report. Every lesson ends in a lab and a tool you keep. This is the online course for Level 1 of Intellica’s AI Governance Academy.',
  why: 'AI reaches an organisation through purchases, switched-on features, staff accounts and your own builds, so most of it was never approved by anyone. Governance is how you find it, decide what you accept, name who answers for it and show the evidence. This course teaches that method on your own organisation, whatever its industry.',
  needs: 'No technical background. You need to know how your own organisation works. Written for owners, managers and risk, compliance, legal, HR, finance and operations leaders.',
  outcomes: [
    { title: 'See every AI use', text: 'Build an inventory of the AI in your organisation, including features inside tools you already own, with an owner, a purpose, the data and a risk tier for each use.' },
    { title: 'Decide who decides', text: 'Write a charter, a short policy set, decision rights, a committee remit, risk limits in numbers and approval paths that people will use.' },
    { title: 'Know your obligations and your suppliers', text: 'List the laws, contracts and standards that reach your uses with an owner and evidence for each, set data rules and check an AI supplier before you buy.' },
    { title: 'Show it is under control', text: 'Write controls with owners and evidence, design a human check that works, monitor with thresholds, run an incident and report to leaders.' },
  ],
  modules: L1.modules.map((m) => ({ title: m.title, note: m.note, lessons: m.lessons })),
  lab: {
    title: 'Build the governance pack for your whole organisation',
    text: 'Across the course you write one governance pack for your organisation: one lab section per lesson, 12 in all. The labs are practical work with a model solution and a rubric for each. You work with your own organisation’s real AI uses, owners, numbers and dates, and nothing is uploaded.',
    steps: lessons.map((l) => `Lesson ${l.n}: ${l.lab.title}`),
    checks: ['All 12 section headings are present', 'Every section has been started', 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', 'Risk appetite, monitoring and reporting sections contain numbers', 'Inventory lines, obligations and controls have their required fields', 'Nothing in the pack looks confidential'],
    intro: 'One pack, built in steps after each lesson. Each step is a work order (ticket, scope, action, acceptance, stop and reset, debrief) with instructions, a model solution and a rubric to mark your own work, and saves on your device. The health check confirms the pack is complete, that the inventory, obligations and controls have the right fields and that no secrets are in it. It does not judge whether your decisions are right; that needs a human reviewer.',
  },
  path: '/training/ai-governance-foundations/', track: 'aigov',
  course: {
    enabled: true, headline: 'Know where AI is used in your organisation, and prove it is under control.',
    free: [1, 2], evidence: ['Retrieval practice and spacing are among the best-studied learning techniques, so each lesson ends by asking what you remember before it shows you.'],
    preview: { lesson: 2, slide: 3 },
    price: { label: 'US$199', ttd: 1399, note: 'One payment. Visitors in Trinidad and Tobago pay TT$1,399 by bank deposit.' },
    priceNote: 'Lifetime access to this edition and every update to it. Includes all lessons, all labs, the practice tools and the model solutions.',
    honesty: 'This is independent self-study: every lesson includes a field guide, worked case, recall questions and a guided lab, with a model solution and rubric for self-review. The completion certificate records progress reported by your browser, and your lab work is marked by you against the published rubric. The course teaches method and is not legal advice.',
    method: [
      { title: 'Short lessons you control', text: 'Short slide lessons, each with a transcript. Move at your own pace and go back whenever you like.' },
      { title: 'One growing governance pack', text: 'After every lesson a lab asks you to write real governance work for your own organisation: inventory, tiers, charter, decision rights, obligations, controls, monitoring and report. The 12 sections join into one pack you download at the end.' },
      { title: 'Dated sources', text: 'Each lesson lists its sources with the day each was read or seen, and says when a rule or date is still to be rechecked at the primary text.' },
      { title: 'Range labs and practice tools you can run', text: 'An AI sweep range lab (find the AI hidden in an invented company’s ordinary records, scored with a receipt), an AI inventory checker and a control checker run in your browser. They check structure and evidence: owners, routes, tiers and dates.' },
      { title: 'Mark your own work', text: 'Each lab has a model solution and a four-criterion rubric. Score yourself 0, 1 or 2 on each, then close the gaps. The health check confirms the pack is complete.' },
      { title: 'Pause and recall', text: 'Five application questions at the end of each lesson, with the reason for each answer. Your progress is stored in this browser only.' },
    ],
    faq: [
      { q: 'Who is this for?', a: 'Owners, managers and risk, compliance, legal, HR, finance and operations leaders who must answer for how their organisation uses AI. No technical background is needed.' },
      { q: 'How do I get access?', a: 'Pay by bank deposit from the buy button on this page, then upload a photo of the receipt. If the automatic check reads it cleanly, your course opens at once. If it cannot read the receipt, your course still opens at once as provisional access and the owner is told to check it against the bank statement; if the payment cannot be confirmed, access is closed again. Your access code is a decryption key and cannot be recalled once issued, so keep it private.' },
      { q: 'Can I share my code?', a: 'Please do not. The code is personal and your name appears on every lesson.' },
      { q: 'Will it be updated?', a: 'Yes. AI rules and standards move quickly, so each lesson shows the date its sources were read and the course keeps a changelog. Updates are free to buyers. Because the content is encrypted per course, updates are delivered on the page you already use; keep your access code.' },
      { q: 'What about refunds?', a: 'Free lessons come first, so you can try before you pay. You can ask for a refund within 7 days of payment by WhatsApp, saying why, and we repay the account you paid from within 10 business days. After a refund your access code is withdrawn and you agree to stop using the course. No refund once you have claimed a certificate. If the course does not work as described and we cannot fix it, you get a full refund even after 7 days.' },
    ],
  },
  academyPosition: 'This is the complete 12-lesson Level 1 course in the AI Governance Academy. Levels 2 to 6 take the same governance pack into law and standards, assessment, a management system, assurance and board practice.',
};
