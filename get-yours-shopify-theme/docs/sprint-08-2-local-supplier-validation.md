# Sprint 8.2 Local Supplier Validation

## Decision status

Sprint 8.1 established that CJ single-item fulfilment from China to South
Africa is not commercially viable for the current low-cost catalogue. This is
now a sourcing-model decision, not an unresolved product-search task:

1. **Local direct dispatch** is the preferred launch model. A South African
   supplier stores and ships the order to the customer.
2. **Manual reseller ordering** is acceptable during early validation when the
   supplier can fulfil an individual customer order and provide tracking.
3. **Tiny consolidated stock batches** are a secondary option, only after
   demand is demonstrated and the cash, inbound freight, packaging, courier,
   unsold-stock and break-even exposure is documented.
4. **CJ China-to-South-Africa direct shipping** is removed from the South
   African launch model. A CJ listing is not launch-eligible merely because
   its product price or images are attractive.
5. **CJ for international markets** may be reconsidered later as a separate
   expansion strategy, with its own route economics and approval gate.

## Sprint 8.2 objective

Validate a minimum local launch catalogue of 5–8 SKUs (with 5–10 as the
working research range), or document why the target cannot yet be reached.
The catalogue must be built from South African supply and domestic delivery
evidence. Blocked candidates should remain available for a second quotation
batch rather than being presented as approved products.

## Approval gate

A SKU may be marked `Launch` only when the evidence supports all of the
following:

- a verifiable supplier listing, exact product/SKU and local supply access;
- a workable domestic delivery method and cost for metro and remote-area
  cases;
- processing time, delivery estimate and tracking;
- a documented landed-cost calculation in ZAR;
- a believable selling price and positive contribution after PayFast fees,
  PayPal comparison, Shopify fees, refund/reshipment allowance, marketing
  allowance and other variable costs;
- positive contribution under the 5% failure allowance and approximately 25%
  contribution margin where commercially achievable;
- clear returns and warranty responsibility, parcel/invoice branding rules,
  and manageable support risk; and
- an explicit `Launch`, `Test cautiously`, `Watchlist`, `Blocked pending
  evidence` or `Reject` decision.

Missing evidence is `Blocked pending evidence`, not an implied approval. A
confirmed negative contribution, unsafe product, or unworkable delivery
outcome is `Reject`.

## Current evidence position

The local validation datasets are the working evidence register:

- `data/sprint-08-2-local-suppliers.csv` records supplier programme, local
  location, dispatch, stock, fees, delivery, tracking, returns and confidence
  fields.
- `data/sprint-08-2-local-products.csv` records product-level costs, price,
  payment scenarios, stress contribution, micro-stock exposure and decision.
- `data/sprint-08-2-domestic-quotes.csv` records the destination rows for
  Johannesburg, Durban, Cape Town and Upington.

The current batch does not yet produce approved launch SKUs: Perfect Dealz
items remain blocked pending supplier and documentation evidence, while the
DMC candidates are rejected on confirmed delivered-order economics. This is
an honest Sprint 8.2 checkpoint; no product should be promoted to the launch
catalogue until its blocking fields are closed.

## Free-shipping implication

Do not restore the former R770 threshold by default. Test customer-paid,
flat-rate and threshold models using only locally approved products, keeping
metro and remote economics separate. Until a local basket model proves a safe
subsidy, the default launch decision is **no free shipping at launch**.

Shopify shipping and theme settings remain unchanged during this validation
milestone.

## Next work

The next quotation batch should close the highest-value blocked local
candidates: neutral paperwork and Get Yours price treatment, VAT treatment,
exact stock access, parcel/courier evidence, remote-area treatment and returns
responsibility. Once 5–8 SKUs pass the gate, their approved catalogue can feed
Sprint 9 shipping configuration, payments, policies and the manual fulfilment
playbook.
