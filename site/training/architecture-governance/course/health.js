// The governance pack's health check, as a pure function (copied into the course by tools/governance-course.mjs).
// It checks structure and effort, never "correctness": a pack needs a human reviewer, and the rubric is there for that.
export const MAIN = Array.from({ length: 12 }, (_, i) => 's' + (i + 1));
const words = (t) => (t.match(/\S+/g) || []).length;
const own = (t) => t.split('\n').filter((l) => !/^\*\*(Lab|Task \d+|Evidence to include:)(\.|\*\*)/.test(l) && !/^## /.test(l)).join('\n');
const DATE = /\d{4}-\d{2}-\d{2}|\b\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}|\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}/;
const lines = (t, tag) => own(t).split('\n').map((l) => l.trim()).filter((l) => new RegExp(`^(?:[-*]\\s*)?(?:\\*\\*)?${tag}-\\d+`, 'i').test(l));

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
  // Thresholds, estimates, costs and dates only work with numbers.
  const numeric = ['s3', 's4', 's6', 's7'].filter((k) => started(k) && !/\d/.test(own(text(k))));
  out.push({ ok: !numeric.length, label: 'Check, health, debt and dependency sections contain numbers', detail: numeric.length ? `No numbers in: ${numeric.map((k) => '§' + k.slice(1)).join(', ')}` : '' });
  // Three structured lists: principles need a test, migration steps need a way back, risks need an owner and a date.
  const probs = [];
  if (!started('s1')) probs.push('§1 has not been started');
  else {
    const p = lines(text('s1'), 'P');
    const bad = p.filter((l) => !/(TEST|REVIEWED_BY):\s*\S+/i.test(l)).map((l) => (l.match(/P-\d+/i) || [''])[0].toUpperCase());
    if (p.length < 5) probs.push(`§1 has ${p.length} principles (need 5)`); else if (bad.length) probs.push(`§1 principles without TEST or REVIEWED_BY: ${bad.join(', ')}`);
  }
  if (!started('s5')) probs.push('§5 has not been started');
  else {
    const s = lines(text('s5'), 'STEP');
    const bad = s.filter((l) => !/ROLLBACK:\s*\S+/i.test(l) || !/MEASURE:\s*\S+/i.test(l)).map((l) => (l.match(/STEP-\d+/i) || [''])[0].toUpperCase());
    if (s.length < 3) probs.push(`§5 has ${s.length} migration steps (need 3)`); else if (bad.length) probs.push(`§5 steps without MEASURE and ROLLBACK: ${bad.join(', ')}`);
  }
  if (!started('s9')) probs.push('§9 has not been started');
  else {
    const r = lines(text('s9'), 'RISK');
    const bad = r.filter((l) => !/OWNER:\s*\S+/i.test(l) || !new RegExp(`REVIEW:\\s*(?:${DATE.source})`, 'i').test(l)).map((l) => (l.match(/RISK-\d+/i) || [''])[0].toUpperCase());
    if (r.length < 5) probs.push(`§9 has ${r.length} risks (need 5)`); else if (bad.length) probs.push(`§9 risks without OWNER and a REVIEW date: ${bad.join(', ')}`);
  }
  out.push({ ok: !probs.length, label: 'Every principle has a test or reviewer, every migration step a measure and a rollback, and every risk an owner and a review date', detail: probs.join('; ') });
  const risky = /([\w.+-]+@[\w-]+\.[\w.]+)|(\b(password|passwd|secret|api[_ -]?key|token)\s*[:=]\s*\S+)|([A-Za-z0-9+/_-]{32,})/i.test(t.replace(/`[^`]*`/g, ''));
  out.push({ ok: !risky, label: 'Nothing that looks confidential', detail: risky ? 'Found something that looks like an email address, a key or a password. Remove real secrets before you share this pack.' : '' });
  return out;
}
