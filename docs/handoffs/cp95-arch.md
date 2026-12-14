---
checkpoint: 95
lane: arch
work: the-brief-lab-proposal
date: 2026-12-13
base: cp94
docs-only: true
install: "unzip -o Intellica_cp95_arch_the-brief-lab_overlay.zip && rm Intellica_cp95_arch_the-brief-lab_overlay.zip && node tools/check-docs.mjs && git add -A && git commit -m \"cp95 arch: The brief lab proposal, REQ-0207, research round\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Level 1 Range lab The brief (engine brief-0.1.0): Planned (module built and tested, held as a proposal until platform registers the engine)"
touches-shared: []
needs:
  - "platform: answer REQ-0207 (register brief-0.1.0)"
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203, REQ-0205, REQ-0206, REQ-0207]
next: "Step 5 of SE-ACADEMY-LAUNCH-PLAN.md: Level 2 do-it-now tasks and three new lessons (number taken after cp95 is uploaded). When REQ-0207 is answered: install the module, lab page and card."
---
# Checkpoint 95: The brief, lab proposal (arch, 2026-12-13)

## In this checkpoint (docs only; no live page changes)
- `docs/architecture-academy/proposals/the-brief/brief.mjs.txt` and `test-arch-range-brief.mjs.txt`: the scripted-client engine and its 12 tests.
- `docs/board/REQ-0207-register-brief-engine.md` to platform.
- `docs/research/arch-brief-round-2026-12-13.md`: this round's research, with what was read and what was title-only.
- Launch plan status note.

## Verified and not verified
- Verified: in a throwaway tree the module and test installed as real files; 12 tests pass (worked solution passes both runs on 40 of 40 seeds; empty, unflagged-guess, decoy, padded, looser and stale-number controls all fail; receipts verify and forged ones do not). Docs check run in the tree.
- Not verified: the lab page and its script are not built (they wait for registration); the engine has not been through platform's conformance test; no learner has tried it; the two papers read give no outcome data for scripted clients.
