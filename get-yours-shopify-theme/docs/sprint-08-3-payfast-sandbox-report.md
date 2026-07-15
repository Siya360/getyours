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
| Successful multi-item payment | Not run | Requires both current test SKUs and correct quantities |
| Customer cancels at PayFast | Not run | Earlier abandoned checkout did not complete a provider-level cancellation |
| Failed payment | Partial handoff failure | Current PayFast-selected checkout returned a Shopify processing error before provider handoff; no paid order was created |
| Pending/delayed result | Unsupported until exposed by sandbox | Do not fabricate a pending state |
| Duplicate submission/refresh | Partial pass | One approved fallback submission created exactly one order; refresh was not exercised |
| Manual full fulfilment | Partial pass | Current `GY-TST-0001` was fulfilled with non-production tracking; notification request accepted but mailbox delivery unverified |
| Manual partial fulfilment | Not run | Requires a multi-item test order |
| Cancellation before/after simulated step | Not run | No safe current order exercised |
| Partial refund | Not run | Must not be tested against `#1002` while its existing refund remains unresolved |
| Full refund | Historical submission partial; terminal result unverified | Sandbox settlement and notification are not proved |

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

## Current decision

Sprint 8.3 still does not pass its full technical gate. Current-SKU checkout
and a labelled manual full-fulfilment path are now proven through Shopify's
test gateway and validated Admin API fallback. PayFast provider handoff,
multi-item and partial fulfilment, cancellation, mailbox receipt, and supported
PayFast failure or pending states remain unverified, not run or unsupported.

The refund on `#1002` must not be retried. PayFast settlement and bank payout
timing remain `UNVERIFIED`, and the zero-founder-float condition continues to
block public launch.

> Sprint 8.3 validates the manual order-processing system only. Supplier,
> product-margin, settlement and launch approval remain separate gates.
