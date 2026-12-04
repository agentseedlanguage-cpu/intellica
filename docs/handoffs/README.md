# Handoffs

One file per checkpoint: `cpNN-<lane>.md`, made from `docs/platform/templates/HANDOFF.md`. This is the only place a chat reports what it did. Do not patch `CHECKPOINTS.md`, `docs/platform/DEVLOG.md` or the research ledger any more (they are frozen history after cp69).

Read by tools: `node tools/docs-brief.mjs <lane>` shows the latest handoff of every lane; `node tools/docs-index.mjs` writes `INDEX.md` here. Rules: `docs/platform/KNOWLEDGE-PROTOCOL.md` section 5.
