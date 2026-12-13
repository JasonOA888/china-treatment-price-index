// Zod schema for the ChinaHealth Treatment Price Index 2026 (data version 1.2.2)
// 1.2.0: date_checked accepts any ISO date (new rows are 2026-10-28); optional tier_group added.
// 1.2.2: records gain price_scope, evidence, headline_eligible, where_label, hospital_slug, scope_note;
//        procedures gain a headline object; metadata gains price_scope, evidence, headline_rule.
//        Every 1.2.2 file carries them; they are optional here so 1.2.1 and older files still parse.
// Usage: import { PriceIndexFile } from "./schema"; PriceIndexFile.parse(json)
import { z } from "zod";

export const Tier = z.enum(["a", "b", "c", "u"]);
export const TierLabel = z.enum([
  "public_standard_or_official",
  "public_international_vip",
  "private",
  "unspecified_department",
]);
export const TierGroup = z.enum(["general", "international", "domestic_private", "unspecified"]);
export const SourceType = z.enum([
  "official",
  "hospital_page",
  "news",
  "patient_reported",
  "peer_reviewed",
]);
export const Confidence = z.enum(["high", "medium", "low"]);
export const FigureKind = z.enum([
  "package_price", "list_price", "list_price_component", "cap", "average", "median",
  "national_level", "reference_cost", "single_case", "quote", "reported_range", "expert_estimate",
]);
// 1.2.2 scope and evidence vocabularies (described in metadata.price_scope / metadata.evidence)
export const PriceScope = z.enum(["complete", "partial", "component", "trip_total"]);
export const Evidence = z.enum(["published", "estimate", "patient_case", "news_general", "quote"]);
export const WhereLabel = z.enum([
  "at a private hospital",
  "at a public hospital",
  "in official or study data",
  "at an international or VIP department",
  "hospital not named",
]);
export const Category = z.enum([
  "cardiac", "orthopedic", "cancer", "dental", "eye", "fertility",
  "checkup_imaging", "delivery", "general_surgery", "tcm", "other",
]);

const isoDateish = z.string().regex(/^$|^\d{4}(-\d{2}){0,2}$/, "YYYY, YYYY-MM, YYYY-MM-DD or empty");
const money = z.number().nonnegative().nullable();

export const PriceRecord = z
  .object({
    id: z.string().regex(/^cpi26-\d{3}$/),
    procedure_slug: z.string(),
    procedure_en: z.string(),
    procedure_zh: z.string(),
    category: Category,
    tier: Tier,
    tier_label: TierLabel,
    entity: z.string(),
    entity_type: z.enum(["public", "private", "private_domestic", "unspecified"]),
    city: z.string(),
    province: z.string(),
    cny_low: money,
    cny_high: money,
    usd_low_approx: money,
    usd_high_approx: money,
    cny_converted_from_usd: z.boolean(),
    original_amount: z.string(),
    figure_kind: FigureKind,
    inclusions: z.string(),
    source_url: z.string().url(),
    source_title: z.string(),
    source_type: SourceType,
    patient_reported: z.boolean(),
    date_published: isoDateish,
    date_checked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tier_group: TierGroup.optional(),
    confidence: Confidence,
    notes: z.string(),
    us_ref_usd_low: money,
    us_ref_usd_high: money,
    us_ref_basis: z.string(),
    us_ref_source: z.string(),
    us_ref_source_url: z.union([z.string().url(), z.literal("")]),
    // since 1.2.2
    price_scope: PriceScope.optional(),
    evidence: Evidence.optional(),
    headline_eligible: z.boolean().optional(),
    where_label: WhereLabel.optional(),
    hospital_slug: z.string().regex(/^[a-z0-9-]+$/).nullable().optional(), // page on chinahealth.info, null when none
    scope_note: z.string().optional(), // only on records whose price is not for the whole service (CSV: empty cell)
  })
  .refine((r) => r.cny_low === null || r.cny_high === null || r.cny_low <= r.cny_high, {
    message: "cny_low must be <= cny_high",
  })
  .refine((r) => r.cny_low !== null || r.cny_high !== null, {
    message: "a record needs at least one sourced CNY value",
  });

export const UsReference = z
  .object({
    low: z.number(),
    high: z.number(),
    basis: z.string(),
    source_name: z.string(),
    source_url: z.string().url(),
    source_type: z.enum(["cms", "kff", "bcbs", "peer_reviewed", "fair_health", "turquoise", "bluebook"]),
  })
  .nullable();

const RecordIds = z.array(z.string().regex(/^cpi26-\d{3}$/));

// since 1.2.2: the bounds a headline may show (see metadata.headline_rule)
export const Headline = z
  .object({
    basis: z.enum(["published", "estimate", "none"]),
    cny_low: z.number().nonnegative().optional(),
    cny_high: z.number().nonnegative().optional(),
    record_ids: RecordIds.optional(),
    // an expert estimate, always kept apart from published bounds
    estimate: z
      .object({ cny_low: z.number().nonnegative(), cny_high: z.number().nonnegative(), record_ids: RecordIds })
      .optional(),
    // sum of published public parts; not a quoted total
    public_parts_sum: z
      .object({
        cny_low: z.number().nonnegative(),
        cny_high: z.number().nonnegative(),
        record_ids: RecordIds,
        label: z.string(),
      })
      .optional(),
  })
  .refine((h) => h.basis !== "published" || (h.cny_low !== undefined && h.cny_high !== undefined && !!h.record_ids), {
    message: "a published headline needs cny_low, cny_high and record_ids",
  })
  .refine((h) => h.basis !== "estimate" || h.estimate !== undefined, {
    message: "an estimate headline needs an estimate object",
  });

export const Procedure = z.object({
  slug: z.string(),
  name_en: z.string(),
  name_zh: z.string(),
  category: Category,
  us_reference: UsReference,
  headline: Headline.optional(), // since 1.2.2
});

export const PriceIndexFile = z.object({
  metadata: z.object({
    name: z.string(),
    version: z.string(),
    short_name: z.string(),
    publisher: z.string(),
    license: z.literal("CC-BY-4.0"),
    date_checked: z.string(),
    currency: z.literal("CNY"),
    fx: z.object({ usd_cny: z.number(), date: z.string(), source: z.string(), rounding: z.string() }),
    tiers: z.record(Tier, z.string()),
    exclusions: z.string(),
    counts: z.object({ rows: z.number().int(), procedures: z.number().int() }),
    tier_groups: z.record(z.string(), z.string()).optional(),
    // since 1.2.2
    price_scope: z.record(PriceScope, z.string()).optional(),
    evidence: z.record(Evidence, z.string()).optional(),
    headline_rule: z.string().optional(),
    changes_1_2_2: z.string().optional(),
  }),
  procedures: z.array(Procedure),
  records: z.array(PriceRecord),
});

export type PriceRecordT = z.infer<typeof PriceRecord>;
export type HeadlineT = z.infer<typeof Headline>;
export type PriceIndexFileT = z.infer<typeof PriceIndexFile>;
