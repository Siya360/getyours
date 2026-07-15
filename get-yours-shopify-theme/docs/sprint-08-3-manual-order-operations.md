# Sprint 8.3 Manual Order Operations

## Purpose and boundary

Sprint 8.3 validates the manual operating system used to move a Get Yours
order from checkout through payment review, supplier ordering, fulfilment,
delivery, cancellation, refund and exception handling. It uses existing,
password-protected test products and PayFast sandbox transactions only.

Sprint 8.2 remains the supplier and product gate. Nothing in this sprint
approves a supplier, product, variant, retail price, margin, delivery promise,
payment settlement assumption or public launch. Test products must remain
`TEST ONLY` or `PENDING SUPPLIER` until the local-supply, delivery, margin,
returns and operational evidence required by Sprint 8.2 is complete.

No real payment or supplier order may be placed. Do not publish products or
the theme, remove storefront password protection, contact suppliers, or alter
live shipping, inventory or gateway settings beyond temporary sandbox testing.

## SKU standard

Use one permanent, supplier-independent SKU per Shopify variant:

`GY-[CATEGORY]-[PRODUCT]-[VARIANT]`

| Code | Category |
| --- | --- |
| `HOM` | Home organisation |
| `OFF` | Office and desk |
| `TEC` | Tech accessories |
| `TRV` | Travel |
| `LIF` | Lifestyle |
| `TST` | Test-only product |

Examples: `GY-OFF-0001-BLK`, `GY-HOM-0002-WHT`, and
`GY-TEC-0003-GRY`. Products used only to validate the workflow use
`GY-TST-0001`, `GY-TST-0002`, and subsequent unique numbers.

Rules:

- use uppercase letters, numbers and hyphens only;
- keep the identifier as short as practical and stable over the product life;
- use a unique SKU for every Shopify variant;
- use four-digit product sequences and consistent variant abbreviations;
- keep the SKU independent of supplier names and supplier catalogue numbers;
- never change a SKU merely because the supplier changes;
- never reuse a retired SKU; and
- record a retired mapping as `RETIRED` so its order history remains legible.

Keep the Get Yours SKU, supplier name, supplier SKU, supplier variant and
supplier URL in separate fields. Test mappings must say `TEST ONLY` or
`PENDING SUPPLIER`; blank or invented supplier details must not imply approval.

Before testing, confirm that every selected variant has a unique Get Yours
SKU. Permission is limited to correcting test-variant SKUs and adding internal
test tags or notes. Do not change titles, descriptions, prices, images,
collections, inventory policy or publication status.

## Operational ownership

Until roles are delegated, the founder is the responsible operator for every
stage. The operator performs the check, records evidence in the private order
record, sends any customer communication, and moves the order to the next
stage. Access to customer and supplier data must be restricted to fulfilment
need.

## Standard order stages

Use one active stage at a time. Record each transition with date, time,
operator and supporting evidence.

| Stage | Entry condition | Required action | Evidence required | Customer communication | Exit condition |
| --- | --- | --- | --- | --- | --- |
| `01 PAYMENT REVIEW` | Shopify order created and PayFast result received | Reconcile order number, total and PayFast reference; verify Shopify financial status; perform basic fraud, address and duplicate review | Shopify timeline, financial status and sandbox reference | Shopify order confirmation only; do not promise dispatch | Paid status is verified and review is clear, or move to a payment/fraud exception |
| `02 STOCK CHECK` | Payment verified and order review clear | Match every line to its Get Yours SKU; check current supplier stock, variant, price, delivery and return position | Time-stamped stock/price check and supplier mapping | Update only if the check creates a delay | Every line is available on acceptable current terms, or move to an exception |
| `03 SUPPLIER CONFIRMED` | Stock, variant, cost and delivery route confirmed | Recalculate total supplier commitment and contribution; confirm address can be serviced | Completed supplier-order draft, cost evidence and margin check | No routine message | Supplier order is ready and all upstream approval gates remain satisfied |
| `04 AWAITING SUPPLIER PAYMENT` | Supplier commitment is known but payment has not been made | Confirm available founder float and authority to commit; do not rely on unverified PayFast settlement timing | Cash-readiness check and approval record | Communicate a delay only when the customer promise is at risk | Funds and authority are available, or cancel/refund through an exception |
| `05 ORDERED FROM SUPPLIER` | Payment, stock, economics, address and cash gates pass | Place the manual supplier order; verify recipient and variant; record actual product and courier costs | Supplier confirmation, supplier order number and date ordered | Order-processing update only if policy requires it | Supplier accepts the order, or move to supplier/stock/price exception |
| `06 TRACKING RECEIVED` | Supplier provides a valid tracking reference | Validate carrier, tracking number and parcel scope; enter it against the correct Shopify fulfilment | Supplier dispatch evidence and tracking validation | Send tracking only after it is valid | Correct tracking is saved and fulfilment is ready to create |
| `07 FULFILLED` | Correct lines and quantities have genuinely dispatched | Create full or partial Shopify fulfilment; select correct notification behavior; leave undelivered lines unfulfilled | Shopify fulfilment event, line quantities and notification evidence | Shopify fulfilment notification with valid tracking | Dispatched parcel is being monitored |
| `08 DELIVERED` | Carrier or customer evidence confirms delivery | Record actual delivery date; check for open damage, wrong-item or delivery issues | Carrier delivery event or customer confirmation | Delivery/support message only when appropriate | Delivery is confirmed and no exception remains open |
| `09 CLOSED` | Delivery, financial reconciliation and support checks are complete | Reconcile actual supplier/courier cost, refund exposure and contribution; archive evidence | Completed private record and final reconciliation | Final support response if an issue was resolved | All actions, money and evidence are reconciled |

## Exception states

Each exception is owned by the founder/operator unless formally reassigned.
Apply `GY-EXCEPTION`, record the reason privately, stop incompatible downstream
actions, and move back to the appropriate numbered stage only when its exit
condition is met.

| State | Entry condition | Required action and evidence | Customer communication | Exit condition |
| --- | --- | --- | --- | --- |
| `PAYMENT FAILED` | PayFast/Shopify does not show a successful payment | Do not order or fulfil; retain gateway result and Shopify timeline; document retry path | Explain that payment was unsuccessful and provide the safe retry route | New paid order is verified, or unpaid attempt is closed |
| `PAYMENT PENDING` | Financial status is pending or result is delayed | Wait for an authoritative result; do not treat as paid; retain timestamps and status evidence | Confirm that payment is being verified and no dispatch has occurred | Status becomes paid/failed, or operator escalates with the gateway |
| `FRAUD REVIEW` | Risk, duplicate, identity, address or unusual-order concern exists | Hold supplier action; review Shopify indicators and contact evidence without collecting unnecessary data | Request only information needed to resolve the concern | Risk is accepted and documented, or order is cancelled/refunded |
| `OUT OF STOCK` | Required supplier item/variant/quantity is unavailable | Preserve stock evidence; seek no substitution without consent; calculate cancellation/refund exposure | Offer an honest wait, approved alternative or refund—without supplier-specific promises | Customer chooses an available lawful path and records are updated |
| `SUPPLIER PRICE CHANGED` | Current supplier or delivery cost differs materially | Recalculate contribution; never silently charge the customer more; retain quote evidence | Explain inability to fulfil at the agreed terms if cancellation is required | Economics remain approved, or order is cancelled/refunded |
| `ADDRESS ISSUE` | Address is incomplete, inconsistent or unsupported | Hold ordering/dispatch; verify correction before sharing it with the necessary supplier/courier | Ask the customer to confirm the corrected address | Serviceability and address are confirmed, or order is cancelled/refunded |
| `SUPPLIER DELAY` | Supplier misses or warns it will miss the expected operational date | Record supplier response, new estimate and promise impact; monitor actively | Give a factual update and available choices | Revised plan is accepted and tracked, or cancellation/refund action is agreed |
| `LOST PARCEL` | Tracking stalls and carrier/supplier investigation indicates possible loss | Open trace; preserve tracking and case evidence; calculate replacement/refund exposure | State investigation status and next update date | Parcel is delivered, replaced or refunded and costs reconciled |
| `DAMAGED ITEM` | Customer reports damage | Request proportionate evidence; stop unsupported promises; open supplier/carrier remedy path | Acknowledge, explain evidence needed and provide next step | Replacement, return, partial refund or full refund is completed |
| `RETURN REQUESTED` | Customer requests a return | Check applicable policy, eligibility, condition and responsible return route; record all costs | Give approved instructions and realistic timing | Return is declined with reasons or completed and reconciled |
| `REFUND REQUIRED` | Full or partial refund is authorised | Record reason, amount, method and inventory treatment; process only through an authorised test path during this sprint | Confirm amount and that bank timing may vary; do not promise PayFast settlement timing | Shopify record and financial reconciliation show the authorised outcome |
| `CANCELLED` | Cancellation is authorised before or after an operational step | Stop uncommitted actions; determine supplier commitment, inventory restoration and refund requirement | Confirm cancellation scope and refund status | Supplier/customer/Shopify records and money are reconciled |

Wrong-product dispatch and payment disputes are handled under the closest
state above (`DAMAGED ITEM`/`RETURN REQUESTED` or `FRAUD REVIEW`/
`REFUND REQUIRED`) with the exact issue recorded in the private exception
note. Never invent supplier-specific remedies or timelines.

## Shopify tags and private notes

Use these tags consistently:

- `GY-TEST` — sandbox/test order; never a real fulfilment;
- `GY-STOCK-CHECK` — stock/price check is open;
- `GY-SUPPLIER-CONFIRMED` — current supplier terms passed the operational check;
- `GY-SUPPLIER-ORDERED` — manual supplier order was actually placed;
- `GY-TRACKING-RECEIVED` — valid tracking has been recorded;
- `GY-EXCEPTION` — an exception is open; and
- `GY-REFUND-REQUIRED` — authorised refund action remains outstanding.

Do not apply supplier-confirmed, supplier-ordered or tracking-received tags to
a sandbox simulation as if it were a real event. A test may document the
expected tag transition, but the order must remain clearly labelled `GY-TEST`.

The private operations record for a future supplier-backed order must contain:

- Get Yours order number and SKU(s);
- supplier and supplier order number;
- actual supplier product and courier cost;
- order date, tracking number, expected and actual delivery dates;
- exception notes; and
- actual contribution profit after all order-level variable costs.

Never place supplier costs, internal margin, fraud discussion or other private
operations data in customer-visible notes. Do not store credentials or
unnecessary personal data.

## End-to-end manual workflow

1. Receive the PayFast result and locate the corresponding Shopify order.
2. Reconcile order, customer-controlled test details, totals and gateway
   reference; verify Shopify payment status independently.
3. Review fraud indicators, duplicates, address completeness, SKUs, variants
   and quantities.
4. Check current supplier stock, price, delivery, returns and mapping evidence
   for every line item.
5. Recalculate supplier commitment, contribution and customer promise. Stop if
   a Sprint 8.2 gate is not satisfied.
6. Confirm founder float and supplier-payment readiness. Customer funds being
   marked paid does not prove that PayFast has settled money to the bank.
7. Prepare the supplier order using
   `docs/templates/get-yours-supplier-order-template.md`.
8. For a real future order only, place the supplier order and record the
   supplier reference and actual costs. Sprint 8.3 stops at simulation.
9. Validate genuine tracking before adding it to the correct Shopify line
   items; create a full or partial fulfilment as appropriate.
10. Verify the Shopify timeline and customer notification, monitor delivery,
    handle any exception, and reconcile the order before closing it.

For partial fulfilment, select only dispatched lines and quantities. Confirm
that remaining lines remain unfulfilled, and create their later fulfilment
only after genuine dispatch evidence exists.

## Cancellation and refund workflow

Before supplier commitment, verify the request, stop ordering, cancel the
Shopify order using the correct reason, restore inventory only where the test
setup and policy require it, record the refund action, and confirm the result.

After a simulated or future supplier commitment, first establish whether the
supplier can stop dispatch and whether any unrecoverable cost exists. Do not
promise a refund amount or return route until the applicable policy and facts
are checked. Record supplier, Shopify, customer and financial actions
separately. Partial refunds must identify the line, reason and amount; full
refunds must reconcile the full authorised customer amount. A refund record
does not prove when funds reach the customer's bank.

## Sandbox and test-only validation

Use only user-controlled customer details. Record the initial payment
configuration before testing and restore any temporary change afterward.
Required scenarios are: successful one-item payment; successful multi-item
payment; customer cancellation at PayFast; failed payment; pending/delayed
result if the sandbox supports it; and duplicate submission/browser refresh.

Validate correct products, variants, SKUs, quantities, subtotal, shipping,
tax, total, Shopify financial status, timeline and confirmation email. Then
validate full and partial manual fulfilment, remaining unfulfilled lines,
tracking entry, notifications, cancellation, refund recording and inventory
restoration where applicable.

Use clearly labelled non-production tracking values and never imply that a
parcel was dispatched. Do not fabricate unsupported sandbox states. Sandbox
transactions can test checkout and order processing, but cannot prove real
PayFast settlement, payout timing, bank availability, chargeback behavior or
production gateway reliability.

## Working-capital control

Before any future supplier order, compare the supplier product and delivery
cost payable date with actual cleared bank funds. PayFast settlement and bank
availability remain `UNVERIFIED` until production evidence exists. Current
available founder float is zero; therefore public launch is blocked whenever
the supplier must be paid before customer funds are available in the bank.
The minimum float for one order is its supplier product cost plus supplier
delivery cost and any unavoidable order-level charge due before settlement.

## Sprint 8.3 approval gate

Sprint 8.3 may pass as a technical operations milestone only when:

- the SKU convention is complete and every tested variant has a unique SKU;
- successful and unsuccessful supported sandbox paths are evidenced;
- Shopify order lines, totals, payment status, timeline and emails are correct;
- full and partial fulfilment, tracking and remaining line items are tested;
- cancellation, refund recording and applicable inventory restoration are
  tested;
- the manual workflow and exception handling are complete;
- test orders are labelled, use no real customer data and are cleaned up;
- no real payment or supplier order was placed; and
- the zero-float working-capital gap and unverified settlement assumptions are
  explicit.

Sprint 8.3 does not approve any supplier, launch SKU, retail price, shipping
promise, PayFast payout timing or public launch. The theme and products remain
unpublished/password protected as applicable.

## Closure validation — 2026-07-15

The Shopify manual-control scenarios were exercised against isolated,
labelled Test Gateway orders:

- `#1004` proved multi-item quantities and a captured partial-fulfilment state
  before the remaining lines were completed;
- `#1005` proved cancellation before fulfilment, refund and restock;
- `#1006` proved a cancellation after the private simulated
  `STOCK CHECK COMPLETE` step, without supplier order, tracking or fulfilment;
- `#1007` proved a one-of-two unit R129 partial refund without refunding
  shipping; and
- `#1008` proved a full R229 item-plus-shipping refund.

Order `#1002` remained read-only with its existing R179 PayFast refund still
processing. Notification requests and actual inbox receipt are recorded
separately in the closure evidence. The authorized Yahoo inbox verified the
`#1004` order confirmation and `#1007` refund notification. Other destination
inboxes remain `PENDING USER CONFIRMATION` where they were not inspected.

The closure batch is documented at
`docs/sprint-08-3-evidence/closure-batch/2026-07-15-closure-batch-results.md`.

**Sprint 8.3 validates Shopify’s manual order-processing controls separately
from PayFast provider, settlement, supplier and public-launch readiness.**

> Sprint 8.3 validates the manual order-processing system only. Supplier,
> product-margin, settlement and launch approval remain separate gates.
