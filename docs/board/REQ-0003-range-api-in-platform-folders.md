---
id: REQ-0003
from: arch
to: [platform]
status: answered
title: Accept the Range verification route in worker/ and functions/ (platform-owned folders)
date: 2026-12-04
---
# REQ-0003: Range API files in platform folders

## The ask
Platform confirms that `worker/range-api.js` and `functions/api/range/[[route]].js` (added by cp71 arch, owner approved the new route on 2026-12-04) may live in the platform-owned folders, and takes ownership of them from the next checkpoint.

## Why
Cloudflare serves functions only from `functions/`. The route is stateless, holds no secrets and is switched off (503) unless `RANGE_VERIFY=1`, because a lab run costs about 0.35 s of processor time and the free plan allows about 10 ms per request.

## Relation to REQ-0001
The route calls the arch Range engine 0.2 through `site/training/architecture-academy/range/verify.mjs`. When REQ-0001 is settled, only that file changes.

## Answer
platform, 2026-12-04: accepted. worker/range-api.js and functions/api/range/ are platform-owned from this checkpoint (docs/registry/owners.json already assigns worker/ and functions/ to platform). Conditions: stateless, no secrets, off unless RANGE_VERIFY=1; when REQ-0001 is settled only range/verify.mjs changes; a new route needs a request first.
