# Cyber lane research for the Level 2 sandbox, supply-chain and release-gate labs, 2026-12-17

Labels: **read** (page read in full by fetch on the date), **title only** (seen in search results), **known** (earlier rounds).

| Source | Date | Label | What the labs take from it |
|---|---|---|---|
| CSO Online, "AI agents can escape sandboxes without ever breaking them" (reporting Pillar Security's disclosures about Cursor, Codex CLI, Gemini CLI and Antigravity) | 2026-07-21 | read | Four patterns: denylist sandboxes, workspace config files that act as code, command allowlists that trust names over invocations, privileged local daemons. Sandbox lab case X7 (a file a trusted tool runs later) and control "execution triggers need approval". |
| WorkOS blog, agent sandbox egress defaults (vendor post that also promotes its own products) | seen 2026-12-16 | read | Setup phases can keep open internet while the run phase is locked; a proxy that is not started leaves rules inert; allowlists beat a blanket toggle. Sandbox lab cases X4 and X8 and the blunt "block all network" control. |
| VentureBeat, Shai-Hulud worm and valid provenance (keyv incident, article of 2026-08-05) | 2026-08-05 | read | An attacker took a maintainer's account and released through the maintainer's own workflow, so provenance verified. Mitigations named: release-age delay, install scripts off by default, phishing-resistant publisher MFA, short-lived scoped tokens. Supply-chain lab case P6 and the cooldown and scripts controls. Counts from the article (Aikido, JFrog) are the article's figures, not re-verified. |
| Anthropic engineering, "How we contain Claude"; The New Stack, "Securing AI agent sandboxes"; CSA research note on evaluation containment risk (2026-08-08) | 2026 | title only | Context only; not used for any figure. |
| Model signing with Sigstore (Red Hat, Google security blog) | 2025 | title only | Known background for the signature control on model artifacts. |

## Design notes
- Each lab has one deliberately over-broad control (block all network, freeze every update, fail on every warning). It stops attacks but breaks legitimate work, so the only passing answer is the precise one.
- Every lab states that it models decisions with made-up data. The sandbox lab is labelled a deterministic mock and does not claim to prove any container boundary.
- A lesson point carried by the labs: valid provenance says who built an artifact and where; it does not say the build was wanted.

## Open
- Re-read Pillar Security's own disclosures before any lesson quotes their findings directly.
- Tie the three labs into the Level 2 lesson text and quizzes in a later cp.
