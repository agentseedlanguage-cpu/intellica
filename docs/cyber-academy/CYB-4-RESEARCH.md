# CYB-4 research note (27 November 2026)

Status words: **verified** means the owner's own page was read on this date. **carried** means seen in search results only; re-read the owner's page before any lesson or page cites it.

## Credentials and competitors

| Programme | Owner | What matters for us | Status |
|---|---|---|---|
| SecAI+ (CY0-001) | CompTIA | Launched 17 Feb 2026. Max 60 multiple-choice and performance-based questions, 60 minutes, pass 600 of 900. Domains: basic AI concepts 17%, securing AI systems 40%, AI-assisted security 24%, AI governance, risk and compliance 19%. The full objectives document (version 4.0) lists 15 objectives; see the crosswalk below. | verified |
| GAIPS and GAIPT | GIAC / SANS | Verified 27 Nov 2026 on GIAC and SANS pages: GAIPS is a proctored 2-hour exam of 54 questions with a 65% pass mark (versions from 25 Jul 2026), mixing multiple-choice and CyberLive hands-on questions, open book, valid four years, structure subject to change. The four-hour practical in one secondary guide is not supported. GAIPT is a CyberLive hands-on exam with 120 days to complete an attempt; its general purchase date was not stated on the pages seen. | verified (S1, S2) |
| AAISM | ISACA | Management-level AI security credential; coverage says open to CISM or CISSP holders. | carried |
| TAISE | Cloud Security Alliance | AI safety and governance certificate; 2026 SC Awards winner per CSA. | carried |
| AI security certification | ISC2 | In development. Pilot exam expected by end 2026; press says first certification early 2027. Not yet an exam to map to. | carried |
| AI Red Teamer path, COAE | Hack The Box | Hands-on path built with Google, plus a practical exam. | carried |
| AI Red Teaming upskill programme | OffSec | Emphasises measured skill over course completion. | carried |

## Pattern across the strongest competitors
They assess practical work. Our certificate is a self-reported completion certificate built on check-question mastery plus a lab. Since cp46 an assessed tier exists, in which a person marks a named sample of lab work; adding an `evidence` line to each cyber lab step is how the academy joins the practical-assessment pattern. Independent review of the assessment can follow.

## Audit of the live course (CYB-3 state)
- Correct option longest in 83 of 84 questions; position B in 74 of 84. Fixed in CYB-4.
- Placement bank: correct option longest in 47 of 48. Fixed in CYB-4.
- Lessons 1 to 20 cite two to four of the course's ten references on every slide and carry a Last reviewed line; lessons 21 to 28 add their own source lists. Lessons 1 to 20 have 12 slides each, 21 to 28 have 8. (An earlier version of this note said lessons 1 to 20 had no sources. That was wrong.)
- Planned lessons P1 to P13 are not yet written.

## Isolation rules (concurrent architecture work)
Ship only cyber-owned files. Never ship `catalog.json`, `package.json`, `site-manifest.json`, `CHECKPOINTS.md`, `worker/*`, `tools/build-catalog.mjs`, `tools/catalog-html.mjs`, `tools/training-shell.mjs` or the shared player. Changes that need those files go in small exact-match patch scripts. Use `cyb`-style names for log entries; the commit message follows the user's cpNN convention.

## SecAI+ coverage result (rated from the lesson text, 27 November 2026)
Of 15 objectives: 2 covered (2.2 controls, 2.3 access control), 9 covered in part (1.2, 1.3, 2.1, 2.4, 2.5, 2.6, 4.1, 4.2, 4.3), 4 not taught (1.1 AI and machine learning fundamentals, 3.1 and 3.3 using AI for security work, 3.2 AI-enabled attacks).
Topics with no hit in the lessons, glossary or references (search repeated on 29 November 2026, this time including the 2026 updates): OECD principles, ISO AI standards such as ISO/IEC 42001, the ML Security Top 10, the MIT AI Risk Repository, watermarking, differential privacy, model inversion, membership inference and shadow AI. The EU AI Act timetable is in the lesson 18 update (the first search missed it because updates are stored apart from the lessons). The OWASP LLM Top 10 2026 is added to lesson 3 in cp53. The course is deep on securing agents; general AI security breadth and defenders using AI are the next additions.

## Currency checks
- OWASP: the Top 10 for LLM Applications 2026 was published on 4 August 2026 and replaced the 2025 list (found by following a dated resource title; the course had not mentioned either edition).
- MCP: 2026-07-28 is the latest specification revision found (final published 28 July 2026 after a May release candidate). Lesson 26 already targets it.
