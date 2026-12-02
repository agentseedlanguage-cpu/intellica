# AIG-1 research note: AI Governance Academy (29 November 2026)

Status words follow the cyber chat's convention. **verified** = the owner's own page was read on this date. **carried** = seen in search results only; re-read the owner's page before any lesson or page cites it. **author knowledge** = from the writer's general knowledge, to be checked against the primary source before it is cited.

## 1. What the repo already teaches (read from cp54 + cp53 overlays on the main zip)
Method: course source in `training-private/`, `site/training/catalog.json`, `CLAUDE.md`, `CHECKPOINTS*.md`, the cyber CYB-4 note, plus a text search across all course text.

| Topic | Where it is today |
|---|---|
| EU AI Act, reporting clocks, moving regulatory dates | Arch L5 lessons 13-15 (`architecture-governance/part4`); Arch L4 "Governance, law and safe integrations"; Arch L6 "Regulation as a design input" |
| Responsible AI, risk appetite, resilience, operating model for agents | Arch L6 modules 4 and 5 |
| ISO/IEC 42001, 23894, NIST AI RMF, GAIPS alignment | Cyber academy pages (standards, gaips, level-6) and lesson "governance-regulation-and-enterprise-risk"; mapped, thinly taught |
| Compliance mapping, auditability, risk registers, decision records | Arch L5 modules 3-4 |
| **COBIT, ITIL, ISO/IEC 38500 or 38507, model cards, datasheets** | **No hit anywhere** |
| AI inventory/register, impact assessment | One mention each (cyber L6 page); no lesson |
| Trinidad and Tobago data protection law, national AI policy | Not taught |

Reading: existing content governs AI **as an architect or security engineer designs it**. Nothing teaches governing AI **as an organisation**: accountability, policy set, inventory, impact assessment, procurement, assurance, board reporting, management system. That is the open ground, and it is also where every external credential below sits.

**Collision warning.** `tools/governance-course.mjs`, `governance-health.js`, `governance-tools/`, `test-governance.mjs`, prefix `iwg-` and course id `architecture-governance` all belong to Arch Level 5. The new academy must use a distinct stem (proposal: `aigov`, prefix `iag-`, ids `ai-governance-<level>`).

## 2. IT governance and standards (the lineage)
| Item | Finding | Status |
|---|---|---|
| COBIT 7 | Launched by ISACA on 19 Nov 2026. Design guide cut from four steps to three; two new design factors (Organizational Health Context, Information/Data Management Strategies); new AI risk scenarios in the I&T Risk Profile factor; IT implementation methods that consider AI and cloud; performance management and assessment module with Board-level, High-level and Detailed assessments; organisational structures by role. Basic access free; Premium US$300 members / US$550 non-members; objectives workbook US$75 / US$200. COBIT 7 Foundation certificate refreshed; Design and Implementation certificate due 2027. | verified |
| COBIT for AI | ISACA white paper "Leveraging COBIT for Effective AI System Governance" (2025) applies COBIT across the AI lifecycle. | carried |
| ISO/IEC 42001:2023 | AI management system; certifiable; harmonised management-system structure. BSI notes a 2026 European/UK adoption (BS EN ISO/IEC 42001:2026) with no technical change. | carried |
| ISO/IEC 42005:2025 | AI system impact assessment guidance; published May 2025; 39 pages. | verified (ISO page) |
| ISO/IEC 42006:2025 | Requirements for bodies that audit and certify AI management systems; published July 2025. | verified (ISO page) |
| ISO/IEC 38507, 23894, 22989 | Governance implications of AI; AI risk management; AI concepts and terminology. 22989, 42001 and 42005 are the ISO standards named in the IAPP blueprint. | carried / verified (IAPP) |
| NIST AI RMF | AI RMF 1.0 (Jan 2023) and Generative AI Profile AI 600-1 (Jul 2024) stand; no "2.0". NIST released a concept note on 7 Apr 2026 for a Trustworthy AI in Critical Infrastructure profile (energy, water, transport named; updated 17 Jul 2026). Draft agentic profiles exist from outside bodies (CSA, UC Berkeley CLTC). | verified (NIST pages in results) |
| OECD AI Principles | Cited in the IAPP blueprint and the ISACA COBIT paper. | verified (IAPP) |
| ISO/IEC 38500, ITIL 4, ISO 31000, COSO ERM | Not researched this pass. | author knowledge |

## 3. Law and regulation
- **EU AI Act after the Digital Omnibus.** Provisional deal 7 May 2026. Regulation (EU) 2026/1744 entered into force 27 July 2026 (Legal 500 article, 20 Nov 2026). Stand-alone (Annex III) high-risk obligations now apply from **2 December 2027**; high-risk AI embedded in regulated products from **2 August 2028**; generative systems already on the market on 2 Aug 2026 get a grace period to **2 December 2026**; new prohibitions added (nudifiers and CSAM); the EU database registration duty for self-assessed exempt systems was reinstated. Much of the Act already applies. carried (law-firm alerts; read the Official Journal text before teaching article numbers). **Arch L5 lesson 15 teaches moving dates; check it still matches.**
- **Trinidad and Tobago.** Data Protection Act 2011 (Ch. 22:04) is only partly proclaimed (UWI page, Feb 2025; a Guardian TT piece repeats the call for full enactment). A Ministry of Public Administration and Artificial Intelligence exists; UWI St Augustine opened an AI Innovation Centre in Dec 2025 and ran a national responsible-AI roadmap workshop on 27 Feb 2026 with UNESCO. An Artificial Intelligence Bill 2025 (statutory AI Authority) is listed by a Uniandes tracker. carried. **Current proclamation status and the bill's stage must be checked on government sites before any lesson states them.**
- **Caribbean.** CTU Caribbean AI Task Force Final Report launched 24-28 July 2026 at the first Caribbean AI Forum (UWI/CTU, St Augustine): seven strategic recommendations; calls the region "high-intent but low-capacity". carried.
- Not yet researched: Council of Europe AI convention, South Korea AI Basic Law (named in IAPP blueprint), Singapore model framework for agentic AI, US state laws, UK. Do these in AIG-2.

## 4. Credentials and training market
| Programme | Facts | Status |
|---|---|---|
| IAPP AIGP | Body of Knowledge v2.1 effective 2 Feb 2026. Four domains: I Foundations of AI governance (16-20 questions), II How laws, standards and frameworks apply (19-23), III Governing AI development (21-25), IV Governing AI deployment and use (21-25). Competencies include impact assessment, data lineage, model card, red teaming, third-party contracts, deactivation policy. Exam: 100 multiple-choice items, 3 hours (per IAPP study guide). Fees (third-party guide, Oct 2026): exam US$649 member / US$799 non-member; IAPP online training US$995 / US$1,195. | BoK verified; fees carried |
| ISACA AAIG | Advanced in AI Governance, **beta** (application period closed). Three areas: AI Enterprise Governance; Data and AI Architecture Principles; AI Enterprise Integration and Performance Monitoring. Eligibility: active CGEIT or six years of enterprise governance experience including at least one in AI. Review course, Q&A database and manual "coming soon". | verified |
| ISACA family | AAIA (AI Audit), AAIR (AI Risk), AAISM (AI Security Management), CGEIT, COBIT 7 Foundation, AI Fundamentals certificate. | verified (ISACA menu) |
| ISO/IEC 42001 Lead Implementer / Lead Auditor | PECB: 4 days plus exam, tiered credentials needing AI project hours; BSI: 4-day Lead Implementer, GBP 2,600 + VAT, plus a Practitioner qualification route. | carried |
| CompTIA SecAI+ | Domain 4 is AI governance, risk and compliance (19%). Already mapped by the cyber chat. | carried |
| ISC2 AI security credential | In development; not yet mappable. | carried |
| Degrees | Not researched. | open |

**Pattern.** Credentials are management-framework or law/knowledge exams. Almost none assess a produced governance artefact. A lab-and-artefact academy aligned to AIGP, ISO 42001 implementation and the ISACA governance/audit track is a distinct offer, and it must keep the owner's wording rules (self-study; no claimed accreditation, credit or affiliation).

## 5. Academic domains to draw on (author knowledge; verify each source before citing)
IT governance (Weill and Ross on decision rights; Peterson on IT governance mechanisms); corporate governance and agency theory; risk management and safety science (Reason's Swiss cheese, Perrow's normal accidents, Rasmussen on drift); regulation studies (responsive regulation, Ayres and Braithwaite; Lessig's four modalities); algorithmic accountability and internal audit (Raji et al. 2020 SMACTR; Mitchell et al. model cards; Gebru et al. datasheets); AI ethics and fairness (Floridi; fairness metrics and their incompatibility, Kleinberg et al.; Chouldechova); human factors (automation bias, Parasuraman and Riley; Bainbridge's ironies of automation); law (data protection, product liability, discrimination, IP); auditing and assurance (three lines model, ISAE 3000 style assurance); public administration and digital sovereignty (small-state context); organisational change and capability maturity (CMMI AIM is listed by ISACA).

## 6. Proposed shape (for the owner's decision; nothing built)
Six levels so the shared pathway rules (Practitioner at 3, Master at 6) apply, each lab-driven with a growing artefact, a rubric of four criteria scored 0 to 2, and a model solution:
1. Foundations: what AI governance is, harms, principles, roles, IT-governance lineage (38500/38507, COBIT 7 basics). Artefact: governance charter.
2. Laws, standards and frameworks: applicability analysis, EU Act after the omnibus, Caribbean/T&T, OECD, NIST, ISO set. Artefact: applicability memo and crosswalk.
3. Governing development and procurement: impact assessment (42005), data governance and lineage, model cards, vendor terms. Artefact: assessment and procurement pack.
4. The AI management system: 42001 implementation, COBIT 7 design factors, inventory, policy set, controls, metrics. Artefact: AIMS pack.
5. Assurance, monitoring and incidents: audit programmes, evidence, red-team oversight, regulator contact, deactivation. Artefact: audit file.
6. Board and executive practice: strategy, risk appetite, reporting, public-sector and regional cases. Capstone: governance pack and defence.
Rule: reference, do not re-teach, Arch L4-L6 and cyber L6 topics; each lesson lists what it links to (cross-level uniqueness check, `docs/CP47-UNIQUENESS-AUDIT.md`).

## 7. Open questions for the owner
1. Audience: executives and risk/compliance staff (less technical), or also builders? 2. Lessons per level and price band. 3. Whether to align explicitly to AIGP/ISO 42001 topic lists (as Arch L1 does for iSAQB). 4. Name and id stem. 5. Whether to wait for AIG-2 (remaining laws, degrees, ITIL/38500 pass) before fixing the syllabus.
