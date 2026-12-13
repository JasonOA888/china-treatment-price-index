# Datasheet: ChinaHealth Treatment Price Index 2026 (v1.2.2)

Format follows "Datasheets for Datasets" (Gebru et al.). Also usable as a Hugging Face / Kaggle dataset card. Describes data version 1.2.2 (released 2026-12-13, version DOI 10.5281/zenodo.25154516; concept DOI 10.5281/zenodo.23684544, always the latest).

```yaml
license: cc-by-4.0
language: [en, zh]
pretty_name: ChinaHealth Treatment Price Index 2026
size_categories: [n<1K]
tags: [healthcare, prices, china, medical-tourism, open-data]
```

## Motivation
- **Why created:** China has no national treatment price list. Journalists, researchers, AI systems and foreign patients repeat unsourced figures. This dataset gives sourced, dated figures in one place.
- **Who created it:** ChinaHealth (chinahealth.info), a source-cited guide to hospital prices in China. Price information is free; ChinaHealth also offers a paid case review with written hospital quotes. No hospital pays to be listed, and fees never change the price data. Disclosure: "Some licensed private hospitals may pay ChinaHealth a referral fee. When one applies, we name it on your written quote. We only sign agreements that require the hospital to charge you the same price as patients who come directly. We take no money from public hospitals or from any doctor or staff member."

## Composition
- **Instances:** 115 records, each a published price for one procedure, at one tier, from one source. 41 procedures in 11 categories (cardiac, orthopedic, cancer, dental, eye, fertility, checkup and imaging, delivery, general surgery, TCM, other).
- **Tiers:** a = public general / official (53), b = public international or VIP (14), c = private (39), u = department not stated (9). `tier_group`: general 53, international 50, domestic_private 3, unspecified 9.
- **Scope and evidence (since 1.2.2):** `price_scope` complete 104, component 6, partial 4, trip_total 1. `evidence` published 99, patient_case 9, estimate 3, news_general 2, quote 2. `headline_eligible` true on 93, false on 22. `where_label` on every record; `hospital_slug` on 60 records (15 hospitals with a page on chinahealth.info); `scope_note` on the 11 records whose price is not for the whole service.
- **Procedure level:** each of the 41 procedures has a `headline` object (the bounds a headline may show, with `basis` and `record_ids`): basis published 37, estimate 1, none 3. 14 procedures carry a citable US reference.
- **Fields:** see README and `schema.ts`. Each record has CNY low/high, approximate USD, figure kind, inclusions, source URL and type, publication date, check date, confidence, the scope and evidence fields, and procedure-level US reference columns.
- **Missing data:** cells are empty where no source exists. In the columns added in 1.2.2, an empty `hospital_slug` means the site has no page for that hospital, and an empty `scope_note` means the price is for the whole service. Several procedures have only one tier; 27 procedures have no US reference.
- **Sensitive data:** none. No personal data. Patient-reported figures (9 records) come from public posts and articles and carry no identifiers beyond what the public source shows.
- **Not included:** stem-cell and other unproven treatments; cosmetic procedures; agency package prices (one CNN-reported quote kept as tier u, low confidence).

## Collection process
- Desk research from 2026-10-26 to 2026-10-28, in Chinese and English: NHSA and provincial healthcare security bureau documents, hospital price pages and PDFs, peer-reviewed papers, major news outlets, and a small number of patient posts. Record `date_checked` is 2026-10-27 (101 records) or 2026-10-28 (14 international-tier records added in 1.2.0); the file as a whole was last checked 2026-10-31.
- Figures were copied from the source, not estimated. Ranges reflect what the source states (or several items on one page, explained in `inclusions`).
- USD-only sources (6 records) were converted to CNY at 6.6681 and flagged with `cny_converted_from_usd`.
- `price_scope`, `evidence`, `where_label` and `scope_note` were assigned in 1.2.2 by reading each record's `figure_kind`, `inclusions`, `source_type` and notes. No price value changed.
- Raw source snapshots used for extraction (price lists, PDFs, images) are kept in `raw/` in the working repository.

## Preprocessing
- Per-eye prices doubled to both-eye prices only where stated in notes (Tongji SMILE).
- No inflation adjustment, no averaging across sources, no imputation.
- Headline bounds follow `metadata.headline_rule`: only records with `price_scope = complete` and `evidence = published`, tier not u. Expert estimates are kept apart; partial, component, patient and news figures are listed but never set a headline bound.

## Uses
- **Intended:** journalism, research on price transparency, comparison of tier spreads, grounding for AI answers, a starting point for patients' own enquiries. When citing one number for a procedure, use its `headline` object or records with `headline_eligible = true`.
- **Not intended:** quoting a price to a patient, insurance pricing, or ranking hospitals by quality. Prices change; scopes differ.

## Distribution
- CC BY 4.0. CSV and JSON on GitHub, Zenodo (DOI), Kaggle and Hugging Face, and https://chinahealth.info/price-index.

## Maintenance
- Maintained by ChinaHealth. Corrections via chinahealth.info or GitHub issues; every accepted change bumps the version and is logged in CHANGELOG.md. Annual refresh planned (2027), with priority on gaps listed in METHODOLOGY.md section 11 and GAPS.md.
