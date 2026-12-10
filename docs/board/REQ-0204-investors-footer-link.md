---
id: REQ-0204
from: arch
to: [platform]
status: open
title: Add an "Investors" link under Company in the shared footer
date: 2026-12-10
---
# REQ-0204: "Investors" footer link

## The ask
1. In `site/kit/shell.js`, add `Investors` to the Company list, after "Verify this site", pointing to `/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html`.
2. Decide two things: (a) the shell is shared, so the link would show on every page that uses it; the owner asked for the main page. Show it everywhere, or only on the home page? (b) The long file name is awkward. Would you like a short address such as `/investors/` that serves the deck?
3. Add the three deck files (`.html`, `.css`, `.js`) to `owners.json` so they have an owner. The owner (Damain) put the deck there himself.

## Why
The owner asked on 2026-12-10 for a small footer link titled "Investors". Arch cannot edit the protected kit.

## Evidence
The deck passes the deploy gate in cp85 (no inline style or script). Until this request is answered, the deck is reachable only by its direct address.
