# Lab acceptance checklist: the workshop-grade standard

Owner: platform lane (draft, cp77). The single home of the topic "lab-quality". The owner delivers technical workshops professionally and will test every lab personally; this checklist is the draft of what that test looks for. The owner's changes to it override this draft, and a lab is gold only when it passes both parts.

## Part A: the human test (about 15 minutes per lab, run as a learner, then as a facilitator)

Mark each line pass or revise, with one sentence of evidence. Record the result in the lab's handoff.

1. **First minute.** I know what I am doing, why it matters and what done looks like, without reading a wall of text.
2. **Friction.** I can start in under ten seconds. Nothing asks me to sign up, install or configure before I learn something.
3. **Response.** Every action I take shows me a change within a second, and tells me what changed.
4. **Productive struggle.** When I am stuck, help arrives as a question first, then a clue, and an answer last. It arrives when I need it, not before. After I succeed a few times, it stops volunteering.
5. **Evidence over guessing.** The lab rewards me for showing why, not for lucky answers. A right answer without proof is visibly worth less.
6. **Transfer.** I leave with an idea I can use on a different system, not only a solved puzzle.
7. **Variation.** A colleague and I get different data, so we cannot just trade answers.
8. **Truth.** Nothing is wrong, misleading or unfair. Invented companies, people and numbers are labelled Illustrative. Real standards and techniques are named correctly.
9. **Honest time.** The stated minutes match what it took me.
10. **Access.** Works by keyboard; no meaning carried by colour alone; text is readable; works on a phone for reading and on a laptop for doing.
11. **Facilitator test.** As a facilitator I can run it with twenty people using only the card: a frame that sets the scene, something to show, a doing phase with time, and debrief questions that surface what people actually thought. The listed misconceptions are ones I would really hear.
12. **My name on it.** I would put my name on this in front of a room of twenty practitioners.

## Part B: the automated gates (all run in `npm test`)

- Registry and conformance: the lab is registered, declares its engine, is deterministic and produces a v1 receipt (`tools/range/test-conformance.mjs`).
- Card lint: `node tools/range/lint-labs.mjs` reports the lab as gold (outcomes, hint ladder, fade rule, walkthrough, seeded variation, facilitator guide, time boxes, receipt process).
- Golden: the engine behaviour the lab relies on has not changed (`tools/range/test-golden.mjs`).

## The design behind it (research, cp77 round)

Outcomes, activities and assessment are aligned (what the card says you will do is what the receipt measures). Support is scaffolded and faded, and in the best current work it is contingent: it escalates when the learner is stuck and fades when they succeed (arXiv 2609.22993; arXiv 2511.00265). A session follows prepare, show, guided doing, interpret the evidence, reflect (Educ. Sci. 16(11) 1921), which is the card's frame, show, do and debrief. Evidence labels and limits: `docs/research/platform-lab-quality-round-2026-12-06.md`.

## Owner decisions this checklist waits on

See the decisions list in the cp77 handoff: the session structure (frame, show, do, debrief) and what the public counts as a lab.
