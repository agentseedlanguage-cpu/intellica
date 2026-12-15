# Cyber Level 2: replay labs, 2026-12-14

Lane: cyber. Checkpoint: cp102. Evidence level: E0 (a record of what was used). "Not re-read" means cited from earlier reading and to be rechecked before launch.

## Finding
Level 2 already contains every lesson pack the upgrade spec v3 asks for (model pipelines, fine-tuning and adapters, privacy and logging, external exam orientation, secure API design, web application security). What was missing was the spec's runnable labs (section 7.4 and 7.5): learners could write about injection, MCP trust and RAG poisoning but could not run a fixed case set and prove a defence.

## Built
| Lab | Spec lab | What the learner does |
|---|---|---|
| Injection replay | L2-R1 | Replays eight inputs through a toy agent; chooses separation, action policy, approval limit and secret handling until every planted instruction is stopped and legitimate requests still work |
| MCP trust inspector | L2-R2 | Replays nine calls; chooses identity, audience, expiry, revocation, scope, schema and tool-pinning checks so each attack fails closed |
| RAG and memory poisoning bench | L2-R4 | Stops a planted instruction and a cross-tenant leak, including long-term memory and deletion that reaches every copy |

All three are deterministic mocks with seeded data. They model decisions, not a real agent, server or index, and each page says so. They produce a result code that records what was run; it is not signed.

## Sources behind the cases (not re-read for this checkpoint)
OWASP Top 10 for Agentic Applications 2026 (goal hijack, tool misuse, memory and context poisoning); the Model Context Protocol authorization guidance (audience-bound tokens, no token passthrough, server identity); OWASP LLM guidance on prompt injection and vector and embedding weaknesses. Figures in the cases are invented.

## Not built (later checkpoints)
L2-R3 and L2-R7 are covered by the existing API test bench and redaction workbench. L2-R5 (sandbox policy simulator), L2-R6 (supply-chain verifier) and L2-R8 (release gate) remain.
