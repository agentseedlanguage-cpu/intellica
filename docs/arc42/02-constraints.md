# 2. Constraints

## Technical
- Static output only; no server-side rendering. Dynamic behaviour lives in three Cloudflare Pages Functions backed by D1 (SQL database) and Workers AI.
- Node 20 or newer; no runtime dependencies; Playwright is the only dev dependency (browser test).
- Strict Content Security Policy (`site/_headers`): no third-party scripts, fonts or analytics.
- Bindings (D1 `DB`, `AI`, `SECRETS`, `BOARD_PROOF`) are configured in the Cloudflare dashboard, not in code.

## Organisational
- Single maintainer. Claude chat sessions contribute but cannot push; work arrives as overlay zips that the owner commits and deploys.
- Generated files (ciphertext courses, generated pages, sitemap, manifest) are committed to git; `dist/` is not.
- The course master key lives outside the repository (`.course-key` or `COURSE_KEY`).

## Commercial and cost (owner, 2026-12-02)
- Every course is paid. A subscription per academy gives access to all of that academy's courses. "Free" means free to operate until launch, not free to learners (ADR-021; settles decision D16).
- No recurring cost before launch. The system runs inside the free tiers listed in section 7.5. Anything that would cost money (hosted live-fire events, a CheerpX licence, paid email volume) is gated on subscription revenue and needs an owner decision.
- No hosted virtual machines. Real machines run on the learner's device (ADR-025).
- Card payments, when live, go through a merchant of record; bank deposit stays for one-off purchases (ADR-022).

## Delivery rules (all chats)
- Zips, patch scripts, commit messages and checkpoint entries carry the checkpoint number the owner gives, plus the lane and the work (`Intellica_cpNN_<lane>_<work>_overlay.zip`); the owner tracks chats by number (`docs/platform/WORKING-AGREEMENT.md`, as amended 2026-12-02).
- Shared files are patched with exact-match idempotent scripts, never replaced.
- Every chat message ends with a usable zip, tested where the toolchain allows.

## Content rules
- Finished-product rule: public pages never say "planned" or "in design" and never claim what does not exist.
- One fictional universe (Asterion Group with Doubles-to-Go and ClinicBook as business units, ADR-026) for invented cases, labelled Illustrative.

## Conventions
- Plain language, acronyms spelled out, dates dated, sources named; invented case figures labelled Illustrative.
- No credential is issued by Intellica; independent self-study is not an iSAQB (International Software Architecture Qualification Board) course.
- Deploy to the main domain only (ADR-004, ADR-014).
