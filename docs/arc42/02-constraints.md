# 2. Constraints

This section separates invariants, current implementation facts and target design constraints.

## 2.1 Invariants

- Learner safety, Range containment, privacy, security, fairness and credential integrity are non-negotiable.
- Public claims, feature states, counts, prices, standards mappings and credentials must be truthful and evidence-backed.
- No credential implies external accreditation, regulated qualification or academic credit without the relevant authority and scheme.
- Offensive security practice is authorised, scoped, isolated and auditable; no uncontrolled egress or third-party targets.
- AI output cannot authoritatively approve payments, summative marks, credentials, sanctions or other consequential decisions without governed human authority.
- Learners retain agency over personal data and portable achievements, subject to lawful retention and security duties.
- Accessibility, internationalisation and privacy-by-design apply from inception.

## 2.2 Current implementation facts, not target limits

The source snapshot uses static Node-generated sites, Cloudflare Pages/Workers, D1, Workers AI, encrypted browser-delivered lessons, a small set of APIs and a deterministic JavaScript Range kernel. The owner-operated ZIP workflow, single maintainer and one-domain deployment are current operating conditions, not limits on the finished design.

Historical ADRs 001–030 remain recorded. New ADRs explicitly supersede selected constraints. Until code changes, implementation continues to behave as it does today.

## 2.3 Target technical constraints

- Logical architecture is technology-neutral; Cloudflare may remain an edge adapter, while the target supports dedicated execution infrastructure, regional data services and additional providers.
- Domain-modular system with versioned contracts. Deployment may be modular monolith or distributed services according to security, scale, ownership and reliability needs.
- Untrusted practical workloads require hardened microVM or equivalent isolation, not merely an iframe or ordinary application container.
- Browser WASM, local runner, hosted ephemeral and cohort execution share a challenge/evidence contract while declaring fidelity and trust boundaries.
- Course, lab, rubric, framework mapping, model, scenario and assessment versions are immutable once used in consequential assessment; changes create new versions.
- Core learning works under constrained bandwidth and intermittent connectivity; server-dependent features must not be described as offline.
- Service-to-service and agent-to-tool interactions are authenticated, least-privilege and auditable.
- External APIs are versioned, schema-validated, rate-limited, observable and abuse-tested.

## 2.4 Governance constraints

The target requires product, academic, security, privacy, platform, community, assessment and certification governance. A single maintainer can bootstrap but cannot be the sole control for high-stakes certification, appeals, independent assurance or production security. Sensitive functions require separation of duties and independent review. Research currency has named owners and review triggers.

## 2.5 Commercial constraints

Current free-tier/revenue-gating assumptions are not design ceilings. The finished system includes hosted labs, global community, enterprise support and independent assessment. Delivery may be staged; target capability is not removed because it is expensive. Commercial models support one-off purchases, subscriptions, enterprise contracts, scholarships, sponsored access and institutional licensing. Payment design minimises PCI scope and requires authoritative confirmation.

## 2.6 Legal and standards caveat

Standards guide design but do not confer compliance, certification or accreditation automatically. Legal applicability depends on jurisdiction, data, customer and processing context. Obtain qualified legal and conformity-assessment advice before regulated claims or market entry.
