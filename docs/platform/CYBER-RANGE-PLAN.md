# Cyber Range plan: matching Hack The Box (except community) at zero recurring cost

Written 2026-12-02 by the cyber lane after the owner's answers on the Architecture Range plan. Read with `ARCHITECTURE-RANGE-PLAN.md` (the why), `RANGE-KERNEL-BRIEF.md` (data shapes) and `docs/arc42/09-architecture-decisions.md` ADR-021 to ADR-029. Nothing here is public copy.

Evidence labels: **read** = a primary page was opened on the date shown; **vendor** = a vendor's own words; **report** = the cyber v7 report's reading, not re-verified; **inference** = my reasoning, to be tested by the gate named.

## 1. Owner decisions that shape this plan (2026-12-02)

| # | Decision | Effect here |
|---|---|---|
| 1 | Take the more robust, engineering-sound option, provided the platform stays free to operate (no recurring cost) | Real machines run on the learner's device, not on our servers |
| 2 | Every course is paid; there will be a subscription per academy that opens all that academy's courses; free to operate until launch | Entitlement must be revocable (ADR-021, ADR-022) |
| 3 | Use both universes | One holding group, Asterion, with Doubles-to-Go and ClinicBook as business units (ADR-026) |
| 4 | Range-first sequencing, but all work gets done | Each level ships content with a Range slice; nothing is cut (ADR-028; register in `docs/arc42/A3-design-state-register.md`) |
| 5 | Match and surpass Hack The Box on everything except community during the build phase; community after launch | Section 3 |
| 6 | One reliable way to communicate current and future design state | ADR-029, `CLAUDE.md`, arc42 A3 and A4 |

## 2. The engineering answer to "real machines for free"

Decision D7 asked whether to fund live targets. The conflict was real: a hosted fleet needs orchestration, isolation, capacity and support, and costs money per learner-hour. The way out is to put the compute where it is already paid for, on the learner's device.

**Learner-side machines.** A real Linux guest, with real services and real vulnerabilities, runs inside the learner's browser tab in a WebAssembly x86 emulator. The attacker box and one or more targets run in the same page on a virtual network. Our servers only deliver static disk-image chunks and, in assessed mode, issue and check challenge tokens.

What I read (2026-12-02):
- **v86** is BSD-2-Clause; runs Linux, FreeDOS, several Windows versions up to 2000 reliably, BSDs and others; 64-bit kernels are not supported; it emulates NE2000 and virtio network cards and has examples of networking between browser tabs and fetch-based networking; no memory limit is stated (github.com/copy/v86).
- **CheerpX / WebVM** runs unmodified Debian in the browser; CheerpX 1.0 targets 32-bit x86; the repository is Apache-2.0 but the licence page says business use needs a licence and hosting a CheerpX build elsewhere needs a commercial licence; networking is through Tailscale (github.com/leaningtech/webvm, labs.leaningtech.com/blog/cx-10). A licence would be a recurring expense, so it is out unless the owner decides otherwise.
- **container2wasm** converts a container image to a WebAssembly image that runs the container on an emulated CPU (Bochs for x86_64, TinyEMU for RISC-V 64); the project describes itself as experimental; non-native architectures are slow; the article does not state a licence or browser networking (medium.com/nttlabs).
- **Cloudflare Pages** Free: 25 MiB per asset and 20,000 files per site (read 2026-12-02). **R2** Free: 10 GB-month storage, 1 million Class A and 10 million Class B operations a month, free egress (read 2026-12-02).

Consequences (inference, to be tested by the prototype gate in section 6):
- v86 is the first candidate: free licence, runs 32-bit Linux well, and its network cards let two guests talk. Disk images are served in chunks under 25 MiB from Pages or from R2.
- 32-bit guests teach real service exploitation, privilege escalation, forensics, hardening and detection. They do not reproduce modern 64-bit mitigations or a current Windows domain. Those are covered by Tier 3 (section 4): protocol-faithful mocks, and optional local labs.
- Isolation is the browser sandbox. Nothing a learner does can touch our servers or another learner. This is safer than any hosted range, and nothing is shared, so concurrency is unlimited.
- Reset is a page reload. Every machine is an immutable, versioned image with a manifest.

**Honest limit that shapes assessment (inference).** A machine running on the learner's device can be inspected by the learner, so a flag stored in it can be read without exploiting anything. Learner-side machines are therefore excellent for practice and weak as a sole proof. Assessed results need layers HTB also relies on: a report and, for us, a viva drawn from the learner's own work, plus per-learner seeded variants so a published walkthrough does not transfer, plus time-boxed server-issued challenges whose answers are derived values that differ for every seed, plus a human reviewer for the assessed tier. We say plainly in each lab what its result does and does not prove.

## 3. Hack The Box parity matrix

Hack The Box facts are from the Architecture Range plan (read 2026-12-01 unless marked vendor or report). Scale figures are vendor-stated and unverified.

| HTB capability | Our answer | Tier | State |
|---|---|---|---|
| Browser workstation (Pwnbox) | The attacker guest runs in the same tab as the target; no VPN, no setup | T2 | Specified; prototype gate |
| Machines: live vulnerable hosts, flags | Real Linux guests with seeded services and per-learner seeds | T2 | Specified |
| Challenges (single-skill puzzles) | Katas on the deterministic kernel and small guests | T0, T2 | Kernel v0 built; katas specified |
| Sherlocks (defensive investigations) | Evidence packs: logs, memory-like artefacts, timelines, scored on evidence chosen and timeline order; reasoning rubric | T0, T1 | Specified |
| Academy modules with interactive questions | Lesson-to-lab rhythm: every lesson ends in a lab step with checks | T1 | Built for artefact labs; Range slices specified |
| Guided to unguided ladder, guided mode | Six-level hint ladder, never auto-opened; guidance fades with mastery | engine | Specified (G3) |
| Pro Labs (multi-host networks) | Several guests on a virtual network, plus protocol-faithful mocks of directory, identity and cloud services for what a 32-bit guest cannot do | T3 | Specified |
| Practical certification with a report | Executed flags plus report plus viva; assessed tier with a named assessor | T2 to T3 | Assessed tier built; Range receipts specified |
| Skill reporting mapped to frameworks | Skill map from tagged questions and criteria, mapped to NICE and ATT&CK | engine | Specified (G7) |
| Retired machines with walkthroughs | Seeded variants; permanent mastery separate from seasons | T2 | Specified |
| Team and enterprise features | Cohorts, assignments, completion export, roster | accounts | Specified (G8) |
| Catalogue scale (25+ paths, 355+ modules, 1,775+ labs, vendor) | Catalogue by generation (section 5) | all | Specified |
| Community, leaderboards, public rank | Not matched in the build phase (owner decision 5); private bests and the opt-in Hall of Achievement exist | n/a | After launch |
| Cohort live-fire (SANS NetWars, RangeForce style) | Optional hosted events, only when subscription revenue pays for them (section 4, T5) | T5 | Decision needed, revenue-gated |

Where we go further, each marked inference until measured: instant scoring of the executed tier; per-learner seeds so results cannot be copied; a viva on the learner's own artefact; receipts anyone can re-verify; agent-security labs (tool gateways, injection, policy), which none of the reference platforms teach in a graded way (absence in search, not proof); zero setup and no waiting for a machine to start in the cloud.

## 4. Tiers

| Tier | What | Runs where | Cost to us | Proof strength |
|---|---|---|---|---|
| T0 Kata | One decision, one log query, one rule; 5 to 25 minutes | Deterministic kernel in a Web Worker | none | Executed, receipt, server re-run |
| T1 Workbench | Detection rule against seeded telemetry, policy test, evidence register, report section; 20 to 60 minutes | Kernel plus page tools | none | Executed plus rubric |
| T2 Machine lab | A real guest or two on a virtual network; 1 to 3 hours | Learner's browser (WebAssembly emulator) | static image delivery only | Practice, plus report and viva for assessment |
| T3 Enterprise mock | Several zones, directory and identity services, cloud and CI mocks, an agent platform; half a day and up | Kernel-driven protocol-faithful mocks plus guests | static delivery | Executed against mocks; labelled as mocks |
| T4 Own-machine lab | A compose file or image the learner runs locally for what a browser cannot do | Learner's machine | none | Server-signed challenge token, report |
| T5 Cohort live-fire | Red versus blue, injects, facilitator console; 2 to 8 hours | Hosted, scheduled | real money | Only after launch and funded by subscription revenue |

T5 is the only tier that costs money. It is not built until a revenue trigger the owner sets (ADR-025).

## 5. Catalogue by generation

HTB's scale comes from many authors over years. We cannot out-author that, so we generate. One authored template yields many variants: a machine template (services, misconfigurations, a story, expected telemetry) takes a seed that changes names, addresses, credentials, file layout, log content, noise and which of several vulnerable paths is active. The same template is a guided machine at Level 1 and an unguided one at Level 4 by changing hints and noise.

Quality gate for every template (from the report and the kernel brief): positive control, at least three negative tests, a benign utility test, a remediation and retest path, a version manifest (image digest, service versions, dataset hashes, validators, rubric, hints, sources, safety review, release date), and a written statement of what the lab simulates and cannot prove. A template that fails the gate does not ship.

Proposed targets (inference; the owner adjusts them): every lesson has one kata and one workbench step; each level adds machine templates at Level 1: 2, Level 2: 6, Level 3: 8, Level 4: 10, Level 5: 12, Level 6: 14, each playable at several seeds and difficulty settings. These are targets, never public claims.

## 6. Prototype gate (first thing to build; an engineering check, not an owner approval)

One Linux guest boots in a browser tab served from a Pages deployment, from chunked images under 25 MiB, on a low-end laptop; a second guest on the same virtual network is reachable from the first; the page injects a per-learner seed at boot; a challenge token issued by a Worker verifies a derived answer; reload resets the machine; the whole thing leaves the free tier untouched. Measure boot time, memory, image size and whether a learner on a modest phone or Chromebook can finish the first win in ten minutes. If networking between guests or boot time fails, fall back to one guest plus kernel mocks, and record the result in `docs/arc42/11-risks-and-technical-debt.md`.

## 7. Cyber lab families by level

| Level | Range work | First win inside ten minutes |
|---|---|---|
| 1 Foundations | Katas on traces, permissions and hashing (the three built practice tools become receipt-bearing katas); one guided machine | Find the plaintext token in a packet trace |
| 2 Application | Detection-rule workbench against seeded logs; agent tool-gateway policy kata; web application machines | Write a rule that catches the planted event and not the benign one |
| 3 Architecture | Threat modelling against a seeded design; segmentation and identity mock; cloud misconfiguration range | Break a flat network design in the kernel, then fix it |
| 4 Operations | SOC alert queue; incident forensics (Sherlock style); detection engineering; response tabletop with a notification clock | Triage a five-alert queue and close one case with evidence |
| 5 Assurance | Multi-host pen-test machine; Active Directory style mock; red-team lab; assurance reports | Own a target and write the finding |
| 6 Governance | Enterprise range across Asterion systems; wargame; board-level exercise and viva | Brief the board on a seeded incident under a clock |

## 8. Order of work (dependency and gate, no calendar)

1. Prototype gate (section 6), platform and cyber together. Needs nothing else.
2. Kernel into `npm test`, browser build check, text model form (platform; RANGE-KERNEL-BRIEF extension 1).
3. Cyber katas on the kernel: promote the Level 1 packet, matrix and hash tools to seeded, receipt-bearing katas; add the detection-rule runner and tool-gateway policy runner (cyber; kernel extension proposal).
4. Level 2 course with its Range slice (cyber).
5. Calibration: weak, partial and strong samples, viva generator (all lanes).
6. T2 machine templates in generator form, then Level 3 to 6 courses each with their slice (cyber).
7. Server challenge tokens and receipt verification (platform, `worker/cert-api.js`, ADR-024).
8. T3 mocks; T4 local lab kit upgrade (`tools/cyber-tools/lab-kit.mjs`).
9. Subscriptions and accounts (platform, ADR-021 and ADR-022), which also unlock team features.
10. Pilot with about ten learners, published whatever it shows (D4). Then T5, if the revenue trigger is met.

## 9. Risks specific to this plan

- Emulated machines are slow and need memory; low-end phones may not finish a lab. Mitigation: a reduced-duration mode and the kernel-only alternative for every machine lab.
- 32-bit only for the first emulator. Mitigation: be explicit in each lab; use mocks for modern 64-bit and directory behaviour; revisit if a free 64-bit option matures.
- Learner-side tamper risk (section 2). Mitigation: layered assessment; never claim a machine flag alone proves skill.
- Dangerous content: keep exploit chains and malware out of ordinary labs; synthetic data only; default-deny network in guests; the report's isolation and safety list applies.
- Image size and the 20,000-file limit. Mitigation: chunk sizes, shared base images, R2 if needed (inside its free allowance).
- Third-party licences: check each guest package's licence before bundling; record in the manifest.

## 10. Not verified

HTB's scale figures and features beyond what the Architecture Range plan read; v86's real memory use and boot time on our images; whether two v86 guests can share one virtual network inside one page in the way we need (the project lists tab-to-tab and fetch networking examples only); container2wasm's licence and browser networking; whether Cloudflare's Free limits change; learner demand; whether the Level 1 tools' deterministic scoring transfers to real skill (the pilot answers that).
