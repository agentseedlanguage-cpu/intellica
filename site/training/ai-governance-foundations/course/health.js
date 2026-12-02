// The AI Governance Foundations pack's health check, as a pure function (copied into the course by tools/aigov-course.mjs).
// It checks structure and effort, never "correctness": a governance pack needs a human reviewer, and the rubric is there for that.
export const MAIN = Array.from({ length: 12 }, (_, i) => 's' + (i + 1));
const words = (t) => (t.match(/\S+/g) || []).length;
const own = (t) => t.split('\n').filter((l) => !/^\*\*(Lab|Task \d+|Evidence to include:)(\.|\*\*)/.test(l) && !/^## /.test(l)).join('\n');
const DATE = /\d{4}-\d{2}-\d{2}|\b\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}|\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}/;
const lines = (t, tag) => own(t).split('\n').map((l) => l.trim()).filter((l) => new RegExp(`^(?:[-*]\\s*)?(?:\\*\\*)?${tag}-\\d+`, 'i').test(l));
const has = (l, name, min = 1) => new RegExp(`\\b${name}:\\s*(?:\\S+\\s+){${min - 1}}\\S+`, 'i').test(l);

export function healthChecks({ text, started, arc42 }) {
  const out = [];
  const t = arc42();
  const miss = MAIN.filter((k) => !new RegExp(`^## ${k.slice(1)}\\. `, 'm').test(text(k)));
  out.push({ ok: !miss.length, label: 'All 12 section headings are present', detail: miss.length ? `Missing: ${miss.map((k) => '§' + k.slice(1)).join(', ')}` : '' });
  const todo = MAIN.filter((k) => !started(k));
  out.push({ ok: !todo.length, label: 'Every section has been started', detail: todo.length ? `Still the template: ${todo.map((k) => '§' + k.slice(1)).join(', ')}` : '' });
  const open = [];
  for (const k of MAIN.filter(started)) {
    const parts = text(k).split(/^\*\*Task (\d+)\.\*\*/m);
    for (let i = 1; i < parts.length; i += 2) {
      const body = parts[i + 1].split('\n').slice(1).join('\n').split(/\*\*Evidence to include:\*\*/)[0].replace(/_Your answer\._/g, '');
      if (words(body) < 12) open.push(`§${k.slice(1)} task ${parts[i]}`);
    }
  }
  const left = MAIN.filter((k) => started(k) && /_Your answer\._/.test(text(k)));
  out.push({ ok: !open.length && !left.length, label: 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', detail: open.length ? `Needs an answer: ${open.slice(0, 8).join(', ')}` : left.length ? `Placeholder left in: ${left.map((k) => '§' + k.slice(1)).join(', ')}` : '' });
  // Appetite, monitoring and reporting only work with numbers.
  const numeric = ['s6', 's11', 's12'].filter((k) => started(k) && !/\d/.test(own(text(k))));
  out.push({ ok: !numeric.length, label: 'Risk appetite, monitoring and reporting sections contain numbers', detail: numeric.length ? `No numbers in: ${numeric.map((k) => '§' + k.slice(1)).join(', ')}` : '' });
  // Three structured lists: inventory lines (owner, purpose, data, tier), obligations (source, owner, evidence), controls (owner, evidence, dated review).
  const probs = [];
  const check = (key, tag, min, label, test) => {
    if (!started(key)) { probs.push(`§${key.slice(1)} has not been started`); return; }
    const r = lines(text(key), tag);
    const bad = r.filter((l) => !test(l)).map((l) => (l.match(new RegExp(`${tag}-\\d+`, 'i')) || [''])[0].toUpperCase());
    if (r.length < min) probs.push(`§${key.slice(1)} has ${r.length} ${label} (need ${min})`); else if (bad.length) probs.push(`§${key.slice(1)} ${label} that are incomplete: ${bad.join(', ')}`);
  };
  check('s2', 'AI', 6, 'inventory lines', (l) => has(l, 'OWNER') && has(l, 'PURPOSE', 2) && has(l, 'DATA') && /\bTIER:\s*(high|medium|low)\b/i.test(l));
  check('s7', 'OBL', 4, 'obligations', (l) => has(l, 'SOURCE') && has(l, 'OWNER') && has(l, 'EVIDENCE', 2));
  check('s10', 'CTRL', 5, 'controls', (l) => has(l, 'OWNER') && has(l, 'EVIDENCE', 2) && new RegExp(`REVIEW:\\s*(?:${DATE.source})`, 'i').test(l));
  out.push({ ok: !probs.length, label: 'Every inventory line has an owner, purpose, data and tier; every obligation a source, owner and evidence; every control an owner, evidence and a dated review', detail: probs.join('; ') });
  const risky = /([\w.+-]+@[\w-]+\.[\w.]+)|(\b(password|passwd|secret|api[_ -]?key|token)\s*[:=]\s*\S+)|([A-Za-z0-9+/_-]{32,})/i.test(t.replace(/`[^`]*`/g, ''));
  out.push({ ok: !risky, label: 'Nothing that looks confidential', detail: risky ? 'Found something that looks like an email address, a key or a password. Remove real secrets before you share this pack.' : '' });
  return out;
}
