# Sprint 8 Product Selection

## Decision

**Sprint 8 is not approved. The launch catalogue contains zero SKUs.**

The required 10–20 product launch range is a target, not permission to waive a fatal gate. On 2026-07-14, every directly inspected CJ listing showed either zero or unspecified inventory and no reproducible shipping method, shipping cost, processing time, or delivery estimate for South Africa. Products without direct CJ mappings were also rejected because critical supplier facts could not be verified.

The recommended launch catalogue is based on current supplier, fulfilment and unit-economics evidence rather than product appearance alone.

## Approval standard result

| Required evidence for every launch SKU | Result | Decision |
| --- | --- | --- |
| Verifiable supplier listing | Ten candidate concepts have direct listing evidence; two additional supplier rows are included in the economics model. Existing demo concepts do not have CJ mappings. | Partial |
| Workable shipping to South Africa | No candidate produced a shipping method, cost, processing time, or delivery estimate. CJ states that product-specific freight must be calculated by destination, weight, attributes, warehouse and method. | Fail |
| Documented landed cost | Product cost can be converted to ZAR, but landed cost cannot be completed without a verified freight quote and tariff classification. | Fail |
| Defensible selling price | Planning prices are model inputs only. No price is recommended while total variable cost is unknown. | Fail |
| Positive contribution margin | Cannot be demonstrated without freight and customs evidence. | Fail |
| Manageable operational risk | Zero/unspecified inventory, unverified route, long-route risk, and refund limitations are not manageable launch conditions. | Fail |
| Clear launch or rejection decision | Every candidate is rejected for this sprint. | Pass |

## Decision lists

### A. Launch now

None.

### B. Test cautiously

None. Organic testing does not justify offering a product for sale when the route and landed cost are unresolved.

### C. Watchlist

None. A new candidate can enter a later research pool only after a fresh CJ mapping and South Africa quote are captured. The current evidence set is closed as rejected, not left ambiguously pending.

### D. Reject

All 30 candidates in `data/sprint-08-product-candidates.csv` are rejected for Sprint 8. The primary reasons are recorded row by row. Common fatal gates are:

- no CJ mapping for the existing demo concept;
- CJ inventory shown as `0` or unspecified;
- no South Africa shipping method or cost;
- no processing or delivery estimate;
- oversize, large-size, fragile, food-contact, installation, or high-variant risk without supporting evidence.

## Highest-potential concepts after the fatal gate is resolved

These are **not launch approvals**. They are the first five concepts worth re-quoting in a signed-in CJ account because their utility, marketing potential, size, and competitive price ceiling appear most workable.

| Priority | Concept | Why revisit | Current fatal gate |
| --- | --- | --- | --- |
| 1 | Magnetic Cable Clip 6-Pack | Lightweight, simple variant, broad desk utility, strong bundle potential | Inventory 0; no route or freight quote |
| 2 | 8-Piece Packing Cube Set | Clear visual demonstration and a local comparable at R185 for six pieces | Inventory 0; no route or freight quote |
| 3 | Aluminium Tablet and Phone Stand | Compact and useful; supports desk and kitchen merchandising | Inventory 0; no route or freight quote |
| 4 | Multifunctional Desk Pen Holder | Affordable, easy to demonstrate, simple support profile | Inventory 0; no route or freight quote |
| 5 | Rotating Phone and Tablet Stand | Compact cross-sell with desk products | Inventory 0; no route or freight quote |

## Category outcome

No category is approved. If later evidence clears the fatal gates, the preferred starter mix remains:

- home organisation: compact non-food-contact organisers only;
- office and desk: compact pen organisers and lightweight stands;
- tech accessories: passive non-powered stands and cable management;
- travel organisation: packing cubes and simple soft-sided pouches.

Glass, powered devices, rolling carts, large hampers, cabinets, shelves, and complex installation products should remain excluded from the first launch.

## Lightweight competitive check

| Comparable | Observed price | Evidence date | Implication |
| --- | ---: | --- | --- |
| Amazon SA Norden portable adjustable laptop stand | From R99 | 2026-07-14 | A generic CJ stand must land very cheaply to compete. |
| Amazon SA TISKO adjustable laptop stand | From R119 | 2026-07-14 | The existing R249–R289 demo prices need a strong quality advantage. |
| Takealot six-piece packing-cube set | R185 | 2026-07-14 | An eight-piece offer around R249 might be credible only with proven freight and quality. |
| Amazon SA TISKO 360-degree laptop stand | R389 | 2026-07-14 | Higher prices are possible for substantiated heavy-duty designs, not generic claims. |

Competition was used only as a price ceiling check. It does not cure missing supplier or shipping evidence.

## Sprint 9 handoff

Sprint 9 must not use the current dataset as an approved catalogue. Before Sprint 8 can be reconsidered, the merchant must capture for each proposed launch variant in a signed-in CJ session:

1. current stock or sourcing status;
2. origin warehouse;
3. South Africa destination and representative postcode;
4. shipping method and tracking level;
5. product and freight cost;
6. processing and delivery range;
7. package weight and dimensions;
8. restricted attributes and dispute limitations;
9. timestamped screenshots or exported quote evidence.

After those inputs are entered in the workbook, price scenarios, contribution margins, basket tests, and the R770 threshold can be recalculated without changing Shopify.

## Sources

- CJ shipping-cost FAQ: https://cjdropshipping.com/help-center?faqType=1&navType=faq&pageNum=10&scrollToNum=400
- CJ freight calculation methods: https://www.cjdropshipping.com/help-center?faqType=5&navType=faq&pageNum=13&scrollToNum=400
- CJ shipping strategy for South Africa: https://cjdropshipping.com/blogs/logistics-%26-supply-chain/Dropshipping-Shipping-Strategies-and-Methods
- Amazon South Africa laptop-stand best sellers: https://www.amazon.co.za/gp/bestsellers/electronics/28035408031
- Takealot six-piece packing cubes: https://www.takealot.com/6-piece-travel-packing-organizer-cubes-compression-pouches-for-s/PLID71974672

All changing sources were checked on 2026-07-14.
