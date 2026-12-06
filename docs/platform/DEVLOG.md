# Platform DEVLOG

Newest first. One line per unit of work; the last line says what is next.

Frozen after cp69. From cp70 see `docs/handoffs/`.

- 2026-12-04 cp70 cyber: Level 2 hardening (storage-key collision fixed for Levels 1 and 2; browser, pay and cert tests for Level 2). NEXT: Level 3 with its Range slice.
- 2026-12-04 cp69 aigov: Level 1 lesson 1 as a range-lab work order and the AI sweep range (`tools/aigov-range/sweep.mjs`, page, tests, calibration on 12 seeds); round plan R1 to R24 in the range-lab format. NEXT: R2, lessons 2 to 4 (inventory build, tier challenge, rule tester).
- 2026-12-03 cp68 arch: built Range engine 0.2 (request-level seeded simulator) and the first learner-facing lab, the Level 3 lunchtime spike, with tests in npm test and a kernel receipt-hash fix. NEXT: Level 5 and 6 question repair.
- 2026-12-03 cp67 cyber: Level 2 course (cyber-application, 14 lessons, 6 new, two tools) built and wired. NEXT: Level 3 with its Range slice, browser-machine prototype, then Levels 4 to 6.
- 2026-12-02 cp65 platform: design-state docs (arc42 updated with ADR-021 to ADR-029, A3 register, A4 how-we-work, CLAUDE.md rewritten as constitution and index) the cyber Range plan (browser machines, HTB parity), working defaults (ADR-030) and cpNN naming restored. NEXT: browser-machine prototype, then the Level 2 cyber course.
- 2026-12-02 cyber: Level 1 course (cyber-foundations) built and wired. NEXT: Level 2 (trim cybersecurity to 14 lessons), then Levels 3 to 6, then rewrite academy pages in finished wording.
- 2026-12-02 arch: rewrote the 48 Level 4 quiz items (correct option clearly longest 92% to 27%, positions balanced), extended the quiz lint, added docs/platform/WORKING-AGREEMENT.md (zips named by work, not number). NEXT: Level 5 question repair.
- 2026-12-02 cp64: read the owner master report v7, archived it, wrote the zip-by-zip Architecture Academy plan with a claim check against the repo; renumbered from cp63 after a collision with the AI governance chat. Docs only. NEXT: A1 Level 4 question repair; need the report author's simulator package and its checkpoint number; owner decision D16.
- 2026-12-01 cp62: Architecture Range plan, kernel v0 (`tools/range/`, tested), kernel brief for all chats, ledger section 18. Docs only. NEXT: owner decisions D1 to D8; stage 2 vertical slice (one Level 3 lab); platform wires the kernel test and a Range panel.
- 2026-11-29 cp52: Hall of Achievement (opt-in, `record.listed`, `/api/cert/list`, `/hall`), owner privacy routes (`admin/unlist`, `admin/redact`), claim-form tickbox and privacy line in cert.js (engine source, regenerated per course), pathway pages for all three academies. NEXT: leagues on the weekly board; owner decisions for accounts; legal read on privacy.
- 2026-11-28 cp48: My pathway page, Practitioner (3) and Master (6) rules, printable transcript, no database. Accounts, email sign-in and admin page written up as ADR-020 and ACCOUNTS-AND-ADMIN-PLAN.md, deferred by owner until lessons are finished. NEXT: owner decisions (Google sign-in, email DNS), Level 6 into ISSUABLE, then accounts.
- 2026-11-28 cp46: assessed tier + signed credential (worker/vc.js, did.json, owner form). NEXT: waitlist capture for planned courses; hint gating behind a saved attempt (needs engine change in lab.js); opt-in accounts (owner decision).
- 2026-11-28 cp45: Polar card checkout, research ledger, delta tool.
