# Sprint 8.1 CJ Freight Validation

## Completion status

The signed-in quotation batch is complete for eight exact variants, four South African postcodes and every method displayed by CJ. The dataset contains 32 SKU-route captures and 212 method-level rows.

Only SKUs with destination-specific CJ freight evidence were eligible for launch approval.

All eight variants are rejected after route economics. The result does not meet the practical target of five-to-eight launch-ready SKUs, but it is commercially credible: verified freight demonstrates that none can be sold at the current planning price with positive contribution.

## Route matrix

| Route class | City | Province | Postcode | Result |
| --- | --- | --- | --- | --- |
| Metro | Johannesburg | Gauteng | 2001 | Normal-method base quote |
| Metro | Durban | KwaZulu-Natal | 4001 | Same normal-method quote as Johannesburg |
| Metro | Cape Town | Western Cape | 8001 | Same normal-method quote as Johannesburg |
| Remote proxy | Upington | Northern Cape | 8801 | Normal methods unchanged; DHL remote fee USD 31.46 |

The postcode calculator accepts country and postcode, not city or province. City and province in the dataset document which representative postcode was intentionally tested.

## First-batch summary

| Candidate | Exact variant | Product cost | Inventory | Methods per route | Selected normal method | Metro freight | Remote freight | Decision |
| --- | --- | ---: | ---: | ---: | --- | ---: | ---: | --- |
| C21 | `CJYD197888501AZ` / 6 Pack White | USD 1.55 | 13,044 | 4 | CJPacket Sensitive | USD 8.10 | USD 8.10 | Reject |
| C27 | `CJNS110086901AZ` / Black 8-piece | USD 4.77 | 40,000 | 7 | CJPacket Ordinary | USD 18.82 | USD 18.82 | Reject |
| C23 | `CJSJ212894001AZ` / White | USD 2.62 | 13,202 | 7 | CJPacket Ordinary | USD 10.77 | USD 10.77 | Reject |
| C25 | `CJJT192276001AZ` / Blue | USD 1.94 | 22,677 | 7 | CJPacket Ordinary | USD 14.51 | USD 14.51 | Reject |
| C24 | `CJSJ192138601AZ` / Black | USD 1.74 | 11,706 | 7 | CJPacket Ordinary | USD 11.06 | USD 11.06 | Reject |
| C26 | `CJGJ1734054-Gray` / Gray | USD 11.94 | 2,113 | 7 | CJPacket Ordinary | USD 12.78 | USD 12.78 | Reject |
| C22 | `CJSJ246769801AZ` / Black | USD 4.07 | 14,485 | 7 | CJPacket Ordinary | USD 15.94 | USD 15.94 | Reject |
| C31 | `CJXFLPJY00201-Black` / Black | USD 3.10 | 64,224 | 7 | CJPacket Ordinary | USD 26.01 | USD 26.01 | Reject |

## Method observations

- C21 offered PostNL, CJPacket Postal, CJPacket Sensitive and DHL Official.
- Ordinary products also offered CJPacket Eub, CJPacket Liquid Line and CJPacket Ordinary.
- CJPacket Eub was cheaper but carried a 12–50 day range and the product-page warning about route-dependent tracking/dispute coverage.
- CJPacket Ordinary showed a 7–13 day main segment for 50% of shipments, a 14–17 day segment for 31%, and an 18+ day tail for 19%.
- DHL showed 3–7 days but was uneconomic at USD 85.41–137.28.

## Evidence limitations

- CJ displayed actual package weight and dimensions but did not display chargeable weight.
- The calculator did not state tracking level. The quote CSV records this explicitly.
- Inventory includes supplier/factory stock and is not reserved.
- The calculator's remote-fee column is recorded separately. The displayed shipping fee is treated as the total freight value because it increases by exactly the remote component.

These limitations would block approval if economics otherwise passed. Here, the confirmed negative contribution is already sufficient for rejection.

## Data controls

- One row per exact SKU × postcode × displayed method.
- Freight values are captured in USD and converted to ZAR at 16.3245 with an 8% currency buffer.
- Zero is used only when CJ explicitly displays a zero remote fee. Missing values remain blank.
- Every quote row links to its route screenshot and exact-variant screenshot.
- DHL is retained for audit but excluded from the normal-method launch model.

## Decision taxonomy

- `Launch`: complete evidence and positive base/stress contribution.
- `Test cautiously`: complete evidence with a manageable, explicitly controlled residual risk.
- `Watchlist`: future research candidate, not ready for quotation.
- `Blocked pending evidence`: supplier, freight or other required evidence is missing.
- `Reject`: confirmed economics, freight, safety or operational evidence is unacceptable.

## R770 outcome

Remove R770 free shipping from launch scope. All three qualifying basket tests are negative through both gateways before any additional subsidy.
