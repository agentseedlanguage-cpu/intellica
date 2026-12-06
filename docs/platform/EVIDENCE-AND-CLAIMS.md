# Evidence levels and the claims register

Owner: platform lane. Written cp80, 2026-12-06. The single home of the topic "evidence-and-claims". Answers REQ-0002 (the second state vocabulary from cp66) and implements the owner's instruction of 2026-12-06: no claims before launch; build now so that claims can be made honestly later.

## 1. Two questions, two scales (the answer to REQ-0002)

The owner's five design states answer "where is it": Built live, Built not live, Specified, Planned, Decision needed (and Dropped). They stay exactly as they are. cp66 added a second list, `Target-defined, Specified, Implemented, Verified, Operationally-validated, Independently-assured`. Read closely, it mixes two things: its first three repeat the design states (and "Specified" appears in both lists), while its last three answer a different question, "how well is it proven". That second question deserves its own scale. So:

| cp66 word | Decision |
|---|---|
| Target-defined, Specified, Implemented | Dropped as states: they duplicate Planned, Specified and Built |
| Verified | Becomes evidence level E2 (Tested) |
| Operationally-validated | Becomes E4 |
| Independently-assured | Becomes E5 |

Evidence levels (the scale is the claim-and-evidence ladder used in current work on assuring software that uses language models, extended upward for operation and independence):

| Level | Name | What exists | The strongest honest statement | Typical failure to avoid |
|---|---|---|---|---|
| E0 | Claimed | We say so | Nothing public | Saying it anyway |
| E1 | Demonstrated | A worked example or demo on illustrated cases | "It can work, as these cases show" | Cherry-picking; no denominator |
| E2 | Tested | Automated, repeatable checks pass in a clean copy, on frozen inputs, limits stated | "It behaves as specified under these tests" | Tests that cannot fail; hidden harness effects |
| E3 | Reviewed with people | The owner or an independent expert reviewed it against the acceptance checklist, or real learners piloted it and were observed | "People who know the field judged it sound" | A friendly reviewer; no written criteria |
| E4 | Operationally validated | Live for real learners; outcomes measured over time with a stated method and denominator | "Learners achieve X, measured this way, over this period" | Survivorship; no comparison group; unstated method |
| E5 | Independently assured | A third-party audit, accreditation or independent study | "An independent body found Y" | Paying for a badge that proves nothing |

A row in the state register can carry both: for example "Built, not live" and E2. Until the register is generated, the evidence level is stated in the handoff next to each state change, written like `(E2)`.

## 2. Claims

A public claim is any statement a reasonable reader would take as an objective fact about us: a count, a capability, a comparison, a ranking, an outcome, or a credential. Rules from the regulators' practice (read 2026-12-06, not legal advice):

- You need the evidence before you publish the claim, and you are responsible for what a reasonable reader takes from it, including what is only implied (US Federal Trade Commission substantiation policy).
- An unqualified superlative is treated as a comparison with every competitor; "number one" is usually read as best-selling and then needs sales or market-share evidence; a ranking from an independent party needs its source and basis stated; comparisons must be like for like and verifiable (UK Advertising Standards Authority and its higher-education rulings).

So each claim type has a minimum evidence level in `docs/registry/claims.json`:

| Type | Minimum | Also needs |
|---|---|---|
| count | E2 | Computed from the repository. Only gold labs count. Never state a target as a count |
| capability | E2 | The capability must be live for the public before the claim is published; limits stated beside it |
| comparison | E3 | Named comparators, like for like, a metric, a method, a date |
| superlative | E4 | The same basis as a comparison |
| outcome | E4 | A study design and denominator; a consent basis for the data |
| credential | E5 | A named body and a document |

Statuses: draft, blocked (has blockers), substantiated (evidence meets the minimum), published (substantiated, no blockers, and a review date in the future, because claims go stale).

## 3. How it is enforced

`node tools/check-claims.mjs` (in `npm test`): checks the register; computes the gold lab count from the registry; scans public marketing pages and fails on any risky phrase that was not there when checking began (the baseline written at cp80). Lesson bodies, labs and examples are scanned only at the launch gate: `node tools/check-claims.mjs --strict` fails on every unreviewed older phrase, every draft or blocked claim whose phrase is in use, and any published claim whose evidence has slipped. The strict run is the launch worklist; run it before any public launch step.

Lanes do not edit the register. If you need a phrase, rephrase it, or open a request to platform with the claim, the evidence you hold and its level.

## 4. Evidence to start collecting now (so claims are possible after launch)

- Counts: nothing to do; the registry computes them.
- Capability: keep tests for every capability a lab or page relies on (the golden and conformance tests are the model).
- Comparison: date-stamped, like-for-like feature and lab comparisons with named competitors, repeated each research round (the competitive notes in `docs/research/` are the start; they are E1 until a method is fixed).
- Outcome: needs a design before launch, because the data cannot be collected afterwards. Minimum: a pre and post task per academy, consent wording, a retention rule. This is a decision for the owner (a request when ready).
- Credential: none is claimed; no academy credential is issued.
- Jurisdiction: the rules above come from the US and the UK. Which markets we sell into decides which rules bind. Not legal advice: take advice before launch.

## 5. Open items

- Evidence level as a column in the state register (when the register is generated).
- A reviewed-phrases workflow at launch: each older phrase gets a verdict in the register's `reviewed` list.
- An outcome measurement design (next research round).
