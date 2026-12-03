# Working agreement: how every chat ships work

> **Amendment (cp65, 2026-12-02):** the owner restored checkpoint numbers. Section 1 below no longer applies to naming. Use zip `Intellica_cpNN_<lane>_<work>_overlay.zip`, patch `tools/patch-<lane>-cpNN.mjs`, checkpoint title `# Checkpoint NN: <work> (<lane>, date)`, commit `cpNN <lane>: <work>`. The owner states the next number. See `CLAUDE.md` section 2e. Everything else here still applies.

For every chat on this project (platform, Architecture, Cyber, AI for Business, AI Governance). Written 2026-12-02 after two chats shipped a "cp63" in the same week. Read with `CLAUDE.md` sections 2 and 5. This file wins on naming; the rest of `CLAUDE.md` still applies.

## 1. The owner does not carry numbers

The owner will not state checkpoint numbers. Do not ask for one and do not guess one. Name everything by the lane and the work done.

| Thing | Format | Example |
|---|---|---|
| Zip file | `Intellica_<lane>_<work>_overlay.zip` | `Intellica_arch_level4-repair.zip` |
| Patch script | `tools/patch-<lane>-<work>.mjs` | `tools/patch-arch-level4-question-repair.mjs` |
| `CHECKPOINTS.md` entry title | `# Checkpoint: <work> (<lane>, YYYY-MM-DD)` | `# Checkpoint: Level 4 question repair (arch, 2026-12-02)` |
| Commit message | the work, in plain words, prefixed by the lane | `arch: rewrite Level 4 quiz items, extend quiz lint` |
| DEVLOG line | `- YYYY-MM-DD <lane>: <work>. NEXT: ...` | |

Lanes: `platform`, `arch`, `cyber`, `aibiz`, `aigov`. Older entries keep their numbers (cp62, cp63, cp64); nobody renumbers them. If two zips of the same lane and work are issued on one day, add `-2`.

## 2. Install order does not depend on numbers

A zip says what it needs in its `CHECKPOINTS.md` entry (for example "needs the Architecture plan docs"). Every patch script must work on any repo state that meets that need, whatever else was installed in between. Where a patch anchors on text that another zip adds, it skips that edit with a warning and does not fail.

## 3. Shared files are patched, never replaced

Shared: `package.json`, `CLAUDE.md`, `CHECKPOINTS.md`, `docs/platform/ROADMAP.md`, `docs/platform/DEVLOG.md`, `docs/platform/research/RESEARCH-LEDGER.md`, `site/training/catalog.json`, `tools/build-course.mjs`, `worker/*`. A zip that changes one ships a patch script of exact-match, idempotent inserts (see `tools/patch-arch-level4-question-repair.mjs` for the helper pattern). A missing or repeated anchor stops that file and changes nothing in it.

Files that only one lane owns (for example `training-private/agentic-architecture/*`, a lane's own docs folder) may be replaced whole.

## 4. Every message ends with a usable zip

Usage limits can end a session without warning, so each message produces one zip: changed files only, paths from the repo root, no keys, no `dist/`, no `site/site-manifest.json`, no ciphertext. The zip is tested where the toolchain allows (`npm test` in a throwaway copy; the lane's own tests) and the entry states what was not run.

## 5. Install line the owner pastes

```
unzip -o <zip> && node tools/patch-<lane>-<work>.mjs && rm <zip> && git add -A && git commit -m "<lane>: <work>" && git push && npm run deploy -- home
```

If the zip has no patch script, drop that step. If it changes only docs, say so, because the deploy republishes the same site.

## 6. Documents are for other chats

A document a chat writes is a briefing for the other chats and lives in the repo; the chat's own conversation is not the record. Put the next step and the open questions at the top of the zip's `CHECKPOINTS.md` entry and the `DEVLOG.md` line.

## 7. Quality rules that apply to every quiz item (all lanes)

Enforced by `node tools/lint-quiz.mjs` for Levels 3 to 6; apply them to other courses by hand.

- The correct option is not systematically the longest: at most 35% of a course's items may have a correct option 15% longer than the next. Write one or two distractors that are longer or more detailed than the answer.
- Answer positions are balanced; no repeated stems; no "all/none of the above"; every item has a rationale that says why the answer is right and why the plausible wrong answers fail.
- Each distractor is a real misconception or a plausible partial truth, never a joke or an absurdity. Absurd options teach nothing and make the answer guessable.
- One idea per item; the stem is a question or a short scenario, not a fragment.
