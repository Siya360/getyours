# Sprint 8 Unit Economics — Sprint 8.1 Revision

## Outcome

The model now contains verified postcode freight for eight exact variants. Every quoted SKU is contribution-negative at its current planning price through both PayFast and PayPal, and remains negative at the 10% refund/reshipment stress case.

No selling price is recommended. The model-calculated price needed for a 25% contribution margin is shown only to demonstrate why each variant is commercially rejected.

## Freight convention

- Freight is converted at USD/ZAR 16.3245 with an 8% currency buffer.
- The selected method is CJPacket Ordinary for ordinary products and CJPacket Sensitive for the magnetic cable clip.
- Conservative metro freight is the maximum quote for the same method across Johannesburg, Durban and Cape Town.
- Upington is modeled separately. The selected normal methods had no remote surcharge; DHL added USD 31.46.
- Chargeable weight and explicit tracking level were not displayed by CJ and remain visible risk fields.

## Unit result

| Candidate | Planning price | Selected freight | PayFast contribution | PayPal contribution | 10% stress contribution | Required price at 25% margin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| C21 | R99 | R142.81 | -R132.93 | -R136.74 | -R137.88 | R389.29 |
| C27 | R249 | R331.81 | -R308.88 | -R314.51 | -R321.33 | R932.22 |
| C23 | R149 | R189.88 | -R172.40 | -R176.81 | -R179.85 | R534.95 |
| C25 | R129 | R255.82 | -R253.00 | -R257.17 | -R259.45 | R654.13 |
| C24 | R129 | R194.99 | -R175.78 | -R179.95 | -R182.23 | R511.97 |
| C26 | R399 | R225.32 | -R213.80 | -R221.27 | -R233.75 | R976.23 |
| C22 | R199 | R281.03 | -R272.80 | -R277.82 | -R282.75 | R792.79 |
| C31 | R199 | R458.57 | -R465.32 | -R470.35 | -R475.27 | R1,147.22 |

## Formula design

```text
Buffered supplier cost ZAR = product USD × USD/ZAR × (1 + currency buffer)
Buffered freight ZAR = freight USD × USD/ZAR × (1 + currency buffer)
Supplier landed cost = buffered product cost + buffered freight
Customs reserve = supplier landed cost × 20%
PayFast fee = (selling price × 3.2% + R2) × 1.15
PayPal fee = selling price × 4.9% + USD 0.30 × USD/ZAR
Total variable cost = landed cost + customs reserve + gateway + Shopify fee + refund reserve + marketing allowance + other variable cost
Contribution = selling price - total variable cost
```

The 20% customs reserve remains a planning allowance, not a tariff ruling. The same currency buffer is applied to product and freight because both are USD liabilities.

## Price scenarios

Value, planning and promotional scenarios are retained for all eight variants and all four routes. The workbook formulas show that reducing price worsens the loss; increasing price to the target-margin level would exceed the current product positioning and observed stand/packing-cube price ceilings.

## R770 decision

**Remove R770 free shipping from launch scope.**

| Qualifying basket | Basket value | PayFast contribution | PayPal contribution | PayFast 10% stress | PayPal 10% stress |
| --- | ---: | ---: | ---: | ---: | ---: |
| Best observed: 2 × C26 | R798 | -R420.31 | -R432.64 | -R460.21 | -R472.54 |
| Typical mixed: C26 + C27 + C23 | R797 | -R680.48 | -R692.80 | -R720.33 | -R732.65 |
| Worst observed: 4 × C31 | R796 | -R1,839.38 | -R1,851.69 | -R1,879.18 | -R1,891.49 |

The basket test assumes separate item-level freight and no CJ consolidation saving. It does not subtract an additional free-shipping subsidy because the modeled prices already exclude customer-paid freight. The baskets fail before a subsidy is considered.

## Gateway decision

PayFast remains the lower-cost modeled gateway. PayPal is more expensive in every tested unit and basket. Gateway choice cannot rescue the supplier economics.

## Sources

- CJ signed-in postcode calculator evidence: `docs/sprint-08-1-evidence/`
- Method-level quote data: `data/sprint-08-1-cj-freight-quotes.csv`
- PayFast fees: https://payfast.io/fees/
- PayPal South Africa merchant fees: https://www.paypal.com/za/business/paypal-business-fees
- SARS duties and import VAT: https://www.sars.gov.za/customs-and-excise/duties-and-taxes/duties-and-taxes-for-importers/
- Bank of England exchange-rate database: https://www.bankofengland.co.uk/boeapps/database/Rates.asp?into=USD&rateview=A

All changing inputs were checked on 2026-07-14.
