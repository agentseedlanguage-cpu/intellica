# Research round for cp97: Level 2 tasks and new lessons (2026-12-14)

Evidence labels: **read (abstract)** = the abstract page was opened and used, not the full text; **title-only** = only the title and listing were seen in search results.

## What was found
- **Read (abstract):** arXiv 2602.11988, evaluating AGENTS.md-style repository context files for coding agents. Two settings: established SWE-bench tasks with model-written context files, and a new set of issues from repositories that already contain developer-written files. Reported: context files did not generally improve task success, raised inference cost by over 20% on average (for both kinds), agents followed the instructions well, and repository overviews were not helpful. The authors suggest context files suit non-standard coding practice and that claims need rigorous evaluation. No sample sizes or model names on the abstract page.
- **Read (abstract):** arXiv 2305.17286, a study of architecture documentation. 65 participants (29 essay, 36 structured) from senior architecture courses answered questions about JetUML (about 10 kSLOC). No significant association between documentation format and task performance; prior exposure to the source code was the dominant factor (odds ratio 5.05, p = 0.0046 for using the code on applying and creating questions). Structured documents were rated easier to navigate (80% against 55% favourable), not statistically significant. Limits: students, one small system.
- **Title-only:** O'Reilly Radar, "Coding agents love decision records"; ICLR 2026 poster page for the context-file paper; arXiv 2601.20404; arXiv 2503.08628 (explanations of software architecture); arXiv 2511.12884. Not opened.

## Decisions taken from it
1. Task 2-17 teaches what earns a line in an instruction file (non-standard commands, rules and traps) and what does not (repository overviews, generic advice), and a second round on lines that go stale. It does not claim files help.
2. The Section 5 task (2-8) asks for responsibility, interface and limits in a short paragraph, not for a format, because format mattered less than code familiarity in the read study; the lesson that follows from it is to write for the task the reader has.
3. Task 2-16 (check an AI-drafted section) uses claim-by-claim checking against source facts, repeating the Level 1 habit at document scale.
4. Three new lessons are proposed to platform (REQ-0208) because the arc42 course is outside the arch lane.

## Gaps left
- Both studies are small or abstract-only; neither tests a learner course. We cannot claim these tasks improve documentation skill.
- The title-only items should be opened before they are cited to learners.
- Level 2 Range lab (Cold start) is not built yet.
