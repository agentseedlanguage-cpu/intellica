# Research note: lab quality and workshop craft, round for cp77 (platform, 2026-12-06)

Standing rule: each round researches the latest academic material. This round asks what makes a hands-on lab good enough to compete on experience, because the owner wants to reach more than 1,500 labs and has decided that quality of experience is the focus. Opened 2026-12-06. Most were read as search excerpts.

| Claim | Source | Label | Limit |
|---|---|---|---|
| Cyber range exercises for novices should be broken into clear steps; support is scaffolded then faded; a six-principle design approach was tested with six crisis units (29 people from small firms in France), including when a briefing video is shown (start or mid-exercise debrief) | Complex yet Attainable? Designing Better Cyber Range Exercises (about 2024) | read, excerpt | Small study; incident-response table-top, not a technical lab |
| A browser-based security tabletop uses an eight-step support progression (wait and observe, ask for self-explanation, targeted questions, analogies, remove red herrings, narrow the scope, partial solution), escalating only when needed and fading once mastery shows | AgentBnB, arXiv 2511.00265 (Nov 2025) | read, excerpt | Uses a language model for the support; we use authored hints with the same ladder |
| An AI tutor should escalate and fade based on what the learner does (contingency); static support suffers the expertise reversal effect | Adaptive Scaffolding Needs Contingency, arXiv 2609.22993 (Sep 2026) | read, title and reference list only | Findings not read; the idea (contingent support) is used, not its numbers |
| A session works as instructor-led preparation, a controlled demonstration, guided hands-on investigation, interpreting technical evidence, then structured reflection and debrief | MoonPhase, Education Sciences 16(11) 1921 (Nov 2026) | read, excerpt | Engineering courses; questionnaire evidence |
| Good platforms align learning outcomes, activities and assessment, and scaffold with guided entry, hints, progressive difficulty and fading | From CTF to Competence, Applied Sciences 16(12) 6100 (2026) | read, excerpt | A review of design principles, not an outcome study |
| Hands-on labs raise practical skill but are hard to scale because of preparation effort, class management and feedback | Turning CVEs into Educational Labs, arXiv 2509.10488 | read, excerpt | Reference list of earlier studies, not a new trial |
| Labs should feel doable ("I can do this"), be modular, and be easy for instructors to use | Eureka! Inquiry-Based Laboratories (NSF) | read, excerpt | Older; a design statement |

## What this changes

1. **Lab card standard** (`tools/range/lint-labs.mjs`): outcomes with action verbs, a hint ladder from question to partial answer, a rule for fading support, a worked solution, per-learner variation, receipt-recorded process, and a facilitator guide.
2. **Contingent hints.** Each hint says when it unlocks (time without progress, failed submissions, on request); the fade rule says when help stops volunteering.
3. **Frame, show, do, debrief** as the facilitator structure with time boxes that must add up. This follows the evidence and, more to the point, the owner's twenty years of delivering workshops; the owner decides the final structure.
4. **Scale without chaos.** Per-lane registries and a scaffolder let each lane add labs without touching shared files; only gold labs count toward the public total. The preparation burden the literature names is the thing the factory removes.
5. **The differentiator is craft.** Competitors compete on count and hosted machines. A facilitator-grade card on every lab is rare in what I have seen, but I have not audited their labs, so this stays a hypothesis until a lab-by-lab comparison is done.

Not done: outcome measurement (pre and post), a lab-by-lab comparison with HTB and TryHackMe content, OffSec, Immersive and pwn.college.
