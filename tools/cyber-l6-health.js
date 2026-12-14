// The Level 6 governance file's health check, as a pure function (copied into the course by tools/cyber-level-course.mjs).
// It checks structure and effort, never "correctness": a governance file needs a human reviewer, and the rubric is there for that.
export const MAIN = Array.from({ length: 22 }, (_, i) => 's' + (i + 1));
const words = (t) => (t.match(/\S+/g) || []).length;
const own = (t) => t.split('\n').filter((l) => !/^\*\*(Lab|Task \d+|Evidence to include:)(\.|\*\*)/.test(l) && !/^## /.test(l)).join('\n');
const HEX64 = /\b[0-9a-f]{64}\b/gi;

export function healthChecks({ text, started, arc42 }) {
  const out = [];
  const t = arc42();
  const miss = MAIN.filter((k) => !new RegExp(`^## ${k.slice(1)}\\. `, 'm').test(text(k)));
  out.push({ ok: !miss.length, label: 'All 22 section headings are present', detail: miss.length ? `Missing: ${miss.map((k) => '§' + k.slice(1)).join(', ')}` : '' });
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
  out.push({ ok: !open.length && !left.length, label: 'Every task in a started section has a real answer (12 words or more) and no placeholder is left', detail: open.length ? `Needs an answer: ${open.slice(0, 8).join(', ')}${open.length > 8 ? '…' : ''}` : left.length ? `Placeholders in: ${left.map((k) => '§' + k.slice(1)).join(', ')}` : '' });
  // Testing sections only work with numbers: run counts, rates, windows and dates.
  const numeric = ['s12', 's16', 's20', 's21'].filter((k) => started(k) && !/\d/.test(own(text(k))));
  out.push({ ok: !numeric.length, label: 'The quantitative-risk, board-reporting, stress-test and capstone-preparation sections contain numbers', detail: numeric.length ? `No numbers in: ${numeric.map((k) => '§' + k.slice(1)).join(', ')}` : '' });
  // The inventory: at least six numbered systems in section 5, each a table row that starts | 1 |, | 2 | and so on.
  const rows = own(text('s5')).split('\n').filter((l) => /^\s*\|\s*\d+\s*\|/.test(l));
  out.push({ ok: started('s5') && rows.length >= 6, label: 'Section 5 has an inventory with at least six numbered systems', detail: !started('s5') ? 'Section 5 has not been started' : rows.length < 6 ? `Found ${rows.length} numbered system rows; write at least 6, each starting | 1 |, | 2 | and so on` : '' });
  // A SHA-256 hash is not a secret; strip those before looking for anything that is.
  const risky = /([\w.+-]+@[\w-]+\.[\w.]+)|(\b(password|passwd|secret|api[_ -]?key|token)\s*[:=]\s*\S+)|([A-Za-z0-9+/_-]{32,})/i.test(t.replace(/`[^`]*`/g, '').replace(HEX64, ''));
  out.push({ ok: !risky, label: 'Nothing that looks confidential', detail: risky ? 'Found something that looks like an email address, a key or a password. Remove real secrets before you share this governance file.' : '' });
  return out;
}
