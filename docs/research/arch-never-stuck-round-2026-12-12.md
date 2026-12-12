# Research round for cp91: never-stuck help (arch, 2026-12-12)

Labels: **read** = page fetched and read in this round; **excerpt** = only a summary of the page was seen; **title-only** = not opened.

## What was found
| Source | Label | What it says | What we take from it |
|---|---|---|---|
| Hack The Box, "HTB Coach" blog post | read | A beta assistant inside Academy that explains the section the learner is on, makes quizzes and summaries. The page does not say whether it gives answers or only hints. Data entered may train its models; the page advises against entering sensitive data. | Help that knows where the learner is, not a general chat. We build the same idea without a model: every lab has its own cheat sheet and a reading for each failed target. |
| TryHackMe, "Echo" blog post | read | An assistant that gives hints tied to the current lab task and tells learners about mistakes. Aims to reduce drop-off. No outcome figures on the page. | Hints tied to the task, not generic. We tie ours to the failed target. We will not claim an effect; we record time and hints in the receipts so the pilot can measure it. |
| Maniktala et al., "Assertions" for the Deep Thought logic tutor (arXiv 2009.13371) | excerpt | Help that appears in the work area as a partly worked step, rather than a message after inactivity, raised hint use and gave shorter solutions for low-proficiency students. | A partly worked step beats a text nudge. The worked solution in cp91 is a full answer with reasons; a later step (S3) should add partly worked steps inside the lab. |
| Earlier round (cp83 research note) | read | Hack The Box sections have a hint button, cheat sheet, solution and reset. | Already in the plan; cp91 delivers cheat sheet, solution and reset in every lab. |

## What this changes in cp91
1. A shared support panel on every lab: checklist, cheat sheet, "why did my last run fail", worked solution, start over.
2. Hints now have a time fallback: a learner who does not know what to try still gets the next hint after a few minutes, so nobody waits on a rule they cannot meet.
3. The worked solution is never locked: before enough tries it takes one extra click, and use is recorded in the receipts.
4. Progress, hints seen and working time are saved in this browser. Hints already seen stay visible after a reload (before, a reload reset them).

## What we are not claiming
No source gives outcome data for hints or assistants. Our own design is **Built, not yet measured**: the pilot (S11) will measure time stuck and completion from the numbers now saved in the receipts.

## Gaps this leaves (next rounds)
- Partly worked steps inside the lab (S3).
- Export and import of progress between devices (needs REQ-0203 answered).
- A model-based tutor is not planned; if wanted, it is an owner decision with a data-handling question first (HTB says data may be used for training).
