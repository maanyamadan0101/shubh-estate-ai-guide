# Shubh Estate Brokers — Marketing, Advertising & Sales Growth Execution Backlog

**Prepared:** 10 December 2026  
**Repository:** `maanyamadan0101/shubh-estate-ai-guide`  
**Base branch:** `main`  
**Working branch:** `marketing/growth-execution-backlog-dec-2026`  
**Production domain:** `https://shubhestatebroker.in`  
**Framework:** Vite + TanStack Start (Lovable configuration)  
**Release policy:** Planning and implementation backlog only. This document does not authorize merging, production deployment, live advertising spend, account-side analytics changes, DNS/domain changes, database migrations or changes to customer data.

## 1. Commercial objective and positioning

Build a measurable lead-to-transaction system for Shubh Estate Brokers, prioritising:

1. Qualified residential buyer enquiries.
2. Qualified property-owner enquiries and signed selling mandates.
3. Founder-led advisory credibility through verified inventory, price assessment, documentation/title due-diligence coordination and mortgage structuring.
4. Conversion of qualified enquiries into consultations, site visits, negotiations and completed transactions.
5. Attribution of marketing expenditure to qualified leads and brokerage revenue.

**Approved brand direction**

- Brand positioning: Banking-Grade Real Estate Advisory & Brokerage.
- Mission: “Gurgaon Property Decisions. Backed by Banking-Grade Judgement.”
- Core promise: help customers evaluate property, price, documentation and financing together before committing money.
- Do not imply Shubh Estate Brokers is a bank, lender, developer, law firm or exclusive channel partner.
- Describe legal/title work as due-diligence coordination or review within the actual service scope; do not imply a legal opinion or certified valuation unless separately provided by an appropriately qualified professional.

## 2. Evidence baseline and important caveats

### 2.1 Existing repository and project evidence

- Vercel project: `shubh-estate-ai-guide`; latest inspected production deployment was READY and attached to apex and www custom domains.
- Repository framework metadata and package scripts identify Vite + TanStack Start, not Next.js.
- Canonical origin in `src/lib/seo.ts` is `https://shubhestatebroker.in`.
- `public/robots.txt` advertises the apex sitemap.
- `src/server.ts` applies canonical redirects before application request handling.
- `src/routes/whatsapp.tsx` contains a WhatsApp bridge which URL-encodes the incoming message; direct listing enquiry links must still be checked separately.
- `src/routes/__root.tsx` already defines RealEstateAgent and WebSite JSON-LD. A Semrush snapshot reporting zero structured data must be reconciled against live rendered HTML and Google's validators before adding duplicate schema.
- Existing `docs/seo-growth-operating-system.md`, `docs/seo-growth-roadmap-execution.md`, `docs/gurgaon-catalogue-data-quality-audit.md` and PR #160 contain prior decisions and work. Reuse them; do not create duplicate implementations.
- Existing PR #160 (`seo/ga4-gtm-tracking-stage1`) is an open draft and must be reviewed before creating another tracking implementation.

### 2.2 Semrush snapshot — historical, not a fresh crawl

The connected Semrush project 30758604 returned a stored snapshot completed on 10 August 2026:
- 44 pages crawled.
- 13 errors, 47 warnings and 16 notices.
- Issue 12: 17 external WhatsApp URLs flagged by the crawler.
- Issue 18: four NRI country URLs present in sitemap.
- Issue 39: four NRI country URLs reported as redirects to `/nri`.
- Issue 214: 12 canonical mismatches associated with NRI and location pages.
- Issue 112: 27 pages flagged for low text-to-HTML ratio.
- Issue 137: `llms.txt` notice.
- The issue-level reports are a historic crawl and do not prove these defects remain live today.

**Do not patch from the snapshot alone.** Re-crawl or test current production and preview URLs first. Record status code, final URL, canonical, robots directive and rendered content for every affected sample.

### 2.3 First-party measurement already documented

The existing roadmap records connected Search Console and GA4 extracts for 6 August–31 October 2026 and a later Search Console checkpoint dated 14 November 2026. The extracts have different aggregation windows/dimensions and some do not reconcile. Do not combine incompatible extracts or treat event counts as unique leads.

The roadmap reports GA4 events including contact, WhatsApp click, phone click, contact_form_submit, generate_lead and seller_submission. It also notes zero key-event counts / conversion configuration not validated in the earlier extract. PR #160 already contains tracking safeguards and preview QA notes. Continue from that work.

## 3. P0 — verify and protect customer trust (first 3–5 working days)

### P0.1 Review all home-loan advertising claims

**Why:** The prior public-site audit observed “Up to 90% Home Loan Available” used as a broad marketing message. A universal 90% claim can mislead on higher-value properties because applicable LTV limits depend on loan amount, lender policy, property valuation and borrower assessment.

**Files / surfaces to inspect:**
- `src/routes/homeloan.tsx`
- `src/routes/home-loans.tsx`
- `src/routes/home-loan-guide.tsx`
- Homepage, property cards, project pages, blogs, ads and reusable marketing components.

**Implementation:**
- Search the entire repository and live pages for “90%”, “up to 90%”, guaranteed loan, guaranteed approval and similar claims.
- Remove blanket promises where they are not applicable to the advertised property/loan.
- Use a qualified statement: “Home-loan assistance available. Eligibility, loan-to-value ratio and final funding are subject to applicable RBI directions, lender policy, property valuation and applicant assessment.”
- Show a specific LTV illustration only with the loan amount band, lender/product context, source and last-verified date.
- Do not imply Shubh is the lender or can sanction a loan.

**Acceptance criteria:**
- No unqualified blanket 90% funding claim remains in live marketing surfaces.
- Each numerical financing claim has a dated primary source and applicability note.
- Legal/compliance review is recorded before campaign use.

### P0.2 Verify and repair property enquiry WhatsApp URLs

**Evidence:** Semrush issue 12 listed 17 `wa.me` destinations as broken in the August crawl. The repository already has a bridge route that encodes incoming message text.

**Files / surfaces to inspect:**
- Listing and project card components under `src/components`.
- Listing detail route `src/routes/property.$slug.tsx`.
- Project detail routes and any shared WhatsApp URL helpers.
- `src/routes/whatsapp.tsx`.

**Implementation:**
- Inventory every generated WhatsApp href and identify direct URLs versus bridge URLs.
- Build messages using `URLSearchParams` / `encodeURIComponent`; never concatenate unescaped customer-facing text into a query string.
- Confirm the destination phone number is the currently approved business number; do not silently change phone numbers.
- Preserve property title and canonical listing URL in the message.
- Add graceful fallback to telephone/contact when WhatsApp cannot open.
- Track the click as an engagement event, not a confirmed lead.

**Acceptance criteria:**
- Test at least 20 representative property/project URLs, including punctuation, apostrophes, ampersands and non-English characters.
- No malformed URL or accidental query truncation.
- Browser test confirms the intended message and correct business number.
- No customer PII is sent to analytics.

### P0.3 Reconcile NRI sitemap, redirects and canonical signals

**Evidence:** Historical Semrush issues 18, 39 and 214 flagged NRI country URLs and canonical inconsistencies. Current route file `src/routes/nri_.$country.tsx` redirects to `/nri-sell-property-gurgaon`; route naming and generated route-tree semantics must be verified before changing it.

**Files to inspect:**
- `src/routes/nri_.$country.tsx`
- `src/routes/nri.tsx`
- `src/routes/nri-sell-property-gurgaon.tsx`
- `src/routes/sitemap[.]xml.ts`
- `src/lib/seo.ts`
- `src/routeTree.gen.ts` (generated; do not hand-edit).

**Decision required:**
- If country pages are distinct, useful and maintained, render unique country-specific content and self-canonical URLs.
- If they are not distinct, remove obsolete country URLs from sitemap/internal links and keep one relevant destination.
- Do not leave URLs in the sitemap if they redirect.
- Do not create thin country pages solely for keyword coverage.

**Acceptance criteria:**
- Each sitemap URL returns 200 and has one correct canonical, or is intentionally removed.
- No sitemap URL redirects.
- No country URL canonicalises to an unrelated page.
- Redirect behaviour is tested on preview and sampled production URLs.

### P0.4 Validate listing facts before publishing

**Existing control:** `docs/gurgaon-catalogue-data-quality-audit.md` records prior corrections for Residency Grand, Vatika Sovereign and Puri Emerald Bay, and rules for area basis, price publication and verified inventory. The earlier marketing audit also identified title/area discrepancies in other sampled listings; these must be rechecked against current source records, not assumed still wrong.

**Required facts:** configuration, property type, carpet/built-up/super area separately labelled, floor/total floors, facing/view, furnishing, possession/occupancy, parking, asking price and basis, owner confirmation date, approved images/video, applicable RERA phase details.

**Acceptance criteria:**
- Listing title and rendered facts reconcile with current authorised source record.
- No “verified”, “RERA checked”, “available” or “best price” label without evidence and date.
- Sold, withdrawn or unconfirmed units are removed or clearly marked.
- Asking price is not represented as a registered transaction price.

### P0.5 Standardise brand and trust claims

- Update outdated footer slogan only after checking every shared layout and metadata/schema instance.
- Align public copy with the approved mission and banking-grade advisory positioning.
- Verify founder credentials and years-of-experience statements before publishing.
- Verify the business's own applicable Haryana RERA agent registration details and disclosures; do not invent or imply a registration number.
- Confirm every project advertisement displays the applicable project/phase RERA registration number and authority website where required.
- Use genuine customer reviews only; never fabricate or incentivise prohibited reviews.

## 4. P1 — analytics, CRM and lead capture (days 5–15)

### P1.1 Complete existing PR #160 before creating tracking changes

PR: https://github.com/maanyamadan0101/shubh-estate-ai-guide/pull/160

**Outstanding gates from that PR:**
- Browser-level runtime test of dataLayer initialization and exactly one page_view on initial load and each SPA pathname navigation.
- Confirm preview makes no GA4/GTM network requests to production measurement endpoints.
- Test PII sanitizer using synthetic names, phone numbers, email addresses and free-text values.
- Test successful, rejected and invalid form flows without creating production records.
- Configure Preview against a separate Supabase test project or safe preview credentials; never copy production secrets into Preview.
- Read-only review of GTM triggers, Google tags, History Change triggers, consent configuration, custom event forwarding and duplicate pageview risks.
- Controlled event receipt in GA4 DebugView/Realtime only after explicit account-side approval.
- Review the production trade-off caused by removing the GTM noscript iframe fallback.

**Event taxonomy:**
- `generate_lead`: accepted enquiry form only.
- `seller_submission`: accepted owner submission only.
- `contact`: phone/WhatsApp/contact CTA engagement, not a lead.
- `web_vital`: performance measurements; analyse actual metric distributions, not event count alone.

Do not send names, phone numbers, email addresses, message text, property-owner identifiers or other personal information to GA4/Meta.

### P1.2 Persist website enquiries before opening WhatsApp

**Surfaces:** buyer, seller, landlord, NRI, home-loan and commercial enquiry forms.

**Required behaviour:**
1. Validate user input and obtain appropriate privacy/communication consent.
2. Persist the enquiry securely through an approved backend/CRM path.
3. Return a reference/confirmation to the user.
4. Then offer WhatsApp/telephone follow-up.
5. Assign a lead owner and next-action timestamp.
6. Record campaign/source/landing page without storing personal data in analytics.

**Acceptance criteria:**
- Form success is based on server acceptance, not WhatsApp opening.
- Validation/server failure is visible and retryable.
- No duplicate lead from double-click/retry (use an idempotency strategy).
- Access to customer records is role-appropriate and retention is documented.
- No production database schema or RLS changes without a separately reviewed migration.

### P1.3 CRM pipeline and sales operating standards

Recommended pipeline:
New enquiry → Contact attempted → Connected → Qualified / Not qualified → Consultation → Shortlist → Site visit scheduled → Site visit completed → Offer/negotiation → Token/booking → Closed → Post-sale.

Required CRM fields:
- Unique lead ID; lead type; source/campaign; landing page; project/sector; budget or expected price; timeline; qualification status; owner/assigned advisor; last contact; next action; site-visit status; negotiation status; closure value and revenue attribution.

Sales service standards to test:
- Acknowledge promptly during working hours.
- Attempt human contact within five minutes where operationally possible.
- Record objections and next action.
- Follow up after each site visit.
- Categorise lost leads.
- Ask for genuine review only after a real service milestone.

**No CRM integration or outbound customer messaging is authorised by this backlog alone.** Confirm the connected CRM, account and consent workflow before writes or message sends.

## 5. P2 — conversion optimisation (days 10–30)

### P2.1 Homepage

Use the approved headline:
“Gurgaon Property Decisions. Backed by Banking-Grade Judgement.”

Supporting message should explain that property, price, documentation and financing are evaluated together. Avoid unsubstantiated market statistics and guarantees.

Primary CTAs:
- Find Your Property.
- Get My Property Valuation.

Secondary CTAs:
- Request a Home-Loan Consultation.
- Speak to the Founder.

Acceptance: mobile and desktop QA; each CTA has a clear destination and event; no duplicate or misleading CTAs.

### P2.2 Buyer and seller journeys

**Buyer form:** budget, configuration, location, property type, possession preference, purchase timeline and financing status.

**Seller form:** project/location, configuration, labelled area basis, expected price, ownership authority, occupancy and selling timeline.

**Landlord form:** location, rent expectation, furnishing, availability and tenant preferences.

**NRI form:** country, property location, transaction objective and preferred consultation time.

**Home-loan form:** requested loan, property price, employment type, own contribution and consent.

**Commercial form:** asset type, location, area, rent/sale objective, lease term and timeline.

Collect only necessary information; provide privacy notice and consent controls. Keep owner media upload functionality and make upload limitations, security, access and retention clear.

### P2.3 Sales proof and trust modules

Create verifiable modules for:
- Founder profile and verified credentials.
- Advisory process and scope boundaries.
- How price assessment is performed.
- Inventory verification checklist.
- What legal/title due-diligence coordination includes and excludes.
- Mortgage coordination and lender-policy caveats.
- Genuine, permissioned case studies and reviews.

Do not invent transaction counts, success rates, appreciation figures or customer testimonials.

## 6. P3 — SEO and structured data (days 15–45)

### P3.1 Fresh crawl and technical verification

Re-run Semrush Site Audit against the current production domain and compare with the August snapshot. Validate:
- Status codes and redirect chains.
- Canonical URLs.
- Sitemap URL status and duplication.
- Robots meta and X-Robots-Tag.
- Internal/external links.
- Title/H1 duplication.
- Thin/duplicate pages.
- Mobile rendering and core page templates.

### P3.2 Structured data

The current root route already contains RealEstateAgent and WebSite JSON-LD. First test live server-rendered HTML and Google Rich Results/Schema validators. Then fix only demonstrated omissions/errors.

Potential types, where applicable and supported by visible content:
- RealEstateAgent / Organization.
- WebSite.
- BreadcrumbList.
- Article.
- Appropriate property/listing markup only if the relevant schema type and eligibility requirements are met.

Never add fabricated review ratings, prices, availability or credentials. Avoid duplicate global and page-level entities.

### P3.3 Search intent and content clusters

Preserve and strengthen existing canonical pages instead of creating thin duplicates.

- Buyers: flats for sale, resale, ready-to-move, BHK and project comparisons.
- Sellers: sell property, valuation, seller mandate, owner documentation and buyer screening.
- Locations: Golf Course Road, Golf Course Extension Road, Dwarka Expressway, SPR, Sohna Road and New Gurgaon.
- Finance: home-loan eligibility, LTV, own contribution, balance transfer and lender comparison.
- NRI: remote buying/selling, documentation coordination and property management.
- Landlords/commercial: rent-out process, tenant screening and commercial leasing.

Use matched Search Console windows, query/page intent and conversion evidence before creating or merging URLs.

## 7. P4 — advertising and acquisition (after P0/P1 gates)

### Primary acquisition engines

1. Residential buyers — Google Search, using intent-specific landing pages.
2. Property sellers — compliant Meta lead campaigns and valuation landing page.

Add NRI, premium project, home-loan and commercial campaigns only when budget and sales capacity justify them.

### Initial media test

A lean test budget of ₹15,000/month was previously discussed. Proposed allocation:
- Google Search buyer campaign: ₹7,000.
- Meta seller campaign: ₹5,000.
- Creative/content: ₹2,000.
- Measurement/testing reserve: ₹1,000.

This is a planning allocation, not a performance forecast. Media spend must be approved separately in the relevant ad account before campaign creation or activation.

### Campaign measurement

Primary KPI: cost per qualified lead and cost per completed transaction, not click volume.

Track:
- Spend and landing-page sessions.
- Accepted leads by buyer/seller type.
- Qualified lead rate.
- Consultation rate.
- Site visits scheduled and completed.
- Mandates signed.
- Offers/negotiations.
- Transactions and attributable revenue.

Use compliant housing-category settings, audience controls and platform policies. Do not infer or target sensitive personal characteristics. Do not use WhatsApp as an ad conversion destination if the relevant account/category policy blocks it.

### Creative principles

- Consumer: reflect actual buyer/seller needs and objections.
- Competition: differentiate on evidence-led advisory, not unsupported superlatives.
- Communication: one clear promise, credible proof and one CTA.
- AIDA: attention → interest → desire → action.
- 4Ps: product, price, place and promotion.
- Test creative against qualified enquiries and closures, not vanity metrics.

## 8. P5 — content and authority (days 30–90)

A 12-week founder-led content programme:
1. Gurgaon property due-diligence checklist.
2. Resale versus fresh booking financial comparison.
3. Golf Course Extension Road versus Dwarka Expressway.
4. Home-loan LTV and down-payment guide.
5. How to estimate a realistic selling price.
6. Seller mandate and buyer-screening process.
7. Sector 62/65/67 property comparison.
8. NRI property selling process.
9. Landlord rental valuation and tenant screening.
10. Commercial leasing due diligence.
11. Builder floors versus apartments.
12. Permissioned case study and quarterly Gurugram market report.

Suggested cadence: one substantial original asset weekly, two short videos/carousels, one Google Business Profile update and distribution through relevant social channels. Publish only verified inventory and source-backed claims. No paid links, fake reviews or guaranteed SEO/AI placement.

## 9. Release sequence and ownership

| Workstream | Suggested owner | Dependency / release gate |
|---|---|---|
| Financing claim review | Management + compliance | Source and legal review |
| WhatsApp link QA | Developer + QA | Browser tests |
| NRI URL/canonical review | SEO + developer | Fresh crawl and route-tree verification |
| Listing facts | Inventory + sales | Owner/source confirmation |
| Analytics PR #160 | Developer + analytics owner | Preview QA and GTM review |
| Lead persistence/CRM | Developer + CRM owner | Data model, access and consent review |
| CRO pages | Marketing + developer | Event definitions and copy approval |
| Ads | Marketing + account owner | Separate media budget and campaign approval |
| Content | Founder + marketing | Source verification and publication approval |

## 10. Definition of done

A work item is complete only when:
- The current defect is reproduced or the opportunity is evidenced.
- The implementation is made in a separate, reviewable branch/PR.
- Automated build, lint and SEO tests pass where applicable.
- Relevant route-level and browser tests pass.
- No customer PII is exposed to analytics/logs.
- Preview behaviour is checked on mobile and desktop.
- SEO status/canonical/sitemap changes are validated.
- Any third-party account changes are separately approved.
- The PR describes rollback and any remaining limitations.

## 11. Explicit exclusions from this approval

This backlog does not itself authorise:
- Merge to `main` or production deployment.
- Live ad creation, activation, budget changes or billing changes.
- GTM/GA4/Meta account-side configuration changes.
- Search Console sitemap submissions/removals.
- Vercel domain/DNS/environment changes.
- Supabase schema, RLS, storage or production data changes.
- Customer record creation, bulk imports or outbound WhatsApp/SMS/email.
- Publication of legal, lender, RERA, price, inventory or performance claims without source approval.

**Next execution order:** P0.1–P0.5 verification → complete existing PR #160 gates → lead persistence/CRM design → buyer/seller conversion pages → controlled advertising test.
