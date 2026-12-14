# Research round for cp99: rebrand to the Software Engineering Academy (2026-12-14)

Evidence labels: **read (abstract)** = the abstract page was opened and used, not the full text; **title-only** = only the title and listing were seen in search results.

## What was found
- **Read (abstract):** arXiv 2606.12986, "The Rise of AI-Native Software Engineering". A PRISMA-inspired systematic review of 48 studies (2016 to 2026), found with a four-agent search workflow and checked against primary sources, with a conceptual framework and competency model. Argues human effort is shifting toward specification, verification and orchestration, and that the scarce teachable capability is judgment rather than code production. Reports contradictory, context-dependent productivity evidence (cited: a 55.8% speed-up on a bounded task, about 19% slower for experienced developers on mature codebases, about 40% of generated programs vulnerable in security-sensitive tasks). Recommends a four-phase curriculum roadmap: restrict AI in early fundamentals, open it up for collaboration later, and use AI-resilient assessment (oral defences, process evidence, reflective logs). Limits: a review of mixed-quality studies; the figures are cited from other work.
- **Read (abstract):** arXiv 2609.04681, a 2026 synthesis (not new experiments) on reliability, verification and cost in the agentic software development lifecycle. Cites cumulative effects falling from +180% on commits to +50% on projects and +30% on releases, and 44% of agent-produced code surviving into user commits; proposes four unvalidated constructs (Production-Qualified Change, a Verification Tax, an autonomy budget, a control plane) and argues test volume is a weak assurance measure. Limits stated by the author: not a systematic review, numbers from different populations and settings, a cost forecast that is a planning signal.
- **Title-only (from this and earlier rounds):** arXiv 2608.05898 (syllabus analysis, seen in the cp92 note), 2609.29473 and 2607.29610 (seen in the cp92 note), 2603.09599.

## Decisions taken from it
1. The name and the level names say software engineering, with the agent era inside the levels rather than as a separate bolt-on: Level 4 is "Engineering with Agents", not "Agentic AI".
2. The overview thesis now leads with design-first, staged build, the human in the loop, evidence over opinion and checking agent output against sources. None of the numbers above is quoted to learners.
3. The new lessons planned next put verification cost, specification, delegation and oral defence into the curriculum: "Verification tax and Production-Qualified Change" (Level 4/5), "Defend your work: oral walk-through" (Level 6 and assessment), "Specification before delegation" (Level 4). These are proposals until written.
4. The review's advice to restrict AI early matches the do-it-now tasks (try first, help after a miss); it is a design reason, not a result about our learners.

## Gaps left
- Both papers are reviews or syntheses of other studies; no outcome data for any course design, ours included.
- The title-only items should be opened before they are cited to learners.
- The address, certificate and footer switch (REQ-0205) is not done.
