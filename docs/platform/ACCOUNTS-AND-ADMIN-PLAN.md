# Accounts, database, email sign-in and admin page: plan (deferred)

Decided 2026-11-28 with the owner: build the pathway now without accounts; add accounts, email sign-in and the admin page **after the lessons are finished and before any message goes out to testers or buyers**. This file is the full design so a later chat can build it without the earlier conversation. Facts below were read on 2026-11-28 (research ledger section 12).

## 1. What exists now (cp48, no database change)
- `/training/my-pathway/`: reads each course certificate ID saved in the learner's browser (`iw-cert-<course>`), checks every one on the public `/api/cert/<id>`, shows six levels, Practitioner (3 levels) and Master (6 levels) progress, and a printable transcript. Rules: `site/training/my-pathway/pathway-core.js`; tests: `tools/test-pathway.mjs`.
- Interim limits, stated on the page: certificates live in one browser; a learner on a new device adds an ID by hand; the holder is "the name on most certificates" (names are public, so this is not proof of identity); no signed Practitioner or Master credential exists yet, only a transcript whose every line verifies at its own address.

## 2. Platform choice: stay on Cloudflare D1
| Fact (read 2026-11-28) | Consequence |
|---|---|
| D1 Free: 5M rows read/day, 100k rows written/day, 5 GB total, 10 databases. Over a daily limit queries fail until 00:00 UTC; data is safe. Enforced since 2026-09-01. | Plenty for reads. Writes are the budget: batch progress writes. |
| Pages Functions Free: 100,000 requests/day, shared with Workers. | Fine at this scale. Watch it. |
| Supabase Free projects pause after about a week of too little activity. | Rejected: a paused project means nobody can sign in. Also a second vendor and a second set of secrets. |
| Resend Free: 3,000 emails/month, 100/day, 3 domains, no overage. | The tightest limit. Ration sign-in emails with long sessions. |
Not verified: D1 Time Travel on Free, whether static assets count against the 100k, Workers Paid price, Supabase size and user limits.

## 3. Design
1. **Sign-in.** Email code (10 minute expiry, single use) plus "Sign in with Google" (needs an OAuth client the owner creates; sends no email). Session cookie 30 days, HttpOnly, Secure, SameSite=Lax; only a hash of the token is stored. Rate limit per email and per IP. Passkeys later.
2. **Tables** (new, migrations in `migrations/` per ADR-017): `learners(id, email, name, created, last_seen)`, `sessions(hash, learner, expires)`, `login_codes(hash, email, expires, tries)`, `enrolments(learner, course, order_id, created)`, `progress(learner, course, key, value, at)`, `pathway_awards(id, learner, kind, issued, tier, jws)`. Existing `certs` gets `learner` (nullable).
3. **Access codes stay the lesson key.** Redeeming a code adds an enrolment; people without an account keep working. Accounts never hold the course key.
4. **Progress is offline-first.** The browser stays the working copy. The server receives batched writes (one per finished lesson, check or lab section, never per keystroke) and merges by union of completed items. If D1 is over its limit the learner keeps studying and syncs later. Budget: 20 writes per learner per day means 1,000 active learners use about 20k of 100k (index rows may add writes, not verified).
5. **Claiming old certificates.** Use the same access-code proof as `/api/cert/issue`, not name matching.
6. **Practitioner and Master become real.** `pathway_awards` rows issued when an account holds 3 and 6 distinct level certificates; signed with the cp46 Ed25519 key as an Open Badges 3.0 credential; the transcript becomes a signed CLR 2.0 `ClrCredential` bundling the level credentials (1EdTech CLR 2.0, read 2026-11-28). The signed JWS is stored at issue so it verifies even if rows change. Assessed tiers show per level.
7. **Robustness.** Repository layer over D1 (so a later move to Postgres touches one module); scheduled export to a file the owner keeps; usage counters (writes, reads, emails, requests) shown on the admin page with a warning at 70 percent; privacy page with export and delete; collect only email, name, enrolments, progress. Confirm what Trinidad and Tobago and EU rules require before collecting emails.
8. **Leave the free tier when** writes near 100k/day, reads near 5M/day, sign-in emails near 100/day, or requests near 100k/day.

## 4. Admin page (built with the accounts)
One owner-only page that replaces the per-course "orders" pages: customers and enrolments, orders and refunds (bank and Polar), certificates and the assessed-tier form, pathway awards, learner progress and stuck-learner list, usage counters and free-tier warnings, data export. Same owner key pattern first; sign-in as owner later.

## 5. Order of work (dependencies, not dates)
1. Owner finishes lessons, including Level 6 (its certificate rules go in `ISSUABLE`; its id is `lead-architect`).
2. Owner decisions: Google sign-in yes or no; Resend and DNS on meeting-mind.com; privacy wording.
3. Migrations, repository layer, sign-in, sessions, enrolments.
4. Progress sync; claim of old certificates.
5. Pathway awards, signed credentials, signed transcript.
6. Admin page and usage counters.
7. Then, and only then, invite testers.

## 6. Open items
Owner: Google OAuth client; DNS for email; the final credential names (working titles "Practitioner", "Master", not degrees, not accredited); price of the assessed tier. Technical: 1EdTech validator check of the EdDSA JWS; whether LinkedIn shows OB 3.0; D1 backup window on Free.
