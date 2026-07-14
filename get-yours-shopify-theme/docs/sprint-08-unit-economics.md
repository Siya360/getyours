# Sprint 8 Unit Economics

## Outcome

No candidate has a complete landed-cost calculation because the supplier freight component is unavailable. Accordingly, no contribution profit, contribution margin, advertising ceiling, discount tolerance, PayFast/PayPal profit, bundle profit, or free-shipping result is represented as confirmed.

The workbook contains formulas that remain visibly `BLOCKED` until a verified shipping input is entered. This is intentional control logic, not an incomplete arithmetic exercise.

## Planning assumptions

| Assumption | Value | Status | Source / note |
| --- | ---: | --- | --- |
| USD/ZAR | 16.3245 | Confirmed reference | Bank of England historical reference rate for 2026-07-14; planning rate only |
| Currency-risk buffer | 8.0% | Planning assumption | Editable within requested 5–10% range |
| PayFast card fee | 3.2% + R2.00 | Confirmed public schedule | Ex VAT; workbook applies 15% VAT to the fee |
| PayPal commercial fee for ZA | 4.9% + fixed fee | Confirmed public schedule | Fixed fee modeled as USD 0.30 converted at the assumption rate; currency/withdrawal impact remains a merchant-dashboard gate |
| Shopify third-party transaction fee | 2.0% | Store-specific evidence | Previously observed in Shopify Admin for PayPal; retain as editable until current plan is reconfirmed |
| Refund/reshipment allowance | 5.0% base; 3% and 10% scenarios | Planning assumption | Applied to selling price |
| Customs/duties allowance | 20.0% planning reserve | Planning assumption | Not a tariff determination; replace with SKU classification and route evidence |
| Marketing allowance | 10.0% | Planning assumption | Applied to selling price |
| Other variable cost | R5.00 | Planning assumption | Editable support/handling reserve |
| Target contribution margin | 25.0% | Merchant planning assumption | No product currently reaches a measurable result |
| Free-shipping threshold | R770 | Current proposal | Not approved by this sprint |
| Sales VAT | 0% in model | Unresolved | Merchant VAT registration and price-treatment decision required |

PayFast's public card fee is quoted excluding VAT. The workbook therefore calculates `(selling price × 3.2% + R2) × 1.15`. PayPal is modeled at `selling price × 4.9% + USD 0.30 × USD/ZAR`; any additional conversion or withdrawal cost is excluded and must be confirmed before activation.

## Calculation design

For a populated shipping quote, the workbook calculates:

```text
Supplier product cost ZAR = product cost USD × USD/ZAR × (1 + currency buffer)
Supplier landed cost = supplier product cost ZAR + supplier shipping ZAR
Customs reserve = supplier landed cost × customs/duties allowance
Gateway fee = percentage fee × selling price + fixed fee
Shopify fee = selling price × Shopify third-party fee
Refund reserve = selling price × selected refund allowance
Marketing allowance = selling price × marketing allowance
Total variable cost = landed cost + customs reserve + gateway + Shopify + refund + marketing + other variable cost
Contribution profit = selling price - total variable cost
Contribution margin = contribution profit / selling price
Break-even advertising cost = contribution before marketing
Break-even ROAS = selling price / break-even advertising cost
```

Formula outputs are blank or `BLOCKED` when shipping cost is blank. Zero is not accepted as a substitute for unavailable freight.

## Price scenarios

Each supplier row has value, planning, and promotional scenarios in the workbook. These are sensitivity inputs, not recommended prices. A scenario cannot receive a pass status until:

- shipping is populated from a timestamped CJ quote;
- stock and route remain available;
- contribution is positive at the 5% base failure allowance;
- contribution remains positive at the 10% stress allowance;
- the price is within the competitive ceiling;
- the SKU has no fatal safety, IP, customs, tracking, or support risk.

## PayFast versus PayPal

At a R199 order value, the current planning assumptions produce an estimated PayFast processing cost of about R9.62 including VAT and a PayPal processing cost of about R14.65 before any additional PayPal currency/withdrawal cost. PayPal is therefore about R5.03 more expensive at that order value. Both routes also include the same editable 2% Shopify third-party fee in the model.

PayFast is the lower-cost starter assumption. PayPal remains operationally and commercially unapproved until its account, currency, withdrawal, dispute, and refund workflow is verified.

## Customs and VAT treatment

SARS states that import duty depends on value, quantity, and tariff classification. Import VAT is generally calculated as `[(customs value + 10%) + non-rebated duty] × 15%` for goods originating outside the customs union. The workbook's 20% reserve is deliberately conservative but is not a legal tariff determination and must not be used to promise duty-paid delivery.

## R770 free-shipping decision

**Delay free shipping until supplier economics are proven.**

The workbook does not manufacture basket freight by adding unquoted product-level costs. CJ consolidation is not assumed. Therefore:

- average candidate shipping cost: unavailable;
- average products per qualifying order: a scenario input only;
- best, typical, and worst qualifying baskets: blocked pending route quotes;
- merchant-funded shipping subsidy: unavailable;
- contribution after subsidy: unavailable.

R770 cannot be retained, increased, decreased, or safely excluded by category from the current evidence. Sprint 9 should not configure the threshold from this package.

## Bundle decision

Desk setup, cable-management, home-organisation, travel-organisation, and tech-accessory bundles are included as workbook scenarios only. CJ parcel consolidation has not been confirmed, so combined shipping is blank and every bundle is blocked. Customer-facing bundles must not imply one parcel or one delivery date unless CJ confirms consolidation for the exact variants and route.

## Sources

- PayFast fees: https://payfast.io/fees/
- PayPal ZA merchant fees, updated 2026-05-28: https://www.paypal.com/za/business/paypal-business-fees
- Shopify third-party fee mechanics: https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/third-party-charges/third-party-transaction-fees
- Shopify third-party provider overview: https://help.shopify.com/en/manual/payments/third-party-providers
- SARS importer duties and VAT formula: https://www.sars.gov.za/customs-and-excise/duties-and-taxes/duties-and-taxes-for-importers/
- SARS tariff classification: https://www.sars.gov.za/customs-and-excise/tariff/
- Bank of England exchange-rate database: https://www.bankofengland.co.uk/boeapps/database/Rates.asp?into=USD&rateview=A

All changing facts were checked on 2026-07-14.
