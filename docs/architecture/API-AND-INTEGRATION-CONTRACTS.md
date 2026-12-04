# API and integration contract standard

## 1. Interface architecture

Use versioned REST/HTTP APIs for external and synchronous domain interactions; use asynchronous domain events for durable facts and long-running workflows. GraphQL may be introduced only for read aggregation where it materially improves client needs and can enforce the same policy/observability controls. Internal APIs do not bypass domain ownership.

## 2. Contract requirements

Every API declares owner, purpose, consumers, authentication, authorisation policy, request/response schema, error model, idempotency behaviour, pagination, filtering, rate limits, data classification, versioning/deprecation, observability and service objectives. Use OpenAPI 3.x and JSON Schema; event contracts use AsyncAPI or equivalent. Validate contracts in CI and run consumer-driven compatibility tests.

## 3. Authentication and authorisation

Use OAuth 2.1/OIDC best practice for delegated access; service-to-service workload identity and short-lived tokens; audience restriction and least privilege. Scope tokens to action/resource/tenant. Do not use long-lived bearer tokens in browser storage for privileged workflows. Verify tenant membership server-side. Webhooks have signature, timestamp/replay protection, idempotency and source validation.

## 4. API conventions

- JSON UTF-8; explicit schema version where needed.
- Stable opaque resource IDs; slugs are not authority.
- Cursor pagination for large collections; deterministic ordering.
- Consistent errors with machine code, safe message, correlation ID and retryability.
- Idempotency keys for payment, entitlement, credential issuance, session creation and other retryable commands.
- Conditional writes/version preconditions for concurrent updates.
- Rate limits by identity, tenant, endpoint and risk; publish retry guidance.
- No secrets or unnecessary personal data in URLs, logs or error messages.
- Asynchronous work returns an operation/resource ID and status endpoint/event.

## 5. Versioning and lifecycle

Prefer additive backward-compatible changes. Breaking changes create a new major API/event schema and migration window. Publish deprecation date, migration guide and consumer inventory. Never remove a credential verification contract or historical evidence schema without a durable verifier/migration plan.

## 6. Integration catalogue

- Identity federation: OIDC, SAML 2.0, SCIM 2.0, WebAuthn.
- Learning systems: LTI 1.3/Advantage; xAPI/cmi5 where justified.
- Credentials: Open Badges 3.0, CLR 2.0, W3C VC 2.0.
- Workforce: HRIS/ATS and competency framework import/export through documented APIs and consented identifiers.
- Commerce: provider APIs/webhooks, refunds, disputes, reconciliation and tax integrations.
- Range: image/artifact registries, local runner protocol, telemetry and optional customer private networking.
- Developer ecosystem: public API docs, SDKs, sandbox tenant, webhooks, API keys with scoped permissions and revocation.

## 7. Failure behaviour

External providers are untrusted dependencies. Use bounded timeouts, retries with jitter, circuit breakers, dead-letter queues, reconciliation and graceful degradation. Do not retry non-idempotent commands without idempotency protection. A provider outage must not silently mark a payment, assessment or credential successful.
