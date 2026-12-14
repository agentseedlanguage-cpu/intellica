# Cyber Level 1 upgrade: current-threat lessons, 2026-12-14

Lane: cyber. Checkpoint: cp100. Evidence level: E0 (a record of what was used). "Read" means fetched on the date shown; "not re-read" means cited from earlier reading and to be rechecked before launch.

## Gap found against the upgrade spec v3 (Level 1, sections 6 and 20)
Level 1 already teaches hosts, networks, cloud, identity, cryptography, vulnerabilities, evidence and a capstone (lessons 3 to 12 of the old numbering). It lacked three things the spec requires for current threats: social engineering with out-of-band verification (L1-R6), session and token theft with multi-factor abuse, and the agent boundary and untrusted content (L1-R5).

## What was added
| Lesson | Topic | Lab | Sources (status) |
|---|---|---|---|
| 11 | Social engineering and impersonation | Read a suspicious request set, build the callback and approval step, write two agent rules and a test | FBI IC3 PSAs on business email compromise; CISA phishing guidance; NIST SP 800-63B-4 (not re-read); a 2024 press report of a video-call payment fraud (report, not re-read; figures not repeated) |
| 12 | Sessions, tokens and multi-factor tricks | Read a sign-in log and contain a stolen session in order | NIST SP 800-63B-4 (read 2026-12-01 for lesson 6); CISA phishing-resistant MFA and number matching; vendor and government reports on infostealers, prompt bombing and consent phishing (report, not re-read; no figures used) |
| 13 | Agents and untrusted content | Mark an agent's trust boundary, redesign with a reader and an actor, write three tests | OWASP Top 10 for Agentic Applications 2026 (read in the cp84 notes); NIST AI 100-2 E2025 (not re-read) |

Lessons 14 and 15 are the old 11 (logs, evidence, dossier) and 12 (capstone), renumbered. The dossier grows from 12 to 15 sections; the evidence register check now reads section 14.

## Method notes
All cases are invented (Quayside Repairs) and labelled Illustrative. No real incident figures are quoted. The claims check reports 0 new phrases.

## To recheck before launch
Every "not re-read" row; whether the spec's labs L1-R1 to L1-R4 and L1-R7 need runnable fixtures (not built in this checkpoint: the existing three tools and guided labs cover the same skills on paper).
