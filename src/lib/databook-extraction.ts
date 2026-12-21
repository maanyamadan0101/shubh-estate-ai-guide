export type DatabookTransaction = "sale" | "rent";
export type DatabookPropertyType =
  | "builder_floor"
  | "apartment"
  | "kothi"
  | "plot"
  | "commercial";

export type DatabookTextRow = {
  page: string | number;
  yPosition: string | number;
  line: string;
};

export type DatabookSheetInput = {
  name: string;
  rows: DatabookTextRow[];
};

export type FieldEvidence = {
  field: string;
  value: string | number;
  lineIndex: number;
  evidence: string;
};

export type DatabookDraft = {
  draftKey: string;
  sheet: string;
  page: string;
  transaction: DatabookTransaction;
  propertyType: DatabookPropertyType | null;
  bhk: string | null;
  configuration: string | null;
  sector: string | null;
  locality: string | null;
  project: string | null;
  areaSqft: number | null;
  areaText: string | null;
  price: number | null;
  furnishing: string | null;
  floor: string | null;
  floorNumber: number | null;
  availability: string | null;
  features: string[];
  confidence: number;
  confidenceBand: "low" | "medium" | "high";
  reviewStatus: "pending";
  reviewFlags: string[];
  privacyFlags: string[];
  fieldEvidence: FieldEvidence[];
  sanitizedText: string;
};

export type DatabookExtractionResult = {
  drafts: DatabookDraft[];
  ignoredSheets: string[];
  stats: {
    inputLines: number;
    rejectedNoiseLines: number;
    rejectedPrivateLines: number;
    pages: number;
    duplicateCandidates: number;
  };
};

type Category = {
  transaction: DatabookTransaction;
  propertyType: DatabookPropertyType | null;
};

type SourceLine = DatabookTextRow & {
  index: number;
  numericY: number | null;
  text: string;
};

const CATEGORY_BY_SHEET: Record<string, Category> = {
  "builder floor sale": { transaction: "sale", propertyType: "builder_floor" },
  "flat sale": { transaction: "sale", propertyType: "apartment" },
  "kothi sale": { transaction: "sale", propertyType: "kothi" },
  "plot sale": { transaction: "sale", propertyType: "plot" },
  "commercial sale": { transaction: "sale", propertyType: "commercial" },
  "residential rent": { transaction: "rent", propertyType: null },
  "flat rent": { transaction: "rent", propertyType: "apartment" },
  "kothi rent": { transaction: "rent", propertyType: "kothi" },
};

const PHONE_PATTERN = /(?:\+?91[\s.-]?)?[6-9]\d{4}[\s.-]?\d{5}|\b\d{5}[\s.-]\d{5}\b/;
const EMAIL_PATTERN = /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/;
const UNIT_PATTERN =
  /\b(?:flat|unit|apartment|house|kothi|plot|shop|office)\s*(?:no\.?|number|#)\s*[:.-]?\s*[A-Z0-9/-]+/i;
const ADDRESS_PATTERN = /\b(?:address|residing at|owner address|source address)\s*[:.-]/i;
const CONTACT_PATTERN =
  /\b(?:contact|call|whatsapp|owner|broker|seller|dealer|agent)\b|(?:\+?91[\s.-]?)?[6-9]\d{4}[\s.-]?\d{5}/i;
const NOISE_PATTERNS = [
  /^\s*page\s+\d+(?:\s+of\s+\d+)?\s*$/i,
  /^\s*gurgaon\s+property\s+(?:data|inventory|databook)/i,
  /^\s*december\s+2026\s*$/i,
  /^\s*confidential\s*$/i,
  /^\s*all\s+rights\s+reserved\s*$/i,
  /^\s*(?:page|y\s*position|extracted\s+line)\s*$/i,
  /^\s*https?:\/\//i,
];
const PRICE_PATTERN =
  /(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d+)?)\s*(crore|crores|cr\.?|lakh|lakhs|lac|lacs|l\.?|k\.?)?|([\d,]+(?:\.\d+)?)\s*(crore|crores|cr\.?|lakh|lakhs|lac|lacs)\b/i;
const AREA_PATTERN =
  /([\d,]+(?:\.\d+)?)\s*(sq\.?\s*(?:ft|feet)|sqft|square\s+feet|sq\.?\s*(?:yd|yds|yard|yards)|square\s+yards?|gaj)\b/i;
const BHK_PATTERN = /(\d+(?:\.\d+)?)\s*(?:bhk|b\.h\.k\.?|bedrooms?|br)\b/i;
const SECTOR_PATTERN = /\bsector\s*[-–]?\s*(\d{1,3}[A-Z]?)\b/i;
const FLOOR_PATTERN =
  /\b(ground|first|second|third|fourth|fifth|basement|\d{1,2}(?:st|nd|rd|th))\s+floor\b|\bfloor\s*(?:no\.?|number)?\s*[:.-]?\s*(\d{1,2})\b/i;
const FURNISHING_PATTERN =
  /\b(semi[\s-]?furnished|fully[\s-]?furnished|unfurnished|bare[\s-]?shell|warm[\s-]?shell)\b/i;

function normalizeSheetName(value: string) {
  return value
    .trim()
    .toLocaleLowerCase("en-IN")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");
}

function cleanLine(value: string) {
  return value.replace(/\u0000/g, " ").replace(/\s+/g, " ").trim();
}

function isNoise(value: string) {
  return !value || NOISE_PATTERNS.some((pattern) => pattern.test(value));
}

function privacyFlagsFor(value: string) {
  const flags: string[] = [];
  if (PHONE_PATTERN.test(value) || CONTACT_PATTERN.test(value) && PHONE_PATTERN.test(value)) {
    flags.push("contact_or_phone_removed");
  }
  if (EMAIL_PATTERN.test(value)) flags.push("email_removed");
  if (UNIT_PATTERN.test(value)) flags.push("possible_unit_number_removed");
  if (ADDRESS_PATTERN.test(value)) flags.push("possible_exact_address_removed");
  return [...new Set(flags)];
}

function numeric(value: string | number) {
  const parsed = typeof value === "number" ? value : Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function numericAmount(value: string) {
  return Number.parseFloat(value.replace(/,/g, ""));
}

function stableHash(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function duplicateKey(draft: DatabookDraft) {
  if (
    draft.price === null ||
    draft.areaSqft === null ||
    !(draft.sector || draft.locality || draft.project)
  ) {
    return null;
  }
  return [
    draft.transaction,
    draft.propertyType ?? "unknown",
    draft.bhk ?? "",
    draft.areaSqft,
    draft.price,
    draft.sector ?? "",
    draft.project ?? draft.locality ?? "",
  ]
    .join("|")
    .toLocaleLowerCase("en-IN");
}

function startsNewListing(text: string, current: SourceLine[]) {
  const currentText = current.map((line) => line.text).join(" ");
  if (BHK_PATTERN.test(text) && (AREA_PATTERN.test(text) || SECTOR_PATTERN.test(text))) {
    return hasListingIdentity(current);
  }
  // A price on the next line is usually part of the current listing. Only a
  // second explicit price is a conservative boundary signal on its own.
  return PRICE_PATTERN.test(text) && PRICE_PATTERN.test(currentText);
}

function hasListingIdentity(lines: SourceLine[]) {
  const text = lines.map((line) => line.text).join(" ");
  return (
    PRICE_PATTERN.test(text) ||
    (BHK_PATTERN.test(text) && AREA_PATTERN.test(text)) ||
    (AREA_PATTERN.test(text) && SECTOR_PATTERN.test(text))
  );
}

function segmentPage(lines: SourceLine[]) {
  const groups: SourceLine[][] = [];
  let current: SourceLine[] = [];

  for (const line of lines) {
    if (current.length && startsNewListing(line.text, current)) {
      groups.push(current);
      current = [];
    }
    current.push(line);
  }
  if (current.length) groups.push(current);
  return groups;
}

function labelledValue(text: string, labels: string[]) {
  const expression = new RegExp(
    `\\b(?:${labels.join("|")})\\s*[:\\-]\\s*([^|;]+?)(?=\\s+(?:project|society|locality|sector|floor|furnishing|possession|availability|features|amenities)\\s*[:\\-]|$)`,
    "i",
  );
  return expression.exec(text)?.[1]?.trim() ?? null;
}

function ordinalFloor(value: string) {
  const words: Record<string, number> = {
    ground: 0,
    first: 1,
    second: 2,
    third: 3,
    fourth: 4,
    fifth: 5,
  };
  const normalized = value.toLocaleLowerCase("en-IN");
  if (normalized in words) return words[normalized]!;
  const parsed = Number.parseInt(normalized, 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function buildDraft(
  sheet: string,
  page: string,
  category: Category,
  lines: SourceLine[],
  inheritedPrivacyFlags: string[],
): DatabookDraft {
  const text = lines.map((line) => line.text).join(" | ");
  const evidence: FieldEvidence[] = [];
  const reviewFlags = new Set<string>();
  const privacyFlags = new Set(inheritedPrivacyFlags);
  const firstLine = lines[0];

  const evidenceLine = (pattern: RegExp) => lines.find((line) => pattern.test(line.text));
  const addEvidence = (field: string, value: string | number, line?: SourceLine) => {
    if (line) evidence.push({ field, value, lineIndex: line.index, evidence: line.text });
  };

  const bhkLine = evidenceLine(BHK_PATTERN);
  const bhkMatch = bhkLine?.text.match(BHK_PATTERN);
  const bhk = bhkMatch ? `${bhkMatch[1]} BHK` : null;
  addEvidence("bhk", bhk ?? "", bhkMatch ? bhkLine : undefined);
  const configuration = bhkLine && /\+\s*(?:servant|study|store|utility)/i.test(bhkLine.text)
    ? `${bhk} + ${/\+\s*servant/i.test(bhkLine.text) ? "servant" : /\+\s*study/i.test(bhkLine.text) ? "study" : /\+\s*store/i.test(bhkLine.text) ? "store" : "utility"}`
    : bhk;

  const sectorLine = evidenceLine(SECTOR_PATTERN);
  const sectorMatch = sectorLine?.text.match(SECTOR_PATTERN);
  const sector = sectorMatch ? `Sector ${sectorMatch[1]!.toUpperCase()}` : null;
  addEvidence("sector", sector ?? "", sectorMatch ? sectorLine : undefined);

  const areaLine = evidenceLine(AREA_PATTERN);
  const areaMatch = areaLine?.text.match(AREA_PATTERN);
  const areaText = areaMatch?.[0] ?? null;
  const areaUnit = areaMatch?.[2]?.toLocaleLowerCase("en-IN") ?? "";
  const areaSqft = areaMatch && /sq\.?\s*(?:ft|feet)|sqft|square\s+feet/i.test(areaUnit)
    ? numericAmount(areaMatch[1]!)
    : null;
  if (areaMatch && areaSqft === null) reviewFlags.add("non_sqft_area_requires_review");
  addEvidence("area", areaText ?? "", areaMatch ? areaLine : undefined);

  const priceLine = evidenceLine(PRICE_PATTERN);
  const priceMatch = priceLine?.text.match(PRICE_PATTERN);
  let price: number | null = null;
  if (priceMatch) {
    const amount = numericAmount(priceMatch[1] ?? priceMatch[3]!);
    const unit = (priceMatch[2] ?? priceMatch[4] ?? "").toLocaleLowerCase("en-IN");
    if (/^cr|^crore/.test(unit)) price = Math.round(amount * 10_000_000);
    else if (/^l|^lac|^lakh/.test(unit)) price = Math.round(amount * 100_000);
    else if (/^k/.test(unit)) price = Math.round(amount * 1_000);
    else price = Math.round(amount);
  }
  addEvidence(category.transaction === "rent" ? "rent" : "price", price ?? "", priceMatch ? priceLine : undefined);

  const furnishingLine = evidenceLine(FURNISHING_PATTERN);
  const furnishingMatch = furnishingLine?.text.match(FURNISHING_PATTERN);
  const furnishing = furnishingMatch
    ? furnishingMatch[1]!.toLocaleLowerCase("en-IN").replace(/[\s-]+/g, "-")
    : null;
  addEvidence("furnishing", furnishing ?? "", furnishingMatch ? furnishingLine : undefined);

  const floorLine = evidenceLine(FLOOR_PATTERN);
  const floorMatch = floorLine?.text.match(FLOOR_PATTERN);
  const floor = floorMatch?.[0] ?? null;
  const floorNumber = floorMatch ? ordinalFloor(floorMatch[1] ?? floorMatch[2] ?? "") : null;
  addEvidence("floor", floor ?? "", floorMatch ? floorLine : undefined);

  const projectLine = lines.find((line) => /\b(?:project|society)\s*[:.-]/i.test(line.text));
  const project = projectLine ? labelledValue(projectLine.text, ["project", "society"]) : null;
  addEvidence("project", project ?? "", project ? projectLine : undefined);

  const localityLine = lines.find((line) => /\blocality\s*[:.-]/i.test(line.text));
  const locality = localityLine ? labelledValue(localityLine.text, ["locality"]) : null;
  addEvidence("locality", locality ?? "", locality ? localityLine : undefined);

  const availabilityLine = lines.find((line) =>
    /\b(?:ready\s+to\s+move|immediate\s+possession|available\s+(?:from|now)|possession\s*[:.-])/i.test(line.text),
  );
  const availability = availabilityLine
    ? /\b(?:possession|availability)\s*[:.-]/i.test(availabilityLine.text)
      ? labelledValue(availabilityLine.text, ["possession", "availability"])
      : availabilityLine.text.match(
          /\b(?:ready\s+to\s+move|immediate\s+possession|available\s+(?:from|now)(?:\s+[A-Za-z]+\s+\d{4})?)/i,
        )?.[0] ?? null
    : null;
  addEvidence("availability", availability ?? "", availability ? availabilityLine : undefined);

  const featureLine = lines.find((line) => /\b(?:features|amenities)\s*[:.-]/i.test(line.text));
  const featureText = featureLine ? labelledValue(featureLine.text, ["features", "amenities"]) : null;
  const features = (featureText ?? "")
    .split(/[;,]/)
    .map((item) => item.trim())
    .filter((item) => item && !PHONE_PATTERN.test(item) && !EMAIL_PATTERN.test(item) && !UNIT_PATTERN.test(item))
    .slice(0, 12);
  if (featureLine && features.length) addEvidence("features", features.join("; "), featureLine);

  if (!price) reviewFlags.add(category.transaction === "rent" ? "rent_not_explicit" : "price_not_explicit");
  if (!areaText) reviewFlags.add("area_not_explicit");
  if (!(sector || locality || project)) reviewFlags.add("location_not_explicit");
  if (!bhk && !["plot", "commercial"].includes(category.propertyType ?? "")) {
    reviewFlags.add("configuration_not_explicit");
  }
  if (!category.propertyType) reviewFlags.add("property_type_requires_review");
  if (groupsWouldBeAmbiguous(lines)) reviewFlags.add("possible_listing_boundary_ambiguity");
  for (const flag of privacyFlags) reviewFlags.add(flag);

  let confidence = 100;
  confidence -= reviewFlags.size * 12;
  if (evidence.length < 3) confidence -= 12;
  confidence = Math.max(0, Math.min(100, confidence));

  const draftWithoutKey = {
    sheet,
    page,
    transaction: category.transaction,
    propertyType: category.propertyType,
    bhk,
    configuration,
    sector,
    locality,
    project,
    areaSqft,
    areaText,
    price,
    furnishing,
    floor,
    floorNumber,
    availability,
    features,
    confidence,
    confidenceBand: confidence < 50 ? "low" : confidence < 80 ? "medium" : "high",
    reviewStatus: "pending",
    reviewFlags: [...reviewFlags],
    privacyFlags: [...privacyFlags],
    fieldEvidence: evidence,
    sanitizedText: text,
  } satisfies Omit<DatabookDraft, "draftKey">;

  return {
    ...draftWithoutKey,
    draftKey: `draft_${stableHash(`${sheet}|${page}|${text}`)}`,
  };
}

function groupsWouldBeAmbiguous(lines: SourceLine[]) {
  if (lines.length < 2) return false;
  const numericY = lines.map((line) => line.numericY).filter((value): value is number => value !== null);
  if (numericY.length !== lines.length) return true;
  return lines.some((line) => line.numericY === null);
}

export function extractDatabook(sheets: DatabookSheetInput[]): DatabookExtractionResult {
  const drafts: DatabookDraft[] = [];
  const ignoredSheets: string[] = [];
  let inputLines = 0;
  let rejectedNoiseLines = 0;
  let rejectedPrivateLines = 0;
  let pages = 0;

  for (const sheet of sheets) {
    const category = CATEGORY_BY_SHEET[normalizeSheetName(sheet.name)];
    if (!category) {
      ignoredSheets.push(sheet.name);
      continue;
    }

    const byPage = new Map<string, SourceLine[]>();
    const pagePrivacy = new Map<string, Set<string>>();
    sheet.rows.forEach((row, index) => {
      inputLines += 1;
      const text = cleanLine(row.line);
      const page = String(row.page).trim() || "unknown";
      if (!pagePrivacy.has(page)) pagePrivacy.set(page, new Set());
      if (isNoise(text)) {
        rejectedNoiseLines += 1;
        return;
      }
      const privacyFlags = privacyFlagsFor(text);
      if (privacyFlags.length) {
        rejectedPrivateLines += 1;
        for (const flag of privacyFlags) pagePrivacy.get(page)!.add(flag);
        return;
      }
      if (!byPage.has(page)) byPage.set(page, []);
      byPage.get(page)!.push({
        ...row,
        index,
        numericY: numeric(row.yPosition),
        text,
      });
    });

    for (const [page, unsortedLines] of byPage) {
      pages += 1;
      const lines = unsortedLines
        .map((line, order) => ({ line, order }))
        .sort((a, b) => {
          if (a.line.numericY !== null && b.line.numericY !== null) {
            return a.line.numericY - b.line.numericY || a.order - b.order;
          }
          return a.order - b.order;
        })
        .map(({ line }) => line);
      const privacyFlags = [...(pagePrivacy.get(page) ?? new Set<string>())];
      for (const group of segmentPage(lines)) {
        drafts.push(buildDraft(sheet.name, page, category, group, privacyFlags));
      }
    }
  }

  const duplicateCounts = new Map<string, number>();
  for (const draft of drafts) {
    const key = duplicateKey(draft);
    if (key) duplicateCounts.set(key, (duplicateCounts.get(key) ?? 0) + 1);
  }
  const duplicateCandidates = [...duplicateCounts.values()]
    .filter((count) => count > 1)
    .reduce((sum, count) => sum + count, 0);

  return {
    drafts,
    ignoredSheets,
    stats: {
      inputLines,
      rejectedNoiseLines,
      rejectedPrivateLines,
      pages,
      duplicateCandidates,
    },
  };
}

export function publicDatabookDraft(draft: DatabookDraft) {
  return {
    draftKey: draft.draftKey,
    transaction: draft.transaction,
    propertyType: draft.propertyType,
    bhk: draft.bhk,
    configuration: draft.configuration,
    sector: draft.sector,
    locality: draft.locality,
    project: draft.project,
    areaSqft: draft.areaSqft,
    areaText: draft.areaText,
    price: draft.price,
    furnishing: draft.furnishing,
    floor: draft.floor,
    floorNumber: draft.floorNumber,
    availability: draft.availability,
    features: draft.features,
    confidence: draft.confidence,
    reviewStatus: draft.reviewStatus,
    reviewFlags: draft.reviewFlags,
  };
}
