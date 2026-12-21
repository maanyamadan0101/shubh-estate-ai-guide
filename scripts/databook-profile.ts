import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { read, utils } from "xlsx";
import {
  extractDatabook,
  type DatabookExtractionResult,
  type DatabookSheetInput,
  type DatabookTextRow,
} from "../src/lib/databook-extraction";

function normalizedHeader(value: unknown) {
  return String(value ?? "")
    .trim()
    .toLocaleLowerCase("en-IN")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");
}

function sheetRows(workbook: ReturnType<typeof read>, name: string): DatabookTextRow[] {
  const sheet = workbook.Sheets[name];
  if (!sheet) return [];
  const rows = utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "", raw: true });
  return rows.flatMap((row) => {
    const entries = Object.entries(row).map(([key, value]) => [normalizedHeader(key), value] as const);
    const get = (header: string) => entries.find(([key]) => key === header)?.[1];
    const line = String(get("extracted line") ?? "").trim();
    if (!line) return [];
    return [{
      page: String(get("page") ?? ""),
      yPosition: String(get("y position") ?? ""),
      line,
    }];
  });
}

function profile(result: DatabookExtractionResult) {
  const bySheet = result.drafts.map((draft) => draft.sheet);
  const uniqueSheets = [...new Set(bySheet)];
  const fieldNames = [
    "propertyType",
    "bhk",
    "sector",
    "locality",
    "project",
    "areaText",
    "price",
    "furnishing",
    "floor",
    "availability",
  ] as const;

  return {
    candidateCount: result.drafts.length,
    review: {
      pending: result.drafts.length,
      lowConfidence: result.drafts.filter((draft) => draft.confidenceBand === "low").length,
      mediumConfidence: result.drafts.filter((draft) => draft.confidenceBand === "medium").length,
      highConfidence: result.drafts.filter((draft) => draft.confidenceBand === "high").length,
      flags: Object.fromEntries(
        [...new Set(result.drafts.flatMap((draft) => draft.reviewFlags))]
          .sort()
          .map((flag) => [flag, result.drafts.filter((draft) => draft.reviewFlags.includes(flag)).length]),
      ),
    },
    fieldCompleteness: Object.fromEntries(
      fieldNames.map((field) => [field, result.drafts.filter((draft) => draft[field] !== null).length]),
    ),
    bySheet: Object.fromEntries(
      uniqueSheets.map((sheet) => [sheet, result.drafts.filter((draft) => draft.sheet === sheet).length]),
    ),
    duplicateCandidateCount: result.stats.duplicateCandidates,
  };
}

async function main() {
  const sourceArgument = process.argv[2];
  if (!sourceArgument || sourceArgument.startsWith("--")) {
    console.error("Usage: bun scripts/databook-profile.ts <workbook.xlsx> [--json=/tmp/databook-profile.json]");
    process.exitCode = 2;
    return;
  }

  const sourcePath = resolve(sourceArgument);
  if (!existsSync(sourcePath)) {
    throw new Error(`Workbook not found: ${sourcePath}`);
  }
  const bytes = readFileSync(sourcePath);
  const workbook = read(bytes, { type: "buffer", cellDates: false });
  const sheets: DatabookSheetInput[] = workbook.SheetNames.map((name) => ({
    name,
    rows: sheetRows(workbook, name),
  }));
  const result = extractDatabook(sheets);
  const outputArgument = process.argv.find((argument) => argument.startsWith("--json="));
  const report = {
    reportType: "december-2026-databook-dry-run",
    generatedAt: new Date().toISOString(),
    source: {
      fileName: basename(sourcePath),
      bytes: bytes.byteLength,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    },
    workbookSheetCount: workbook.SheetNames.length,
    ignoredSheets: result.ignoredSheets,
    input: result.stats,
    extraction: profile(result),
    publication: {
      importedRows: 0,
      publishedRows: 0,
      note: "Dry run only. Every candidate requires staff review and approved publication.",
    },
  };

  const serialized = `${JSON.stringify(report, null, 2)}\n`;
  if (outputArgument) {
    const outputPath = resolve(outputArgument.slice("--json=".length));
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, serialized, { flag: "w" });
    console.log(`Safe aggregate report written to ${outputPath}`);
  } else {
    console.log(serialized);
  }
}

await main();
