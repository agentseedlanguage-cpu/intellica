# Identity, tenancy and access specification

## 1. Identity model

Support individual learner identities, staff identities, service/workload identities and organisation/tenant identities. A person may belong to multiple organisations with different roles. Separate authentication (who) from authorisation (what may be done) and from competency/credential identity (what achievement is asserted).

## 2. Authentication

Support WebAuthn/passkeys, MFA, secure email verification and recovery, OIDC, SAML federation and enterprise SSO. Privileged users require phishing-resistant MFA where supported. Recovery must resist account takeover and have audit/notification. Sessions rotate, expire, revoke and bind to risk/device signals proportionately. Avoid treating email address as immutable subject identity.

## 3. Authorisation

Use RBAC for coarse roles and ABAC/policy for tenant, resource, action, sensitivity, environment, risk and context. Policy decision and enforcement are server-side. Roles include learner, instructor, assessor, author, moderator, enterprise admin, support operator, security operator, scheme manager and platform administrator; avoid universal superuser roles. High-impact operations use separation of duties and dual control.

## 4. Tenant model

A tenant has ID, legal/customer identity, region/residency policy, membership, groups, roles, content scope, Range quota/pool, integrations, retention policy, audit/export policy and billing relationship. Tenant boundaries apply to databases, object stores, caches, search, event topics, logs, support tooling and Range networks. Tenant ID supplied by client is never sufficient authority. Cross-tenant support access is time-bound, approved, scoped and audited.

## 5. Enterprise provisioning

SCIM lifecycle for users/groups; group/role mapping; JIT provisioning where appropriate; deprovisioning revokes sessions, memberships, private lab access and entitlements. SSO changes are tested before enforcement to prevent lockout. Provide break-glass account policy with strong controls and review.

## 6. Account lifecycle

Registration, verification, MFA/passkey enrollment, profile completion, account linking, organisation invitation, role changes, recovery, suspension, deletion and merge have explicit state machines. Account merge requires proof of control over both identities and preserves credential subject integrity. A learner may export credentials before deletion where lawful.

## 7. Privileged access

Use just-in-time elevation, short duration, approval for sensitive actions, recorded sessions where proportionate, periodic access review, break-glass process and tamper-evident audit. Support and moderators cannot silently access private learner submissions beyond role need.

## 8. Acceptance tests

Cross-tenant read/write attempts denied across every store and service; stale membership tokens revoked; SCIM deprovisioning removes access within defined objective; privileged MFA enforced; recovery cannot bypass MFA; account merge preserves credential references; tenant admins cannot access platform operator controls; support elevation is time-limited and logged.
