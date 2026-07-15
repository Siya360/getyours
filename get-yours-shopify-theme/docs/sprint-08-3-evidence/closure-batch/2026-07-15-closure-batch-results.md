# Sprint 8.3 Closure Batch Results

## Evidence boundary

All orders in this batch used Shopify's Test Payment Gateway, authorized test
customer details and test-only SKUs. No real payment, supplier order, parcel,
tracking service, publication change, inventory-setting change or payment
configuration change occurred. Customer email and street-address values are
intentionally omitted from this repository evidence.

Order `#1002` was inspected read-only. It was not retried, cancelled, refunded,
fulfilled, tagged or otherwise changed.

## Reconciled results

| Control | Shopify evidence | Result |
| --- | --- | --- |
| Multi-item checkout | `#1004`; created 2026-07-15 18:41:14 SAST; two `GY-TST-0001`, one `GY-TST-0002`; subtotal R287, Standard shipping R100, tax R37.43, total R387; confirmation `9FD4ZGCJW` | PASS |
| Partial fulfilment | `#1004`; 2026-07-15 18:45:25 SAST; one `GY-TST-0001`; tracking `GY-TEST-PARTIAL-NO-PARCEL-001`; read-back `PARTIALLY_FULFILLED` with one unit of each SKU remaining | PASS |
| Remaining fulfilment | `#1004`; 2026-07-15 18:46:05 SAST; remaining `GY-TST-0001` and `GY-TST-0002`; tracking `GY-TEST-REMAINDER-NO-PARCEL-001`; final read-back `PAID / FULFILLED` | PASS |
| Cancellation before fulfilment | `#1005`; cancelled 2026-07-15 18:50:17 SAST; R229 Test Gateway refund `SUCCESS`; one unit restocked; no fulfilment | PASS |
| Cancellation after simulated stock check | `#1006`; private `STOCK CHECK COMPLETE — SIMULATED` note recorded before cancellation; cancelled 2026-07-15 18:52:54 SAST; R229 refund `SUCCESS`; one unit restocked; no supplier order, tracking or fulfilment | PASS |
| Partial refund | `#1007`; 2026-07-15 18:55:26 SAST; one of two `GY-TST-0002` units refunded R129; no shipping refund; transaction `SUCCESS`; read-back `PARTIALLY_REFUNDED` | PASS |
| Full refund control | `#1008`; 2026-07-15 18:58:47 SAST; one R129 item plus R100 shipping refunded; total R229; transaction `SUCCESS`; item restocked; read-back `REFUNDED` | PASS |
| Historical PayFast refund | `#1002`; Shopify still shows `Refund of R179.00 is processing`; financial status remains `PAID`; no mutation performed | BLOCKED / READ-ONLY |

## Notification evidence

| Notification | Shopify evidence | Inbox evidence | Decision |
| --- | --- | --- | --- |
| `#1004` order confirmation | Timeline records the send | Authorized Yahoo inbox shows `Order #1004 confirmed` at 18:41 SAST | VERIFIED |
| `#1004` partial and final fulfilment | Timeline records two shipping confirmation sends; Shopify email preview shows `Delivered`; latest subject is `A shipment from order #1004 is on the way` | Authorized Yahoo search did not surface either shipping message | PENDING USER CONFIRMATION |
| `#1005` cancellation | Timeline records order-cancelled email | Alternative mailbox not inspected | PENDING USER CONFIRMATION |
| `#1006` cancellation | Timeline records order-cancelled email | Alternative mailbox not inspected | PENDING USER CONFIRMATION |
| `#1007` partial refund | Timeline records refund notification | Authorized Yahoo inbox shows `Refund notification` at 18:55 SAST and R129 refunded | VERIFIED |
| `#1008` full refund | Refund form requested notification and Shopify completed the refund | Alternative mailbox not inspected | PENDING USER CONFIRMATION |

Shopify's send/delivery record is evidence of the platform notification action,
not proof that every destination inbox received or retained the message.

## PayFast read-only diagnosis

- Store context: Get Yours; South Africa; ZAR; SAST.
- Shopify Admin shows Payfast `Active` and `Test mode is on` with simulated
  transactions only.
- Enabled methods: Visa, Mastercard, PayFast Instant EFT, Zapper and Payflex.
  Mobicred remains disabled.
- Public provider detail URL visible in Shopify: `https://payfast.io/`.
- Shopify payment-settings route visible in Admin:
  `/store/getyours-9322/settings/payments`.
- The current failed handoff occurred before a PayFast provider URL or provider
  reference was issued. Shopify displayed: `There was an issue processing your
  payment. Try again or use a different payment method.` No order was created.
- Existing provider evidence remains `#1002`, R179 ZAR, with its PayFast refund
  still processing. It is not a reusable pending-payment test.
- Required configuration remains: active provider, test mode for simulation,
  intended payment methods, correct South Africa/ZAR store context and a
  terminal provider return/refund result. Shopify does not expose merchant
  credentials or provider callback/notification URLs on the inspected page;
  none are recorded here.

## Decision

Shopify's manual checkout, quantity, partial fulfilment, cancellation, restock,
partial-refund and full-refund controls are validated for the labelled test
orders above. PayFast handoff reliability, the unresolved PayFast refund,
settlement, payout, supplier readiness and public launch remain separate open
gates.
