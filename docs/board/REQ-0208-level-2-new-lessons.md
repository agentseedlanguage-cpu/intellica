---
id: REQ-0208
from: arch
to: [platform]
status: withdrawn
title: Three new Level 2 lessons in the arc42 course (documentation that agents and teams act on)
date: 2026-12-14
---
# REQ-0208: three new lessons for Level 2 (WITHDRAWN 2026-12-14)

**Withdrawn.** The owner pointed out that all course lessons are arch's responsibility, and `docs/registry/owners.json` lists `site/training/arc42/**` and the course sources under the arch lane. Arch will write these lessons itself (cp100 onwards). This request should not be answered. The text below is kept as the lesson outline and the evidence behind it.

## The ask (withdrawn)
The Level 2 lessons are the arc42 course (`site/training/arc42/course/`), which is not in the arch lane. Please say who owns it and whether three lessons can be added after "Agents as readers of your documentation" (part 14). Arch will write the content in the course's lesson format and hand it over as data files, or take any route the owner of the course prefers. Nothing changes until you answer.

## The three lessons
1. **Handover documents that survive the end of a session.** What a person or an agent needs to pick up work cold: state, decisions made, what is open, what must not be touched, the next command. A worked example and a task to write one and have someone else act on it.
2. **Briefs and decision records as living documents.** Where a decision record, a brief and the architecture document each live, who updates them, and what makes a record stale. Links the existing Section 9 and Section 10 lessons.
3. **Agent instruction files that earn their place: test them, do not assume.** A 2026 evaluation of repository context files for coding agents (arXiv 2602.11988, abstract read) reports that they did not generally improve task success and raised inference cost by over 20% on average, whether written by a model or by developers, and that the authors suggest they suit non-standard practice. A 2023 study of architecture documents (arXiv 2305.17286, abstract read, 65 students) found format mattered less than familiarity with the code. The lesson teaches: keep only what the agent cannot discover from the code, test whether the file helps, and remove lines that go stale.

## Evidence
Research note `docs/research/arch-level2-round-2026-12-14.md`. The abstract pages give no per-model numbers; no learner outcome data exists for any of this.

## Default if nobody answers
Arch keeps the do-it-now tasks (cp97, tasks 2-16 and 2-17 already cover checking an AI draft and what earns a line in an instruction file) and adds no lessons to the arc42 course.

## Answer
withdrawn, no answer needed
