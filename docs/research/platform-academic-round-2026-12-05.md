# Research note: academic round for cp76 (platform, 2026-12-05)

Standing rule: every round researches the latest academic material and fills gaps, with the objective of making the academies number one after launch, better than Hack The Box and TryHackMe, with the same methods, Range and technology in every academy. Searches (opened 2026-12-05): practical assessment in cybersecurity; automated generation of cyber exercises and ranges; dynamic ranges. Most excerpts came through search results, not full text; limits are stated.

| Claim | Source | Label | Limit |
|---|---|---|---|
| Language-model attacker agents captured about 41% of flags (67 of 164) across eight scenarios of an open research range, and the authors argue that static ranges, including professional ones, need language-model attackers and defenders to stay a fair test; adding defender agents cut attacker success to between 0% and 55% across scenarios | Dynamic Cyber Ranges, arXiv 2604.24184 (27 Apr 2026) | read, search excerpts | Excerpts were partly garbled; the paper lists Hack The Box Pro Labs among the environments it discusses, but the sources read do not give an HTB-specific result |
| Treat the model's output as a proposal; ground it in deployable resources and validate by execution. In that work all 226 generated scenarios completed the pipeline | ScenarioForge, arXiv 2611.21579 (16 Nov 2026) | read, abstract and outline | Concerns hosted machines (containers), not browser simulations |
| Generate SOC exercises from a declarative model; limit the language model to chosen text fields (seven alert descriptions in the reference case); validate consistency before use | Model-Based Authoring of SOC Simulation Exercises, arXiv 2611.14227 (Nov 2026) | read, excerpts | Reference implementation only; no learner study seen |
| Automated multi-hop range construction with verifier-derived milestones (5,541 trajectories) | RangeFactory, arXiv 2608.09526 (Aug 2026) | read, abstract | Built to train and test attack agents, not human learners |
| Automated assessment of hands-on cyber exercises is often superficial, judging only whether the answer is right; deeper, process-based assessment is rare. Command-history graph models were compared using 46 students at two universities and 22 instructors | Weiss, Locasto and Mache (2016) as cited in arXiv 2307.10260; arXiv 2112.02053 | read, excerpts | Older work; not about browser labs |
| Constraint-based synthesis of enterprise exercise scenarios | Automated Generation of Cybersecurity Exercise Scenarios, arXiv 2604.01079 (Apr 2026) | not re-read (title and citation only) | Read before relying on it |
| "Automated state scoring is more reliable than human grading" | Assessment vendor web pages | vendor, not used as evidence | Marketing; no study cited in the pages read |

## What this changes: five rules for every academy's labs (the Range doctrine)

1. **Proposals, then deterministic checks.** Anyone (a person or a model) may propose a lab. It ships only if deterministic checks accept it. Built: `tools/range/engines.json` plus the conformance and investigation tests.
2. **Static content decays against agents.** Every lab needs per-learner variation and objectives that test judgement, not one flag to find. Built into both engines (seeded variants; the investigation lab gives each learner a different account, address and file).
3. **No generative model at play time.** Models may help author text; nothing generative runs while a learner plays. That keeps labs free to run, reproducible and verifiable, which is our edge over a hosted-agent range.
4. **Assess process, not only outcome.** The investigation receipt already requires citing the records that prove a finding. Next: record the order of actions, so we can report how a learner got there.
5. **The same platform in every academy.** Lab types by academy: architecture, capacity (built, Level 3 and 4); cyber, capacity (agent cascade, built) and investigation (Level 4, engine and first scenario built, page next); aigov, capacity (sweep on kernel 0.1) and investigation (incident review, proposed); aibiz, a decision lab (seeded business scenario judged by a fixed model; not yet specified, to be proposed when that lane starts labs).

## Where "number one" can be won, and where it cannot (stated plainly)
- Can: verifiable receipts, per-learner variation, process-aware assessment, zero running cost, one platform across six subjects. HTB and TryHackMe sell hosted machines and, now, an AI coach or agent testing; none of the sources read describe receipts a server can re-run for a learner.
- Cannot yet: lab count (we have four labs; HTB claims over 1,500, unverified) and real machines (our Range simulates; browser machines are planned in the cyber range plan).
- Not measured: whether learners learn more with us. A pre and post study design is the next academic round's topic, because "best" needs outcome evidence.

Not done: OffSec, Immersive and pwn.college review; learning-outcome measurement design.
