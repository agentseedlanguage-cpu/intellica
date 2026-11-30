# cp55 pedagogy audit of the Architecture Academy (2026-11-29)

Method: counted what each level's source contains (`training-private/*`), read the course engine and Level 1 mock code, and compared with the research read on 2026-11-29 (register: `CP55-EXAM-AND-COMPETITOR-REGISTER.md`). Findings are about the design, not learner outcomes: no learner has been measured (gap G11 to G13).

## What exists, by level (counted)
| Level | Lessons | Slides per lesson | Recall questions per lesson | Lab tasks per lesson | Extra practice |
|---|---|---|---|---|---|
| 1 Foundations | 14 | 8 | 5 (70 in lessons) | 4.2 | 206-item bank, 5 timed mocks, readiness report |
| 2 arc42 | 19 | separate engine | quiz and quick card | own document | worked example, board |
| 3 Quality, decisions | 20 | 4 | 3 (60) | 4 | scenario and budget tools |
| 4 Agentic AI | 16 | 4 | 3 (48) | 4 | rule and contract checkers |
| 5 Governance | 16 | 4 | 3 (48) | 4 | decision log and risk checkers |
| 6 Lead architect | 24 | 4 | 3 (72) | 4 | memo and roadmap checkers |

## Findings
1. **Retrieval practice thins out above Level 1.** Levels 3 to 6 have 3 recall questions per lesson (228 in all) and no mock papers. The research read (Karpicke 2025; Rowland 2014 meta-analysis g = 0.50) supports retrieval, spacing and feedback as the best-evidenced techniques; the player already schedules due questions, so the gap is the number and variety of questions, not the mechanism.
2. **Self-marking is uncalibrated.** Every lab ends with a self-scored rubric. Self-assessment studies (Sharma and colleagues 2026, one course) show over-reporting concentrated in the hardest tasks. Level 6 labs are the hardest in the academy. Missing: sample answers at weak, partial and strong levels, and a peer-marking step.
3. **The advanced external exam is a different format from our practice.** The iSAQB advanced exam is a written assignment plus oral defence. We had no practice for it. cp55 adds three original assignments, a nine-row rubric and thirty defence questions.
4. **The advanced exam's subtasks match Levels 2 and 3, not Level 6.** Quality scenarios, strategy, context, building blocks, decisions and evaluation are taught in Levels 2 and 3. Level 6 matches the experience-based route (Open CA) better. The academy pages now say so.
5. **A second scoring style was missing.** The TOGAF practitioner paper uses gradient-scored scenarios. cp55 adds two original papers of eight scenarios.
6. **Cases are single-domain.** Most lab cases are the Doubles-to-Go food-ordering business; Level 1 uses ClinicBook. Transfer to other domains (embedded, regulated, data-heavy) is practised only in the new assignments.
7. **Evidence base is thin in places.** Several Level 6 lessons rest on small studies, preprints and one news report, with limits stated; classic sources are marked "not re-read". Outside review is still outstanding (G11 to G13).
8. **No learner data.** Nothing measures whether people complete, pass or improve. Without it, "more effective than others" cannot be claimed (the content audit says the same).

## Backlog, ranked by value for effort
1. Raise recall questions to 5 per lesson for Levels 3 to 6 (adds 152) and add a mixed-review mock per level. Needs the engine tests and `ISSUABLE` question counts changed together.
2. Add weak, partial and strong sample answers to the Level 3 to 6 labs, and a peer-marking sheet.
3. Add a Level 2/3 bridge: two timed assignment practice tasks inside the courses with model answers (kept encrypted).
4. Add three more assignment cases from other domains (data platform, regulated health, public sector) and a ninth subtask variant.
5. Pilot with ten learners, record completion and time on task, and publish what was found.
6. Outside review of Levels 4 to 6 and of the exam practice by someone who has taken the external exams.
7. Re-read the classic sources marked "not re-read" and replace each with a date-stamped read.

## Done in cp55
Exam practice section (hub, assignments, defence, scenario mock) with original content, the format register, and links from Levels 2, 3 and 6.


## Status update (cp56)
Item 1 (recall depth): Level 3 done (5 application items per lesson, lint clean). Levels 4 to 6 pending.
