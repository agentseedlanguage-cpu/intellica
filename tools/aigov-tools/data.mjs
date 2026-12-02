// Pure helpers for the AI Governance Foundations practice tools. Browser and tests both import this file (it is copied to the course as data.js).
// They check STRUCTURE only: whether an inventory line has an owner, a purpose, the data and a tier, and whether a control has an owner, evidence and a review date.
// They cannot tell whether a tier or a control is wise.
const words = (t) => (String(t || '').match(/\S+/g) || []).length;
const DATE = /\d{4}-\d{2}-\d{2}/;
export const TIERS = ['high', 'medium', 'low'];
const field = (body, name) => (body.match(new RegExp(`\\b${name}:\\s*([^.;]*(?:\\.\\d[^.;]*)*)`, 'i')) || [, ''])[1].trim();
const linesOf = (text, tag) => String(text || '').split('\n').map((l) => l.trim()).filter((l) => new RegExp(`^(?:[-*]\\s*)?(?:\\*\\*)?${tag}-\\d+`, 'i').test(l));
const summarise = (rows) => { const finished = rows.filter((r) => r.finished).length; return { rows, finished, total: rows.length, ok: rows.length > 0 && finished === rows.length }; };

/* One inventory line:  AI-1: name. OWNER: a role. PURPOSE: what it is for. DATA: personal, confidential or public. TIER: High, Medium or Low. */
export function lintInventory(text) {
  return summarise(linesOf(text, 'AI').map((l) => {
    const id = (l.match(/AI-\d+/i) || [''])[0].toUpperCase();
    const problems = [];
    const tier = (l.match(/\bTIER:\s*([a-z]+)/i) || [, ''])[1].toLowerCase();
    if (words(field(l, 'OWNER')) < 1) problems.push('No OWNER. Name one person or role who can answer questions about this use.');
    if (words(field(l, 'PURPOSE')) < 2) problems.push('No PURPOSE. Say what the AI is used for.');
    if (words(field(l, 'DATA')) < 1) problems.push('No DATA. Say whether personal, confidential or public data goes in.');
    if (!TIERS.includes(tier)) problems.push('TIER must be High, Medium or Low.');
    return { id, tier, problems, finished: problems.length === 0 };
  }));
}
export const INV_CASES = [
  { text: 'AI-1: The writing assistant that some of the team use.', finished: false, why: 'No owner, no purpose, no data and no tier. Nobody could act on this line.' },
  { text: 'AI-2: Spreadsheet summaries. OWNER: finance lead. PURPOSE: summarise supplier invoices. DATA: confidential. TIER: Medium.', finished: true, why: 'It has an owner, a purpose, the data class and a tier.' },
  { text: 'AI-3: Applicant screening. OWNER: recruiting lead. PURPOSE: rank job applicants. DATA: personal.', finished: false, why: 'No tier. A use that ranks people needs a tier so that the right approval path applies.' },
  { text: 'AI-4: Order chatbot. OWNER: IT. PURPOSE: take customer orders. DATA: personal. TIER: Very high.', finished: false, why: '“Very high” is not one of the three tiers. Use High, Medium or Low so that each tier triggers a defined path.' }
];
export const INV_EXAMPLE = INV_CASES[1].text;

/* One control:  CTRL-1: what is done. OWNER: a role. EVIDENCE: the record. REVIEW: 2027-03-01. */
export function lintControls(text) {
  return summarise(linesOf(text, 'CTRL').map((l) => {
    const id = (l.match(/CTRL-\d+/i) || [''])[0].toUpperCase();
    const problems = [];
    const head = l.replace(/^(?:[-*]\s*)?(?:\*\*)?CTRL-\d+\s*:?\s*/i, '').split(/\b(?:OWNER|EVIDENCE|REVIEW):/i)[0];
    if (words(head) < 4) problems.push('No clear control. Say in a sentence what is done.');
    if (words(field(l, 'OWNER')) < 1) problems.push('No OWNER. Name one person or role.');
    if (words(field(l, 'EVIDENCE')) < 2) problems.push('No EVIDENCE. Name the record that shows the control was done.');
    if (!new RegExp(`\\bREVIEW:\\s*${DATE.source}`, 'i').test(l)) problems.push('No REVIEW date in the form YYYY-MM-DD.');
    return { id, problems, finished: problems.length === 0 };
  }));
}
export const CTRL_CASES = [
  { text: 'CTRL-1: Staff will be careful with customer data.', finished: false, why: 'An intention, with no owner, no evidence and no review date.' },
  { text: 'CTRL-2: A person reviews every refund above 50 dollars before it is sent. OWNER: call centre manager. EVIDENCE: review log with decision and time. REVIEW: 2027-03-01.', finished: true, why: 'It says what is done, who owns it, what record shows it and when it is reviewed.' },
  { text: 'CTRL-3: Monthly sample of chatbot replies is read and scored. OWNER: call centre manager. EVIDENCE: scored sample sheet.', finished: false, why: 'No review date. Without one the control is never checked for whether it still works.' },
  { text: 'CTRL-4: Every High use has a signed approval before launch. OWNER: operations director. EVIDENCE: approval record. REVIEW: next quarter.', finished: false, why: '“Next quarter” is not a date. Use YYYY-MM-DD.' }
];
export const CTRL_EXAMPLE = CTRL_CASES[1].text;
export const lintAll = { AI: lintInventory, CTRL: lintControls };
