# Sprint 8 Supplier Validation — Sprint 8.1 Revision

## Evidence boundary

Exact variants were inspected in a signed-in CJ account on 2026-07-14. CJ's postcode calculator was run from China to Johannesburg 2001, Durban 4001, Cape Town 8001 and Upington 8801 using each variant's displayed weight, package dimensions and product attributes. No sourcing request, listing, connection, order or payment was created.

The calculator returns method, shipping fee, remote fee and delivery estimate. It does not display chargeable weight or an explicit tracking level. CJ's product page warns that some methods may lose tracking and dispute coverage in some destinations. This limitation is recorded rather than inferred away.

## Exact-variant results

| Candidate | Exact SKU / variant | Product cost | Current inventory | Selected method | Metro freight | Delivery estimate | Supplier confidence | Decision |
| --- | --- | ---: | ---: | --- | ---: | --- | ---: | --- |
| C21 Magnetic Cable Clip 6-Pack | `CJYD197888501AZ` / 6 Pack White | USD 1.55 | 13,044 | CJPacket Sensitive | USD 8.10 | 13–30 days | 3/5 | Reject: economics |
| C27 8-Piece Packing Cube Set | `CJNS110086901AZ` / Black 8-piece | USD 4.77 | 40,000 | CJPacket Ordinary | USD 18.82 | 7–13 days for 50%; longer tail | 3/5 | Reject: economics |
| C23 Aluminium Tablet and Phone Stand | `CJSJ212894001AZ` / White | USD 2.62 | 13,202 | CJPacket Ordinary | USD 10.77 | 7–13 days for 50%; longer tail | 3/5 | Reject: economics |
| C25 Multifunctional Desk Pen Holder | `CJJT192276001AZ` / Blue | USD 1.94 | 22,677 | CJPacket Ordinary | USD 14.51 | 7–13 days for 50%; longer tail | 3/5 | Reject: economics |
| C24 Rotating Phone and Tablet Stand | `CJSJ192138601AZ` / Black | USD 1.74 | 11,706 | CJPacket Ordinary | USD 11.06 | 7–13 days for 50%; longer tail | 3/5 | Reject: economics |
| C26 Double-Layer Tech Organizer Case | `CJGJ1734054-Gray` / Gray | USD 11.94 | 2,113 | CJPacket Ordinary | USD 12.78 | 7–13 days for 50%; longer tail | 3/5 | Reject: economics |
| C22 Foldable 2-in-1 Laptop and Tablet Stand | `CJSJ246769801AZ` / Black | USD 4.07 | 14,485 | CJPacket Ordinary | USD 15.94 | 7–13 days for 50%; longer tail | 3/5 | Reject: economics |
| C31 Foldable Iron Laptop Stand | `CJXFLPJY00201-Black` / Black | USD 3.10 | 64,224 | CJPacket Ordinary | USD 26.01 | 7–13 days for 50%; longer tail | 3/5 | Reject: economics |

Current inventory includes CJ and factory inventory as displayed; it is not a stock reservation or service-level guarantee.

## Route findings

- Normal-method quotes were identical across the three metro postcodes and Upington for this batch.
- DHL added a USD 31.46 remote fee at Upington. The calculator's displayed DHL shipping fee includes that component.
- DHL ranged from USD 85.41 to USD 137.28 and is not commercially workable for these products.
- CJPacket Eub was often the cheapest ordinary-product option, but its 12–50 day range and route-dependent tracking/dispute warning do not meet the preferred launch risk profile.
- The model therefore uses CJPacket Ordinary for ordinary products and CJPacket Sensitive for the magnetic C21 variant. These are conservative normal methods, not the cheapest method and not the extreme DHL method.

## Evidence register

`data/sprint-08-1-cj-freight-quotes.csv` contains 212 method-level rows. Every row links to its postcode-calculator screenshot and the exact-variant product screenshot in `docs/sprint-08-1-evidence/`.

## Approval consequence

Supplier listing, variant, inventory and route evidence now pass. The eight products are rejected because verified freight makes the price and contribution outcome unacceptable. The unresolved tracking field is an additional risk, but it is not being used to disguise the confirmed economics failure.

## Sourcing decision after Sprint 8.1

The South African launch model now prioritises local direct dispatch, followed
by manual reseller ordering and, only after demand is demonstrated, tiny
consolidated stock batches. CJ China-to-South-Africa single-item fulfilment is
removed from the launch model. CJ may be reconsidered later for international
markets as a separate expansion decision with separate route economics.

Sprint 8.2 therefore validates local suppliers and domestic delivery. A CJ
listing is not launch-eligible without local stock or consolidated inbound
freight; attractive product pricing alone is insufficient. See
`docs/sprint-08-2-local-supplier-validation.md` for the operating hierarchy,
approval gate and current evidence position.
