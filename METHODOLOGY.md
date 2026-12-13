# Methodology: ChinaHealth Treatment Price Index 2026 (v1.2.2)

Data version 1.2.2 (released 2026-12-13). Records checked 2026-10-27 and 2026-10-28; file last checked 2026-10-31. Publisher: ChinaHealth (https://chinahealth.info). License: CC BY 4.0.

## 1. Purpose

China has no single national price list for treatments. Prices are set by provincial and city healthcare security bureaus, by hospitals for VIP (特需) services, and freely by private hospitals. This index collects published prices for 41 procedures that foreigners commonly seek, in 115 records, in one machine-readable file. Each figure has a named source, a publication date, the date we checked it, and a confidence rating.

ChinaHealth price information is free. No hospital pays to be listed, and fees never change the price data. Disclosure: "Some licensed private hospitals may pay ChinaHealth a referral fee. When one applies, we name it on your written quote. We only sign agreements that require the hospital to charge you the same price as patients who come directly. We take no money from public hospitals or from any doctor or staff member." Nothing in this dataset is a quote, an offer or medical advice.

## 2. What a record is

One record (row) is one published price from one source for one procedure at one tier. A record holds a CNY low and high value. When a source gives one figure, low and high are equal. When a source gives only an upper bound (for example, a cap), the low cell is empty.

We never fill a cell without a source. Empty cells mean "no source found", not zero.

## 3. Tiers

| Code | Meaning |
|---|---|
| a | Public hospital general department, or an official government / NHSA price, price ceiling, reference cost or average |
| b | Public hospital international or VIP (特需) department |
| c | Private hospital. `entity_type` separates international-style private hospitals (United Family, Jiahui) from domestic private chains (`private_domestic`, e.g. Xiamen Eye Center) |
| u | Department not stated in the source. Used only for news and patient reports where we cannot tell which tier applied |

Counts in 1.2.2: a 53, b 14, c 39, u 9. Since 1.2.0 the optional `tier_group` column groups tiers for comparison: general (tier a, 53), international (tier b plus international-style private hospitals, 50), domestic_private (3), unspecified (tier u, 9).

Tier a mixes two things on purpose, as the brief asked: real hospital prices (e.g. HKU-Shenzhen Hospital packages) and official reference values (caps, averages). The `figure_kind` column tells them apart.

## 4. Figure kinds

`package_price` (all-inclusive bundle), `list_price`, `list_price_component` (device or drug only), `cap` (government ceiling), `average`, `median`, `national_level` (official "about X" level), `reference_cost` (official payment reference), `single_case` (one patient's bill), `quote`, `reported_range`, `expert_estimate`.

Components and caps are not totals. Do not add components together to make a total; we did not.

## 5. Price scope, evidence and headlines (since 1.2.2)

Every record carries six fields that say what a price covers and how strong it is. They change no price.

| Field | Values (counts in 1.2.2) |
|---|---|
| `price_scope` | `complete` whole service as named: package, total bill, average total cost, reference cost per admission, or the full fee for a scan or exam (104); `partial` only part of the service, such as a service fee without the implant (4); `component` a product price only: drug, device, implant, crown (6); `trip_total` one patient's whole journey including travel (1) |
| `evidence` | `published` by a hospital, government body or peer-reviewed study (99); `estimate` a named clinician or centre's estimate (3); `patient_case` one patient's reported bill (9); `news_general` a general figure stated by a news outlet (2); `quote` a quote reported by a patient or agency (2) |
| `headline_eligible` | true (93) or false (22). True for a complete, published price, and for the three expert estimates, which a headline keeps apart |
| `where_label` | where the price applies, in words: at a private hospital (39), at a public hospital (28), in official or study data (25), at an international or VIP department (14), hospital not named (9) |
| `hospital_slug` | the hospital's page on chinahealth.info where one exists (60 records, 15 hospitals); empty otherwise |
| `scope_note` | on the 11 records whose price is not for the whole service: what the price covers |

**Headline rule** (`metadata.headline_rule`): headline ranges ("from", lead sentences, summaries) use only records with `price_scope = complete` and `evidence = published`, tier not u. Estimates are shown as estimates. Partial, component, patient and news figures are listed but never set a headline bound.

Each procedure has a `headline` object with `basis`, `cny_low`, `cny_high` and `record_ids`. `basis` is `published` for 37 procedures, `estimate` for 1 (CAR-T, whose only eligible record is an expert estimate, kept under `estimate`; CABG and IVF also carry an `estimate` beside their published bounds), and `none` for 3 (TAVR, implant crown as a product price, pediatric living-donor liver transplant), where no record qualifies. One procedure (single dental implant) also carries `public_parts_sum`: the sum of published public parts, labelled as such and never presented as a quoted total.

## 6. Sources and source types

| source_type | Meaning |
|---|---|
| official | Government or NHSA publication, or an official document hosted by a hospital |
| hospital_page | Price list or package page published by the hospital itself |
| peer_reviewed | Journal article or academic handbook |
| news | Media report |
| patient_reported | A figure from one patient (forum post, blog, or patient story in the media) |

`patient_reported = true` flags any figure that comes from one patient's bill, including two patient stories published on government sites (NHSA Hebei knee case; Shanghai government patient story). Patient-reported figures stay in the dataset for transparency but are excluded from the chart, from key findings and from headline ranges (`evidence = patient_case`).

Main source families: NHSA (nhsa.gov.cn); Liaoning, Chongqing, Shanghai and Fujian healthcare security bureaus; the HKU-Shenzhen Hospital list of 67 all-inclusive packages (2025-06-04); hospital price pages from Peking Union Medical College Hospital, Peking University Shenzhen Hospital, Shenzhen Eye Hospital, Tongji Hospital Wuhan, West China Second University Hospital, Xiamen Eye Center, United Family Healthcare (Beijing, Shanghai, Shenzhen) and Jiahui; peer-reviewed studies (Frontiers in Public Health 2026; PMC CAR-T pricing study; PubMed CABG cost study).

## 7. Exclusions

- Stem-cell therapies and other unproven treatments are excluded. Earlier ChinaHealth price entries for stem-cell products (Boao) were deliberately not carried over.
- Prices from medical-travel agencies that sell services are excluded, except one CNN-reported agency quote, kept as tier u with low confidence.
- Cosmetic procedures are out of scope.

## 8. Currency conversion

- All primary values are CNY.
- One rate for the whole file: **1 USD = 6.6681 CNY**, ECB reference rate for **2026-10-26**, retrieved via the Frankfurter API.
- `usd_low_approx` / `usd_high_approx` are rounded to the nearest 10 below USD 1,000 and to the nearest 100 at or above USD 1,000. They are approximations for reading convenience, not quotes.
- When a source reported USD only (6 records), we converted to CNY at the same rate, rounded to the nearest CNY 100, and set `cny_converted_from_usd = true` with the original in `original_amount`.
- We do not adjust for inflation. A 2019 price stays a 2019 price; check `date_published`.

## 9. US reference prices

US references sit in separate columns at procedure level (`us_ref_*`). They come only from citable sources: CMS Medicare Procedure Price Lookup (2026 national averages), Peterson-KFF Health System Tracker (2025), Blue Cross Blue Shield Health of America (2019), a 2024 Journal of the American Heart Association study using Turquoise Health price-transparency data, ASRM figures cited in a peer-reviewed review, and the EBMT/EHA CAR-T handbook. 14 of 41 procedures have one.

Medicare amounts are a payment floor: commercial and cash prices are usually higher. KFF birth figures include prenatal and postpartum care, so they are broader than a Chinese delivery package. Always read `us_ref_basis`.

## 10. Confidence

- **high**: official document or hospital price list, current (2024 or later) or structural (caps, package lists), scope clear.
- **medium**: official or hospital source that is older, undated, a reference cost, or a device-only price; or credible news with clear scope.
- **low**: single patient, forum, expert estimate, agency quote, or data older than 2019.

## 11. Limitations

- Coverage is uneven. Many cardiac and cancer procedures have only tier a data, and some procedures have only one source.
- Hospital pages are often undated. Where a page gives no date we leave `date_published` empty and say so in notes.
- Shanghai United Family surgery bundles are still linked from the live page but the images were uploaded in 2019-06 (from the file path). Treat them as possibly stale.
- Official caps and averages describe prices for insured local patients in public hospitals. Foreign self-pay patients may be billed the same list prices, but may also be steered to VIP departments.
- Package scopes differ (stay length, implants, drugs, complications cover). Compare `inclusions` before comparing numbers.
- `hospital_slug` links only the 15 hospitals that have a page on chinahealth.info; an empty slug says nothing about the hospital itself.
- Our searches were in Chinese and English, from 2026-10-26 to 2026-10-28. We will have missed sources.

## 12. Corrections policy

Email corrections with a source link to the ChinaHealth contact on chinahealth.info, or open a GitHub issue. We check every report, correct or remove the record, bump the version, and log the change in CHANGELOG.md with the record ID. We do not accept payment or listings in exchange for edits.

## 13. License and citation

Data and documentation: Creative Commons Attribution 4.0 International (CC BY 4.0). You may share and adapt, including commercially, with attribution.

**How to cite:** ChinaHealth (2026). *ChinaHealth Treatment Price Index 2026* (Version 1.2.2) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.25154516 (concept DOI, always the latest: https://doi.org/10.5281/zenodo.23684544). Data checked 2026-10-31.
