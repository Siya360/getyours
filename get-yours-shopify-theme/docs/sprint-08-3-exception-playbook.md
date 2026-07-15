# Sprint 8.3 Exception Playbook

## Purpose and boundary

This playbook defines the manual response to order exceptions. Sprint 8.3
validates these procedures only with clearly labelled test products, Shopify
test orders and PayFast sandbox transactions. It does not prove supplier
performance, payment settlement, payout timing or a real fulfilment outcome.

No procedure in this document approves a supplier, launch SKU, retail price,
shipping promise or public launch. Sprint 8.2's supplier gate remains intact:
a real SKU cannot be approved without verified local supply, delivery, margin,
returns and operational evidence. No real payment, supplier order, dispatch or
customer communication is authorised by this playbook.

## Control rules

- Verify Shopify's payment status before any supplier commitment or refund
  action. A PayFast browser return page is not sufficient payment evidence.
- Use `GY-TEST` on test orders and `GY-EXCEPTION` while testing an exception.
  Add the more specific internal stage or tag where applicable.
- Record facts, timestamps, evidence paths, decisions and financial estimates
  in private operational records. Never put supplier costs or internal notes in
  customer-visible fields.
- Use only user-controlled test customer details. Test messages must state that
  no parcel was dispatched and must not be sent to third parties.
- Never invent stock, dispatch, delivery, replacement, refund or response-time
  promises. Confirm the applicable facts for the individual order.
- Preserve the original order, payment and timeline evidence. Do not edit an
  order merely to make a test scenario appear successful.
- Financial consequences below are categories to record, not pre-approved
  amounts. Calculate the actual product, delivery, transaction, refund,
  recovery and support costs for each real case when live operations are later
  authorised.
- A refund is complete only when Shopify and the payment provider show the
  applicable final state. A sandbox result does not prove a real refund or bank
  settlement.

## Exception procedures

### 1. Supplier out of stock

1. **Internal action:** Move the order to `OUT OF STOCK`, add
   `GY-EXCEPTION`, stop supplier ordering, record the dated stock check and
   review whether another *already verified* mapping exists for the exact
   variant. Do not substitute a product without customer approval.
2. **Customer message:** “We cannot currently confirm availability of the item
   in your order. We are checking the available options and will contact you
   before making any substitution or cancellation.” Do not quote a restock
   date unless supported by current evidence.
3. **Supplier action:** Request written, order-specific confirmation of stock,
   any restock estimate and whether an unprocessed request can be cancelled.
   Record the response; assume no reservation or restock commitment.
4. **Shopify status/action:** Keep a paid order unfulfilled. Add a private note
   and the `OUT OF STOCK` stage. If the customer chooses cancellation, cancel
   where allowed, restore inventory only when factually appropriate and follow
   the verified refund workflow.
5. **Financial consequence:** Record any unrecoverable transaction fee,
   supplier cancellation charge, refund amount, alternative-product cost and
   lost contribution. Do not count a supplier recovery until confirmed.
6. **Escalation or closure condition:** Escalate if payment is captured, the
   supplier has taken funds, no verified alternative exists or the customer
   cannot be reached. Close only after confirmed supply and customer-approved
   continuation, or after cancellation/refund reaches its recorded final state.

### 2. Supplier price increase

1. **Internal action:** Move the order to `SUPPLIER PRICE CHANGED`, stop the
   purchase, retain the quoted and current price evidence, and recalculate
   landed cost and contribution before deciding whether Get Yours can absorb
   the difference.
2. **Customer message:** “A fulfilment cost changed before we placed the
   supplier order. We are reviewing whether we can complete your order as
   placed and will confirm the available next step.” Do not charge more or
   replace the item without explicit customer agreement and a compliant order
   process.
3. **Supplier action:** Ask for written confirmation of the exact SKU, variant,
   product price, delivery charge, VAT treatment and quotation validity. Do not
   assume a price hold or discount.
4. **Shopify status/action:** Keep the order unfulfilled with a private evidence
   note. Continue at the original customer total only after an authorised
   margin decision; otherwise cancel/refund through the verified workflow or
   use a separately authorised customer-approved reorder process.
5. **Financial consequence:** Recalculate contribution using the confirmed
   cost. Record absorbed cost, lost margin, transaction/refund fees and any
   supplier charge. A negative or unapproved contribution blocks fulfilment.
6. **Escalation or closure condition:** Escalate for merchant approval whenever
   the approved cost or margin tolerance is exceeded. Close after the original
   economics remain approved and ordering continues, or cancellation/refund is
   final.

### 3. Supplier cannot dispatch

1. **Internal action:** Move the order to `SUPPLIER DELAY` or `OUT OF STOCK`
   according to evidence, stop fulfilment claims, record why dispatch is not
   possible and check only verified alternatives.
2. **Customer message:** “Dispatch cannot currently be confirmed. We are
   reviewing the order and will provide the available continuation or
   cancellation options once the facts are confirmed.” Do not promise a new
   dispatch or delivery date.
3. **Supplier action:** Obtain written confirmation of the constraint, whether
   the order was accepted or charged, cancellation/recovery options and any
   evidence-based revised estimate.
4. **Shopify status/action:** Leave the order unfulfilled; do not add tracking
   or send a shipping notification. Add `GY-EXCEPTION` and a private note. If
   cancelled, apply the appropriate cancellation, inventory and refund steps.
5. **Financial consequence:** Record supplier funds at risk, cancellation or
   return charges, refund exposure, replacement delivery cost and lost
   contribution.
6. **Escalation or closure condition:** Escalate if supplier funds cannot be
   recovered, the customer deadline cannot be supported or no verified route
   exists. Close after evidence-backed dispatch proceeds with customer
   acceptance, or after cancellation/refund and supplier recovery are resolved.

### 4. Customer entered the wrong address

1. **Internal action:** Move the order to `ADDRESS ISSUE`, pause ordering or
   dispatch, authenticate the customer through the approved support channel,
   record the requested correction and assess its fulfilment stage.
2. **Customer message:** “We have paused the order while we review your address
   correction. A change is not confirmed until we verify whether fulfilment has
   started and whether the delivery party can accept it.” Do not promise
   rerouting or conceal possible costs.
3. **Supplier action:** If a supplier request exists, ask in writing whether the
   address can still be changed and what evidence, charge or limitation
   applies. Do not send a changed address until the customer request is
   authenticated and data sharing is necessary for fulfilment.
4. **Shopify status/action:** Keep unfulfilled while paused. Correct the shipping
   address only through an authorised, auditable method; retain the original
   request in private evidence. If already fulfilled, do not overwrite shipment
   history or tracking facts.
5. **Financial consequence:** Record address-change, rerouting, return-to-sender,
   redelivery, refund and unrecoverable product/delivery costs, allocating none
   to the customer until the approved policy and facts support it.
6. **Escalation or closure condition:** Escalate when identity is uncertain,
   dispatch has occurred, the destination materially changes risk/cost, or the
   supplier/carrier refuses correction. Close when the corrected address is
   confirmed before dispatch, or the return/redelivery/cancellation outcome is
   fully recorded.

### 5. Customer asks to cancel

1. **Internal action:** Move the order to `CANCELLED` only after checking
   payment and fulfilment stage. Pause any unplaced supplier order; if a
   supplier request exists, determine whether it can still be stopped.
2. **Customer message:** “We received your cancellation request and are
   checking the order's payment and fulfilment stage. We will confirm whether
   cancellation is possible and any refund outcome once those checks are
   complete.” Do not state that a refund has been paid before final evidence.
3. **Supplier action:** Request cancellation and cost-recovery terms in writing
   where a supplier order exists. If dispatch has occurred, obtain the actual
   return process rather than promising cancellation.
4. **Shopify status/action:** If eligible, cancel the order, select the accurate
   inventory treatment, record the reason and initiate the authorised refund.
   If already fulfilled, preserve fulfilment data and move to the applicable
   return process.
5. **Financial consequence:** Record refund amount, retained transaction fees,
   supplier cancellation/return costs, delivery costs, inventory recovery and
   lost contribution.
6. **Escalation or closure condition:** Escalate when the order is dispatched,
   supplier cancellation is refused, payment status is unclear or refund
   authority is exceeded. Close when cancellation and any refund are final, or
   when the customer accepts the documented return/continuation route.

### 6. Payment successful but supplier payment cannot yet be made

1. **Internal action:** Move the order to `04 AWAITING SUPPLIER PAYMENT`, add
   `GY-EXCEPTION`, do not place or imply a supplier order, record the confirmed
   customer payment and actual available float, and calculate the shortfall.
2. **Customer message:** “Your payment is recorded, but fulfilment has not yet
   been confirmed. We are reviewing the order and will update you when the next
   step is verified.” Do not disclose internal cash details or promise dispatch.
3. **Supplier action:** Recheck current stock, price and any quotation validity
   without requesting reservation, credit or dispatch unless separately agreed
   in writing. Do not claim that customer funds are settled or available.
4. **Shopify status/action:** Keep the order paid and unfulfilled with no
   tracking or shipping notification. Record the stage and private shortfall
   evidence. Cancel/refund only through the authorised workflow if fulfilment
   cannot proceed.
5. **Financial consequence:** Required founder float equals the verified
   supplier product and delivery amount due before usable customer funds are
   available. Record the cash shortfall, refund exposure, fees and margin risk;
   PayFast sandbox timing remains `UNVERIFIED`.
6. **Escalation or closure condition:** Escalate immediately to the merchant;
   public launch remains blocked while the funding control is unresolved.
   Close only when authorised funds are actually available and all order gates
   still pass, or when cancellation/refund is final.

### 7. Wrong product dispatched

1. **Internal action:** Move the order to `GY-EXCEPTION`, preserve the ordered
   SKU/variant, supplier confirmation, tracking and customer evidence, and stop
   closure. Do not tell the customer to discard or return anything prematurely.
2. **Customer message:** “We are sorry that the item received may not match the
   order. Please keep the item and packaging while we verify the order details
   and the available resolution.” Request only proportionate evidence through
   the approved support channel.
3. **Supplier action:** Submit the order-specific mismatch evidence and request
   written responsibility, return instructions and available remedy. Do not
   promise collection, replacement or reimbursement before confirmation.
4. **Shopify status/action:** Preserve the original fulfilment and tracking
   record. Add a private note and exception tag; record any authorised return,
   replacement order or refund as a distinct, auditable action.
5. **Financial consequence:** Record replacement product and delivery, return
   collection, refund, supplier recovery, fees and support cost. Count recovery
   only after it is confirmed.
6. **Escalation or closure condition:** Escalate for unsafe items, disputed
   identity, supplier rejection, high loss or customer remedy approval. Close
   when the correct remedy is completed and all financial recovery/refund
   states are reconciled.

### 8. Damaged product

1. **Internal action:** Move the order to `DAMAGED ITEM`, record delivery and
   report timestamps, preserve SKU/tracking evidence and request proportionate
   photographs or description where appropriate. Give safety-first handling
   instructions for any potentially hazardous damage.
2. **Customer message:** “We are sorry the item arrived damaged. Please stop
   using it if it may be unsafe and keep the item and packaging while we review
   the evidence and confirm the available remedy.” Do not promise a supplier
   response or replacement date.
3. **Supplier action:** Submit the case-specific evidence within any verified
   claim window and request written responsibility, return requirements and
   remedy options. Do not invent a warranty or damage policy.
4. **Shopify status/action:** Preserve fulfilment history. Add `GY-EXCEPTION`
   and a private note; record an authorised replacement, return or refund
   separately and accurately.
5. **Financial consequence:** Record refund/replacement cost, outbound and
   return delivery, disposal or collection cost, fees, supplier recovery and
   lost contribution.
6. **Escalation or closure condition:** Escalate immediately for injury, safety,
   data or regulatory risk, and otherwise when evidence or responsibility is
   disputed. Close after the approved remedy and financial reconciliation are
   complete.

### 9. Lost parcel

1. **Internal action:** Move the order to `LOST PARCEL` only after tracking and
   the applicable investigation threshold support it; before that, use
   `SUPPLIER DELAY`. Record tracking events, contacts and investigation dates.
2. **Customer message:** “The delivery has not progressed as expected. We have
   opened an investigation and will update you when the delivery status and
   available resolution are confirmed.” Do not declare loss or promise a claim
   outcome prematurely.
3. **Supplier action:** Request a trace from the party responsible for delivery
   and obtain written investigation, claim and recovery information. Do not
   assume insurance or reimbursement applies.
4. **Shopify status/action:** Retain the factual fulfilment and tracking record;
   do not mark delivered. Add the exception tag and private investigation note.
   Record any replacement or refund as a separate authorised action.
5. **Financial consequence:** Record product, delivery, replacement, refund,
   claim and support costs. Treat supplier/carrier recovery as zero until
   confirmed.
6. **Escalation or closure condition:** Escalate when the verified investigation
   window expires, tracking conflicts with the customer report or loss exceeds
   authority. Close after verified delivery or completion of the authorised
   replacement/refund and any claim reconciliation.

### 10. Delivery delay

1. **Internal action:** Move the order to `SUPPLIER DELAY`, compare actual
   tracking with the evidence-backed estimate, record the cause if confirmed
   and set a dated review point. Do not alter tracking events.
2. **Customer message:** “Your order is taking longer than expected. We are
   checking the latest delivery information and will share a confirmed update
   when available.” Avoid unsupported dates or guarantees.
3. **Supplier action:** Request current tracking, cause and a case-specific
   estimate from the responsible supplier or delivery party. Record, but do not
   strengthen, their wording.
4. **Shopify status/action:** Keep the factual fulfilment state and tracking;
   add a private note and exception tag. Do not resend a shipping notification
   unless an authorised correction is necessary.
5. **Financial consequence:** Record support cost, any customer remedy,
   redelivery or refund exposure and any confirmed supplier recovery. Reassess
   contribution if added costs arise.
6. **Escalation or closure condition:** Escalate when tracking stalls beyond the
   verified investigation threshold, the customer deadline creates material
   harm or evidence suggests loss. Close on verified delivery or transition to
   `LOST PARCEL`, cancellation, return or refund handling.

### 11. Partial refund

1. **Internal action:** Move the order to `REFUND REQUIRED`, verify the paid
   amount, affected line/quantity, fulfilment state, refund reason and authority,
   and calculate the exact partial amount. Prevent duplicate refund submission.
2. **Customer message:** “A partial refund of [verified amount] has been
   submitted for [verified reason]. We will confirm its final status when the
   payment records update.” In a test, label the message as a sandbox simulation
   and do not state real bank timing.
3. **Supplier action:** Where supplier responsibility is relevant, submit the
   evidence and request a written credit/refund decision separately. Do not
   delay an authorised customer action solely because supplier recovery is
   unconfirmed.
4. **Shopify status/action:** Use the authorised partial-refund action against
   the correct line/amount, choose inventory restoration only when factually
   correct, retain the remaining paid balance and record provider reference and
   final state.
5. **Financial consequence:** Record customer refund, non-returned fees, tax
   adjustment, inventory/return value, supplier recovery and revised actual
   contribution. Sandbox results do not verify cash movement.
6. **Escalation or closure condition:** Escalate for amount mismatch, unclear tax
   or inventory treatment, provider error, duplicate risk or authority excess.
   Close only when Shopify and provider records reconcile to a final state.

### 12. Full refund

1. **Internal action:** Move the order to `REFUND REQUIRED`, verify payment,
   prior refunds, fulfilment/return state, exact refundable balance, reason and
   authority. Use an idempotent checklist to prevent a second submission.
2. **Customer message:** “A full refund of the verified remaining order balance
   has been submitted. We will confirm when the payment records show a final
   result.” For sandbox testing, state that no real funds or payout timing are
   being verified.
3. **Supplier action:** Cancel or pursue return/recovery only where applicable,
   using order-specific written terms. Record supplier recovery independently
   from the customer refund.
4. **Shopify status/action:** Submit the authorised remaining refund once,
   cancel the order where appropriate, apply accurate inventory treatment and
   preserve the provider reference, timeline and final status. Do not resubmit a
   pending refund.
5. **Financial consequence:** Record refunded balance, non-returned fees,
   supplier and delivery loss/recovery, tax adjustment and final contribution
   loss. Sandbox status is not proof of settlement.
6. **Escalation or closure condition:** Escalate for pending/failed provider
   status, prior-refund mismatch, chargeback overlap, unclear return or authority
   excess. Close only after Shopify and provider records reconcile to one final
   refund outcome.

### 13. Payment dispute

1. **Internal action:** Move the order to `FRAUD REVIEW` and `GY-EXCEPTION`,
   preserve order, payment, authentication, communication, fulfilment and
   delivery evidence, stop further discretionary fulfilment if still possible,
   and record the provider deadline.
2. **Customer message:** Use only the approved dispute-support channel: “We
   have received notice of a payment dispute and are reviewing the order
   records. Please use the payment provider's process for the dispute and our
   support channel for order information.” Do not pressure the customer to
   withdraw a dispute or disclose sensitive evidence.
3. **Supplier action:** If fulfilment is still stoppable, request the applicable
   order-specific cancellation status. Otherwise request only relevant dispatch,
   tracking, delivery and return evidence; assume no supplier reimbursement.
4. **Shopify status/action:** Do not mark the order paid, cancelled or refunded
   contrary to provider facts. Record the dispute status and deadline privately,
   submit only accurate authorised evidence, and avoid a separate refund that
   could duplicate the disputed amount without provider guidance.
5. **Financial consequence:** Record disputed amount, dispute fee, product and
   delivery exposure, refund overlap risk, supplier recovery and resulting
   contribution. Do not record a win or cash recovery before final provider
   evidence.
6. **Escalation or closure condition:** Escalate immediately to the merchant and
   any approved payment/legal adviser for high-risk, repeated or time-limited
   cases. Close only when the provider gives a final outcome and Shopify,
   accounting and operational records reconcile.

## Test evidence and sign-off

For each simulated exception, record the test order, scenario, date/time,
expected result, actual result, Shopify state, PayFast sandbox reference where
applicable, notification evidence, evidence path, pass/fail result and cleanup
action. Unsupported sandbox states must be marked `UNSUPPORTED`, not fabricated.

The playbook passes its Sprint 8.3 document gate when every procedure can be
followed without a real supplier commitment, real payment, third-party message,
false fulfilment event or invented promise, and when test orders remain clearly
labelled and are cleaned up as authorised.

> Sprint 8.3 validates the manual order-processing system only. Supplier,
> product-margin, settlement and launch approval remain separate gates.
