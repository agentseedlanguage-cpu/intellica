# Platform research ledger

Read on 2026-11-27 (platform research rounds 1 and 2). Every row says what was opened and its limits. "snippet" means only a search result was seen; do not quote snippet items publicly. Prices are list prices on the day. This ledger is the evidence behind `docs/platform/arc42/` decisions. Add rounds at the bottom; never delete a row, mark it superseded.

Round rule (standing): every platform round starts by re-reading this ledger, then researches only the open questions in section 9, then appends findings here.

## 1. Competitors (round 1)

| Item | Fact | Source | Limits |
|---|---|---|---|
| tecnovy CPSA-F | US$2,634 + VAT, 3 days, Cologne, German, fully booked; exam extra US$323.75 | tecnovy.com/en/registration/module/358/event/11254 | one provider |
| arc42 Mastering Software Architectures | 3 to 4 days live, English online 23 to 25 Feb 2027, no price shown | arc42.org/learn/ | price not shown |
| iSAQB AGENTA | announced 4 Aug 2026; at least 3 days; 20 methodical + 10 technical credits; tecnovy EUR 2,200 (from 1,760), no exam, participation certificate; 1 to 3 Dec 2026 session sold out | isaqb.org news; tecnovy.com/en/isaqb/agenta | one other provider seen only as snippet (digicomp.ch) |
| SEI eLearning | US$500, 16 h recorded video, 6 months access, workbook, 2 CEUs; certificate programme = 4 items in 2 years; exam alone US$150 (95 MCQ, open book, 8 h, 75% pass) | sei.cmu.edu course and exam pages | total programme cost unclear |
| Neal Ford / Mark Richards | 3-day live class, up to 40 students | nealford.com/training | no price |
| ByteByteGo / DesignGurus | ByteByteGo about 399/yr or 999 lifetime (often discounted), no refunds; DesignGurus about US$59 lifetime, in-lesson AI assistant, interview prep | designgurus.io comparison | self-interested source, currency unstated |
| Pluralsight | Core Tech $45/mo or $449/yr; Complete $29/mo or $299/yr incl. sandboxes and Iris AI | pluralsight.com/individuals/pricing | page label looks erroneous |
| SANS SEC545 GenAI/LLM App Security | US$8,260 OnDemand (30 h, 4 months), 20 labs; covers MCP/A2A/ACP; prepares GAIPS | sans.org | |
| SANS SEC536 Adversarial AI | US$5,250; 3 days live or 18 h self-paced; needs Intel laptop with VMware | sans.org | Apple Silicon unsupported |
| GIAC GAIPS | 54 Q, 2 h, proctored, CyberLive, 65% pass (versions from 25 Jul 2026) | giac.org | price not shown on that page |
| OffSec AI-300 | US$1,499 course+exam, 90 days; US$2,199/yr Learn One; 24 h practical exam | offsec.com/courses/ai-300 | |
| HTB Academy | Silver $550/yr, Gold $1,400/yr since 12 Oct 2026 | hackthebox.com/blog/new-academy-pricing | |
| TryHackMe | Premium about $10/mo annual | own comparison page | vendor source |
| Cybrary | free tier 10 activities/day; Teams/Enterprise quote-only | cybrary.it/pricing | Insider Pro price ambiguous |
| Maven agent security | Eden Marco US$1,195, 8 weeks, 17 live sessions, certificate | maven.com/eden-marco/agent-security | |
| Anthropic Academy | free, 21 courses per a third-party count; includes AI Fluency for Small Businesses | tutorialsdojo.com (third party); anthropic.skilljar.com | |
| OpenAI Academy | 14 free courses; badge at 80% via Accredible; completion certificate is "not a certification" | help.openai.com article | |
| Coursera Plus | US$59/mo or US$399/yr; Coach bundled; "94% said Coach improved experience" is self-reported | coursera.org | |
| Udemy | courses $19.99 to 199.99, sale $12 to 20; 30-day refund | review site | |
| DataCamp / Codecademy / LinkedIn Learning / Scrimba | subscriptions $28 to 60/mo; Scrimba $294/yr | vendor or promo pages | |
| Not verified | INNOQ, embarc, Educative, INE prices; TOGAF 10 fees; Lakera, OWASP course details; Google AI Essentials price | | |

White space observed: US$100 to 400 tier for architecture and AI security; hands-on agent/MCP security under US$1,000; non-pentester AI-security path; learner-produced deliverable; one-time purchase with lifetime access and refund; credentials that state what was assessed; published outcomes (no competitor read publishes completion or outcome data).

## 2. AI tutoring and hints (round 1)

| Finding | Numbers | Source | Limits |
|---|---|---|---|
| Purpose-built AI tutor beat in-class active learning (Kestin et al., Sci Rep 2025) | 0.63 SD linear; median 49 vs 60 min | pmc.ncbi.nlm.nih.gov/articles/PMC12179260 | n=194, one course, immediate post-test; hand-written step solutions, months to build |
| Unguarded GPT harmed later exams (Bastani et al., PNAS 2025) | practice +48% (Base), +127% (Tutor); exam with access removed: Base -17% | papers.ssrn.com/abstract=4895486 | abstract only for Tutor exam figure |
| Course-integrated GPT-4o assistant lowered grades | -0.37 SD; about 15% used it; 74% of requests asked for direct answers | edworkingpapers.com ai26-1598 | 2,379 students, 34 clusters |
| Khanmigo effect small because of low engagement | +1.3 percentile ranks per term; 17% of mistake sessions involved it | nber.org/papers/w35620 | abstract only |
| Writing support raised essays not knowledge/transfer | n.s. on knowledge | arxiv.org/abs/2412.09315 | n=117, abstract |
| Middlebury preprint | +7.2pp immediate; +3.9pp at 1 week (p=.068) | arxiv.org/pdf/2607.08849 | n=211 |
| LLM meta-analysis | g=0.75 overall; tutor-style 0.90 vs tool-style 0.44; heavy bias, I2 81 to 88% | arxiv.org/pdf/2509.22725 | mostly immediate tests |
| K-12 ITS meta-analysis | g=0.27 overall; 0.155 end of year; 0.11 at 6 months n.s. | arxiv.org/pdf/2511.04997 | |
| Tutor CoPilot | +4pp mastery; +9pp for weaker tutors | arxiv.org/abs/2410.03017 | abstract |
| LearnLM | 76.4% drafts approved with minimal edits | arxiv.org/abs/2512.23633 | small, human reviewed |
| MIT "Your Brain on ChatGPT" | preliminary; n=54, 18 completed crossover | arxiv.org/abs/2506.08872 | commentary urges caution |

## 3. Learning science (round 1)

- Bloom 2 sigma largely not replicated: meta-analyses 0.33 and 0.37 SD; von Hippel estimates feedback+retesting about 1.1 and tutoring about 0.9 (educationnext.org).
- Spaced vs massed retrieval g=0.74; expanding vs uniform spacing g=0.03 (Latimier et al.; link.springer.com/10.1007/s10648-020-09572-8). Uniform spacing is enough.
- Kerfoot urology residents: 70.2% vs 66.8%, d=0.35 at 2 years, heavy attrition (pubmed 19375095).
- Behavioural nudges fade at scale (Kizilcec et al., PNAS 2020; about 250,000 learners, 250 MOOCs); 269,169 learners / 247 edX courses in the randomised trial (Harvard Gazette summary). Planning prompts raised early engagement only.
- Community of Inquiry: correlations with actual learning r=.35 teaching, .25 cognitive, .20 social (19 studies, correlational).
- Peer assessment g=0.31, I2 81% (Double et al.). Automated writing feedback g=0.55 with wide prediction interval (-1.02 to 2.12).
- Unproctored written work is AI-vulnerable: 33 GPT-4 submissions, 94% undetected (Scarfe et al., via phys.org summary).
- Portfolio G-study: about 11% true-score variance for one rater and one task; about 20 tasks for reliability 0.7 (medical setting). Implication: one artefact is a weak assessment; use many small marked tasks.
- Online certificates: randomised LinkedIn-sharing encouragement, employment +1.0pp overall, about 12% in weakest-employability tercile (arxiv.org/abs/2405.00247). Brookings (Dec 2025, 37.7M resumes, correlational): first job-relevant non-degree credential 3.8% wage premium vs 1.8% irrelevant; proctored certifications show clearest returns. Accredible 2025 (vendor): 91% of 502 HR leaders look for digital credentials; 94% want third-party endorsement, 31% of issuers include it.
- Mayer modality principle about g 0.74 (secondary citation); a 2025 Frontiers paper reports a null. Low priority for slide lessons.
- Transfer: Arthur et al. 2003 d about 0.60 to 0.63 across criteria; workplace support predicts transfer (identity of source document unconfirmed).
- Not found: any study of self-reported certificates or trust-based leaderboards; cohort vs self-paced outside vendor blogs.

## 4. Marketing, pricing, payments (round 1 and 2)

- Kajabi (36.2M free-start relationships): 4.0% ever bought; median first sale 67 days (30% within 30 days, 58% within 90). kajabi.com/blog/why-most-online-courses-never-sell.
- Ruzuku (vendor): median one-time course price $150 across 11,691 courses; middle half $49 to 357. Completion: scheduled cohorts 53.4%, on-demand drip 42.9%, open self-paced 41.9%; observational, vendor sells cohort features.
- PPP pricing: only a vendor case study (ParityDeals), internally inconsistent. Run as a test.
- Udemy 2025: Enterprise $524.1M (+6%), Consumer $265.8M (-9%) (businesswire 2026-02-04).
- Google Course info structured data retired (announced 12 Jun 2025; docs removed 9 Sep 2025). llms.txt: Google's John Mueller (reported 15 Jun 2026) says LLM systems cannot use it to differentiate sites. arXiv 2604.25707: longer pages with headings, definitions, numbers, comparisons, how-to steps or code had higher citation influence.
- Payments (T&T seller): Stripe not available directly (Guardian TT, Mar 2026: US/Delaware LLC or Atlas workaround). Lemon Squeezy closing: no new sign-ups, shut down 31 Mar 2027. Polar lists T&T payouts (polar.sh docs supported-countries); fees Starter 5% + 50c (4% + 40c for orgs created before 27 May 2026), +1.5% non-US cards; payouts via Stripe Connect Express. Dodo lists T&T both as accepted (item 161) and, on another page, as a location it does not work with: contradictory, confirm with support. Paddle: not named as excluded; T&T and course eligibility unconfirmed. PayPal works from T&T (5% receiving fee, holds possible). Payoneer receives only. Local: WiPay (no bank merchant account), First Atlantic Commerce route about US$75 to 300/month.
- T&T context: UWI St. Augustine MOU with AMCHAM T&T on AI skills (14 Apr 2026, no funding detail). Budget 2026 items for AI training in schools (TT$146M devices + 10,800 teachers' AI training). GATE funds approved tertiary programmes only; an unaccredited private course appears not to qualify. No public source found for the TT$50M Rapid Mobilisation Programme as a funded stream: do not cite it as existing.

## 5. Integration facts (round 2, for code)

Polar (docs read through polar.sh/docs/*.md mirrors):
- Create checkout: `POST /v1/checkouts/`, scope `checkouts:write`; body requires `products` (UUID array); optional `currency`, `success_url` (can contain `{CHECKOUT_ID}` as `checkout_id={CHECKOUT_ID}`), `customer_email`, `external_customer_id`, `metadata` (max 50 pairs, values string/int/number/bool). Response has `id`, `url`, `status`, amounts in cents. Bearer header assumed (UNVERIFIED on page).
- Sandbox base `https://sandbox-api.polar.sh`; production tokens do not work there.
- Webhooks: `order.paid` envelope `{type, timestamp, data: Order}`; Order has `metadata`, `status`, `product_id`, `customer`. Paths `data.customer.email` and `data.checkout_id` UNVERIFIED: log one sandbox payload. Headers `webhook-id`, `webhook-timestamp`, `webhook-signature`. Secret encoding depends on creation date (before 8 Sep 2026 00:00 UTC: UTF-8 bytes of the full `whsec_` string; after: Standard Webhooks, base64 part). Safest: try both keys. Retries up to 10; endpoint disabled after 10 consecutive failures.
- Multi-currency is a draft design doc; USD only today. Treat as UNVERIFIED.
- Acceptable use lists "courses" as acceptable premium content; Polar may refuse any product.
Dodo: `POST /checkouts` (test `https://test.dodopayments.com/`, live `https://live.dodopayments.com/`), Bearer key, body `product_cart`, `customer`, `return_url`, `metadata`; response `session_id`, `checkout_url`. Webhook: HMAC-SHA256 over `{id}.{timestamp}.{rawbody}`, base64, secret = base64-decode of the part after `whsec_`; header `v1,<sig>` space-separated; 5-minute tolerance; events `payment.succeeded`, `refund.succeeded`.
Open Badges 3.0: contexts `https://www.w3.org/ns/credentials/v2` then `https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json`; type `["VerifiableCredential","OpenBadgeCredential"]`; issuer Profile; credentialSubject `AchievementSubject` with `achievement`; proof either VC-JWT or Data Integrity (`eddsa-rdfc-2022` needs RDF canonicalisation, not in WebCrypto). Ed25519 is supported in Workers WebCrypto (`Ed25519`; legacy `NODE-ED25519`). EdDSA JWT interop with strict OB3 validators UNVERIFIED: test with the 1EdTech validator. No official statement that LinkedIn renders OB3 JSON; it only takes a Licenses & Certifications entry.
LinkedIn Add to Profile: `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=&organizationName=&issueYear=&issueMonth=&certUrl=&certId=`; all optional; `organizationId` and `organizationName` cannot both be sent; percent-encode.

## 6. Assessment, community (round 2)

- LLM grading of rubrics: 65-study synthesis says agreement is highly context-dependent (arXiv 2512.14561, abstract). ASAP 2.0 300 essays: GPT-5.1 QWK 0.80, Claude Sonnet 4.6 QWK 0.65; both collapsed on high-scoring work (QWK 0.06 to 0.11) and were overconfident; repeated runs did not help (aclanthology.org/2026.aimecon-main.31.pdf; school essays, one prompt). Open-weight models about 0.6; estimate bias offsets from a small human-labelled set (arXiv 2604.00259). Self-preference persists with objective rubrics; multi-family judge committee cut it from 20.15 to 4.18 (arXiv 2604.06996). Style bias is the largest (arXiv 2604.23178). LLM council for viva grading: alpha 0.83 and 0.95 after deliberation, about 3% flagged for humans, not validated against blinded experts (arXiv 2603.18221). No study opened used professional artefacts and none gave a validated human spot-check rate: treat the rate as our own design choice and measure it.
- ISO/IEC 17024:2026 reportedly adds Clause 6.5 on AI use (fair, valid, transparent, bias managed): only secondary sources and an ANAB webinar page read; confirm the text before claiming alignment.
- Oral defence: GWU 2 to 3 minutes per student at scale, three-person team, no inter-rater statistics; NYU Stern voice-AI viva 22 to 30 minutes per student, about $0.29 to 0.96 grading + $0.11/student-minute voice, authoring 4 to 8 hours; Auckland 7 minutes per postgraduate. Reliability evidence is thin. A 15 to 30 minute structured defence tied to the learner's own artefact is feasible solo.
- Community: no non-vendor evidence that peer circles or office hours raise completion. Maven cohorts about $500 to 3,500; Maven advises first course of three 90-minute sessions at about $500 for 5 to 10 students (vendor). Run community as optional and measure.
- Price anchors: GIAC $999 attempt, $899 retake, $499 renewal, $399 practice, GX- $1,299 or $499 with related cert; AWS $100 / $150 / $300; SEI exam $150. A US$300 to 900 assessed tier sits above AWS/SEI exam fees and below a GIAC attempt.

## 7. Market (round 2)

- StarApple study via Jamaica Observer (2026-05-01): Caribbean GenAI use 13% of adults vs about 55% globally; MSME 19%; employees save about 1.5 h per work period vs 5.7 globally; sample not disclosed.
- EY Caribbean AI leadership survey (n=239 leaders, 13 locations, self-selected): 16.9% feel prepared to understand AI's implications; 74.5% cite awareness-building or executive education as top skills barrier.
- CARICOM/CTU AI Task Force final report (July 2026) recommends tiered training including MSMEs and entrepreneurs; no CARICOM state had a standalone national AI strategy early 2026.
- IDB (LAC, not Caribbean-specific): 63% of digitally engaged firms use GenAI; 82% of those off-the-shelf.
- Free offerings: Anthropic AI Fluency for Small Businesses (4D framework, certificate); Google AI Professional Certificate (about 8 to 10 h, free for US small businesses); OpenAI Academy (4 courses). All generic and US-oriented. Gap (inference): Caribbean context, local rules and currency, sector workflows, an assessed business artefact.
- ISC2 2025 (16,029 respondents): AI top skills need 41%; 35% need defending AI models; 31% securing AI integrations; 53% plan AI qualifications. ISACA 2026 poll (3,400+): 78% rate AI skills very/extremely important; 56% do not know how fast they could halt an AI system; 38% have a comprehensive AI policy. WEF 2025: AI and big data fastest-growing skills. LinkedIn 2026 via CIO Dive: AI-literacy postings +70% YoY.
- Not found: T&T SME AI adoption figures; vibe-coding education demand; agent-security-specific demand numbers.

## 8. Could not verify (carry forward)

Bastani PNAS full text; Kizilcec PNAS full text; Blume 2010; Kirkpatrick/Phillips ROI; proctoring effects; captions evidence; cohort vs self-paced outside vendors; Paddle T&T and course eligibility; Dodo T&T contradiction; Polar webhook field paths and multi-currency; EdDSA JWT with strict OB3 validators; LinkedIn OB3 display; ISO/IEC 17024:2026 Clause 6.5 text; Microsoft exam prices.

## 9. Open questions for next round

1. Polar sandbox payload shape (needs a real sandbox account) and payout fee for T&T.
2. Dodo support answer on T&T eligibility.
3. Human spot-check rate that keeps LLM-assisted marking defensible on professional artefacts (run our own calibration study once the first 30 artefacts exist).
4. Whether any T&T or Caribbean buyer segment (banks, telcos, ministries) buys team licences: needs interviews, not desk research.
5. Cohort effect on completion for our own courses: measure after the first run.

## 10. Viability round (2026-11-28)

| Finding | Source | Confidence |
|---|---|---|
| arc42.org/learn: free docs and examples; hands-on is paid live seminars | arc42.org/learn | read |
| Live arc42-adjacent training (iSAQB CPSA-F online, 3 days) EUR 2,100; onsite DE EUR 2,890; advanced modules EUR 1,500-2,200 | trainings.arc42.org, read 2026-11-28 | read |
| Udemy search surfaced no arc42-specific course (generic architecture courses only); absence not proven | WebSearch | weak |
| TryHackMe over USD 30M ARR, 7M users, bootstrapped; Hack The Box USD 55M Series B (Carlyle), 69.5M total | earlier fetch | read |
| Duolingo leagues: no published effect sizes | earlier fetch | read |
| Sailer and Homner meta-analysis: small effects; motivational/behavioural effects fragile at high rigor | earlier fetch | read |
| HolonIQ headlines: edtech ~USD 2.6B in 2025; USD 512M in Q1 2026; capital favours AI-enabled, career-aligned platforms | holoniq.com notes (headlines only) | headline |
| Small course businesses are listed for sale on Acquire.com and Flippa (e.g. an "architect training platform" listing at USD 2.7M); multiples not read | search results | headline |
| NOT DONE: Execute Program/Laracasts/Frontend Masters revenue; acquisition multiples; leaderboard harm studies (PMC fetch blocked by captcha) | - | open |

## 11. Pathway, transcript and stacking round (2026-11-28)

| Finding | Source | Confidence |
|---|---|---|
| CLR 2.0 (1EdTech): a transcript is a signed ClrCredential bundling achievement credentials (Open Badges), can link them, can include several issuers; compatible with W3C VCs | 1edtech.org/standards/clr, read | read |
| Our OB3 credential (cp46) is the same assertion model, so a signed transcript is a small step, not a new system | derived from the row above | reasoning |
| Endowed progress (Nunes and Dreze 2006, car-wash loyalty card: pre-stamped card finished more often, about 34% vs 19%) | recalled, fetch blocked | memory, re-read before citing |
| Stackable credentials: "30% more likely to complete higher credentials", "16% wage rise, 18% per further credential" | completecollege.org, no sources or method on the page | weak, do not cite |
| Architecture-education review (Hammadamin and Nordin 2024) is about building architecture, not software; experiential learning most common method | preprints.org 202401.1807 | off-topic, do not cite for software |
| Forum search (Reddit, Blind) returned only listicles and course pages; no learner-complaint evidence gathered | WebSearch | none |
| OPEN: software-architecture education literature (ICSA/SATrends/ICSE-SEET), employer view of architect certs, Master-tier naming risk | - | open |

## 12. Free-tier data layer (read 2026-11-28)

| Finding | Source | Confidence |
|---|---|---|
| D1 Workers Free: 5M rows read/day, 100k rows written/day, 5 GB total across all databases, 10 databases; over a daily limit queries fail until 00:00 UTC, stored data unaffected | developers.cloudflare.com/d1/platform/pricing | read |
| D1 free daily limits enforced from 2026-09-01 (queries fail, email alert) | Cloudflare changelog 2026-09-01 | read |
| Pages Functions Free: 100,000 requests/day, shared with Workers, resets 00:00 UTC; behaviour beyond the limit not stated on the page | developers.cloudflare.com/pages/functions/pricing | read |
| Supabase Free projects pause after about a week of too little activity; warning emails; data kept while paused; recovery window not stated | supabase.com/kb free-project-pausing | read |
| Supabase free DB size / MAU numbers: search snippets only, page not fetched | search | not verified |
| Resend Free: 3,000 emails/month, 100/day, 3 domains, no overage | resend.com/pricing.md | read |
| NOT VERIFIED: D1 Time Travel retention on Free; whether static asset requests count against the 100k; Workers Paid price | - | open |

## 13. Privacy of public certificates and listings (2026-11-29)

| Finding | Source | Confidence |
|---|---|---|
| Trinidad and Tobago Data Protection Act 2011 (Act 13): only partly in force; opt-in consent model; knowledge and consent before collection, use or disclosure; fines up to TTD 50,000 per violation; enforcement framework described as incomplete. Section-level commencement status not confirmed | consentstack.io/regulations/tt-dpa (one vendor page; DLA Piper page was blocked by robots.txt) | weak, get a lawyer's read before collecting emails |
| Certificates with public verification URLs "create publicly accessible records linking a person's identity to their educational achievement"; advice: disclose clearly and let students control visibility where possible; legitimate interest may cover completion tracking for certificates | dev.to GDPR for online course creators (blog, not law) | weak |
| Credly lets an earner set a badge or profile private (default not stated on the page) | support.credly.com privacy article | read |
| Design response (cp52): Hall is opt-in and withdrawable by the learner; owner routes `admin/unlist` and `admin/redact` for lost-code or removal requests; claim form states what becomes public | this repo | built |
| OPEN: exact T&T commencement and data-subject rights; GDPR position for EU buyers; whether a redacted certificate is acceptable as erasure; retention period | - | open |

## 14. Positioning, spec-driven development, subscriptions (2026-11-29)

| Finding | Source | Confidence |
|---|---|---|
| Thoughtworks Radar: spec-driven development is "an emerging approach to AI-assisted coding workflows", ring Assess (Nov 2025); tools named: Kiro (Amazon), GitHub spec-kit, Tessl (private beta Sept 2025); caveats: elaborate, opinionated workflows, spec files hard to review | thoughtworks.com/radar/techniques/spec-driven-development | read |
| DeepLearning.AI + JetBrains short course "Spec-Driven Development with Coding Agents": 1h26m, 15 videos, beginner, instructor from JetBrains; contrasts vibe coding with spec-driven | deeplearning.ai/short-courses/spec-driven-development-with-coding-agents | read |
| Pluralsight path "Spec-driven Development": 2 courses, 3 hours, Spec Kit / Kiro / Cursor, no labs listed, no architecture content described | pluralsight.com/paths/spec-driven-development | read |
| Codecademy live workshop "Beyond the Vibe: engineering production-grade AI code": US$200 (from 250), six one-hour live sessions, builds one flashcard app | codecademy.com workshop page | read |
| Many Udemy courses on spec-driven development and vibe-coding-to-engineering; Udacity "Vibe Engineering"; JHU Imagine class | search results (titles only) | headline |
| So the niche is not empty. Existing offers are short and tool-workflow focused. Open ground: architecture-grounded, lab-based, whole-lifecycle (decisions, governance, evaluation) | derived | reasoning |
| Large study of AI-attributed commits (302.6K commits, 6,299 GitHub repos, 5 assistants): 484,366 introduced issues, 89.3% code smells; for correctness and security AI commits introduced more than they fixed (security about 1.5x); 22.7% of tracked AI-introduced issues survived to HEAD. No human-only baseline; static analysis only; three languages; code-level only (no architectural debt) | huggingface.co/papers/2603.28592 | read, preprint |
| Subscription comparables: Pluralsight individual Complete/AI+/Cloud+/Data+/Security+ US$29/mo or US$299/yr (Core Tech US$45-49/mo, US$449/yr); TryHackMe Premium US$14/mo (about US$10/mo annual), MAX US$30.73/mo; Hack The Box VIP+ US$25/mo (US$223/yr), Academy Silver US$490/yr, Gold US$1,260/yr; PentesterLab Pro US$19.99/mo | pluralsight.com/individuals/pricing; tryhackme.com blog (vendor, self-interested) | read |
| TryHackMe blog gives no measured learner outcomes; ROI claim rests on BLS growth figures | same | read |
| Landing-page guidance searches returned vendor blogs only; no controlled evidence read | search | weak |
| NOT VERIFIED: Polar subscription product and webhook events; whether a monthly pass would cannibalise lifetime sales; any learner demand data for Intellica | - | open |

## 15. Cyber Security Academy: exams, standards and currency (2026-11-29)

| Finding | Source | Confidence |
|---|---|---|
| GIAC GAIPS: proctored 2-hour exam, 54 questions, 65% pass mark for versions from 25 July 2026; GIAC beta FAQ: multiple-choice plus CyberLive hands-on questions, open book, valid four years, structure subject to change | sans.org GAIPS page; giac.org GAIPS beta FAQ | read |
| One secondary guide claimed a four-hour GAIPS practical; neither SANS nor GIAC pages say so | onlinecybersecurity.org vs sans.org and giac.org | contradicted by owner pages |
| GIAC GAIPT: CyberLive exam, 120 days to complete an attempt after activation, objectives include agents, orchestration and MCP servers; affiliated course SEC536 | giac.org and sans.org GAIPT pages | read |
| CompTIA SecAI+ CY0-001 V1: launched 17 Feb 2026; max 60 questions in 60 minutes; pass 600 of 900; domains 17% / 40% / 24% / 19%; 15 objectives (objectives document version 4.0) | comptia.org SecAI+ page and exam objectives PDF | read |
| CompTIA announced ANAB accreditation for SecAI+ | comptia.org press release (title seen in search) | snippet only |
| ISC2 AI security certification in development: pilot exam expected by end of 2026; press says first certification early 2027 | isc2.org July 2026 post; infosecurity-magazine.com | partly read |
| ISACA AAISM management-level credential open to CISM or CISSP holders; CSA TAISE a 2026 SC Awards winner; Hack The Box AI Red Teamer path (with Google) and COAE exam; OffSec AI red teaming upskill programme | isaca.org, cloudsecurityalliance.org, hackthebox.com, offsec.com | snippet only |
| OWASP Top 10 for LLM Applications 2026 published 4 Aug 2026, replacing the 2025 list; prompt injection stays LLM01; Excessive Agency moves to LLM03. One secondary source says 3 Aug | github.com/GenAI-Security-Project/GenAI-LLM-Top10 (2026 README) | read in search result |
| MCP specification 2026-07-28 is the latest revision found | modelcontextprotocol.io; descope.com blog | snippet only |
| Own course audit: check questions had the correct option longest in 83 of 84 and in position B in 74 of 84 (fixed in cp49); SecAI+ coverage rated from lesson text: 2 covered, 9 in part, 4 not taught | this repo | built |
| OPEN: GAIPT general purchase date; MIT AI Risk Repository current version; ISO/IEC 42001 and OECD principles for lesson 18; whether a person-marked practical assessment can be added to cyber labs | - | open |

## 16. Competitors: Pluralsight, TryHackMe, Hack The Box, HackerDNA, and premium pricing (2026-11-29/30)

| Finding | Source | Confidence |
|---|---|---|
| HackerDNA: lab-aware AI coach reads recent terminal commands, output and task progress; flag coach is deliberately not given the flag; coach locked until First Blood; browser Kali terminal inside the lab network; eight ranks 0 to 18,234 XP; Daily Hack; automatic streak freeze earned per 7 streak days; Pro EUR 14.99/mo (8.99 annual), Max EUR 35/mo (21 annual); Pro 2x machine power and 6-hour sessions, Max 8x and 24 hours | owner-supplied report of 2026-11-29 (hackerdna.com pages: how-it-works, features/dna-intelligence, streak-freezes, pro) | report; provider claims, internals not public |
| TryHackMe AttackBox: cloud Ubuntu VM in a split screen with the room; Free 1 hour a day, Premium unlimited; streak needs three answered questions a day, resets at local midnight, VPN or timezone detection can reset it early | report, citing help.tryhackme.com articles 6721845 and 6596150 | report |
| HTB Academy: paths, modules, sections; Hint button, optional Reveal, global Show Solutions toggle; 200 free Cubes, Tier 0 free, Tier I 50 Cubes (10 back), II 100 (20), III 500 (100), IV 1,000 (200), Cubes returned as questions are answered; Docker or VM targets; Pwnbox is customised Parrot Security | report, citing help.hackthebox.com articles 12256202, 12741910, 5185608 | report |
| Pricing re-read: TryHackMe Premium EUR 16.99/mo or 10.50 annual; MAX EUR 29.11 or 17.99 annual; "trusted by 800+ organisations" | tryhackme.com/pricing, read 2026-11-28 | read |
| Pluralsight individual plans US$29/mo or US$299/yr; Core Tech US$45 to 49/mo or US$449/yr; spec-driven path 2 courses, 3 h, no labs | ledger section 14 | read |
| Hack The Box VIP+ about US$25/mo or US$223/yr; Academy Silver US$490/yr, Gold US$1,260/yr | vendor and reseller blogs; HTB's own page blocked to the fetch tool | vendor |
| Systematic review of 172 studies (1 Jan 2015 to 8 Mar 2026): gamification helps when progression, feedback and repeated practice are aligned, not as isolated points and badges | Matus, Berrios and Isla 2026, Applied Sciences 16(12) 6100, via the report | report |
| Search for HTB certification, TryHackMe SAL1, Pluralsight Skill IQ and premium-course completion pages on 2026-11-29 returned titles only; the fetches of their detail pages were summarised into COMPETITIVE-ANALYSIS.md section 2 and should be re-read before any figure is quoted in public | WebSearch and WebFetch | medium for SAL1 and HTB exam format, weak for Pluralsight features |
| Cohort versus self-paced completion (53.4% vs 41.9%) and platform median course price US$150: one course platform's own data, observational | Ruzuku, as summarised in COMPETITIVE-ANALYSIS.md section 2 | weak; self-selected |
| Architecture chat's competitor and exam register (iSAQB advanced exam is a written assignment plus oral defence) | docs/CP55-EXAM-AND-COMPETITOR-REGISTER.md | read by its author |
| NOT VERIFIED: HTB price and recognition of CPTS and CDSA; Pluralsight team pricing and Skill IQ detail; any demand or willingness-to-pay data for Intellica; whether a "best and most effective" claim can be evidenced (no outcome data exists) |  | open |

## 17. Differentiation: instructor presence, anchored questions, AI governance market (2026-11-30)

| Finding | Source | Confidence |
|---|---|---|
| Durable Objects Free plan: SQLite-backed only; 100,000 requests a day; 13,000 GB-s a day; 5M rows read and 100k rows written a day; 5 GB; WebSocket creation is one request, incoming WebSocket messages count 20 to 1, outgoing and pings are free; hibernation avoids duration charges; operations fail over the limit until 00:00 UTC | developers.cloudflare.com/durable-objects/platform/pricing, read 2026-11-30 | read |
| Social annotation (Hypothesis page): quantitative claims (RSI up 1,400 to 2,100%, 3x reading time, 2x comprehension) are vendor case studies with no sample sizes or controls; the single peer-reviewed study cited is qualitative | web.hypothes.is, read 2026-11-30 | read; vendor, weak |
| Instructor presence: one mixed-methods study reports lower dropout (p = .05) and higher success (p < .001) after instructors trained in Community of Inquiry engagement; no sample size or response-time data in the text read | olj.onlinelearningconsortium.org article 2731 | read abstract only |
| AI governance credentials: IAPP AIGP exam US$799 non-member, 649 member, 100 questions, 2.75 h; ISACA AAIA and AAISM US$599 (459 member) plus US$50, require CISA/CISM/CISSP-type prerequisites; CSA TAISE US$795 with a 10-module course and two attempts; PECB ISO/IEC 42001 Lead exam US$1,000 plus US$500 application; BSI ISO 42001 four-day course about GBP 2,585 to 2,600 plus VAT; GARP RAI US$750 | aipolicydesk.com comparison, checked by that site 2026-10-29 | secondary; recheck on issuer pages |
| Searches for Perusall, Piazza, Coursera, LinkedIn Learning question-and-answer features returned titles only | WebSearch | not verified |
| NOT VERIFIED: any learner demand for an instructor desk, an anchored-question feature or a cross-academy standing; response-time effects on completion; privacy law position on storing lab drafts and ticket content in Trinidad and Tobago | | open |

## 18. Hack The Box exams, iSAQB advanced modules, learning science for labs (read 2026-12-01)

| Finding | Source | Confidence |
|---|---|---|
| HTB Academy certifications: CPTS 10 days, CWES 7, CWEE 10, CAPE 10, CDSA 7, CJCA 5, CDEP 10, CWPE 7, COAE 7; flags to reach a point threshold plus a report in English; report required even on a fail or no second attempt; review up to 20 business days; second attempt within 14 days of feedback; 100% of the role path before the exam; AI use to complete exam tasks prohibited | help.hackthebox.com/en/articles/12741732-academy-certifications | read |
| HTB CPTS: dedicated resettable lab, web, external and internal tests against an Active Directory network; 10 days in the lab and 10 to upload the report; two attempts per voucher, valid one year; instructor checks points then report quality; no multiple choice | hackthebox.com/blog/certified-penetration-testing-specialist-cpts | read (vendor) |
| HTB difficulty is relative; Starting Point has 28 Very Easy machines with walkthroughs; Guided Mode uses questions on retired Easy and Medium machines; write-ups are fine for building skills | hackthebox.com/blog/when-easy-isnt-easy | read (vendor) |
| iSAQB CPSA advanced level has 22 modules with credit points in three areas (for example ADOC 0/20/0, ARCEVAL 0/20/0, REQ4ARC 0/20/10, AGENTA 10/20/0, SWARC4AI 20/10/0, IMPROVE 10/20/0, GREEN 10/10/0, SOFT 0/0/30, EAM 0/30/0, WEB 30/0/0) | isaqb.org/certifications/level-overview/cpsa-advanced-level/ | read |
| AGENTA introduced 4 August 2026, the 21st advanced module; 20 methodical and 10 technological points; at least three days; topics include rules inside agent loops, guardrails, context and harness engineering | isaqb.org news, AGENTA announcement | read |
| SWARC4AI: 20 technological and 10 methodical points; at least three days; curriculum German only when read, English to follow; first training dates to be announced | isaqb.org, SWARC4AI announcement | read |
| Only iSAQB-accredited providers may offer and conduct CPSA advanced training; provider and trainer review exists; requirements and fees were not on the pages opened | isaqb.org FAQ and provider page | read; requirements open |
| SEI Software Architecture Professional Certificate: four courses within two years (Principles and Practices; Documenting; Design and Analysis; Examination of Software Architecture); no fee for the certificate; does not expire; exam format not stated | sei.cmu.edu/credentials/sei-software-architecture-professional-certificate | read |
| Problem-solving-before-instruction meta-analysis: 33 articles, 118 comparisons; scaffolded versus unscaffolded g = -0.08 (ns); problem-first versus other preparation g = 0.22 (ns); bias-adjusted 0.55 and 0.64; no comparison with direct instruction on this page | research-collection.ethz.ch/handle/20.500.11850/492056 | read; mixed |
| AI tutor randomised crossover: 194 students, one Harvard physics course; effect about 0.63 (cautious), median 49 versus 60 minutes; stepwise tutoring from supplied reference solutions; first-exposure material at understand, apply, analyse level; one course, two instructors | pmc.ncbi.nlm.nih.gov/articles/PMC12179260 (Ponti and colleagues, Scientific Reports 2025) | read |
| A browser simulator of distributed systems exists (tick-based, 10 ticks a second, components with capacity, latency, failure rate; live throughput, latency, error rate, cost); no graded curriculum seen | dev.to/code_sherpa/how-i-simulated-a-distributed-system-in-the-browser | read; one hobby example |
| Cyber report v7 (2026-12-01): competitor extraction, cyber-range tiers 0 to 4, 2026 studies (T1GER, retrieval and interleaving meta-analysis, AI feedback meta-analyses, simulation education) | owner-supplied HTML | report; studies not re-verified here |
| NOT VERIFIED: IASA CITA levels and assessment (pages returned no content); SEI ATAM Evaluator certificate (search title only); Azure AZ-305, Google Professional Cloud Architect; iSAQB provider fees and conditions; learner demand for the Range; whether simulator verdicts predict real design skill |  | open |

## 19. Owner-supplied Architecture Academy master report v7 (2026-12-02)

| Finding | Source | Confidence |
|---|---|---|
| Question cues: Level 4 correct option clearly longest 92% (positions 0/46/2/0 of 48), Level 5 92% of 48, Level 6 94% of 72, Level 3 21% of 100 | `node tools/lint-quiz.mjs` run on the cp61 repo; matches the report | verified here |
| Level 1 lesson checks: 68 of 70 correct options clearly longest (97%), position B dominates | Report section 40; the lint does not cover Level 1 | report; not re-run |
| Level 2 plaintext present: workshop deck (112 KB), quiz, `lab.json`; equality with the 19 encrypted lessons not established | repo inspection | verified present; equivalence open |
| V6 and V7 simulator code, lab pages, quiz balancer and test results (npm test passed in the author's copy) | Report sections 51 and 52 | report; code not seen |
| iSAQB CPSA-A 2026 rules reject an arc42-shaped submission, with AI constraints and an oral defence; OGEA-102 eight gradient scenarios, 90 minutes, 60%; OGEA-101 40 questions, 60 minutes; Open CA experience-based with peer review | Report sections 41, 42 and 49 (primary pages opened by the report author) | report; not re-opened here |
| Cloudflare free-tier figures (static assets free, Pages 20,000 files and 25 MiB per file, R2 10 GB-month free) | Report sections 27 to 36 | report; quotas change, recheck before launch |
| NOT VERIFIED: the simulator code and its tests; the report's reading of the iSAQB rules; the free-launch premise as an owner decision; the Level 1 cue figure |  | open |

## 20. Multiple-choice item writing, applied to Level 4 (2026-12-02)

| Finding | Source | Confidence |
|---|---|---|
| Item-writing guidelines (Haladyna, Downing and Rodriguez 2002): options of similar length, plausible distractors, no all or none of the above, one idea per item | Haladyna et al. 2002 as summarised in the CMU and Penn State guides (search results seen 2026-12-02; the full papers were not opened in this session) | summary level |
| Correct option clearly longest: Level 4 92% before, 27% after the rewrite; positions 0/46/2/0 before, 12/12/12/12 after | `node tools/lint-quiz.mjs` on the repo before and after | verified here |
| NOT VERIFIED: that the rewritten items discriminate between learners (needs response data from a pilot); the iSAQB CPSA-A examination rules and exam-task examples were found by search but not opened, so the report's reading of them is still unchecked |  | open |
