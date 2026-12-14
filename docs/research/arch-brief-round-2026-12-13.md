# Research round for cp95: the lab "The brief" (2026-12-13)

Evidence labels: **read** = the page was opened and its content used (abstract page or full text as noted); **title-only** = only the title and listing were seen in search results.

## What was found
- **Read (full text, stored copy):** arXiv 2503.07800, "Using Large Language Models to Develop Requirements Elicitation Skills". 120 students in one European requirements course, in a between-subjects design: a group that interviewed a language-model client against a group that read a transcript. Time on task was the same (about 0.85 hours). The authors report the simulated client sometimes contradicted itself, added new requirements or gave imprecise answers, rarely volunteered information, and its automatic grader was too simple and disliked by students. They judge the skill was exercised but say this is inferred from diagrams and a survey, not measured directly. Limits: novelty effects, one course.
- **Read (abstract only, stored copy):** arXiv 2609.12576, a retrieval-based automated stakeholder compared with human role-players, 69 students. Students found human stakeholders more realistic and engaging; the automated stakeholder produced higher-quality questions and more complete feature identification. The abstract gives no per-group numbers and no limitations.
- **Title-only:** 2605.05828 (agentic elicitation with an experience ontology), 2612.11035 (interviewer agents that accumulate skills), 2507.02858 (follow-up question generation), 2406.11439 (interview script generator), 2606.12986 (AI-native software engineering and education), 2603.09599, 2603.12925, 2604.06342, UC Berkeley report EECS-2025-52.

## Decisions taken from it
1. The client is scripted, not a language model. Reason: the read study reports contradictions and inventions, which would make a pass or fail unrepeatable. A scripted client gives a receipt anyone can re-run. Cost: less realistic and less engaging than a person; the lab does not test interviewing manner.
2. Questions are limited (5 for 6 needs) and three questions lead nowhere. Reason: the read study notes students struggle to start and to judge how specific to be; a budget makes choosing what to ask the thing being assessed.
3. A guess that is not flagged fails even when the number is right. Reason: the lab measures whether needs were checked, not luck.
4. Run 2 changes one need. Reason: requirements change after they are written; the lab checks that the learner revises.

## Gaps left
- No outcome data for any of this. The papers measure perceptions and artefacts, not later job performance, and none tests a scripted client. We cannot claim the lab improves elicitation skill.
- The title-only papers should be opened before they are cited to learners.
- Level 1 tasks (cp94) and this lab have not been tried with real learners.
