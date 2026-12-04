# AI platform and agent architecture

## 1. AI system catalogue

Register each model and AI feature with owner, provider, model/version, purpose, data classes, user groups, tools, intended use, prohibited use, evaluation suite, risk tier, human oversight, fallback, cost/latency objectives and retirement trigger.

## 2. AI gateway

All model access passes through a gateway that handles provider routing, version pinning, credentials, privacy filters, prompt/template version, quotas/budgets, rate limits, content policy, telemetry and fallback. No browser or agent calls provider APIs with embedded long-lived secrets.

## 3. Retrieval and knowledge

RAG indexes are derived from approved versioned content. Each retrieved passage has source ID, version, access policy, date and provenance. Retrieval enforces learner/tenant permissions before ranking. Citations resolve to the exact version used. Stale or withdrawn sources are removed from retrieval. Vector stores are not authoritative records.

## 4. Tutor and learning coach

Tutor roles: explain concepts, ask Socratic questions, provide graduated hints, critique learner artefacts, suggest remediation and create transfer prompts. It must cite course/source material, disclose uncertainty, avoid fabricating citations and allow learner disablement. It cannot reveal hidden summative answers. Learning coach may recommend plans but learner controls decisions. Unaided checkpoints measure independent capability.

## 5. Agent runtime and tool gateway

Every agent has an identity, owner, purpose, model, prompt version, allowed tools, data scope, tenant, execution sandbox, budget, rate limit, expiry and audit trail. Tool calls pass independent policy checks; model intent is not authorisation. Use capability-scoped short-lived tokens, schema validation, egress control and human approval for consequential actions. Agents cannot mint broader credentials, alter their own policies or bypass approval.

## 6. Memory

Memory is purpose-bound, provenance-labelled, inspectable, correctable and governed by retention. Distinguish user profile memory, session context, task state and retrieval corpus. Apply poisoning controls, access checks and tenant isolation. User can disable/clear permitted memory; deletion respects legal holds and source retention policy.

## 7. Evaluation

Maintain offline and online evaluation: task success, factuality/source fidelity, citation correctness, refusal/safety, prompt injection resistance, tool policy adherence, data leakage, latency, cost, user outcomes and subgroup error where appropriate. Use golden sets, adversarial sets, human review and production drift monitoring. A model/provider update requires regression before rollout.

## 8. Agent threat coverage

Test goal hijack, direct/indirect prompt injection, tool misuse, identity/privilege abuse, agent supply chain, unexpected code execution, memory/context poisoning, insecure inter-agent communication, cascading failure, human-agent trust exploitation and rogue agents. Provide kill switch, budgets, containment, audit and incident response.

## 9. Consequential decisions

AI may assist formative feedback, authoring, triage and evidence extraction. Humans retain authority for payments, high-stakes grades, credentials, appeals, moderation sanctions and employment-impacting recommendations. Where automated decision support is used, provide explanation, contestability and human review.
