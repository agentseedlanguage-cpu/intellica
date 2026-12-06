# Knowledge protocol: how the non-code documents work

Owner: platform lane. Written cp70, 2026-12-03. Binding from the next checkpoint of every lane. This file is the single home of the topic "document-protocol". `CLAUDE.md` carries the short rules; this file carries the reasons, the formats and the checks. Checked by `node tools/check-docs.mjs` and `node tools/check-overlay.mjs`.

## 1. The problem, measured (2026-12-03, repository at cp65 plus overlays cp66 to cp69)

- 130 non-code documents, 781 KB, in 17 folders, plus 15 files at the repository root. Nobody can read them all, so every new chat reads a guess.
- One topic lives in several places: Hack The Box parity in five documents, roadmap and sequencing in five (platform roadmap, three lane plans, the cp66 catalogue), research in six places (ledger, cp66 registers, four lane research folders), history in five logs (`CHECKPOINTS.md`, two lane copies, `DEVLOG.md`, the arc42 amendment log).
- Chats overwrite each other. The cp66 overlay replaced 17 shared documents whole, including `CHECKPOINTS.md` (installed after cp67 to cp69 it would erase their entries). Its risk table gave the numbers R-01 to R-16 and R-20 to different risks than before (every older reference to them became wrong) and dropped R-21 to R-28. It also added a state vocabulary that is not the owner's five states, and created a second research folder and a second architecture folder beside the existing ones.
- Overlays carry their own install notes (a README, an upload-instructions file and an overlay manifest at the repository root), which pile up at the root.
- Two Range engines now exist (`tools/range/kernel.mjs` 0.1 and the architecture engine 0.2) although ADR-024 says one kernel. Nobody was asked; see REQ-0001.

## 2. What the research says (and how each finding is used)

Evidence labels as in arc42 section 1.5. "Read" means the paper or page was opened on 2026-12-03 (a full text or the abstract, stated).

| Finding | Source | Label | Rule it gives us |
|---|---|---|---|
| Coding agents follow a stale instruction file over the code even when they notice the conflict: 90.1% of 720 choices followed the stale file; one sentence giving the code precedence moved this to 91.4% following the code | Xu and Wu, arXiv 2610.30571 (Oct 2026) | read, full text | The precedence sentence is in `CLAUDE.md`; rules (what to do) are kept apart from descriptions (what exists), and descriptions are checked or generated |
| Success depends on whether the needed fact is present when the agent writes; distance does not matter; a stale convention file costs more than no file; check what the agent produced, not what it read | Mohammadi et al., arXiv 2608.16630 (Aug 2026) | read, abstract and results section | Each lane gets a short, role-specific brief with the facts its edits depend on; the overlay check inspects the output |
| 23.0% of 356 repositories had stale code references in their agent instruction files; ordinary documentation-consistency tools find them | Treude and Baltes, arXiv 2606.09090 (Jun 2026) | read, abstract | `tools/check-docs.mjs` fails when `CLAUDE.md` or this file names a path that does not exist |
| LLM-written context files lowered task success by 0.5 to 2% and raised cost over 20%; human-written files gave about +4% (second-hand summary); another study found no effect on completion, only on speed | Gloaguen et al., arXiv 2602.11988; Lulla et al., arXiv 2601.20404; two-agent ablation, arXiv 2607.27250 | read, abstracts and a summary page | More prose is not better. Keep `CLAUDE.md` small and human-approved; no chat pads it |
| Context files are long, hard to read and maintained like configuration | Agent READMEs, arXiv 2511.12884 | read, abstract | Size ceiling on `CLAUDE.md`; it is treated as configuration with checks |
| Agents that write validated JSON patches to a shared structured state, instead of free text or whole documents, are more reliable than plain shared memory, and their writes can be attributed and replayed | PatchBoard, arXiv 2605.29313 v2 (23 Sep 2026) | read, abstract | Shared state is changed only by exact-match patches or by new files, never by replacing a file; every checkpoint is a new attributable file |
| Naive global shared memory causes clutter, write contention and no permission-aware access | Memory in the Age of AI Agents, arXiv 2512.13564 | read, one section | Ownership map (`docs/registry/owners.json`); one writer per document |
| Blackboard-style coordination is being revived for model teams; the open question is who selects what each agent sees | Salemi et al., arXiv 2510.01285 v2; arXiv 2606.10662; arXiv 2610.16120 | read, related-work text | The request board is our blackboard; the brief tool does the selecting by role, so no chat has to guess |
| Specifications are not agent-neutral: handing one agent's specification to another degraded results by agent; length alone did not predict quality; retrieval-based access is advised | arXiv 2608.21208 (Aug 2026) | read, abstract | Handoffs use a fixed short form; a handoff is accepted only if a chat in another lane can act on it cold (section 5) |
| Specifications become the shared substrate of human and agent teams; orchestration sets autonomy levels, quality gates and evidence | arXiv 2609.00252 (Aug 2026); arXiv 2608.20341 (May 2026) | read, abstracts | Specs (target) and state (actual) are separate kinds; gates are executable checks, not prose |
| Long tasks across fresh sessions work with a progress file plus version history; a structured (JSON) feature list resists accidental overwriting better than Markdown | Anthropic engineering, "Effective harnesses for long-running agents" | read, vendor | Handoff front matter is structured; free text goes below it |
| Information hiding (one decision, one home); structure of documents mirrors the structure of teams; reading follows "scent"; common ground is built from shared traces | Parnas 1972; Conway 1968; Pirolli and Card (information foraging); Clark and Brennan (common ground); stigmergy (Grasse; Heylighen) | not re-read (stable references) | One home per topic; lanes own documents; the brief gives a scent trail; checkpoints are traces other chats read |
| Documents classified by what the reader needs to do (learn, do, look up, understand); decisions kept as short append-only records | Diataxis; Nygard and MADR decision records; arc42; ISO/IEC/IEEE 42010 | not re-read (stable references) | The document kinds in section 3 |

Not verified: that these effects hold for our size of repository and our chats. The first test is cheap: from cp71 on, count how many overlays the checks reject and how many collisions the owner reports (target: zero collisions per five checkpoints).

## 3. The kinds of document, and the one home of each

Every document has exactly one kind (listed in `docs/DOCS-MANIFEST.json`, which is the index of everything; `docs/INDEX.md` is the readable version).

| Kind | Answers | Home | Who writes | How it changes |
|---|---|---|---|---|
| rules | What must always be done | `CLAUDE.md` (short), this file (long) | platform | Rarely; by guarded patch |
| state | What exists now | `docs/arc42/A3-design-state-register.md` | every lane, own rows | Exact-match patch of own rows. Planned: generated from handoffs |
| decision | Why it is this way | `docs/arc42/09-architecture-decisions.md` | the lane that decides | Append a row, number from the lane block; never edit or remove a row, supersede it |
| spec | What it should be | `docs/architecture/` (target) and `docs/arc42/` (current design) | platform; academy specs in the academy folder | New or patched, with a state row |
| plan | Order of work for one lane | `docs/<lane folder>/` plan file; cross-lane order in `docs/platform/ROADMAP.md` | the lane | One plan file per lane; the roadmap lists only cross-lane dependencies |
| register | A curated table kept current | risks in arc42 chapter 11; open items in A2; research and standards registers in `docs/research/` | owner lane | Rows added; ids never reused |
| research | Dated evidence behind a claim | `docs/research/<lane>-<slug>-<date>.md`, one new file per research pass | the lane | Never edited after the date; corrections are a new note |
| log | What happened | `docs/handoffs/` (one file per checkpoint) | the lane | New file only. `CHECKPOINTS.md`, the lane copies, `DEVLOG.md` and the research ledger are frozen history after cp69 |
| guide | How to do a task | `docs/platform/WORKING-AGREEMENT.md` (quiz rules), `docs/arc42/A4-how-we-work.md`, lane guides | owner lane | Patch |
| request | One cross-lane ask | `docs/board/REQ-NNNN-<slug>.md` | any lane | New file; the answering lane edits `status` and adds an answer section |
| generated | A view built by a tool | `docs/INDEX.md`, `docs/handoffs/INDEX.md`, `docs/platform/LAUNCH-BLOCKERS.md` | a tool | Never by hand |

One topic, one canonical document. If two documents say the same thing, one is marked `supporting` or `superseded` in the manifest and points to the other. The check refuses two canonical documents for one topic.

Rules versus descriptions (from the stale-file finding): a line that tells a chat what to do is a rule and lives in `CLAUDE.md`. A line that describes what the code or system currently is lives in state or generated documents, where a check or a tool keeps it true. Never put counts, file lists or version numbers in `CLAUDE.md` unless a check verifies them.

## 4. Rules for writing

1. One writer per document. The manifest names the owner; owners are in `docs/registry/owners.json`.
2. A shared file is never replaced. It is changed by an exact-match, repeatable patch script (`tools/patch-<lane>-cpNN.mjs`) that skips with a warning when the text it expects is not there. A whole-file replacement is allowed only for a document the lane owns alone.
3. Prefer a new file to an edit. A checkpoint record, a request, a research note and a decision-in-progress are all new files, so two chats can never collide on them.
4. Numbers are drawn from the lane's block (`idBlocks` in `owners.json`): architecture decision records (ADR) and risks. Numbers are never reused, renumbered or removed. A superseded decision stays in the table with its status changed by patch.
5. The five design states only: Built live, Built not live, Specified, Planned, Decision needed (and Dropped, with the owner and date). "Target", "in progress" and similar words are rejected; target design goes in a spec document, and its state row says Specified or Planned.
6. A chat does not create a new folder under `docs/`. If none fits, send a request to platform.
7. A decision that conflicts with a standing owner decision in `CLAUDE.md` section 0 is not written as an ADR with status Proposed and left. It becomes a request (`REQ`) to the owner, because the owner decides.
8. Evidence: every research claim carries a label (read with date, vendor, report, inference, not re-read). A claim without one is not used in public copy.

## 5. The handoff file (one per checkpoint, replaces README, UPLOAD-INSTRUCTIONS and manifest files)

Path: `docs/handoffs/cpNN-<lane>.md`. Template: `docs/platform/templates/HANDOFF.md`. The top is front matter (parsed by tools), the rest is for people:

- `checkpoint`, `lane`, `work`, `date`, `base` (the checkpoint it was built on), `docs-only` (true or false)
- `install` (the owner's one line), `state-changes` (each in the five-state vocabulary), `touches-shared` (every shared or other-lane path it changes, each patched), `needs` (what it needs from other lanes or the owner), `requests-open` (board ids), `next`
- Body: what changed (short), what was verified and what was not, open questions. No history of earlier checkpoints.

Cold-read test: before the owner is told "ready", the lane asks itself whether a chat in another lane, given only `node tools/docs-brief.mjs <lane>` and this file, could continue. If not, the file is too thin or too long.

## 6. The request board

`docs/board/REQ-NNNN-<slug>.md`, template `docs/platform/templates/REQUEST.md`. Front matter: `id`, `from`, `to` (lane or owner), `status` (open, answered, closed), `title`, `date`. One question or ask per file, with the evidence and the default that will be taken if nobody answers. Engine change requests, owner decisions and cross-lane needs all use this; they no longer hide inside checkpoint entries. Request numbers: REQ-0001 to REQ-0005 are the first requests. From cp76 each lane numbers its requests from its own block (platform 0100 to 0199, arch 0200 to 0299, cyber 0300 to 0399, aigov 0400 to 0499, aibiz 0500 to 0599; recorded in `docs/registry/owners.json`), so two chats can never collide. `check-docs` fails a request numbered outside its sender's block.

## 7. Reading protocol (what a new chat does)

1. Run `node tools/docs-brief.mjs <lane>`. It prints the lane's reading path (at most seven files, in order), the latest handoff of every lane, the open requests to and from the lane, the lane's own documents and its number blocks.
2. Read the files in that path. Do not read other documents unless a handoff, a request or the manifest sends you there; use `docs/INDEX.md` to find a home.
3. Say in one sentence what you will do. Start work.
4. Before sending: `node tools/check-overlay.mjs <your zip> --base .` and `node tools/check-docs.mjs` (the second runs inside `npm test`).

The path is short on purpose. Evidence: facts must be present at the moment of writing, and stale or surplus context costs more than none.

## 8. What the checks enforce

| Check (tool) | Fails when | Rule |
|---|---|---|
| manifest (`check-docs`) | a document is not in `DOCS-MANIFEST.json`, or a listed one is missing | section 3 |
| topic (`check-docs`) | two canonical documents share a topic | section 3 |
| ids (`check-docs`, `check-overlay`) | an ADR or risk number is dropped, repeated or changes meaning | section 4.4 |
| vocabulary (both) | a state register cell is not one of the design states | section 4.5 |
| root (both) | a new file appears at the repository root | section 5 |
| rot (`check-docs`) | `CLAUDE.md` or this file names a path that does not exist | section 2 |
| claude-size and claude-precedence (`check-docs`) | `CLAUDE.md` is over its size ceiling or lacks the precedence sentence | section 2 |
| shared (`check-overlay`) | an overlay contains a shared file whole | section 4.2 |
| cross-lane (`check-overlay`) | an overlay changes another lane's file without declaring it in the handoff | section 4.1 |
| handoff (`check-overlay`) | the handoff file is missing or lacks a required key | section 5 |
| secrets (`check-overlay`) | the overlay contains keys, `dist/`, a site manifest or code logs | CLAUDE.md section 0a |
| naming (`check-overlay`) | the zip name is not `Intellica_cpNN_<lane>_<work>_overlay.zip` with a real lane | CLAUDE.md section 2e |

## 9. Migration (nothing is deleted; each step is one checkpoint)

- Phase 0, cp70 (this one): protocol, manifest, owners map, id registry, templates, handoff and request folders, four tools, checks in `npm test`. Existing documents stay where they are and are classified, not moved. From cp71 every lane writes a handoff file and stops patching `CHECKPOINTS.md`, `DEVLOG.md` and the research ledger.
- Phase 1, platform, next: generate the state register rows and the roadmap table from handoff front matter (so lanes stop patching them), and a `DEVLOG` view from handoffs. Move root clutter to `docs/archive/`. Merge `BUILD-PLAN.md` into `ROUND-PLAN.md` (aigov lane) and mark superseded early plans.
- Phase 2: one plan file per lane, the cp66 target specifications tied to A3 rows by requirement identifier, and a yearly review of every canonical document (the manifest gets a `reviewed` date).

## 10. Limits

The checks catch structure, not truth: a wrong sentence in the right file passes. Accuracy still depends on the evidence labels and on reading primary sources. The owner's own decisions override this protocol; amend it by patch when they do.
