// Long-form sections for the Software Engineering Academy overview page (cp104). Own file. Read by tools/arch-academy/scenarios.mjs (overviewSections).
// Public copy: no competitor names, no counts of learners, no rankings or outcome claims, no status words. Every case is invented (ClinicBook).
import fs from 'node:fs';
const B = '/training/architecture-academy/';
const COURSE = '/training/software-architecture-foundations/';
const readJson = (p) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } };

const FLOW = [
  ['Slides', 'Eight short slides per lesson. Each has an objective, a principle, evidence with its source, something to do and a question to answer.'],
  ['Field guide', 'Two or three paragraphs you can read in five minutes and come back to when you are doing the real work.'],
  ['A case', 'A short invented case about ClinicBook, a small clinic booking system, so you see the idea used on something concrete.'],
  ['A lab step', 'You write a piece of your own system or the case system, with a brief, a template, a model answer and four rubric criteria to mark yourself.'],
  ['Five questions', 'Questions with reasons for every option, so a wrong answer teaches something. Questions come back later for review.'],
  ['A do-it-now task', 'A short task that checks your answer the moment you press a button, then changes a condition so memory alone will not pass.'],
];
const METHOD3 = [
  ['Specify', 'Say what you want and how you will know. A good brief has a goal, the areas that may change, the areas that must not, examples that define correct, and a point at which to stop and ask.'],
  ['Delegate', 'Give a bounded piece of work to a person, a tool or an agent, with the least access that lets it do the job: a scratch copy, no production secrets, no protected files.'],
  ['Verify', 'Check the result with evidence that did not come from the one who produced it: your own examples, a deliberate fault to see whether the checks notice, and a read of what actually changed.'],
];
const STEPS = [
  ['The brief arrives vague', 'A clinic owner asks for "an easy way to reschedule". You watch two receptionists, ask what happens at the edges, and find the real rules.', 'Lesson 16'],
  ['It becomes testable', 'Three requirements with identifiers, an owner, a priority and examples in the form given, when, then. One is a quality requirement with a number.', 'Lesson 16'],
  ['Choose the rigour', 'Rescheduling touches deposits, so it gets a signed-off design, two reviewers and a rollback plan. A wording change would get less.', 'Lesson 15'],
  ['Check the boundary', 'A short threat check on the booking link: can someone guess another patient’s link, and what does the system do if the permission service is down?', 'Lesson 18'],
  ['Write the brief for an agent', 'Goal, the module it may change, the module it must not, three examples and an instruction to stop if anything else must change.', 'Lesson 21'],
  ['Let the agent work in a copy', 'The agent works in a scratch copy and changes only the declared paths. A person applies the result.', 'Lessons 19 and 21'],
  ['Verify with your own evidence', 'You run the examples, add one the agent never saw, break the limit on purpose to confirm a test fails, and read the diff.', 'Lesson 17'],
  ['Record the change', 'A short change record: what, why, how it was checked, the risk and how to undo it. The architecture file is updated with the decision.', 'Lesson 19'],
  ['Release behind a switch', 'The limit goes live for one clinic first through the pipeline, with someone named to watch the indicators for a day, and a one-minute way back.', 'Lessons 19, 23 and 25'],
  ['Review before merge', 'A second person reads the change with its brief and evidence, using labelled comments, and approves only what they could defend.', 'Lesson 22'],
  ['Keep the ledger honest', 'A shortcut taken to meet the date goes into the debt ledger with its cost and the trigger for fixing it.', 'Lesson 20'],
];
const AREAS = [
  ['Requirements', 'Level 1 teaches eliciting, writing testable requirements and tracing them. Level 3 turns quality goals into numbers.'],
  ['Design and architecture', 'Levels 1 and 2 teach structure, views and decisions, and how to document them so others can act.'],
  ['Quality and testing', 'Level 1 covers test levels, oracles and verification plans. Level 3 covers quality scenarios, trade-offs and evaluation.'],
  ['Security', 'Level 1 covers threat modelling, least privilege, secrets and dependencies. Later levels apply them to agent systems.'],
  ['Process and delivery', 'Level 1 compares lifecycle models and definitions of done. Level 5 covers delivery, migrations and keeping change safe at scale.'],
  ['Configuration and change', 'Level 1 covers version control, configuration, releases, rollback and change records.'],
  ['Maintenance and evolution', 'Level 1 covers maintenance kinds and technical debt. Level 5 covers governance, guardrails and dependencies you can leave.'],
  ['Working with agents', 'Level 1 teaches the specify, delegate, verify method. Level 4 designs systems where agents do real work under human approval.'],
  ['Leadership and practice', 'Level 6 covers strategy, money, people and regulation, ending in a strategy you defend.'],
];
const WHO = [
  ['You write software and use AI tools every day', 'Start at Level 1 and go straight to lessons 15 to 28. They give names and checks to habits you may already have.'],
  ['You are moving from coding into design', 'Start at Level 1, then Level 2 to learn to write your design down so others can act on it.'],
  ['You lead a team that uses agents', 'Take Level 1 lessons 15, 16, 17, 21 and 28, then Levels 4 and 5 for oversight, delivery and governance.'],
  ['You are preparing for the iSAQB Foundation exam', 'Use Level 1 lessons 1 to 14, the question bank and the mock papers. Lessons 15 to 28 add engineering practice beyond the exam topics.'],
  ['You own or buy software and need to judge it', 'Read the Level 1 field guides for requirements, testing and security, then use the lab steps on your own system.'],
];
const FAQ = [
  ['Do I need to write code?', 'Level 1 does not depend on any one language. The examples are short and the work is mostly reasoning, writing and checking. Later levels use the practice tools and labs in your browser.'],
  ['Do I have to use AI agents?', 'No. The method of specifying, delegating and verifying applies to a human colleague or a contractor as much as to an agent. The agent lessons show how the same habits apply when the worker is a tool.'],
  ['How long does a lesson take?', 'Plan on roughly an hour for the lesson, the lab step and the quiz, longer if you work on your own system. Short lessons can be read in the field guide alone.'],
  ['What do I end up with?', 'One growing artefact per course, such as an architecture file, a set of records or a verification plan, built step by step on a system you know. You can show it to a colleague, an employer or a client.'],
  ['How are the exam lessons different from the others?', 'Level 1 lessons 1 to 14 follow the public topics of the iSAQB Foundation curriculum. Lessons 15 to 28 are Intellica content on software engineering practice and are not examined by it.'],
  ['What is a lab receipt?', 'A Range lab runs a seeded simulator. When your design passes, you get a receipt with the seed and result codes that anyone can re-run and get the same numbers.'],
  ['Where do the facts come from?', 'Each lesson lists its sources. Where a study is a preprint or was read only at abstract level, the lesson says so. Cases and figures in examples are invented and marked as illustrative.'],
  ['Can I try before I pay?', 'Each course has free preview lessons. Use Find your path to see which courses suit your goal, including the ones to skip.'],
];

export function longSections({ sect, esc }) {
  const cat = readJson('site/training/catalog.json');
  const map = readJson('training-private/foundations/curriculum-map.json');
  const l1 = cat && cat.ladder && cat.ladder.levels.find((x) => x.id === 'software-architecture-foundations');
  const num = {}; if (map) for (const [n, t] of Object.entries(map.lessons)) num[t] = Number(n);
  const mods = l1 ? l1.modules : [];
  const total = mods.reduce((n, m) => n + m.lessons.length, 0);
  const out = [];
  out.push(sect('flow', 'How one lesson works', 'Every lesson has the same parts, so you always know what to do next.',
    `<ol class="sc-lflow">${FLOW.map(([h, t], i) => `<li><span class="sc-n">${i + 1}</span><b>${esc(h)}</b><p>${esc(t)}</p></li>`).join('')}</ol>`
    + '<p class="sc-fine">A lesson is not finished when you have read it. It is finished when you have written something, checked it against a model answer and marked yourself.</p>'));
  if (mods.length) out.push(sect('level1', `Inside Level 1: ${total} lessons`, 'The first course starts from the public Foundation topics and then widens into the rest of software engineering.',
    `<div class="sc-modules">${mods.map((m) => `<article class="sc-card sc-plain"><h3>${esc(m.title)}</h3>${m.note ? `<p class="sc-muted">${esc(m.note)}</p>` : ''}<ol class="sc-lessons">${m.lessons.map((t) => `<li value="${num[t] || ''}">${esc(t)}</li>`).join('')}</ol></article>`).join('')}</div>`
    + `<p class="sc-fine"><a href="${COURSE}">See the Level 1 course page</a> for the free preview lessons, the lab and the mock exams.</p>`));
  out.push(sect('method3', 'The working method: specify, delegate, verify', 'The same three steps run through the whole academy, from Level 1 lessons to the agent systems of Level 4. A person stays at both ends.',
    `<div class="sc-three">${METHOD3.map(([h, t], i) => `<article class="sc-card sc-m${i + 1}"><p class="sc-num">Step ${i + 1}</p><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join('')}</div>`
    + '<div class="sc-callout"><p><strong>Signed-off design, staged build.</strong> The whole production design is made and agreed first. The system is then built in stages, and each stage is a working part of that agreed design, so nothing is thrown away. Changes to the design are made on purpose and recorded.</p></div>'
    + '<div class="sc-callout"><p><strong>The person is accountable.</strong> Agents draft, build and check. A named person decides, reviews and answers for the result, and nothing is merged that nobody can explain.</p></div>'));
  out.push(sect('worked', 'One change from brief to merge', 'A single small change, followed through every step. Every case is invented. The lessons that teach each step are named.',
    `<ol class="sc-steps">${STEPS.map(([h, t, l], i) => `<li><span class="sc-n">${i + 1}</span><div><h3>${esc(h)}</h3><p>${esc(t)}</p><p class="sc-fine">${esc(l)}</p></div></li>`).join('')}</ol>`));
  out.push(sect('areas', 'Software engineering topics and where you meet them', 'The six levels cover the main areas of the discipline. This is a guide to where each topic is taught, not a claim about the whole field.',
    `<div class="sc-grid">${AREAS.map(([h, t]) => `<article class="sc-card sc-plain"><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join('')}</div>`));
  out.push(sect('who', 'Who it is for and where to start', 'Pick the row that sounds like you. Find your path asks two questions and gives the same kind of answer.',
    `<div class="sc-grid">${WHO.map(([h, t]) => `<article class="sc-card sc-plain"><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join('')}</div><p class="sc-fine"><a href="/training/start/">Find your path</a> · <a href="${B}paths/">Every pathway and its lessons</a></p>`));
  out.push(sect('faq', 'Common questions', null,
    `<div class="sc-faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`));
  return out.join('\n');
}
