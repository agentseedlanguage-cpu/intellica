# Cyber Level 5 (red teaming and assurance): frontier and competitor research, 2026-12-08

Lane: cyber. Checkpoint: cp84. Evidence level: E0 (a record of what was read). "Read" means the page text was fetched on the date shown; "seen" means only a search-result title or snippet; "not re-read" means cited from earlier reading.

## Frontier facts used in the lessons

| Fact | Source | Status |
|---|---|---|
| OWASP Top 10 for Agentic Applications for 2026: ASI01 Agent Goal Hijack, ASI02 Tool Misuse and Exploitation, ASI03 Identity and Privilege Abuse, ASI04 Agentic Supply Chain Vulnerabilities, ASI05 Unexpected Code Execution, ASI06 Memory and Context Poisoning, ASI07 Insecure Inter-Agent Communication, ASI08 Cascading Failures, ASI09 Human-Agent Trust Exploitation, ASI10 Rogue Agents | A framework mapping page that lists the ten names (read 2026-12-08); the OWASP page itself was not read | read (secondary) |
| Cloud Security Alliance Agentic AI Red Teaming Guide, August 2025: twelve threat categories (authorization and control hijacking; checker-out-of-the-loop; critical system interaction; goal and instruction manipulation; hallucination exploitation; impact chain and blast radius; knowledge base poisoning; memory and context manipulation; orchestration and multi-agent exploitation; resource and service exhaustion; supply chain and dependency attacks; untraceability). Each has test requirements, numbered sub-tests and actionable steps. Four phases: preparation, execution, analysis, reporting | Documentation mirror of the guide (read 2026-12-08) | read |
| MITRE Center for Threat-Informed Defense, Secure AI v2 (dated 2026-05-06): 45+ new techniques and sub-techniques, 10+ mitigations, 20+ case studies for ATLAS; a technique maturity filter; a monthly release cadence; the first ATLAS Rapid Response Report; threat emulation guidance and code with a planned Caldera integration | CTID project page (read 2026-12-08) | read |
| ATLAS v5.1.0 (Nov 2025): 16 tactics, about 84 techniques and 56 sub-techniques, 32 mitigations, 42 case studies; latest named version v5.4.0 (Feb 2026); 14 agent techniques contributed by a vendor lab in Oct 2025 | A vendor blog dated 2026-08-18 (read 2026-12-08); ATLAS itself not read | read (secondary) |
| Microsoft AI Red Team, "Lessons from red teaming 100 generative AI products" (2025-01-13): red teaming cannot be automated entirely; automation (PyRIT) helps create prompts, orchestrate attacks and score responses; system-level and model-level weaknesses are tested together; red teaming is the first step before measuring, managing and governing risk | Microsoft security blog (read 2026-12-08); the eight lessons themselves were not read | read |
| GIAC and SANS state that four fully AI-focused certifications will be delivered by the end of 2026, naming GIAC AI Security Automation Engineer (GASAE) and mapping to courses SEC535 Offensive AI, SEC545 GenAI and LLM Application Security, SEC595 and SEC598; the announcement page gives no date | GIAC announcement (read 2026-12-08) | read |
| Also seen in search results only: a GIAC offensive AI penetration tester certification (GAIPT), a GIAC AI security platform security certification (GAIPS), and SEC536 "Adversarial AI: Penetration Testing AI Systems" | search-result titles (2026-12-08) | seen, not read |
| Hack The Box AI Red Teamer path, built with Google; the completed path (post dated 2025-12-23) adds AI Privacy and AI Defense modules; a certification was planned for Q1 2026; audience: red teamers moving into adversarial AI, blue teams, architects, risk owners | Provider blog (read 2026-12-08) | read |

## What the research changed in the plan

1. **Test the system, not the model.** The guide and the Microsoft post agree that the unit of test is the deployed agent with its tools, identities and memory. Lesson 2 (reused) already teaches trajectories; the new lessons keep every test tied to an effect on a system, never a model score.
2. **A category list is a coverage map, not a checklist of attacks.** The twelve CSA categories become the coverage grid in lesson 1 and in the lab; the lessons require each cell to say tested, not tested or not applicable, with a reason.
3. **Automation helps, judgement stays.** Lesson 19 (benchmarks and replication) teaches what a scripted harness can and cannot establish, and why a result needs replication on another seed and another build.
4. **Maturity of a technique matters.** ATLAS now marks technique maturity; lesson 7 teaches the learner to label each step in an attack path as demonstrated, feasible or speculative, so a report does not present a proposal as a fact.
5. **Authorization first.** Every competitor path teaches methods; few put written scope, stop conditions and evidence handling first. Lesson 1 and the lab make this the first assessed skill.

## Where learners compare us

Hands-on providers teach adversarial AI through browser or cloud labs and certification exams. Public lesson copy names none of them. What Intellica adds at Level 5 is (a) the engagement discipline (scope, rules, stop conditions, evidence), (b) tests expressed as effects on a seeded system, with receipts, and (c) an audit exercise on someone else's test log. No claim of superiority is made; no outcome data exists.

## Not done

The OWASP page, the ATLAS site and the CSA PDF were not read directly; the lessons cite them as "read (secondary)" or "not re-read". The Microsoft eight lessons were not read, so no lesson quotes them.
