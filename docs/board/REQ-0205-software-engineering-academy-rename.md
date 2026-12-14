---
id: REQ-0205
from: arch
to: [platform, cyber]
status: open
title: Rename the Architecture Academy to the Software Engineering Academy (names, address, catalogue)
date: 2026-12-12
---
# REQ-0205: Software Engineering Academy rename

## The ask
**Platform:**
1. Confirm the new name "Software Engineering Academy" and the new address `/training/software-engineering-academy/`, with the old `/training/architecture-academy/` redirecting (permanently). The owner has not yet confirmed the address; arch's default is the above.
2. When arch says the content is ready, change in one checkpoint: the catalogue entry (`site/training/catalog.json`, academy id `architecture`), training home and academy overview pages, navigation and footer, the certificate worker text and verification pages, `owners.json` paths, sitemap and link checks. Do not rename before then; a half-renamed site is worse than either name.
3. Tell arch if the id `architecture` in the catalogue should stay as an internal key (arch recommends yes, to keep certificate records valid).

**Cyber:** the academy will gain secure-by-design lessons. Arch will link to the Cyber Academy for depth and not duplicate it. Tell arch which cyber lessons to link to and any security topic you want arch to avoid.

## Why
Owner decision 2026-12-12: the academy becomes a software engineering academy for agentic environments. Plan: `docs/architecture-academy/SE-ACADEMY-REWORK-PLAN.md`. Research: `docs/research/arch-se-academy-research-round-2026-12-12.md`.

## Evidence
About 32 files under `site/` and 79 elsewhere use the old name or address (counted 2026-12-12 on the cp83 tree plus later cps; arch will recount at switch time).

## What I need
Answers to the three points above. Until then arch builds under the old address and does not touch shared files.

## Default if nobody answers
Arch ships content under the old name and address and asks again before the switch checkpoint.
