import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const scratch = await mkdtemp(path.join(tmpdir(), "databook-check-"));
const sourcePath = path.join(root, "src/lib/databook-extraction.ts");
const outputDir = path.join(scratch, "compiled");

try {
  const source = await import("node:fs/promises").then(({ readFile }) => readFile(sourcePath, "utf8"));
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
    },
    fileName: sourcePath,
  });
  await mkdir(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, "databook-extraction.mjs");
  await writeFile(outputPath, compiled.outputText, "utf8");
  const { extractDatabook, publicDatabookDraft } = await import(pathToFileURL(outputPath).href);

  const row = (page, yPosition, line) => ({ page, yPosition, line });
  const sheets = [
    {
      name: "Flat Sale",
      rows: [
        row(1, 1, "Gurgaon Property Databook"),
        row(1, 10, "3 BHK + servant | Sector 86 | Project: Microtek Greenburg"),
        row(1, 20, "2,285 sq ft | ₹3.40 crore | semi-furnished"),
        row(1, 30, "Features: Club facing; designer fans"),
        row(1, 40, "Owner contact: Example Person +91 98765 43210"),
        row(1, 100, "4 BHK | Sector 42 | 2,800 sq ft | Rs 4.25 Cr"),
        row(1, 110, "Floor: 3rd floor | Availability: Ready to move"),
        row(2, 10, "2 BHK | Sector 50 | 1,200 sq ft"),
        row(2, 20, "₹1.80 crore"),
      ],
    },
    {
      name: "Kothi Sale",
      rows: [row(3, 10, "Sector 57 | 500 sq yd | ₹8 crore | Features: Park facing")],
    },
    {
      name: "Residential Rent",
      rows: [row(4, 10, "3 BHK | Sector 67 | 1,900 sqft | ₹55k per month | fully furnished")],
    },
    {
      name: "Flat Rent",
      rows: [
        row(5, 10, "Flat no. A-1203 | Owner: Example Person"),
        row(5, 20, "2 BHK | Sector 70 | 1,300 sqft | ₹40k"),
      ],
    },
    {
      name: "Complete Page Text",
      rows: [row(6, 10, "This supporting sheet must never become a listing")],
    },
  ];

  const result = extractDatabook(sheets);
  assert.equal(result.drafts.length, 6, "only explicit listing groups become drafts");
  assert.equal(result.ignoredSheets[0], "Complete Page Text");
  assert.equal(result.stats.pages, 5);
  assert.equal(result.stats.rejectedPrivateLines, 2);

  const first = result.drafts[0];
  assert.equal(first.propertyType, "apartment");
  assert.equal(first.bhk, "3 BHK");
  assert.equal(first.configuration, "3 BHK + servant");
  assert.equal(first.sector, "Sector 86");
  assert.equal(first.project, "Microtek Greenburg");
  assert.equal(first.areaSqft, 2285);
  assert.equal(first.price, 34000000);
  assert.equal(first.furnishing, "semi-furnished");
  assert.deepEqual(first.features, ["Club facing", "designer fans"]);
  assert(first.privacyFlags.includes("contact_or_phone_removed"));

  const second = result.drafts[1];
  assert.equal(second.bhk, "4 BHK");
  assert.equal(second.price, 42500000);
  assert.equal(second.floorNumber, 3);
  assert.equal(second.availability, "Ready to move");

  const pageTwo = result.drafts[2];
  assert.equal(pageTwo.page, "2", "pages never merge into one listing");
  assert.equal(pageTwo.price, 18000000);

  const kothi = result.drafts[3];
  assert.equal(kothi.propertyType, "kothi", "kothi is not silently converted to villa");
  assert.equal(kothi.areaSqft, null, "square yards retain their source unit for review");
  assert.equal(kothi.areaText, "500 sq yd");
  assert(kothi.reviewFlags.includes("non_sqft_area_requires_review"));

  const privateUnitDraft = result.drafts[5];
  assert.equal(privateUnitDraft.price, 40000);
  assert(!privateUnitDraft.sanitizedText.includes("A-1203"));
  assert(privateUnitDraft.reviewFlags.includes("possible_unit_number_removed"));

  const publicJson = JSON.stringify(result.drafts.map(publicDatabookDraft));
  assert(!publicJson.includes("98765"));
  assert(!publicJson.includes("Example Person"));
  assert(!publicJson.includes("A-1203"));
  assert(!publicJson.includes("sanitizedText"));
  assert(!publicJson.includes("fieldEvidence"));
  assert(!publicJson.includes("lineIndex"));

  const duplicateInput = extractDatabook([
    {
      name: "Flat Sale",
      rows: [
        row(10, 1, "3 BHK | Sector 86 | 2,285 sq ft | ₹3.40 crore"),
        row(11, 1, "3 BHK | Sector 86 | 2,285 sq ft | ₹3.40 crore"),
      ],
    },
  ]);
  assert.equal(duplicateInput.stats.duplicateCandidates, 2);
  assert(duplicateInput.drafts.every((draft) => draft.reviewStatus === "pending"));

  console.log("Databook extraction checks passed: page grouping, segmentation, evidence, review flags, privacy and duplicates.");
} finally {
  await rm(scratch, { recursive: true, force: true });
}
