# cp52: Level 6 research register and syllabus (Lead Architect Practice, course id `lead-architect`)

Research read 2026-11-28 and 2026-11-29. Prices and standards move; recheck before public comparison.

## 1. Comparable programmes: what they cover

| Programme | What it covers (as read) | Where Level 6 answers it |
|---|---|---|
| The Open Group Open CA Levels 2 and 3 (recommended learning paths page) | Level 2: leading engagements, mentoring. Level 3: influencing executive decisions, shaping architecture strategy at organisation or industry level. Specialist certificates: EA Leader, Agile, Digital, Environmentally Sustainable Information Systems, Integrating Risk and Security. | Modules 1, 2, 5, 6 |
| TOGAF (Open Group) | Enterprise architecture frameworks, method, modelling. The learning-paths page does not name strategy or governance as topics. | Modules 1 and 3 |
| iSAQB CPSA-A modules (list read 2026-11-28) | EAM (enterprise architecture management), SOFT (soft skills), AGILA, GREEN (sustainability), REQ4ARC 2026.1 (with an AI chapter), SWARC4AI, IMPROVE, ARCEVAL | Modules 2, 3, 5, 6; SWARC4AI is for ML-system design and sits outside Level 6 |
| SEI Software Architecture Professional Certificate | Four courses: principles and practices, documenting, design and analysis, examination. No leadership or strategy course listed. | Levels 2 and 3 cover this; Level 6 covers the leadership gap |
| Cornell eCornell Agentic AI Architecture (read 2026-11-27) | About two months, US$3,750 | Price anchor |

Reading: the comparable programmes are strong on method and evaluation and thin on strategy, money, regulation and leading with AI agents. That is Level 6's ground.

## 2. AI research register (for modules 4 and 5)

| Source | Finding | Limit |
|---|---|---|
| METR randomised trial, arXiv 2507.09089 (2025) | 16 experienced open-source developers, 246 tasks: allowing AI tools made tasks 19% slower; developers expected a 24% speed-up and afterwards believed 20% | 16 people, early-2025 tools |
| Cursor adoption study, arXiv 2511.04427 (MSR 2026) | 806 adopting repositories vs 1,380 controls: lines added up about 28.6% but only in the first one or two months; static-analysis warnings up about 30%; complexity up | Open-source JS, TS, Python; proxies from SonarQube; figures differ between sections |
| DORA 2025 report page | "AI's primary role is as an amplifier, magnifying an organization's existing strengths and weaknesses" | Page excerpt only; report figures not read |
| Schmid et al., Software Architecture Meets LLMs, arXiv 2505.16697 (May 2025) | 18 papers; LLMs used to classify design decisions, detect patterns, generate designs; mostly simple prompting; gaps: code from designs, cloud-native, conformance checking | Small review, early |
| Cloud Security Alliance research note, 2026-04-03 | No enforceable agent-specific controls yet; NIST AI RMF 1.0, ISO/IEC 42001:2023, EU AI Act predate tool-calling agents; surveys: 92% lack full view of agent identities, 38% monitor AI traffic end to end (EY/AIUC-1) | Vendor and survey sources; summary of other surveys |
| OWASP Top 10 for Agentic Applications, 2025-12-09 | ASI01 Agent Goal Hijack, ASI02 Tool Misuse, ASI03 Identity and Privilege Abuse, ASI04 Agentic Supply Chain, ASI05 Unexpected Code Execution, ASI06 Memory and Context Poisoning, ASI07 Insecure Inter-Agent Communication, ASI08 Cascading Failures, ASI09 Human-Agent Trust Exploitation, ASI10 Rogue Agents | Risk list, not controls |
| Axios, 2026-08-17 | A2A moves to the Agentic AI Foundation, which also holds MCP; membership above 250 | News report, no date of move |
| Gartner press release 2025-06-25 | Headline: over 40% of agentic AI projects cancelled by end of 2027 | Headline seen in search results; page not fetched; do not quote figures beyond the headline |
| EU AI Act Omnibus (FPF, Gibson Dunn) | In force 2026-07-27; Annex III high-risk 2027-12-02, Annex I 2028-08-02 | Check current texts before use |
| Cyber Resilience Act | Reporting duties live 2026-09-11; full duties 2027-12-11 | As above |
| Software Carbon Intensity, ISO/IEC 21031:2024 | Rate of carbon per functional unit | Spec page not read in this pass |
| Rumelt kernel of strategy (NASA APPEL summary); Hohpe architect elevator (Fowler site) | Diagnosis, guiding policy, coherent action; architects connect levels of the organisation | Secondary summaries |

Not read, so not cited as read: Wardley mapping source (fetch failed), SEI fact sheet (blocked), DORA seven capabilities, ISO/IEC 42010:2022 text.

## 3. Proposed Level 6 syllabus: 24 lessons in 6 modules (the longest architecture course)

1. Strategy and business: strategy kernel for architects; capability maps and situational awareness (with limits); value, cost and the business case; roadmaps and investment horizons.
2. People, teams, influence: stakeholders and the architect elevator; teams and ownership across humans and agents; communicating with executives and boards; conflict, negotiation and saying no.
3. Portfolio and enterprise: portfolio view and rationalisation; build, buy, partner, sovereign; platforms as products and paved roads; mergers, acquisitions and divestments.
4. AI in the practice: what research says about AI-assisted engineering (METR, Cursor, DORA); AI-assisted architecture work, use and verification; operating model for agents (identity, access, audit); standards and protocols strategy (MCP, A2A, interoperability, lock-in).
5. Risk, regulation, resilience: risk appetite; regulation as design input (AI Act, CRA, NIS2, Data Act); resilience, exit and continuity; sustainability and responsible AI at portfolio level.
6. Leading the practice: building the architecture practice; reviews and the quality system; measuring architecture's impact; capstone strategy defence.

Price: recommend US$399 / TT$2,799 (about US$16.60 a lesson), above Level 5 (US$299 for 16 lessons after growth) and equal to cyber Level 2. Your decision.

## 4. Level 5 growth (12 to 16 lessons)

Module 4 "Regulation, sustainability and records": sustainability as a governed quality (SCI); incident reporting clocks (CRA 24 hours, 72 hours); regulatory deadlines that move (AI Act Omnibus); AI-assisted architecture records.
