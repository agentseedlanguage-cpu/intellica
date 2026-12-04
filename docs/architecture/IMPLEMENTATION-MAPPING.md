# Current implementation to target architecture mapping

**Source:** uploaded `intellica-main (8).zip`, inspected 2026-12-03. This describes repository structure, not deployed production state.

| Current area | Current responsibility | Target transition |
|---|---|---|
| `site/`, `site/kit/` | Public pages, shell, training UI | Experience plane with role-specific accessible workspaces and API contracts. |
| `tools/build-*.mjs` | Site/academy/course generation | Schema-validated content release pipeline and signed immutable packages. |
| `tools/*academy/` | Academy metadata, levels, sources | Academy/Curriculum domain with competency/course contracts and ownership. |
| `training-private/` | Private lesson sources | Versioned authoring packages, reviews, source/asset manifests. |
| `tools/*-course.mjs` | Course engine/build modules | Learning domain; replace source-text patching with typed config/extensions. |
| `tools/range/` | Deterministic simulator/judge/receipt | Range domain; strict schemas, seed/version binding, browser/server parity and adapters. |
| `tools/aigov-range/` | Governance pack inspector | Domain-specific Range engine using common evidence envelope/fidelity. |
| `tools/cyber-tools/` | Cyber utilities/lab kit | Cyber challenge packages and local runner. |
| `worker/pay-api.js` | Orders, AI receipt, review, key claim | Commerce/Entitlement; correct approval state, idempotency, webhook validation. |
| `worker/cert-api.js`, `worker/vc.js` | Completion and credential code | Assessment/Evidence/Credentials; separate completion, assessed achievement and certification. |
| `worker/board-api.js` | Leaderboard | Community domain with seasons, teams, integrity and moderation. |
| `functions/` | Pages Function wrappers | API adapters delegating to domain services/contracts. |
| `tools/deploy.mjs`, `assemble.mjs`, `manifest.mjs` | Build/fingerprint/deploy | Operations with IaC, SBOM, provenance, runtime secrets, staged release and SLO checks. |

## Verified source discrepancies

- `worker/pay-api.js`: AI positive receipt currently sets `paid`; review-state claim returns course key.
- `tools/range/kernel.mjs`: receipt hash canonicalises model, workload, injects, duration and scenarios; seed is outside hashed input.
- `tools/range/test-kernel.mjs` exists but is not included in `package.json` `test` script.
- Quiz linter is invoked without `--strict` in `npm test`.
- Deployment history describes temporarily writing secret values into tracked worker files; inspect current script and remove this pattern in favour of runtime bindings.
- Course engine modules use source text replacement for customisation; replace with explicit configuration/extension contracts.

## Migration rule

Do not replace working components merely to match diagram labels. Add contract tests, implement target seam, migrate consumers incrementally, compare output/evidence, then deprecate old path. Preserve course IDs, credential IDs, learner records, offer IDs and URLs unless a versioned migration is approved.
