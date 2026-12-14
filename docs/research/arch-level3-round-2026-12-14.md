# Research round for cp98: Level 3 tasks (2026-12-14)

Evidence labels: **read (abstract)** = the abstract page was opened and used, not the full text; **title-only** = only the title and listing were seen in search results.

## What was found
- **Read (abstract):** arXiv 2603.28914, can a language-model tool help analyse quality-attribute scenarios in architecture evaluation. It compares an ATAM exercise in a university course (students propose scenarios, experienced architects review) with the architects' results and a Copilot output. The authors report the tool "produces in most cases better and more accurate results" on risks, sensitivity points and trade-offs and "significantly reduces the effort"; they call the findings initial. The abstract gives no numbers or sample sizes. Relevance: supports teaching learners to use a model for a first draft of a review and to check it (task 3-19), without claiming the draft is right.
- **Read (abstract):** arXiv 2603.13724, how agent-based coding tools write tests. 2,232 commits with test changes from one dataset (AIDev). The abstract reports AI authored 16.4% of the commits that add tests; AI tests are longer, have more assertions and lower cyclomatic complexity, and contribute coverage comparable to human-written tests. Limits: v1 preprint, one dataset. Relevance: coverage alone does not tell whether tests can fail for the right reason; this is the case for the planned Level 3 lab "Test the tests" and for tasks that ask what a check can fail on (3-13, 3-15).
- **Title-only:** arXiv 2507.12488, 2606.16842 (a project-based course on AI-enabled systems), 2506.00150 (ATAM scenarios with LLMs), 2105.09595, SEI software architecture design and analysis course page, 2605.22175, 2606.18168, 2602.07900, 2510.10551 (how students use generative AI for testing, observational). Not opened.

## Decisions taken from it
1. One task per lesson (20), set in the ClinicBook case, two rounds each; numeric trade-off lessons (latency, availability, options, review planning, debt) are `choose` tasks with limits you can check by arithmetic, and a second round that changes a limit so the answer changes.
2. Tasks 3-19 and 3-20 teach checking an LLM-drafted option analysis and writing a decision an agent can follow and a build can check; neither claims the model is better or worse.
3. No claim in learner-facing copy comes from the two abstracts.

## Gaps left
- Abstract-only reading, small or single-dataset studies, no learner outcome data for any of this.
- The title-only items should be opened before they are cited.
- The Level 3 lab "Test the tests", new lessons for Level 3 (six planned) and the Level 3 course (not in the arch lane for the lessons themselves) are later steps.
