# Sprint 8.3 PayFast Sandbox Report

## Scope and evidence boundary

This report validates simulated checkout and order-processing behaviour only.
PayFast test transactions do not move real money and do not prove merchant
verification, production reliability, settlement, payout timing, bank
availability, reserves, disputes or chargebacks.

No supplier order, live payment, real tracking event, product approval or
public-launch change is permitted in this milestone.

## Initial configuration

The payment configuration was re-inspected in Shopify Admin on 2026-07-15
before Sprint 8.3 testing:

- store: Get Yours, South Africa, ZAR, SAST;
- PayFast: active in **Test mode** with Shopify's warning that no actual
  transactions will be processed;
- Shopify Test payment gateway: still configured separately;
- PayPal: active separately, with Shopify displaying a 2% transaction fee plus
  PayPal processing fees; and
- no payment setting was changed.

Evidence: `docs/sprint-08-3-evidence/2026-07-15-payments-test-mode.png`.

The global order-processing correction from Phase 12 remains the required
baseline: `Don't fulfill any of the order's line items automatically`.
Automatic archive remains enabled. Sprint 8.3 must verify the explicit
fulfilment status rather than assuming that a generic completion label proves
dispatch.

## Test products and SKUs

| Product | Shopify variant | Sprint 8.3 SKU | Status |
| --- | --- | --- | --- |
| Desk Cable Organiser | Default Title | `GY-TST-0001` | TEST ONLY |
| Sleek Metal Tablet Stand | Default Title | `GY-TST-0002` | PENDING SUPPLIER |

The SKUs were read back from Shopify after assignment. Product titles, prices,
images, collections, inventory policy and publication state were not changed.

## Historical evidence retained

The repository's Phase 12 report provides historical evidence that must not be
misrepresented as a new Sprint 8.3 execution:

- Order `#1002` was created by one successful R179 PayFast sandbox payment and
  recorded as Paid and Unfulfilled after the automatic-fulfilment correction.
- Its R79 item, R100 Standard delivery and R179 total reconciled; the Shopify
  timeline recorded one successful PayFast Sale and no duplicate order.
- An order-confirmation event was generated, but delivery to the customer's
  mailbox was not independently verified.
- Order `#1001` demonstrates the old defect: Shopify automatically marked it
  fulfilled/complete/archived and generated a premature shipping notification.
  It is root-cause evidence, not proof of the intended manual workflow.
- One idempotent R179 sandbox refund was submitted for `#1002`. The last
  repository evidence recorded it as Pending, with no duplicate and no
  remaining refundable quantity. A read-only Shopify Admin query on 2026-07-15
  confirmed that the same R179 PayFast Refund transaction is still `PENDING`
  and the order remains `PAID`. **Do not retry that refund.**

Historical source:
`docs/phase-12b-payfast-shipping-controlled-setup-report.md`, especially Phase
12I through Phase 12M.

## Sprint 8.3 scenario status

| Scenario | Current result | Evidence position |
| --- | --- | --- |
| Successful one-item payment | Pass through Shopify Test Payment Gateway fallback | Current order `#1003`; current SKU and totals verified; this is not a PayFast pass |
| Successful multi-item payment | Pass through Shopify Test Payment Gateway | `#1004`; two `GY-TST-0001`, one `GY-TST-0002`; R387 total; this is not a PayFast pass |
| Customer cancels at PayFast | Not run | Earlier abandoned checkout did not complete a provider-level cancellation |
| Failed payment | Partial handoff failure | Current PayFast-selected checkout returned a Shopify processing error before provider handoff; no paid order was created |
| Pending/delayed result | Unsupported in the reached current paths | Do not fabricate a pending payment or reuse `#1002`'s pending refund |
| Duplicate submission/refresh | Partial pass | One approved fallback submission created exactly one order; refresh was not exercised |
| Manual full fulfilment | Partial pass | Current `GY-TST-0001` was fulfilled with non-production tracking; notification request accepted but mailbox delivery unverified |
| Manual partial fulfilment | Pass | `#1004` captured `PARTIALLY_FULFILLED` before the remaining two units were fulfilled |
| Cancellation before/after simulated step | Pass through Shopify Test Payment Gateway | `#1005` and `#1006`; each cancelled, refunded and restocked without fulfilment |
| Partial refund | Pass through Shopify Test Payment Gateway | `#1007`; one of two units refunded R129; `PARTIALLY_REFUNDED` |
| Full refund | Pass through Shopify Test Payment Gateway | `#1008`; R229 item-plus-shipping refund succeeded; `#1002` remains read-only and pending |

Detailed execution rows are maintained in
`data/sprint-08-3-order-test-matrix.csv`.

## Current controlled execution

### PayFast-selected handoff

On 2026-07-15 the current checkout was completed with the authorized test
customer details, Standard shipping and PayFast selected. Shopify remained in
the processing state and then displayed: `There was an issue processing your
payment. Try again or use a different payment method.` No PayFast provider
page or supported PayFast decline control was reached.

A recent-orders read immediately afterwards still returned only `#1001` and
`#1002`. The failed handoff therefore created no order and did not create a
falsely paid order. This is a **handoff failure**, not an official PayFast
sandbox decline, cancellation or settlement result.

### Shopify Test Payment Gateway fallback

The same one-item checkout was then completed once through Shopify's separate
Test Payment Gateway using its documented approved-transaction control. The
thank-you page recorded confirmation `EJDFJEVNJ` and displayed:

- one Desk Cable Organiser;
- product subtotal R79;
- Standard shipping R100;
- total R179 ZAR, including R10.30 tax; and
- Shopify Test Payment Gateway as the payment method.

Shopify created order `#1003` (`gid://shopify/Order/7586267594855`). Admin
read-back confirmed `PAID / UNFULFILLED`, SKU `GY-TST-0001`, quantity one,
the same totals and tag `GY-TEST`. Exactly one new order was present after one
submission.

Evidence:
`docs/sprint-08-3-evidence/2026-07-15-shopify-test-order-confirmed.png`.

This fallback proves the Shopify checkout-to-order path only. It does not
convert the failed PayFast handoff into a PayFast pass and does not prove
settlement or payout.

### Manual fulfilment fallback

The Shopify Admin order page returned Shopify's generic technical-error page
on two attempts. The operation was therefore completed through a validated
Shopify Admin GraphQL mutation against the labelled test order.

Fulfilment `gid://shopify/Fulfillment/7045184880743` succeeded for the open
fulfilment-order line containing one `GY-TST-0001`. It used the deliberately
non-production tracking number `GY-TEST-NO-PARCEL-001`, tracking company
`Other`, no tracking URL, and requested the customer notification. Read-back
then confirmed order `#1003` as `PAID / FULFILLED` with the same tracking
record.

Shopify accepted the notification request, but inbox delivery was not
independently verified. No physical parcel or supplier order exists.

## Read-only PayFast diagnosis

Shopify Admin was re-inspected without changing configuration. Payfast remains
active with `Test mode is on`, and Shopify states that all transactions are
simulated. Visa, Mastercard, PayFast Instant EFT, Zapper and Payflex are
enabled; Mobicred is disabled. Shopify displays a 2% transaction fee plus
Payfast processing fees. The public provider link shown is
`https://payfast.io/`; the Shopify configuration route is
`/store/getyours-9322/settings/payments`.

The store context remains South Africa, ZAR and SAST. The current PayFast
failure occurred before provider handoff, so no provider URL, PayFast
transaction reference, provider decline code or provider cancellation state
was exposed. The Shopify error was: `There was an issue processing your
payment. Try again or use a different payment method.` No order was created.

At the 2026-07-15 closure inspection, `#1002` still showed
`Refund of R179.00 is processing` and financial status `PAID`. No retry,
cancellation, fulfilment, tag or other mutation was performed. Shopify does not
show merchant credentials or provider callback/notification URLs on the
inspected Payfast page; those fields are therefore not recorded or inferred.

## Closure-batch Shopify controls

The separate Test Gateway closure batch is documented in
`docs/sprint-08-3-evidence/closure-batch/2026-07-15-closure-batch-results.md`.
It proves the Shopify manual controls without converting any result into a
PayFast provider, settlement or payout pass.

## Current decision

Sprint 8.3's Shopify manual-control gate now passes for multi-item checkout,
quantity preservation, partial and final fulfilment, cancellation before and
after a simulated internal step, restock, partial refund and full refund. The
order-confirmation and partial-refund emails were verified directly in the
authorized Yahoo inbox. Fulfilment, cancellation and full-refund inbox receipts
remain `PENDING USER CONFIRMATION` where the destination inbox was not
independently verified.

PayFast provider handoff remains failed before provider redirect. A supported
pending-payment state and provider cancellation were not exposed, and PayFast
settlement, payout timing and production reliability remain unverified.

The refund on `#1002` must not be retried. PayFast settlement and bank payout
timing remain `UNVERIFIED`, and the zero-founder-float condition continues to
block public launch.

**Sprint 8.3 validates Shopify’s manual order-processing controls separately
from PayFast provider, settlement, supplier and public-launch readiness.**

> Sprint 8.3 validates the manual order-processing system only. Supplier,
> product-margin, settlement and launch approval remain separate gates.
