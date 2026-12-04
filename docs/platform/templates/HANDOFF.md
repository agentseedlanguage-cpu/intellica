---
checkpoint: NN
lane: platform
work: short-work-name
date: YYYY-MM-DD
base: cpNN
docs-only: false
install: "unzip -o Intellica_cpNN_<lane>_<work>_overlay.zip && node tools/patch-<lane>-cpNN.mjs && rm Intellica_cpNN_<lane>_<work>_overlay.zip && git add -A && git commit -m \"cpNN <lane>: <work>\" && git push && npm run deploy -- home"
state-changes:
  - "Element name: Specified -> Built, not live"
touches-shared:
  - docs/arc42/A3-design-state-register.md (patch, own rows)
needs:
  - "owner: one line, or none"
requests-open: []
next: "One sentence: the next zip and what it depends on"
---
# Checkpoint NN: <work> (<lane>, YYYY-MM-DD)

Copy this file to `docs/handoffs/cpNN-<lane>.md`. Keep the whole file under one screen of text after the front matter. No history of earlier checkpoints.

## What changed
Two to six lines. Say what a reader can now do that they could not before.

## Verified and not verified
- Verified: the commands you ran and the result (for example `npm test` passes in a throwaway copy).
- Not verified: say so plainly. Never imply a lab or page was tested in a browser if it was not.

## Open questions
Only questions that block someone. Anything for another lane becomes a request file (`docs/board/REQ-NNNN-<slug>.md`) and is listed in `requests-open`.
