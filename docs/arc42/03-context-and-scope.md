# 3. Context and scope

## 3.1 Business context

| Partner | Direction | Content |
|---|---|---|
| Visitor / learner | in, out | Pages, lessons (decrypted in the browser with an access code), practice tools, certificate request, leaderboard entry. |
| Buyer | in | Chooses an offer, pays by bank deposit, uploads a receipt. |
| Owner | in | Reviews receipts on the owner review page, approves, receives phone alerts. |
| Search engines | out | `sitemap.xml`, `robots.txt`, prerendered pages. |

## 3.2 Technical context

| Neighbour | Interface | Notes |
|---|---|---|
| Cloudflare Pages | Wrangler direct upload of `dist/` (branch main) | Serves everything on meeting-mind.com. Direct upload bypasses the GitHub integration. |
| Cloudflare D1 | `env.DB` | Purchases, codes, certificates, leaderboard. |
| Cloudflare Workers AI | `env.AI`, model `@cf/meta/llama-3.2-11b-vision-instruct` | Reads receipt images. Output is advisory; the owner approves. |
| ntfy | HTTPS push | Phone alerts to the owner. |
| GitHub | git push; Actions workflow `check.yml` | CI runs `npm run verify`. CI does not deploy. |
| iSAQB, arXiv, vendor pages | Read by authors only | Sources cited in lessons; none loaded at run time. |

## 3.3 Scope boundary
In scope: the repository and the one Pages project. Out of scope: Cloudflare account settings and DNS (they matter: see risk R-02), the owner's bank, the ntfy service.

## 3.4 Context additions (2026-12-02)

| Neighbour | Role | State |
|---|---|---|
| Polar (merchant of record) | Card checkout for buyers outside Trinidad and Tobago (built) and, per ADR-022, subscriptions; handles sales tax; paid out through Stripe Connect Express (Trinidad and Tobago is listed as a supported payout country, read 2026-12-02) | Checkout built, not live; subscriptions specified |
| In-browser x86 emulator (v86, BSD-2-Clause) | Runs real Linux machines in the learner's tab for cyber labs; shipped as static files | Specified; prototype gate (ADR-025) |
| Cloudflare R2 | Optional store for large machine-image chunks inside the free allowance | Planned |
| Learner's device | Where machines run and where progress is the working copy | In use for progress; machines specified |

Scope addition: Intellica does not run learner-facing servers for labs. Anything a learner attacks runs on their own device.
