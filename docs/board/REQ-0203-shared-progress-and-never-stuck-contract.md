---
id: REQ-0203
from: arch
to: [platform]
status: open
title: A shared learner-progress shape for labs, and the never-stuck contract in LAB-STANDARD
date: 2026-12-09
---
# REQ-0203: shared progress shape and never-stuck contract

## The ask
1. **Progress shape.** One data shape that every lab and task can write to and the learner's page can read: `{ lab, engine, kind, seed, passed, attempts, hintsUsed, solutionShown, startedAt, finishedAt, receipt }` in the browser first, on an account later. Arch will write to it from the Range labs and the planned do-it-now tasks. Platform decides where it lives and what the learner sees (progress, mastery, any badge).
2. **Never-stuck contract.** Add to `LAB-STANDARD.md` and the lab lint the eight rules in `docs/architecture-academy/LAUNCH-PLAN.md` section 3: starter state, specific feedback, hint ladder, worked solution after real attempts (recorded, never blocking), cheat sheet, reset and resume, skip and return, and a stuck measure. Cyber, AI governance and AI for business can then build to the same standard.

## Why
Research (`docs/research/arch-frontier-and-competitor-round-2026-12-09.md`): Hack The Box gives a hint, a cheat sheet, a solution behind a setting and a reset on every interactive section; TryHackMe shows progress. We have neither across lanes, and a learner who gets stuck once leaves. Arch's labs already log hints and failed runs in the exported receipt; they need somewhere shared to go.

## Evidence
All four arch labs and the drift already export `hintsUsed` and `failedRuns`. No outcome data exists; the pilot (H1) will test whether the contract reduces time stuck.

## What I need
An answer on the shape and on whether streaks and leaderboards are in scope (arch recommends not at launch: the vendor sources on them give no outcome data).

## Default if nobody answers
Arch keeps the progress shape local to `range/` and does not claim cross-lab progress.

## Answer
(open)
