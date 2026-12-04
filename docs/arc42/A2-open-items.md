# Appendix B. Open items (product items; system items are in section 11 and ADR-015 to 019)

1. Sovereign ERP arc42 file (repo is empty).
2. (Resolved) OMC is Operating-Margin Controller.
3. Kit distribution: copy and sync (current) or hosted at one URL.
4. Where binaries are hosted.
5. Who owns the support assistant, and its backend.
6. (Resolved) Verify and demo commands now come from each repo.
7. (Resolved) Status lines are set from each repo's own statements.
8. AgentSeed: install command (landing page and manual say `npm install -g @agentseed/cli`, but the repo's `package.json` is named `@asl-lang/cli`; the manual also cites an install script at `agentseed.org`).
9. AgentSeed: whether a GitHub release with binaries exists, and the real checksums.
10. AgentSeed: WebAssembly build of seedc and seedvm for the Demo tab.
11. AgentSeed: its repo is under a different GitHub account (`agentseedlanguage-cpu`); Cloudflare must be able to read it.
12. AgentSeed: accent color and the `agentseed.meeting-mind.com` subdomain.

13. Accounts, email sign-in and admin page (ADR-020): owner decisions on Google sign-in, email DNS and privacy wording; see `docs/platform/ACCOUNTS-AND-ADMIN-PLAN.md` section 6.

## Owner decisions of 2026-12-02 (none blocks the build; amend before launch)
The owner decided to proceed with defaults and tie up loose ends before launch. Defaults are recorded in ADR-030.
1. Subscription terms: defaults in ADR-030(a). Amend before launch.
2. Revenue trigger for hosted live-fire (T5): default in ADR-030(c).
3. Browser-machine prototype: an engineering gate the build runs first (CYBER-RANGE-PLAN section 6); no approval needed.
4. Google sign-in: later. Email sign-in first; Resend and DNS; privacy wording (ACCOUNTS-AND-ADMIN-PLAN section 5).
5. Level 4 and 5 live-fire demand: confirm after the pilot.
6. Trinidad and Tobago learners get whatever checkout is available at the time (card through Polar, bank deposit for one-offs and prepaid terms); amend to suit.

## Before launch (loose ends list)
Confirm every ADR-030 figure; real Polar account and products; accounts and entitlement Worker live; outside reviews of Levels 4 to 6; accreditation inquiry decision (D3).

## cp66 — Complete-system design addendum


