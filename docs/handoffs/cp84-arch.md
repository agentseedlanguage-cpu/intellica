---
checkpoint: 84
lane: arch
work: investor-deck-architecture-slides
date: 2026-12-10
base: cp83
docs-only: false
install: "unzip -o Intellica_cp84_arch_investor-deck_overlay.zip && rm Intellica_cp84_arch_investor-deck_overlay.zip && git add -A && git commit -m \"cp84 arch: investor deck passes the CSP gate, four Architecture Academy slides\" && git push origin main && npm run deploy -- home"
state-changes:
  - "Investor showcase deck (owner's file, site root): inline style and script moved to .css and .js beside it so the deploy gate passes; four Architecture Academy slides added (17 to 20); slide 9 and the appendix refreshed to the cp83 registry: Built not live -> Built live once deployed"
touches-shared:
  - "site/Intellica_Platform_Product_Showcase_Investor_Deck_v2_Dec2026.html (+ new .css and .js): owner's file, edited at the owner's request on 2026-12-10; no patch script because the whole file is replaced"
needs:
  - "platform: confirm the deck's home. It lives at the site root and deploys as a public page; if it should be private it must move outside site/"
  - "owner: read slides 17 to 20 (every number is from the cp83 repo; nothing is an outcome claim)"
requests-open: [REQ-0001, REQ-0003, REQ-0005, REQ-0203]
next: "cp85 arch: step S2 of LAUNCH-PLAN.md, the never-stuck layer"
---
# Checkpoint 84: investor deck passes the gate, four architecture slides (arch, 2026-12-10)

## What changed
- The deploy gate rejected the deck for inline `<style>`, `<script>` and `style=""`. The style went to `...Dec2026.css`, the script to `...Dec2026.js`, and seven inline styles became classes. Appearance and behaviour are unchanged.
- New slides 17 to 20: the six levels (109 lessons), the four Range labs and their calibration, built versus designed versus not claimed, and the road to launch. Later slides renumbered (35 in all).
- Refreshed: slide 9 stats (27 conformance checks, 4 gold labs, 1 legacy; drift installed but draft), its presenter notes, the appendix conformance line, the `data-source-baseline` attribute.

## Verified and not verified
- Verified: the deck served with `script-src 'self'; style-src 'self'` shows no console or policy errors; every slide fits at 1280 by 720; the new slides were looked at as screenshots.
- Not verified: the deploy itself (run by the owner); the other 31 slides' content, which I did not audit beyond the lab facts I changed; phone width, where the original deck's fixed 16:9 slides overflow on every slide (pre-existing, not changed).
