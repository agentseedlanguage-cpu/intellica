---
id: REQ-0207
from: arch
to: [platform]
status: open
title: Register a scripted-client engine (brief-0.1.0) for the Level 1 lab "The brief"
date: 2026-12-13
---
# REQ-0207: register engine brief-0.1.0

## The ask
Add `brief-0.1.0` to `tools/range/engines.json` as an experimental engine, same treatment as `drift-0.1.0` under REQ-0202. The module is built and tested but not installed: `docs/architecture-academy/proposals/the-brief/` holds `brief.mjs.txt` (to become `site/training/architecture-academy/range/brief.mjs`) and `test-arch-range-brief.mjs.txt` (to become `tools/test-arch-range-brief.mjs`), because any file that exports `LAB` must be registered.

## What it is
A scripted client. The learner has 5 questions for 6 needs (plus 3 questions about things that never become requirements), writes a number for each need and flags any need that is only an assumption. Run 2: the client rings back and one need changes; the learner has 1 more question. Targets: no requirement contradicts the client; no need is blank or guessed without saying so; nothing padded beyond the need; at most 1 flagged assumption. Receipt v1: `{ engine, seed, inputHash, resultHash, metrics, verdicts }`; `verifyRun` re-runs it on a server. Same `rng` and `canonical` as engine 0.2. No clock, no network, no language model.

## Why a scripted client
Published classroom studies of language-model clients report contradictions, invented requirements and answers that rarely volunteer information (see `docs/research/arch-brief-round-2026-12-13.md`). A scripted client says the same true thing every time, so a result can be re-run and checked.

## Evidence
12 tests: the worked solution passes both runs on 40 of 40 seeds; an empty brief fails; right numbers that were not asked about and not flagged still fail; asking a question that never becomes a requirement fails; padding, a looser requirement and a stale number after the change all fail; answers carry the real number; the change differs by seed; clamping; receipts verify and tampered or forged ones do not.

## What I need
1. An engine id and registry row (`brief-0.1.0`, role "scripted-client engine", receipt v1).
2. The conformance test's treatment of this type (determinism and receipt shape).
3. Nothing else: the `lab.verifyRun` hook is the same as for drift.

## Default if nobody answers
Arch holds the module as a proposal and builds nothing on top. Level 1 has the do-it-now tasks (cp94) but no Range lab.

## Answer
(open)
