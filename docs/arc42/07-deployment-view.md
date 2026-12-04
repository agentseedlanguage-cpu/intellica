# 7. Deployment view

## 7.1 Target topology

The target is a globally distributed control and learning platform with regional data and execution planes, multi-provider capability and dedicated execution capacity.

```mermaid
flowchart TB
 U[Global users] --> EDGE[Global edge, CDN, WAF and DDoS controls]
 EDGE --> WEB[Web experience and API gateway]
 WEB --> CTRL[Regional control plane]
 CTRL --> CORE[Identity, curriculum, learning, commerce, community, assessment]
 CTRL --> SCHED[Range scheduler and policy]
 SCHED --> EX1[Regional isolated execution pool A]
 SCHED --> EX2[Regional isolated execution pool B]
 EX1 --> EV[Evidence ingestion and verification]
 EX2 --> EV
 CORE --> DATA[Regional data services and event bus]
 EV --> DATA --> VAULT[Encrypted evidence/object vault]
 CTRL --> OPS[Observability, security operations and audit]
 EX1 --> OPS
 EX2 --> OPS
```

## 7.2 Execution substrates

Browser simulation; browser WASM; signed local runner; hosted ephemeral microVM; hosted multi-host virtual network; instructor-controlled cohort/live-fire; tenant-specific enterprise private range. Each mode has explicit fidelity, resource, isolation and evidence contract.

## 7.3 Security zones

Public edge; application services; identity/key zone; tenant data zones; assessment/credential zone; evidence vault; build/release zone; Range control plane; isolated execution zones; security monitoring; privileged administration. Admin access requires strong authentication, just-in-time elevation and audited approval.

Lab guests have no implicit route to control-plane services, other learners, production or unrestricted internet. Egress is deny-by-default and permitted destinations pass through a controlled proxy. Guest-to-guest communication exists only inside assigned lab networks. No secrets in reusable images.

## 7.4 Data placement

Classify data public/internal/confidential/restricted/highly restricted. Place identity, submissions, assessments, payment references, telemetry and evidence according to purpose, legal basis, retention and residency. Support regional and tenant residency policies where contracted. Synthetic lab data is default.

## 7.5 Reliability

Multi-zone services, regional failover for critical services, encrypted and immutable backups, point-in-time recovery where supported, restore tests, key recovery, graceful degradation and incident command. RTO/RPO targets are design objectives until exercised.

## 7.6 Current topology

Current `site/`, `functions/`, `worker/`, `tools/assemble.mjs`, `tools/deploy.mjs` and Cloudflare Pages are the first implementation topology. Preserve deploy guards and manifest verification. Target adds provider-neutral deployment, IaC, managed secrets, migration-managed stores, isolated execution, signed artifacts and operational telemetry. No claim these target elements exist today.
