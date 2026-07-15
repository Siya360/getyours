# Order #1004 Multi-item and Partial-fulfilment Evidence

## Safety boundary

This labelled order used Shopify's Test Payment Gateway, test-only SKUs and
authorized test customer details. No real payment, supplier order, parcel,
courier tracking or publication change occurred. Customer details are omitted.

## Results

| Control | Recorded result | Status |
| --- | --- | --- |
| PF-B — multi-item checkout | Order `#1004`, GID `gid://shopify/Order/7586495987815`, confirmation `9FD4ZGCJW`; two `GY-TST-0001` and one `GY-TST-0002`; subtotal R287, Standard shipping R100, tax R37.43, total R387; initial state `PAID / UNFULFILLED` at 2026-07-15 18:41:14 SAST | PASS |
| FL-02 — partial fulfilment | At 18:45:25 SAST, one `GY-TST-0001` was fulfilled with `GY-TEST-PARTIAL-NO-PARCEL-001`; Shopify read-back showed `PARTIALLY_FULFILLED`, leaving one unit of each SKU unfulfilled | PASS |
| FL-03 — multiple quantities | At 18:46:05 SAST, the remaining one unit of each SKU was fulfilled separately with `GY-TEST-REMAINDER-NO-PARCEL-001`; final state `PAID / FULFILLED` | PASS |

The tracking values are deliberately non-production identifiers. Shopify
requested two fulfilment notifications, but destination-inbox receipt remains
`PENDING USER CONFIRMATION`.

Redacted confirmation screenshot:
`2026-07-15-order-1004-PF-B-confirmed.png`.
