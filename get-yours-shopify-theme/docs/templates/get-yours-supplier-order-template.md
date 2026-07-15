# Get Yours Supplier Order Template

> **Privacy warning:** Customer data may be shared only with the supplier and
> courier necessary to fulfil the order. Use the minimum data required, keep
> this record private, and never use real customer information in a test.

This template is an internal preparation and order-reconciliation record. It
does not approve the supplier, product, price, margin or customer promise. Do
not send or pay it during Sprint 8.3; sandbox tests simulate the workflow only.

## Get Yours order

| Field | Value |
| --- | --- |
| Get Yours order number | `[ENTER ORDER NUMBER]` |
| Order date | `[YYYY-MM-DD HH:MM SAST]` |
| Prepared by | `[OPERATOR]` |
| Get Yours order stage | `[03 SUPPLIER CONFIRMED / 04 AWAITING SUPPLIER PAYMENT / 05 ORDERED FROM SUPPLIER]` |
| Test status | `[TEST ONLY / NOT A TEST]` |

## Supplier

| Field | Value |
| --- | --- |
| Supplier | `[SUPPLIER NAME]` |
| Supplier account/reference | `[ACCOUNT OR REFERENCE]` |
| Supplier contact/channel | `[APPROVED CONTACT OR ORDERING CHANNEL]` |
| Supplier order number | `[ENTER AFTER CONFIRMATION]` |
| Confirmation date | `[YYYY-MM-DD HH:MM SAST]` |

## Items

| Get Yours SKU | Supplier SKU | Supplier variant | Quantity | Unit product cost (ZAR) | Line product cost (ZAR) |
| --- | --- | --- | ---: | ---: | ---: |
| `[GY-SKU]` | `[SUPPLIER SKU]` | `[EXACT VARIANT]` | `[QTY]` | `[0.00]` | `[0.00]` |
|  |  |  |  | **Product cost total** | `[0.00]` |

Verify every Get Yours SKU, supplier SKU, variant and quantity against the
private supplier mapping before ordering. Do not substitute a product or
variant without recorded customer consent and a valid approval path.

## Customer delivery details

| Field | Value |
| --- | --- |
| Customer delivery name | `[DELIVERY NAME]` |
| Delivery address | `[STREET, SUBURB, CITY, PROVINCE, POSTAL CODE, SOUTH AFRICA]` |
| Customer delivery phone | `[DELIVERY PHONE]` |
| Delivery instructions | `[ONLY NECESSARY DELIVERY INSTRUCTIONS]` |

## Supplier instructions

- Neutral packaging requested: `[YES / NO / NOT AVAILABLE]`
- No supplier-price invoice requested: `[YES / NO / NOT AVAILABLE]`
- Send tracking to: `[APPROVED GET YOURS OPERATIONS CHANNEL]`
- Tracking requested by: `[YYYY-MM-DD]`
- Other necessary fulfilment instruction: `[ENTER OR NONE]`

Do not state that neutral packaging, invoice suppression or a delivery date is
guaranteed unless the supplier has verified it for this order.

## Payment and confirmation

| Field | Value |
| --- | ---: |
| Product cost (ZAR) | `[0.00]` |
| Delivery cost (ZAR) | `[0.00]` |
| Other approved supplier charge (ZAR) | `[0.00]` |
| **Total payable (ZAR)** | `[0.00]` |
| Supplier payment required date | `[YYYY-MM-DD / UNVERIFIED]` |
| Founder float confirmed | `[YES / NO]` |
| Payment authority confirmed by | `[NAME / NOT CONFIRMED]` |
| Payment reference | `[ENTER ONLY AFTER AUTHORISED PAYMENT]` |

## Dispatch and reconciliation

| Field | Value |
| --- | --- |
| Supplier confirmation evidence | `[PRIVATE EVIDENCE PATH]` |
| Expected dispatch date | `[YYYY-MM-DD / UNVERIFIED]` |
| Expected delivery date | `[YYYY-MM-DD / UNVERIFIED]` |
| Courier | `[COURIER / UNVERIFIED]` |
| Tracking number | `[VALID TRACKING / PENDING]` |
| Tracking received date | `[YYYY-MM-DD HH:MM SAST / PENDING]` |
| Actual product cost (ZAR) | `[0.00 / PENDING]` |
| Actual delivery cost (ZAR) | `[0.00 / PENDING]` |
| Exception or variance | `[PRIVATE NOTE / NONE]` |
| Reconciled by/date | `[OPERATOR — YYYY-MM-DD / PENDING]` |

## Final pre-order check

- [ ] Shopify payment status is verified as paid; a gateway redirect alone is
  not accepted as proof.
- [ ] Fraud/basic review and delivery address review are complete.
- [ ] Every Get Yours SKU maps to the exact current supplier variant.
- [ ] Stock, current product cost, delivery cost and serviceability are
  evidenced.
- [ ] Sprint 8.2 supplier, margin, returns and operational gates remain valid.
- [ ] Supplier-payment funds are cleared and available; settlement timing has
  not been assumed.
- [ ] Customer data is limited to what the supplier/courier needs.
- [ ] Neutral packaging and invoice requests are labelled as requests, not
  guarantees.
- [ ] Operator has authority to commit the stated total.
- [ ] This is not a Sprint 8.3 sandbox simulation.

If any required check fails, do not place the order. Move the Shopify order to
the relevant payment, fraud, stock, price, address, supplier or refund
exception workflow.
