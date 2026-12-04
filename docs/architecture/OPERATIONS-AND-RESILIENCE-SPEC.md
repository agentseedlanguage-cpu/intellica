# Operations, resilience and service management specification

## 1. Operating model

The finished platform requires product ownership, platform engineering, SRE, security operations, privacy/data governance, academic governance, assessment/certification operations, Range operations, community safety/moderation, support and enterprise success. Roles may be combined at small scale only with controls; high-stakes decisions require independent review.

## 2. SRE

Define service catalogue/dependencies, SLIs/SLOs/error budgets, capacity, on-call ownership, runbooks, incident severity, maintenance, postmortems, cost allocation and service reviews. User journeys include sign-in, course launch, lesson access, lab provisioning, evidence submission, results, credential verification and payment confirmation.

## 3. Resilience

Multi-zone/region critical services; health routing and graceful degradation; durable queues/retry/dead-letter/replay; idempotent commands/events; circuit breakers/timeouts; encrypted immutable backups; tested restore; migration rollback/forward fix; key recovery; provider exit/export; Range orphan detection and cleanup.

## 4. Operational security

Central security events, privileged access monitoring, vulnerability management, patch SLAs, incident exercises, configuration baselines, cloud posture, artifact integrity and vendor risk management. Monitoring is privacy-aware and proportionate.

## 5. Capacity and economics

Model cost per active learner, lab minute, region, tenant, storage/evidence GB, model token and support interaction. Use quotas, warm pools, autoscaling, fair scheduling, idle timeout, safe snapshot reuse and cost-aware placement. Never weaken isolation/fairness/evidence for cost. Publish limits transparently.

## 6. Continuity

Section 10 RTO/RPO/availability are design objectives until validated by dependency analysis, restore drills, regional failover, security exercises and load tests. Record actual achieved recovery.
