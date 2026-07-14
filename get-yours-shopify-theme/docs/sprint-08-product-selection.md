# Sprint 8 Product Selection — Sprint 8.1 Revision

## Decision

**Sprint 8.1 does not approve a launch catalogue. All eight first-batch variants are rejected on verified economics.**

This is a different result from Sprint 8. The supplier listings, current variant inventory and postcode-level South African freight are now evidenced. The remaining failure is commercial: every quoted variant loses money at its current planning price, and the price required for a 25% contribution margin is not defensible for the product position.

Only SKUs with destination-specific CJ freight evidence were eligible for launch approval.

## Approval standard result

| Required evidence | Sprint 8.1 result | Gate |
| --- | --- | --- |
| Verifiable supplier listing | Eight exact variants verified in a signed-in CJ session | Pass |
| Workable shipping to South Africa | Four postcodes and every displayed method captured for each variant | Pass |
| Documented landed cost | Product, freight, FX buffer and customs reserve modeled | Pass |
| Defensible selling price | Required target-margin prices range from about R389 to R1,147 | Fail |
| Positive contribution margin | All eight are negative at planning price under PayFast and PayPal | Fail |
| Manageable operational risk | Long delivery ranges and route-dependent tracking/dispute coverage remain material | Fail |
| Clear decision | Eight Reject; unquoted concepts recategorised as Blocked pending evidence | Pass |

## Quoted first batch

The selected freight method is a conservative normal method, not DHL. The metro freight is the maximum of Johannesburg 2001, Durban 4001 and Cape Town 8001 for the same method. Upington 8801 is modeled separately.

| Candidate | Selected method | Metro freight | Planning price | PayFast contribution | 10% stress contribution | Price needed for 25% margin | Decision |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| C21 Magnetic Cable Clip 6-Pack | CJPacket Sensitive | USD 8.10 / R142.81 | R99 | -R132.93 | -R137.88 | R389.29 | Reject |
| C27 8-Piece Packing Cube Set | CJPacket Ordinary | USD 18.82 / R331.81 | R249 | -R308.88 | -R321.33 | R932.22 | Reject |
| C23 Aluminium Tablet and Phone Stand | CJPacket Ordinary | USD 10.77 / R189.88 | R149 | -R172.40 | -R179.85 | R534.95 | Reject |
| C25 Multifunctional Desk Pen Holder | CJPacket Ordinary | USD 14.51 / R255.82 | R129 | -R253.00 | -R259.45 | R654.13 | Reject |
| C24 Rotating Phone and Tablet Stand | CJPacket Ordinary | USD 11.06 / R194.99 | R129 | -R175.78 | -R182.23 | R511.97 | Reject |
| C26 Double-Layer Tech Organizer Case | CJPacket Ordinary | USD 12.78 / R225.32 | R399 | -R213.80 | -R233.75 | R976.23 | Reject |
| C22 Foldable 2-in-1 Laptop and Tablet Stand | CJPacket Ordinary | USD 15.94 / R281.03 | R199 | -R272.80 | -R282.75 | R792.79 | Reject |
| C31 Foldable Iron Laptop Stand | CJPacket Ordinary | USD 26.01 / R458.57 | R199 | -R465.32 | -R475.27 | R1,147.22 | Reject |

## Corrected taxonomy

- `Launch`: none.
- `Test cautiously`: none; no quoted SKU reaches positive base or stress contribution.
- `Watchlist`: none in the current scorecard.
- `Blocked pending evidence`: 20 concepts without complete supplier or destination freight evidence, including C28 and C29 for a second quotation batch.
- `Reject`: C15 and C17 on confirmed first-launch operational risk; C21–C27 on verified economics; C30 on confirmed oversize/variant complexity. C31 is an additional validated Reject outside the original 30-row scorecard.

Missing freight is no longer treated as rejection by itself. Rows without route evidence are explicitly blocked.

## R770 decision

**Remove R770 free shipping from the minimum-launch scope. Do not configure a free-shipping threshold in Sprint 9.**

Three qualifying basket tests at R796–R798 are all deeply negative before any merchant-funded shipping subsidy. The best observed basket, two C26 organisers at R798, contributes approximately -R420.31 through PayFast and -R432.64 through PayPal at the base refund allowance. Free shipping cannot repair negative product economics.

## Next quotation batch

The second batch should prioritise new, materially lighter products rather than re-quoting variants that need two-to-five times their planned selling price. C28 and C29 remain blocked, but their weight and size make them lower priority. Focus sourcing on products whose product-plus-freight cost can support at least 25% contribution at a credible South African retail price.

## Sprint 9 handoff

Sprint 9 must not configure products, shipping or free-shipping rules from this package because the approved launch catalogue remains empty. The validated quote dataset and model are ready to evaluate a new supplier batch without changing Shopify.

All supplier and route evidence was captured on 2026-07-14.
