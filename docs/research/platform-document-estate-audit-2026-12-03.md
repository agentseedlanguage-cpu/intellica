# Research note: document estate audit and sources (platform, 2026-12-03)

Method: unpacked the repository (cp65 base) and overlays cp66 to cp69, listed every non-code document, measured size and folder, compared documents by shared eight-word phrases, and read the overlays' patch scripts for the shared files they touch. Searches (December 2026): specification-driven agentic development; context files for coding agents; stale and rotting agent instructions; shared-memory and blackboard coordination for model teams; long-running agent handoffs; cyber education labs and tutors. The findings used are in `docs/platform/KNOWLEDGE-PROTOCOL.md` section 2.

| Claim | Source and date read | Label | Limit |
|---|---|---|---|
| 130 non-code documents, 781 KB, in 17 folders after cp66 to cp69; 15 files at the root | Counted in an unpacked copy, 2026-12-03 | read (own measurement) | Counts documents, not duplicated ideas |
| Word-for-word overlap between documents is low (the five product briefs are 66 to 69% alike by design); duplication is by topic, not by text | Eight-word phrase comparison, same date | read (own measurement) | Misses paraphrased duplicates; topic duplication was found by reading headings and was not measured |
| cp66 replaced 17 shared documents whole and lost risks R-21 to R-28 | Compared the overlay with the base, same date | read (own measurement) | Based on the base cp65 only; later overlays were not available to cp66's author |
| cp67, cp68 and cp69 patch shared files by script (package.json, catalogue, pay and certificate workers, roadmap, devlog, register); cp68 also ships a changed `tools/range/kernel.mjs` whole | Patch scripts and overlay contents read | read | Whether the patches apply cleanly after cp66 is tested by the install simulation in the cp70 handoff |
| Cyber education: tutors help with hands-on tasks but become less useful on harder material; a semester study logged 142,526 student queries across 396 challenges | arXiv 2602.17448 (Feb 2026) | read, abstract | One university course; not our learners. Relevant to the hint ladder in the player (the lane plans), not to documents |
| Cyber range design literature (KYPO, Labtainers, cheating prevention with per-learner variation) | arXiv 2110.10004, 2201.01154 (reference lists seen) | not re-read | Titles only; the Range plans must read them before citing |

Not done: a systematic review. The cyber and academy literature for lesson and lab design belongs to the lane plans; this note covers the process and documentation side only.
