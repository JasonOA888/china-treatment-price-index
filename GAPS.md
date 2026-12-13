# Known gaps, v1.2.2 (for the next data release)

Checked against data version 1.2.2: 115 records, 41 procedures. Tiers: a public general or official, b public international or VIP, c private, u department not stated.

## Missing tiers
- Only tier a (no international, VIP or private price): CABG, TAVR, SVT ablation, endoscopic lumbar discectomy (PELD), proton therapy, VATS lobectomy, gastrectomy, rectal cancer surgery, breast cancer surgery, thyroid cancer surgery, breast cancer chemotherapy cycle, implant crown, PET/CT, colon polypectomy, pediatric liver transplant.
- Only tier c (no public price): ACL reconstruction, LASIK, ICL.
- Tier b (public international or VIP) exists for only 8 procedures: cataract, health checkup, MRI, CT, gastroscopy, colonoscopy, vaginal delivery, C-section. No tier b for any surgery outside eye and delivery.
- Private prices added in 1.2.0 now cover knee and hip replacement, PCI, IVF, dental implant and CAR-T, each from one or two hospitals only.

## Headline gaps
- No headline-eligible record (`headline.basis = none`): TAVR (valve list price only), implant crown (product price only), pediatric living-donor liver transplant (single case).
- CAR-T: the only headline-eligible figure is an expert estimate (`basis = estimate`); list prices are drug only.
- Single dental implant: the public figure is a sum of published parts (`public_parts_sum`), not a quoted total.

## Weak coverage
- All-on-4 / full-arch implants: no citable price (governance documents exclude full-arch from the CNY 4,500 cap).
- Dental crown (non-implant) and root canal: not collected.
- Acupuncture: per-session ceilings and one private price only; no full TCM course price.
- CABG: an old single-centre study (2014 to 2016, reported in USD) and a surgeon's range; no current official total.
- TAVR: valve list price only, no all-in hospital total after 2026 price cuts.
- Chemotherapy: only Liaoning day-ward reference costs for breast cancer regimens.

## US references missing (27 procedures)
PCI, TAVR, SVT ablation, PELD, ACL, knee arthroscopy, proton therapy, VATS lobectomy, gastrectomy, rectal and breast cancer surgery, thyroidectomy, thyroid cancer surgery, chemotherapy cycle, dental implant, implant crown, LASIK, SMILE, ICL, health checkup, CT (Medicare CPT 74177 was requested but not captured), appendectomy, hemorrhoidectomy, hysterectomy, colon polypectomy, acupuncture, pediatric liver transplant.

## Freshness issues
- Shanghai United Family surgery bundles: images uploaded 2019-06 (inferred from file path), still linked live.
- Liaoning day-surgery reference costs: 2022. Fujian VIP birth package: 2019. West China LDRP package: 2018.
- Undated pages: Tongji SMILE (price set 2018-07-17), Xiamen Eye Center, PUMCH, SRRSH, United Family Shenzhen and DCU, Tianjin United Family dental.
- Jiahui maternity package page (jiahui.com/en/package/31) returned HTTP 404 on 2026-10-27, so Jiahui delivery prices are not included.
- Every record was checked on 2026-10-27 or 2026-10-28; the next release should recheck live prices before adding new ones.

## Candidate sources found but not used (could not verify URL or fetch)
- Guangzhou imaging price cut 2024-12-28 (MRI 628.52, PET/CT 5,599.56); Shaanxi 2025-09-03 PET/CT 2,450 (the Shaanxi MRI ceiling is now in the index as cpi26-096).
- Shanghai government IVF totals (about 40k / 60k), PMC IVF cost per cycle (23,901), Yiwu Central Hospital VIP refractive prices, Beijing Aier SMILE 27,000, Red House Hospital LDR packages (patient-reported), Hubei 2017 bundled prices, Chongqing CABG fee item 6,785.6 (only via third-party site).
