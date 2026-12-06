---
checkpoint: 78
lane: arch
work: hints-cards-handover
date: 2026-12-06
base: cp77
docs-only: false
install: "unzip -o Intellica_cp78_arch_hints-cards-handover_overlay.zip && rm Intellica_cp78_arch_hints-cards-handover_overlay.zip && npm test && npm run training && git add -A && git commit -m \"cp78 arch: contingent hints, lab cards, The drift proposal, price research, handover\" && git push && npm run deploy -- home"
state-changes:
  - "Range labs hints: free list -> contingent ladder (question, targeted question, clue, partial answer; unlock by time, failed runs and request), failed-run count recorded in receipts: Built live (changed)"
  - "Lab cards for the lunchtime spike and the agent desk (workshop-grade, pass the gold lint): Planned -> Built (registry quality stays legacy until REQ-0201)"
  - "Level 5 lab 'The drift' (rule engine drift-0.1.0, 10 tests): Planned -> Built, not live (proposal files; waits for REQ-0202)"
  - "Price research and recommended ladder in the home redesign spec: Planned -> Built (document)"
  - "Quiz item applier tool (tools/arch-academy/apply-quiz-items.mjs): Planned -> Built (tool)"
  - "Arch chat handover document: Planned -> Built (document)"
touches-shared: []
needs:
  - "platform: REQ-0201 (card test hard-codes the gold count) and REQ-0202 (register the rule engine)"
  - "owner: price ladder, payment method, hero voice (HOME-REDESIGN-SPEC section 5); platform's five lab-standard questions"
  - "check-docs: if tools/check-docs.mjs still reports errors on the real repo after the cyber chat's latest checkpoint, the owner asked that this be recorded here (not observable in my throwaway tree, which lacks the cyber files)"
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0201, REQ-0202]
next: "cp79 arch (new chat): when REQ-0202 is answered, install The drift (page, card, registry, verify hook); otherwise the Level 6 lab 'The merger' on engine 0.2 or Level 1 lesson checks (A4)"
---
# Checkpoint 78: contingent hints, lab cards, The drift proposal, handover (arch, 2026-12-06)

## What changed
- **Hints follow your attempts.** In both labs the hint list now unlocks as a ladder: a question after 3 minutes, a targeted question after your first run that does not pass, a clue after your second, and a partial answer on request after the third hint. A fourth hint (partial answer) was written for each lab. The receipts file records the failed-run count next to the hints used.
- **Lab cards.** Full workshop-grade cards for the two labs (outcomes, framework map, hint ladder, fade rule, worked solution, per-learner variation, process evidence, facilitator guide with time boxes). Both pass the gold lint; the registry keeps them `legacy` because platform's card test hard-codes the gold count (REQ-0201).
- **The drift (Level 5).** A rule-writing lab: layers, cycles, fan-out, payments gateway and a ratchet against a seeded codebase and a week of changes. 10 tests, calibrated on 40 seeds. Held as a proposal because the engine needs registering (REQ-0202).
- **Price research** in the home spec: Hack The Box Academy (from 12 Oct 2026) and the iSAQB exam fee, a recommended ladder and alternatives; for the systems chat and the owner.
- **Handover** for a new arch chat: `docs/architecture-academy/ARCH-CHAT-HANDOVER.md`.

## Verified and not verified
- Verified in a throwaway tree with cp62 to cp77 applied: lab cards pass the gold lint; `node --check` on `lab.js`; The drift 10 tests and the sweep. 
- check-docs in my throwaway tree (cp62 to cp77): 5 errors remain, e.g. CLAUDE.md lacks the precedence sentence and names bank-c1x/c3x/c4x.mjs which does not exist. None are in arch files. Owner asked for this to be noted: if the real repo shows them after the cyber chat's latest cp, they are not fixed.
- Not verified: the contingent hints in a real browser (the logic is simple but untested in a page); the cards' wording by the owner; the drift module has never been on a page.

## Open questions
Owner: price ladder, payment, hero voice. Platform: REQ-0201, REQ-0202.
