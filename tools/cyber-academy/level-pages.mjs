// Cyber Security Academy: level pages, certification page and exam-mapping text, written from the real level courses (cp103).
// Everything about a course (lessons, modules, free lessons, lab steps, checks) is read from the catalogue, so a level page cannot
// disagree with its course. No status language lives here: status belongs in docs/, never on a public page.

const COURSE_ID = { 1: 'cyber-foundations', 2: 'cyber-application', 3: 'cyber-architect', 4: 'cyber-operations', 5: 'cyber-assurance', 6: 'cyber-governance' };

const entryFor = (cat, n) => cat.series.courses.find((c) => c.id === COURSE_ID[n]);

/** The twelve lessons that the exam-mapping tables once listed as "to be written" are now lessons in the level courses. */
export const WHERE = {
  P1: [2, 'Model pipelines: data, training, registry and signing'],
  P2: [2, 'Fine-tuning, adapters and alignment: poisoning, backdoors and limits'],
  P3: [3, 'Inference, serving and AI infrastructure hardening'],
  P4: [2, 'Privacy, sensitive data and logging in agent systems'],
  P5: [3, 'Agent action safety: approvals, previews and emergency stop'],
  P6: [3, 'Multi-agent failure and cascade testing'],
  P7: [3, 'Agent-to-agent protocols: discovery, authentication and replay'],
  P8: [4, 'Detection engineering for agent behaviour'],
  P9: [1, 'Hosts, networks, cloud and cryptography essentials'],
  P10: [6, 'Sector safety and operational technology boundaries'],
  P11: [1, 'Logs, evidence and the security dossier'],
  P12: [2, 'External exam orientation: published objectives and exam mechanics'],
  P13: [3, 'Mapping agent controls to NIST: CSF, the Cyber AI Profile and overlays'],
};

/** Policy text. The first five lines are the academy's standing rules; the sixth states what the certificates are. */
export const POLICY_NOW = (base) => [
  'Intellica owns its curriculum, teaching, practice items, labs, certificate names, rules and decisions. Public frameworks and exam blueprints are references and mappings only.',
  'Intellica is independent of GIAC, ISC2, ISACA, CompTIA, CSA, IAPP, OWASP, MITRE and NIST. Nothing here suggests an affiliation, approval or partnership.',
  'We use no protected exam questions, leaked questions, confidential task briefs, logos or marketing claims from any other organisation.',
  'A mapping shows which of our lessons relate to a published objective. It does not mean a level replaces, counts towards or predicts the result of any external exam, and it does not satisfy any experience requirement.',
  'External exam orientation and Intellica’s own work stay separate. The first familiarises you with public objectives and exam mechanics. The second is the dossier, the lab evidence and the checked answers that each course produces.',
  'Every certificate says what it attests: your browser reported the course finished by its published rule. The work file you built is what you show when someone needs to judge your skill.',
];

export function levelBody(c, v, i) {
  const { sect, esc, table, hero, btn, cat, LEVELS, BASE, levelWorkSection, pill } = c;
  const e = entryFor(cat, v.n);
  const prev = LEVELS[i - 1], next = LEVELS[i + 1];
  const free = new Set(e.course.free || []);
  let k = 0;
  const modules = e.modules.map((m) => [m.title, { html: `<ul class="ac-lessons">${m.lessons.map((l) => { k += 1; const t = typeof l === 'string' ? l : (l.title || l.name); return `<li><span class="ac-ln">${k}</span><a href="${e.path}">${esc(t)}</a>${free.has(k) ? pill('free', 'Free') : ''}</li>`; }).join('')}</ul>` }]);
  const total = k;
  const outcomes = Array.isArray(e.outcomes) ? e.outcomes : [];
  const steps = (e.lab.steps || []).length;
  const checks = (e.lab.checks || []).length;
  const head = hero(`Level ${v.n}: ${v.title}`, v.tagline,
    btn(e.path, `Open the Level ${v.n} course`, true) + btn(`${BASE}paths/`, 'See pathways'), `Level ${v.n} · ${v.short}`);
  const facts = `<dl class="ac-facts"><div><dt>Who it is for</dt><dd>${esc(v.audience)}</dd></div><div><dt>Before you start</dt><dd>${esc(e.needs || v.prereq)}</dd></div><div><dt>Course</dt><dd>${total} lessons in ${e.modules.length} modules${free.size ? `; ${free.size} free lesson${free.size === 1 ? '' : 's'}` : ''}</dd></div><div><dt>Capstone evidence</dt><dd>${esc(v.capstone)}</dd></div><div><dt>How it is assessed</dt><dd>${esc(v.assessment)}</dd></div></dl>`;
  const standing = v.n === 3 ? '<div class="ac-note"><p>Completing Levels 1 to 3 gives Practitioner standing on your pathway record.</p></div>' : v.n === 6 ? '<div class="ac-note"><p>Completing all six levels gives Master standing on your pathway record.</p></div>' : '';
  return head + facts + standing
    + levelWorkSection(v.n, { sect, esc })
    + (outcomes.length ? sect('outcomes', 'What you can do afterwards', 'Each outcome is practised in a lab and checked against a rubric.', `<div class="ac-grid">${outcomes.map((o) => `<div class="ac-card"><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p></div>`).join('')}</div>`) : '')
    + sect('course', 'The course, lesson by lesson', `${total} lessons in ${e.modules.length} modules. Every lesson has a worked case, a field guide, check questions and a guided lab step.`, table(['Module', 'Lessons'], modules))
    + sect('practice', 'Practice and evidence', null, `<p>${esc(e.lab.title)}. ${steps} guided lab steps build one working file, and ${checks} health checks confirm that the file is complete. Each step has a model solution and a four-criterion rubric, so you can mark your own work and close the gaps. All cases are invented and labelled Illustrative.</p><div class="actions">${btn(e.path, `Open the Level ${v.n} course`, true)}</div>`)
    + sect('mapping', 'External mapping', 'Related published certifications and frameworks, as benchmarks and optional pathways only.', table(['Certification or framework', 'How we use it'], v.mapping) + `<div class="ac-note"><p>${esc(v.caveat)}</p></div>`)
    + `<div class="ac-pager">${prev ? `<a href="${BASE}${prev.id}/">← Level ${prev.n}: ${esc(prev.short)}</a>` : '<span></span>'}${next ? `<a href="${BASE}${next.id}/">Level ${next.n}: ${esc(next.short)} →</a>` : '<span></span>'}</div>`;
}

export function credentialsSection(c) {
  const { sect, esc, table, LEVELS, BASE, cat } = c;
  const rows = LEVELS.map((v) => {
    const e = entryFor(cat, v.n);
    const record = v.n === 3 ? 'Practitioner standing after Levels 1 to 3' : v.n === 6 ? 'Master standing after all six levels' : 'Level certificate';
    return [`Level ${v.n}`, { html: `<a href="${e.path}">${esc(v.title)}</a>` }, v.capstone, record];
  });
  return sect('credentials', 'The six courses and what each one records', 'Each course ends in a certificate for that level. Your pathway record adds them up.', table(['Level', 'Course', 'Capstone evidence', 'Record'], rows));
}

export const COMPLETION_NOW = '<p>Each level course issues a completion certificate when its published rule is met. The certificate is a record based on your own reported progress and it says so. Your pathway page lists the certificates you hold and the standing they give: Practitioner after three levels and Master after all six. See the <a href="/training/my-pathway/">pathway page</a> for the rules, and each course page for exactly what its certificate attests.</p>';

/** Where each lesson now lives, for the exam-mapping tables. */
export function whereTaught(c, planned, lessons) {
  const { esc, cat } = c;
  const out = [];
  for (const id of planned) {
    const w = WHERE[id];
    if (w) out.push(`<a href="${entryFor(cat, w[0]).path}">Level ${w[0]}: ${esc(w[1])}</a>`);
  }
  if (!out.length && lessons.length) out.push('Lessons of the 28-lesson course, reused across the six levels');
  return out.join('<br>');
}
