# Sprint 8.1 Evidence Register

This directory contains:

- eight `*-exact-variant.png` screenshots tying the selected CJ variant to product cost, displayed weight and current inventory;
- 32 `*-POSTCODE-all-methods.png` screenshots showing calculator inputs and all returned method rows;
- the original `2026-07-14-cj-sign-in-block-c21.png`, retained as an audit record of the authentication pause.

Route screenshots are shared by all method rows returned in that calculation. The matching relative path is recorded in `data/sprint-08-1-cj-freight-quotes.csv`.

## Naming

- Product evidence: `YYYY-MM-DD-candidate-exact-variant.png`
- Route evidence: `YYYY-MM-DD-candidate-postcode-all-methods.png`

## Acceptance rules

Evidence is accepted only when the calculator input visibly identifies China as origin, South Africa as destination, the tested postcode, weight, dimensions and attribute, together with the returned method table. Product-page evidence supplies the exact SKU/variant context that the generic calculator does not display.

The calculator does not display chargeable weight or explicit tracking level. Those fields remain blank or qualified in the quote CSV; they are not inferred.
