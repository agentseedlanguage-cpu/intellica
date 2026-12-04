# Commerce, payment and entitlement specification

## 1. Domain separation

Product catalogue defines offers/prices; order service records purchase intent; payment service records settlement evidence; entitlement service grants/revokes access; content key service releases decryption material only after policy approval. These are separate domains and state machines.

## 2. Offer and order model

Offer version includes product/course/bundle/subscription, currency, amount, tax treatment, region eligibility, billing interval, included entitlements, refund/cancellation terms and publication dates. Order snapshots the exact offer version, buyer, amount, currency, tax, provider, idempotency key and status. Price changes never mutate existing order snapshots.

## 3. Payment state machine

`created → pending → evidence_submitted → verification_pending → confirmed | rejected | expired`; later events may be `refunded`, `disputed`, `chargeback`, `reversed`. Every transition records actor, provider reference, time, evidence, reason and idempotency key. A dispute/refund/reversal triggers entitlement policy and investigation; it does not erase history.

Card/merchant payments require authenticated provider webhooks, signature/timestamp/replay validation, provider API confirmation where appropriate and reconciliation. Bank deposits require human confirmation against authoritative bank transaction evidence. AI receipt extraction only proposes fields and anomalies; it cannot set confirmed or grant access. Review state grants no paid entitlement.

## 4. Entitlement model

Entitlement identifies subject, tenant, product/course/scope, source (purchase/subscription/scholarship/enterprise/admin grant), start/end, status, policy version and audit trail. Access decisions check active status, scope, region, suspension, refund/dispute state and content version. One-off perpetual access and time-bounded subscriptions are distinct. Revocation blocks future key release and new sessions; already decrypted content is a known residual risk.

## 5. Subscription lifecycle

Trial (if offered), active, past_due, grace, cancelled_at_period_end, expired, suspended and terminated states. Define renewal, proration, failed payment retry, cancellation, refunds, tax, invoice, grace and access end. Bank transfer prepaid terms are not recurring automatic billing. Merchant-of-record responsibilities and customer tax disclosures require legal/accounting review by market.

## 6. Fraud and reconciliation

Risk signals trigger manual review; automated risk score never alone rejects a legitimate learner or confirms settlement. Reconcile provider events against order ledger and settlement reports. Detect duplicate receipt, replay, amount/currency mismatch, wrong recipient, chargeback and unusual velocity. Preserve evidence with restricted access and retention.

## 7. Security and tests

Idempotent webhook handling; signature verification; no trust in browser callback; amount/currency/product matching; no key release in pending/review/rejected/refunded/disputed states unless a documented policy says otherwise; race-condition tests; duplicate event tests; refund/reversal tests; audit immutability; least privilege on key service; reconciliation jobs and alerting.
