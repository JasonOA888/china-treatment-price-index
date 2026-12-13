## Unreleased (documentation, to ship with 1.3.0)

Documentation only; no data file changes. Staged on branch `docs/v1.3.0-docs`, to be released together with the next real data update across GitHub, Zenodo, Hugging Face and Kaggle.

- `DATASHEET.md`, `METHODOLOGY.md`, `方法说明.md`: counts brought up to 1.2.2 (115 records, 41 procedures; tiers a 53, b 14, c 39, u 9; 6 USD-converted records, was 5), new section on `price_scope`, `evidence`, `headline_eligible`, `where_label`, `hospital_slug`, `scope_note` and the per-procedure `headline` object, citation updated to version 1.2.2 and DOI 10.5281/zenodo.25154516. The English and Chinese methodology now have the same sections.
- `key_findings.md`: checked against 1.2.2 (all five findings unchanged), record ids now refer to the 1.2.2 CSV, CAR-T caveat explains the component scope and estimate headline.
- `schema.ts`: adds `PriceScope`, `Evidence`, `WhereLabel`, the six 1.2.2 record fields, the `Headline` object and the new metadata keys (all optional, so 1.2.1 files still parse; both 1.2.1 and 1.2.2 JSON validated).
- `README.md`: release tag line now says latest `v1.2.2`; key findings row updated.
- `README.md`, `DATASHEET.md`, `METHODOLOGY.md`, `方法说明.md`: the old referral-fee disclosure and hospital-payment wording removed; replaced with the wording on chinahealth.info/about (price information and email questions are free; optional paid services for patients are listed at https://chinahealth.info/services).
- `GAPS.md`: rewritten for 1.2.2 (115 records, 41 procedures): tier gaps recounted, gaps closed by 1.2.0 removed, headline gaps added.

## 1.2.2 (released 2026-12-13) - data checked 2026-10-31

Scope and evidence fields only. 115 records, the same ids in the same order: no price changed, no other value of 1.2.1 changed, no records added or removed.

### Added (schema, backward compatible)
- `price_scope`, `evidence` and `where_label` on every record. `price_scope`: complete 104, component 6, partial 4, trip_total 1. `evidence`: published 99, patient_case 9, estimate 3, news_general 2, quote 2. `where_label` says where the price applies, in words: at a private hospital 39, at a public hospital 28, in official or study data 25, at an international or VIP department 14, hospital not named 9.
- `headline_eligible` on every record: true on 93 (a complete price that is published, or one of the three expert estimates, which a headline keeps apart), false on 22 (a price that is not for the whole service, or a patient case, a quote or a news figure).
- `hospital_slug`: the page of that hospital on chinahealth.info where the site has one (60 records, 15 hospitals); null otherwise.
- `scope_note`, on the 11 records whose price is not for the whole service: what the price covers.
- The vocabularies are in the JSON, under `metadata.price_scope` and `metadata.evidence`; the rule a headline follows is `metadata.headline_rule`.
- A `headline` object on each of the 41 procedures: the bounds a headline may show (`cny_low`, `cny_high`) with their `basis` and `record_ids`. `basis` is `none` on the 3 procedures no record of which a headline may use, and `estimate` on the 1 whose only such record is an expert estimate; an estimate is kept apart under `estimate` (3 procedures); 1 procedure carries `public_parts_sum`, a sum of published parts that is not a quoted total.
- `metadata.name` is ChinaHealth Treatment Price Index 2026; `metadata.date_checked` is 2026-10-31.

### Unchanged
- Every value every record had in 1.2.1: prices, USD approximations at 1 USD = 6.6681 CNY, sources, publication and check dates, confidence, notes.
- 41 procedures; counts by tier a 53, b 14, c 39, u 9.

## 1.2.1 (released 2026-10-29) - data checked 2026-10-29

Errata only. 115 records, no prices changed, no records added or removed.

- cpi26-034 (ICL, Xiamen Eye Center): the CNY 18,000 list price is for one eye with a toric lens; inclusions and notes now say so.
- cpi26-092 (pediatric living-donor liver transplant, Renji): `figure_kind` reported_range to single_case; the source says "nearly 200,000 yuan" for one case.
- cpi26-058 (PET/CT): note clarifies the figure is a cap (below CNY 5,000), display as "up to".
- cpi26-017 and cpi26-018 (CAR-T): the Free Malaysia Today article is bylined Bloomberg (AFP supplied the photo); `source_title`, `entity` and notes corrected.
- CITATION.cff and README now cite the concept DOI 10.5281/zenodo.23684544.

## 1.2.0 (released 2026-10-28) - data checked 2026-10-28

Previous live version: 1.1.0 (101 records). Note: Zenodo still shows 1.0.0; 1.1.0 was never deposited, so the next Zenodo version can go straight to 1.2.0 and should list the 1.1.0 changes too.

### Added: international tier (14 records, cpi26-102 to cpi26-115)
Prices from international private hospitals (tier c, entity_type private) and public hospital special-needs / international services (tier b), all taken from the hospitals' own price pages, flyers or price lists, plus two clearly labelled news figures for CAR-T. No facilitator or agency prices.
- Knee replacement: Shenzhen New Frontier United Family, one knee, 5 nights, CNY 42,000 to 110,000 (cpi26-102)
- Hip replacement: same hospital, 6 nights, CNY 76,000 to 118,750 (cpi26-103)
- Cataract: same hospital, monofocal IOL, per eye, CNY 8,000 to 10,000 (cpi26-104)
- Colonoscopy: same hospital, painless, CNY 5,500 to 8,000 (cpi26-105); SinoUnited Health CNY 8,800 (cpi26-107); First Affiliated Hospital of Sun Yat-sen University special-needs colonoscopy CNY 2,800 (cpi26-108, tier b)
- PCI with stent: Shenzhen New Frontier United Family, angiogram + PCI, 2 nights, CNY 58,000; +16,000 per extra stent (cpi26-106)
- Health checkup: Sun Yat-sen First Affiliated special-needs exam fee CNY 6,000 to 18,000 (cpi26-109, component, tier b); SinoUnited packages CNY 9,000 to 15,300 (cpi26-110)
- IVF: Tianjin United Family IVF-ICSI package CNY 39,800, drugs not listed (cpi26-111; flyer dated 2020-07 by file name)
- Dental implant: Tianjin United Family packages from CNY 20,880 (cpi26-112)
- Childbirth: Tianjin United Family prenatal care (weeks 12 to 40) + vaginal delivery, 3 nights, epidural, CNY 78,600 (cpi26-113)
- CAR-T: Jiahui International Hospital, one foreign patient's solid-tumour CAR-T infusion, CNY 990,000 (cpi26-114, news, patient-reported); SinoUnited "one fifth of 8 to 10 million yuan" (CNY 1.6 to 2.0 million derived, cpi26-115, low confidence)

### Schema (backward compatible)
- New optional field `tier_group` on every record: general (tier a), international (tier b, and tier c with entity_type private), domestic_private, unspecified. Metadata gains `tier_groups`.
- `date_checked` is now any ISO date (new rows 2026-10-28; older rows keep 2026-10-27). Consumers that use the v1.0 schema.ts literal must update to schema_v1.2.ts.
- Exact source wording for each new record is kept at the end of `notes` ("Source quote: ...").

### Fixed (errata)
- Duplicate id cpi26-092: the PUMCH knee average is now cpi26-101.
- metadata.counts corrected (was 92 rows; file had 101).
- cpi26-045 / 053 null city (Anhui); cpi26-048 reclassified as a single patient case; cpi26-042 removed a figure not in the source and a stray field; cpi26-029 no longer sums implant system and crown; cpi26-038, 076, 089, 007, 017, 018, 028 corrected; stale (pre-2020) and unverifiable (Reddit) records flagged in notes; three procedure_zh names normalised. Full list: errata.md.

### Unchanged
- FX: 1 USD = 6.6681 CNY (ECB, 2026-10-26) for all USD approximations, as in 1.0/1.1.
- No international-tier price found for CABG, LASIK, proton therapy, breast-cancer chemotherapy or MRI beyond the private-hospital MRI rows already in the index (cpi26-049 to 052).
