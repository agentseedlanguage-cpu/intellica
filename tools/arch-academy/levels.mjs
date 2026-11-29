// Software Architecture Academy: the six levels. Titles, lesson lists, counts and free lessons are read from the live catalogue
// when the pages are built; this file holds only what the catalogue does not: audience, evidence, assessment and mappings.
// Edit the data, not the generated pages. Statuses describe build progress: "available" means the course is written.
export const REVIEWED = '2026-11-25';

export const LEVELS = [
  {
    n: 1, id: 'level-1', course: 'software-architecture-foundations', short: 'Foundations',
    tagline: 'What software architecture is and how to practise it on a small system: requirements, quality, design, description and analysis, with exam readiness built in.',
    audience: 'Developers, aspiring architects and IT professionals who take part in software projects and want to design, describe and assess architecture for small and medium systems.',
    prereq: 'No earlier level. Some experience building or maintaining software helps, and basic UML (the Unified Modeling Language) and object-oriented ideas are assumed.',
    status: { key: 'available', label: 'Course built' },
    evidence: ['A glossary and a one-page statement of the architect’s role', 'Stakeholder list, constraints and measurable quality scenarios', 'Decomposition, interface and data-model sketches with reasons', 'Context, building-block, runtime and deployment views', 'A short assessment of the design against its own scenarios', 'A verified AI-use note and a readiness report from the mock exams'],
    capstone: 'One architecture file for a system you know, built across all 14 lessons, and a mock-exam readiness report.',
    assessment: 'Five quiz questions per lesson, a lab health check of six items, and five timed mock exams. The certificate shows you finished the course; it is not proctored.',
    mapping: [
      ['iSAQB CPSA-F curriculum 2025.1-rev2', 'Lessons 1 to 12 and 14 follow its six chapters and learning goals. Lesson 13 (AI) is Intellica extension content. See the mapping page.'],
      ['arc42 (Level 2)', 'The file you build here is the starting point for the Level 2 documentation baseline.'],
    ],
    caveat: 'Level 1 is independent self-study that follows the topics of the iSAQB Foundation curriculum. The external exam is booked separately; check its current rules with a certification body.',
  },
  {
    n: 2, id: 'level-2', course: 'arc42', short: 'Mastering arc42',
    tagline: 'Document one real system with the arc42 template, section by section, with a lab on your own document and a worked example you can read and run.',
    audience: 'Engineers, architects and tech leads who must leave a system understandable to the next team, and teams that want documentation that stays alive.',
    prereq: 'Level 1 is recommended, not required. You need a system you know well enough to describe.',
    status: { key: 'available', label: 'Course built' },
    evidence: ['Opening page and documentation goals', 'Goals, constraints, context and solution strategy (sections 1 to 4)', 'Building blocks, runtime, deployment, concepts, decisions, quality and risks (sections 5 to 12)', 'An agent-readable version of your documentation'],
    capstone: 'A complete arc42 document for one system, with its decisions and risks recorded.',
    assessment: 'Recall questions in every lesson, timed exercises, and a lab with health checks. The certificate shows you finished the course.',
    mapping: [
      ['arc42 template (CC BY-SA 4.0)', 'The template structure is used under its licence. Attribution and the licence link are on every course page.'],
      ['iSAQB documentation topics', 'Topics overlap with documentation material in the iSAQB programme. The mapping shows topic overlap only; credit and equivalence are matters for iSAQB.'],
    ],
    caveat: 'arc42 is created by Gernot Starke and Peter Hruschka. This course is independent teaching material about arc42.',
  },
  {
    n: 3, id: 'level-3', course: 'quality-decisions', short: 'Quality and Decisions',
    tagline: 'Turn vague goals into numbers, weigh options honestly and record the decisions your team will have to live with.',
    audience: 'Architects, senior engineers and tech leads who choose between designs and must defend the choice.',
    prereq: 'Level 2, Mastering arc42, or equivalent experience writing architecture documentation.',
    status: { key: 'available', label: 'Course built' },
    evidence: ['Quality tree, scenarios and budgets with numbers', 'Options compared against scenarios, with trade-offs', 'Decision records a new team member can act on', 'A review of a design against its own scenarios', 'Decision notes that an AI agent can read'],
    capstone: 'One quality and decisions record built on top of your arc42 document.',
    assessment: 'Quiz questions in every lesson and a lab with health checks across 20 sections. The certificate shows you finished the course.',
    mapping: [
      ['ISO/IEC 25010:2023 quality model', 'Used as the vocabulary for quality characteristics. Paid standard: we teach the ideas and do not reproduce the text.'],
      ['ATAM (Architecture Tradeoff Analysis Method)', 'Scenario-based evaluation ideas from the Software Engineering Institute inform the review lessons. This is not an ATAM certification.'],
    ],
    caveat: 'Level 3 teaches evaluation practice. It does not replace an independent review of your own architecture.',
  },
  {
    n: 4, id: 'level-4', course: 'agentic-architecture', short: 'Agentic AI',
    tagline: 'Design systems where AI agents do real work: tools, memory, limits, evaluation and human approval, documented so the next engineer can trust them.',
    audience: 'Architects and engineers who add agents to products or run agents inside their organisation.',
    prereq: 'Level 3, Quality, Decisions and Evaluation, or equivalent experience designing systems against quality goals.',
    status: { key: 'available', label: 'Course built' },
    evidence: ['A workflow-or-agent decision with reasons, tool contracts and an autonomy level', 'A decision tested as a hypothesis, with an AI-assisted option comparison and its review points', 'Machine-readable architecture rules, each with the check that verifies it or a named human reviewer', 'Orchestration, approval and failure design with budgets, an evaluation plan, tracing design and an agent architecture document'],
    capstone: 'One agent system design: tools as contracts, memory, limits, human approval, rules an agent must follow with the checks that enforce them, and an evaluation plan.',
    assessment: 'Quiz questions in every lesson and a lab with health checks across 16 sections, including a check that every rule names the test or reviewer that verifies it. The certificate shows you finished the course.',
    mapping: [
      ['Cybersecurity for Agentic Environments Academy', 'The security side of agent systems is taught there. Level 4 here is about design; the two are meant to be taken together.'],
      ['iSAQB CPSA-A module AGENTA', 'The lessons are written against the topics of the public curriculum (version 2026.1-rev5, 31 July 2026: seven sections and 34 learning goals). The curriculum is a topic reference; credit towards the CPSA-A scheme is awarded through iSAQB-accredited providers.'],
    ],
    caveat: 'Level 4 is independent self-study on the topics of the iSAQB AGENTA curriculum. Research it cites is recent, mostly preprints, and its limits are stated in each lesson.',
  },
  {
    n: 5, id: 'level-5', course: 'architecture-governance', short: 'Governance and Evolution',
    tagline: 'Keep architecture healthy across many teams and many years: guardrails teams accept, migrations that finish and dependencies you can leave.',
    audience: 'Lead engineers, platform owners and architects responsible for more than one team or system.',
    prereq: 'Level 4, Agentic AI Architecture, or equivalent experience across more than one system.',
    status: { key: 'available', label: 'Course built' },
    evidence: ['Principles that each name a test or a reviewer, a decision review path that advises rather than approves, portfolio checks with owners and thresholds, and a one-page health report that asks for a decision', 'A migration plan where every step has a measure and a way back, a ranked debt list, and a dependency assessment with exits and an open source or sovereign option decision', 'A risk register with an owner and a review date on every risk, a compliance map from obligation to control to evidence, an audit trace, and an incident review that changes the pack', 'A sustainability target as a rate per unit of work, a reporting path with intake, owner, deputy and rehearsal, a regulatory watch list of dated assumptions, and rules for records drafted with AI assistance'],
    capstone: 'One governance pack for three systems: principles, review path, checks, health report, migration plan, debt list, dependency exits, risk register, compliance map, records and an incident review, a sustainability target, a reporting path, a regulatory watch list and rules for assisted records.',
    assessment: 'Quiz questions in every lesson and a lab with health checks across 16 sections, including checks that every principle names a test or reviewer, every migration step a measure and a rollback, and every risk an owner and a review date. The certificate shows you finished the course.',
    mapping: [
      ['iSAQB CPSA-A module IMPROVE', 'The lessons follow the themes of the module description (page last modified 30 June 2026): analysing the current state, separating problem from solution and aligning short, mid and long-term strategies with business goals. The module is a topic reference; credit towards the CPSA-A scheme is awarded through iSAQB-accredited providers.'],
      ['ISO/IEC/IEEE 42010:2022', 'Architecture description vocabulary (viewpoints, concerns, rationale). Paid standard: concepts only.'],
      ['Cybersecurity academy, Level 6', 'Risk, regulation and accountable decisions overlap with the governance level there.'],
    ],
    caveat: 'Level 5 is independent self-study. Several of its sources are single case studies or practitioner articles, and their limits are stated in each lesson.',
  },
  {
    n: 6, id: 'level-6', course: 'lead-architect', short: 'Lead Architect Practice',
    tagline: 'Lead architecture across an organisation: strategy, money, people, portfolio, regulation and the AI agents that now work beside the team.',
    audience: 'Senior architects, principal engineers and heads of engineering who set architecture direction for an organisation and make the case for it to executives and boards.',
    prereq: 'Level 5, Architecture Governance and Evolution, or equivalent experience leading architecture work.',
    status: { key: 'available', label: 'Course built' },
    evidence: ['A strategy kernel with bets that each name an outcome and a measure, a capability map, a business case with ranges and a roadmap a board can read in ten minutes', 'A stakeholder plan, an ownership map across humans and agents, decision memos that lead with the ask, and a prepared negotiation', 'A rationalised portfolio, a build, buy, partner or sovereign decision with an exit plan, a paved road for a platform and an acquisition plan', 'A research-based AI pilot with a stop rule, a policy for assisted architecture work, an operating model for agents and a standards strategy', 'A risk portfolio against a stated appetite, a regulatory map, a continuity plan, a sustainability and AI-use plan', 'A practice charter, a review system, measures of impact and a one-page strategy presented and defended against ten hard questions'],
    capstone: 'An architecture strategy, presented and defended against hard questions: one page with diagnosis, guiding policy, bets, roadmap and a specific ask, supported by a pack that marks every estimate.',
    assessment: 'Quiz questions in every lesson and a lab with health checks across 24 sections, including checks that every bet names an outcome and a measure, every roadmap item a horizon, an owner and a review date, and every memo an ask, a recommendation and a deadline. The certificate shows you finished the course.',
    mapping: [
      ['The Open Group Open CA learning paths', 'Read 2026-11-29. The senior levels emphasise leading engagements, mentoring, influencing executives and shaping strategy, which this level practises. Certification with The Open Group is taken through its own process.'],
      ['iSAQB CPSA-A advanced modules', 'The module list (read 2026-11-28) includes enterprise architecture management, soft skills, architecture evaluation, improvement and sustainability. The lessons draw on those themes. The modules are topic references; credit towards the CPSA-A scheme is awarded through iSAQB-accredited providers.'],
      ['Cybersecurity academy, Level 6', 'Risk, regulation and accountable decisions overlap with the principal level there. Lessons 15 and 17 to 20 here cover them from the architecture lead\'s side.'],
    ],
    caveat: 'Level 6 is independent self-study. It cites small studies and recent preprints, and their limits are stated in each lesson. Case figures are invented and labelled Illustrative.',
  },
];
