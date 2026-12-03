# 5. Building block view

## 5.1 Level 1: the system

```
 repo ──(npm run sync)──> generated files ──(assemble)──> dist/ ──(deploy)──> Cloudflare Pages: meeting-mind.com
                                                                          └─ Functions: /api/board  /api/cert  /api/pay  ── D1, Workers AI, secrets
```

| Block | Folder | Responsibility |
|---|---|---|
| Shared shell (kit) | `site/kit/` | Tokens, shell CSS/JS, markdown renderer, theme init. Versioned (`VERSION`), copied into each product by `sync-kit`. |
| Company site | `site/` | Home, training, academies, consulting, industries, verify-site. |
| Product sites | `products/<name>/site/` | One static site per product, assembled under `/<name>/`. |
| Build tools | `tools/` (about 60 files) | Generators, checks, tests, deploy. |
| Course sources | `training-private/<course>/` | Lesson source in compact format. |
| APIs | `functions/api/*`, `worker/*` | Board (leaderboard), cert (certificates), pay (purchases). |
| Documentation | `docs/`, `CLAUDE.md`, `CHECKPOINTS.md` | Architecture, plans, history, state transfer. |

## 5.2 Level 2: build tools by concern

| Concern | Files |
|---|---|
| Assemble and fingerprint | `assemble.mjs`, `manifest.mjs`, `sync-kit.mjs`, `prerender.mjs` |
| Pages and catalogue | `build-training.mjs`, `build-catalog.mjs`, `catalog-html.mjs`, `training-shell.mjs`, `my-courses-html.mjs`, `lab-html.mjs` |
| Academies | `build-cyber-academy.mjs` + `cyber-academy/`; `build-arch-academy.mjs` + `arch-academy/` (`levels`, `meta`, `sources`, `data`); `build-ai-business-academy.mjs`; `build-consulting.mjs`; `build-industries.mjs` |
| Course engine | `build-course.mjs` (encrypt, emit, dispatch to each course), `cyber-course.mjs` (shared engine files and helpers), `foundations-course.mjs`, `level-course.mjs`, `agent-course.mjs` |
| Per course | `*-health.js` (pure checks), `*-tools/` (practice tools), `test-*.mjs` |
| Access | `code.mjs` (COURSES list, access codes), `course-code.mjs`, `course-check.mjs` |
| Quality gates | `check.mjs`, `check-links.mjs`, `check-cyber-claims.mjs`, `check-*-academy.mjs`, `browser-test.mjs` (Playwright) |
| Release | `deploy.mjs`, `deploy-lib.mjs` (pure, tested), `deploy.config.json`, `doctor.mjs`, `serve.mjs` |

## 5.3 Level 2: the course engine pattern

`cyber-course.mjs` holds the shared browser engine files (`engineFiles`), the compact lesson parser (`fromCompact`) and `slug`. `foundations`, `level` and `agent` modules import them and adapt wording by `replaceAll` on the engine source (a text patch, see risk R-07). `build-course.mjs` calls each module's `load(SITE)` and `buildOne(...)` with that course's derived key. The newest instance is `agent-course.mjs` (Level 4).

## 5.4 Where the per-course registries are (the coupling map)

Adding or changing a course touches these shared places. This is the main reason independent chats collide (risk R-01):

| Shared place | What a course adds |
|---|---|
| `tools/build-course.mjs` | An import block and a `buildOne` call |
| `worker/pay-api.js` | Entry in `OFFERS` (price, welcome and learn paths) |
| `worker/cert-api.js` | Entry in `ISSUABLE` (lessons, sections, checks, questions) |
| `tools/code.mjs`, `tools/test-code.mjs` | Entry in `COURSES` and the expected list |
| `site/training/catalog.json` | Modules, lab, outcomes, `course` block, `prices` |
| `site/kit/shell.js` (about line 107) | Course path list for navigation |
| `package.json` | Test script entry; sync chain if a new generator |
| `tools/browser-test.mjs` | Cases for the course |
| `tools/arch-academy/*` or `cyber-academy/*` | Level status, evidence, counts |

Proposed target (ADR-015, ADR-018): each course declares itself in one manifest file `courses/<id>/course.json` (price, certificate rules, paths, catalogue fragment, owner), and the shared files read a generated registry instead of being edited by hand.

## 5.5 Academies and courses (read from `site/training/catalog.json`, 2026-12-02)

| Academy | Courses (id, price list in US$) | State |
|---|---|---|
| Architecture | L1 software-architecture-foundations 149; L2 arc42 129; L3 quality-decisions 199; L4 agentic-architecture 249; L5 architecture-governance 299; L6 lead-architect 399; bundle 999 | Courses built and enabled; Range and quiz repair in progress (arch lane) |
| Cyber Security | L1 cyber-foundations 199 (12 lessons); L2 cybersecurity 399 (28 lessons today, to be trimmed to the Level 2 set); L3 to L6 not built | L1 and L2 built; the rest planned behind the Range plan |
| AI Governance | L1 ai-governance-foundations 199 (12 lessons); L2 to L6 designed | L1 built; the rest in the aigov lane |
| AI for Business | ai-agents-business 249, data-analytics 199, software-development 299, digital-marketing 149, project-operations 199, entrepreneurship 149 | Academy and course pages built; course engines not yet enabled |

## 5.6 Range and machines (specified; kernel v0 built)

- **Range kernel** (`tools/range/kernel.mjs`, built, not yet in `npm test`): seeded deterministic simulator, judge, receipt, variants. Runs in a Web Worker in the browser and in Node on the server for re-runs.
- **Katas and workbenches** (T0, T1): small kernel scenarios per lesson. The three Level 1 cyber practice tools are the first, not yet seeded.
- **Machine lab** (T2, specified): browser emulator, chunked immutable images, virtual network between guests, per-learner seed injection, challenge tokens from a Worker.
- **Enterprise mocks** (T3), **own-machine lab kit** (T4, `tools/cyber-tools/lab-kit.mjs` exists), **cohort live-fire** (T5, revenue-gated).
See `docs/platform/CYBER-RANGE-PLAN.md` for tiers, parity matrix and the prototype gate.

## 5.7 Entitlement (specified)

Accounts (D1) record enrolments and subscription periods. A Worker releases a course's decryption key to a signed-in learner with an active entitlement; one-off purchases keep the access-code route and remain perpetual. Lessons stay static ciphertext (ADR-022).
