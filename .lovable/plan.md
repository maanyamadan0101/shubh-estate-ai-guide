# December 2026 Gurgaon databook search

## Current architecture and findings

- The site uses React 19, TanStack Start/Router/Query, Vite, Tailwind CSS 4 and server-side rendering on Cloudflare Workers. Lovable Cloud provides Postgres, storage/auth infrastructure and Supabase Auth. Public data reads use the publishable key and row-level security; privileged writes use server code.
- Live data currently contains five properties, all published with distinct slugs, plus four projects and five builders. The code also merges 37 curated static unit entries across 15 Dwarka Expressway projects. A separate public CSV contains 103 rows with only market, project, configuration, locality, area and asking-price fields. These sources must remain intact and be deduplicated against reviewed databook candidates.
- `/flats-for-sale-in-gurgaon` and `/flats-for-rent-in-gurgaon` currently support text, transaction, possession status, corridor and page parameters. The sale catalogue fetches at most 240 database rows and then filters/paginates in application code; project hubs fetch capped batches and rebuild all hubs in memory. This is not a scalable search architecture.
- Existing reusable surfaces include `/property/$slug`, `/projects/$slug`, `/locations/$slug`, four static sector pages, `ListingCard`, `PropertyView`, the dynamic sitemap and the existing enquiry inbox. Property enquiries already accept a public slug and resolve it to the internal `enquiries.property_id` server-side.
- The existing bulk importer expects one structured spreadsheet row per property. It cannot safely reconstruct listings from OCR fragments and must not be used directly for this workbook.
- Privacy work is a prerequisite: public detail functions still use `select("*")`, return database IDs and broad project/builder rows, and `PropertyView` displays a shortened property UUID. `src/lib/public-inventory.ts` defines safer DTOs but is not yet wired through these paths.
- Live schema and code need reconciliation before scaling: public code selects `price_text` and `features`, while neither column exists in the live properties table. The live table also lacks `inventory_code` and `image_license_confirmed`, despite repository migration/importer references. Existing migration history must be checked rather than replaying old files blindly.
- Canonical URLs and robots currently use `https://shubhestatebroker.in`; new pages will follow `SITE_ORIGIN` rather than introduce a second canonical host.
- `Gurgaon_Property_Data_Dec_2026_Converted.xlsx` is not present in the project, uploads or user Files. The stated 7,756 extracted rows and sheet structure therefore remain unverified. No source records can be profiled or imported until the workbook is supplied.

## Target architecture

```text
Workbook
  -> sheet/page validation and line ordering
  -> staff-only source pages with raw text and provenance
  -> reconstructed listing candidates, confidence and privacy flags
  -> human review / correction / duplicate decision / publication approval
  -> existing properties, projects and property_features tables
  -> database-backed public search and safe DTOs
  -> existing cards, detail pages, project/location hubs and enquiry flow
```

Raw contacts, unit/house numbers, exact addresses and internal source identifiers never enter the public tables or responses. The databook remains database content, not a growing code or JSON bundle.

## Phased implementation

### Phase 0 — Source intake and compatibility baseline

1. Obtain the workbook, calculate its SHA-256 hash and profile it read-only. Confirm sheet names, headers, extracted-line count, category/page counts, blank-text pages and supporting-sheet structure. Treat `Complete Page Text` and `Page Inventory` as reconciliation aids, not additional listing sets.
2. Produce a dry-run report showing pages processed, candidate listings, rejected fragments, uncertain fields, OCR-required pages and possible duplicates. Reconcile every extracted line to a page and an inclusion/exclusion reason. Do not infer a final listing count from 7,756 text rows.
3. Snapshot current public URLs, canonical tags, sitemap entries and the five existing database listings. Correct the stale public column selections and wire safe DTOs before adding new inventory. Preserve all current routes and redirects.
4. Keep pages with no selectable text as `ocr_required`; do not invent content. OCR requires the original PDF or page images and a separately approved local/approved processing path.

### Phase 1 — Private extraction, normalisation and manual review

1. Group rows by category sheet and page, sort by numeric Y position with stable source order, and retain each line's provenance. Segment one or more listings per page using repeated anchors such as configuration, area, price/rent, sector/locality and project. Flag possible cross-page continuations instead of auto-merging them.
2. Normalise only explicit evidence: transaction, property type, sector/locality, project/society, BHK, area and original area unit, sale price/monthly rent, furnishing, floor band, possession/availability and features. Parse lakh/crore and rental formats deterministically. Do not turn phone-like digits into prices, infer missing BHK, treat kothi as villa, or default ambiguous residential-rent entries to apartments.
3. Store per-field confidence and source-line references. Flag conflicting prices/areas, multiple possible projects, missing location, unusual values, contact/unit patterns, duplicate candidates and insufficient public content. Uncertain fields remain null or private review notes.
4. Strip contact names/numbers, unit/house/door numbers, exact addresses, source row numbers and internal codes from the public candidate. Raw evidence stays only in staff-only tables. Public slugs use meaningful safe attributes; collisions require merge/review, never `-inventory-N`, source-row or UUID suffixes.
5. Add an authenticated editor/admin queue with filters for category, confidence, privacy flag and review status. Reviewers can inspect evidence, edit safe fields, mark duplicates/rejections and approve publication. Every candidate starts unpublished. Reimports use file/page/candidate hashes for idempotency and never silently overwrite an approved public listing.
6. Require explicit approval for each record or reviewed batch. Existing inventory is never replaced by an automatic match; ambiguous matches remain for human decision.

### Phase 2 — Safe public inventory and database-backed search

1. Reuse `properties`, `projects` and `property_features` for approved public records. Map flat categories to `apartment`, builder floors to `builder_floor`, plots to `plot`, and commercial to `commercial` unless office/retail is explicit. Add a distinct `kothi` property type rather than misclassifying it.
2. Search only published, reviewed rows. Return an explicit safe allowlist with no property UUID, source ID, owner details, pincode, coordinates or internal code. Use the public slug as the enquiry reference and retain the existing internal property attachment in `enquiries`.
3. Add a security-invoker Postgres search function that filters, counts, sorts and paginates in the database. Support location/sector, property type, sale/rent, BHK, minimum/maximum budget, minimum/maximum area, project, furnishing and possession/availability. Return 24 results per page with a stable unique tie-breaker; never load the whole table into a Worker.
4. Reuse the existing full-text index approach for safe searchable text, extend it to relevant public fields, add trigram support for controlled project/location matching, and add composite btree indexes for common transaction/type/location, price and area filters. Benchmark before adding further indexes.
5. Implement natural-language-like search deterministically: recognise phrases such as “3 BHK in Sector 86 under 3 Cr” or “furnished flat for rent near 50,000”, convert them to visible filter chips, and apply remaining terms as safe full-text matching. No AI-generated listings or relaxed matches. Ambiguous terms remain visible for user correction.
6. Put all search state in validated URL parameters and preserve current `q`, `purpose`, `status`, `corridor` and `page` behaviour. Add a unified Gurgaon property search while keeping the existing sale/rent pages as curated entry points using the same server function.
7. Results show only populated safe fields, source-as-of context and a confirmation note. Zero results explicitly say that no reviewed published inventory matches and offer an enquiry carrying the selected criteria. Property CTAs reuse `/contact` and `/api/enquiry`; no seller contact is ever displayed.

### Phase 3 — Crawlable SEO without thin-page expansion

1. Keep SSR listing pages on `/property/$slug`; add no static file per listing. New records enter the sitemap only when publication and SEO-indexability review pass. Records lacking enough distinct safe content can remain searchable with `noindex` or without a detail link.
2. Extend existing project hubs rather than creating competing project URLs. Replace their full in-memory hub rebuild with targeted database reads. Keep existing project metadata, copy and redirects.
3. Add curated category/sector pages only where reviewed inventory and useful unique copy exist. Existing sector pages retain their content and gain the shared results block. New dynamic sector/category content requires its own editorial approval; empty or low-value combinations return noindex/not-found and never enter the sitemap.
4. Continue `catalogueIndexing`: arbitrary filter combinations, zero-result pages and errors are `noindex,follow` with a clean canonical. Only approved paginated category pages and substantive sector/project/listing pages are indexable.
5. Generate titles, descriptions, OG/Twitter tags, breadcrumbs and canonicals from safe reviewed fields using `SITE_ORIGIN`. Use WebPage, BreadcrumbList and ItemList where appropriate; Apartment/Residence and price schema only when semantically correct and supported. Omit ratings, unverified availability and unsupported offers. Remove the current default `InStock` assertion where availability has not been confirmed.
6. Keep the sitemap database-driven and paginated. Introduce a sitemap index before approaching protocol limits. Do not prerender thousands of listings; published output remains below the 50,000-file/3 GiB limits.

### Phase 4 — Validation, staged release and approval gates

1. Unit-test page grouping, multi-listing segmentation, continuation flags, price/area/BHK parsing, all eight category mappings, duplicate detection, slug safety and private-pattern redaction. Synthetic fixtures are tests only and are never imported.
2. Validate the real dry-run with representative manually checked pages from every category. Reconcile source lines and review all low-confidence/high-value fields. Owner sign-off is required on extraction accuracy and publication eligibility.
3. Test anonymous and signed-in non-staff access against every new private table; verify direct API reads, SSR HTML, browser network responses, metadata, JSON-LD, WhatsApp/enquiry text and sitemap contain no source contacts, exact unit/address or internal identifiers.
4. Test natural-language queries, every filter, pagination, zero results and property enquiries end-to-end. Confirm enquiry rows attach the correct internal property ID while the browser receives only safe references. Check desktop/mobile layouts and accessibility.
5. Run the project typecheck/build, `test:seo`, new parser/privacy/search tests and targeted database query-performance checks. Re-run existing canonical, redirect and sitemap regression checks.
6. Begin with a dry run, then a small approved sample, then reviewed batches. Rollback unpublishes only the affected new batch and leaves the five existing database records, static inventory and URLs untouched.
7. Approving this plan authorises preparation and read-only analysis only. Shared Lovable Cloud schema/data changes require explicit owner approval because preview and production share one backend. Production publication requires a separate approval after all checks pass.

## Exact file changes

### New files

- `supabase/migrations/20261221120000_add_databook_review_and_search.sql` — private staging/review tables, curated landing content, safe public columns, RLS/grants, search function and indexes.
- `scripts/databook-profile.ts` — offline/read-only workbook hash, structure validation, grouping and dry-run reconciliation report.
- `src/lib/databook-extraction.ts` — deterministic grouping, segmentation, normalisation, confidence, provenance, redaction and duplicate helpers.
- `src/lib/databook-search.ts` — public types, natural-language parser, filter schemas and query-interpretation helpers.
- `src/lib/databook-search.functions.ts` — public safe search/facet/detail server functions.
- `src/lib/databook-admin.functions.ts` — authenticated, role-checked chunked import and review/publish mutations.
- `src/components/admin/DatabookImportReview.tsx` — upload dry run, reconciliation metrics and review queue.
- `src/routes/_authenticated/admin.databook.tsx` — noindex staff review page.
- `src/components/site/DatabookSearch.tsx` — accessible search, filters, interpreted chips, results and zero-result enquiry.
- `src/routes/gurgaon-property-search.tsx` — unified SSR search with validated URL state and metadata.
- `src/routes/property-sector-$sector-gurgaon.tsx` — approved dynamic sector pages only; existing static sector routes take precedence.
- `src/test/databook-extraction.test.ts`, `src/test/databook-search.test.ts`, `src/test/public-inventory.test.ts` — extraction, matching and privacy regression coverage.

### Updated files

- `src/lib/public-inventory.ts` — single safe DTO/allowlist layer, including source-as-of and availability fields but no IDs.
- `src/lib/properties.functions.ts`, `src/lib/public-property-detail.functions.ts`, `src/lib/project-hub.functions.ts` — live-schema-compatible, targeted, paginated safe reads.
- `src/routes/flats-for-sale-in-gurgaon.tsx`, `src/routes/flats-for-rent-in-gurgaon.tsx`, `src/routes/property.$slug.tsx`, `src/routes/projects.$slug.tsx`, `src/routes/locations.$slug.tsx` — shared scalable search, safe rendering and verified-field SEO.
- `src/routes/property-sector-59-gurgaon.tsx`, `property-sector-60-gurgaon.tsx`, `property-sector-62-gurgaon.tsx`, `property-sector-79-gurgaon.tsx` — shared reviewed inventory block without changing their URLs/copy.
- `src/components/site/ListingCard.tsx`, `src/components/site/PropertyView.tsx` — safe fields, no UUID display/analytics, accurate media/availability wording and existing enquiry CTA.
- `src/routes/contact.tsx`, `src/routes/api/enquiry.ts` — preserve search context and slug-to-internal-property enquiry matching without exposing private data.
- `src/components/admin/AdminShell.tsx`, `src/routes/_authenticated/admin.import.tsx` — link the separate databook review workflow while retaining the structured importer.
- `src/lib/seo.ts`, `src/lib/catalogue-seo.ts`, `src/routes/sitemap[.]xml.ts`, `scripts/check-seo.mjs` — safe slugs/schema/indexing, dynamic sitemap coverage and regressions.
- `package.json` — test script/runner wiring only if required by the new unit tests.

`public/robots.txt`, the homepage, current static inventory files, generated route/database types and unrelated routes remain unchanged unless a verified regression requires a minimal compatibility edit.

## Database changes

- `databook_import_batches`: UUID, filename, SHA-256, source month, status, reconciliation counts, creator and timestamps. Staff-only.
- `databook_source_pages`: UUID, batch/category/page identity, ordered raw lines JSONB, complete page text, page hash and extraction/OCR status. Staff-only; this table can contain private source text.
- `databook_listing_drafts`: UUID, batch/page references, sanitised candidate JSONB, field confidence/provenance, privacy flags, candidate hash, review status/notes/reviewer/time and approved `property_id`. Staff-only.
- `inventory_landing_pages`: approved public category/sector slug, safe filter identity, editorial title/description/introduction, publication state and timestamps. Public read only when published; editor write.
- `properties`: add nullable `data_as_of`, nullable `available_from`, `is_seo_indexable` and nullable `manually_reviewed_at`; add `kothi` to the property-type enum. Preserve the current five rows' indexability. Extend the publication quality gate only so explicitly reviewed text-only databook listings can use a clear media-unavailable presentation; existing price/area and normal image-licence rules remain.
- Enable RLS and least-privilege grants on every new table. No anonymous grant on raw/review tables. Policies use existing `can_edit`/`is_staff` roles and `(select auth.uid())`; index every foreign key and policy/filter column. The search function is `SECURITY INVOKER`, returns only safe columns and retains published-row RLS.

## Dependencies and decisions awaiting evidence

- Supply `Gurgaon_Property_Data_Dec_2026_Converted.xlsx`; no import or accuracy estimate is possible without it.
- Supply the original PDF/page images only if blank-text pages are to be OCR-processed.
- Final listing counts, index coverage, category/sector page selection and import runtime follow the dry-run evidence, not the 7,756-line count.
- No production deployment, workbook upload to an external service, paid search/OCR service or new CRM is included.
