import { internalHref, projectApartmentPath } from "@/lib/url-routing";
import { createFileRoute } from "@tanstack/react-router";
import { listProjectHubSitemapEntries } from "@/lib/project-hub.functions";
import { listSitemapProperties } from "@/lib/properties.functions";
import { SITE_ORIGIN } from "@/lib/seo";

type StaticPath = {
  path: string;
  priority: string;
  lastmod?: string;
};

const STATIC_PATHS: StaticPath[] = [
  { path: "/apartments-for-sale-near-goa", priority: "0.9", lastmod: "2026-12-05" },
  { path: "/luxury-villas-for-sale-in-goa", priority: "0.9", lastmod: "2026-12-05" },
  { path: "/school-building-for-rent-in-gurgaon", priority: "0.9", lastmod: "2026-10-08" },
  { path: "/office-space-for-rent-in-gurgaon", priority: "0.9", lastmod: "2026-10-07" },
  { path: "/office-space-for-rent-one09-sector-109-gurgaon", priority: "0.9", lastmod: "2026-10-07" },
  {
    path: "/projects/the-dualis-sector-46-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-10-03",
  },
  {
    path: "/projects/the-story-house-sector-89a-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-10-02",
  },
  {
    path: "/projects/trehan-luxe-floors-one-good-earth-sector-71-gurgaon",
    priority: "0.9",
    lastmod: "2026-09-30",
  },
  { path: "/gurgaon-property-guide", priority: "0.9", lastmod: "2026-09-24" },
  { path: "/jms-the-majestic-manesar-gurgaon-residences", priority: "0.9", lastmod: "2026-09-06" },
  { path: "/", priority: "1.0", lastmod: "2026-12-10" },
  { path: "/flats-for-sale-in-gurgaon", priority: "1.0", lastmod: "2026-09-19" },
  {
    path: "/emaar-palm-hills-sector-77-gurgaon-flats-for-sale",
    priority: "0.9",
    lastmod: "2026-09-13",
  },
  { path: "/ready-to-move-flats-in-gurgaon", priority: "0.95", lastmod: "2026-09-19" },
  { path: "/properties-for-sale-on-spr-gurgaon", priority: "0.95", lastmod: "2026-09-19" },
  { path: "/sell-property-gurgaon", priority: "1.0", lastmod: "2026-09-19" },
  { path: "/rent-out-property-in-gurgaon", priority: "0.95", lastmod: "2026-09-19" },
  { path: "/mandate-to-sell-property-in-gurgaon", priority: "0.95", lastmod: "2026-09-19" },
  { path: "/projects-in-gurgaon", priority: "0.9", lastmod: "2026-09-20" },
  { path: "/blog", priority: "0.9", lastmod: "2026-09-19" },
  {
    path: "/blog/home-buying-wealth-creation-financial-planning-india",
    priority: "0.9",
    lastmod: "2026-11-09",
  },
  {
    path: "/blog/fsi-far-meaning-calculation-gurgaon",
    priority: "0.9",
    lastmod: "2026-09-20",
  },
  {
    path: "/blog/best-sectors-to-buy-property-in-gurgaon",
    priority: "0.9",
    lastmod: "2026-09-19",
  },
  {
    path: "/blog/gurgaon-property-due-diligence-checklist-2026",
    priority: "0.9",
    lastmod: "2026-08-20",
  },
  {
    path: "/blog/psu-home-loans-smart-loan-balance-transfer-gurgaon",
    priority: "0.9",
    lastmod: "2026-09-24",
  },
  {
    path: "/blog/buy-property-gurgaon-small-down-payment-home-loan-guide-2026",
    priority: "0.9",
    lastmod: "2026-08-20",
  },
  { path: "/under-construction-projects-gurgaon", priority: "0.9", lastmod: "2026-09-01" },
  { path: "/affordable-flats-for-sale-in-gurgaon", priority: "0.95", lastmod: "2026-12-13" },
  { path: "/yashika-green-square-sector-99a-gurgaon-3-bhk", priority: "0.9", lastmod: "2026-12-13" },
  { path: "/property-services-gurgaon", priority: "0.95", lastmod: "2026-09-19" },
  { path: "/nri-property-buying-gurgaon", priority: "0.95", lastmod: "2026-11-26" },
  { path: "/luxury", priority: "0.8" },
  { path: "/property-buying-advisory-gurgaon", priority: "0.95", lastmod: "2026-09-19" },
  {
    path: "/godrej-101-sector-79-gurgaon-apartments",
    priority: "0.8",
  },
  {
    path: "/dlf-skycourt-sector-86-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-08-23",
  },
  {
    path: "/puri-emerald-bay-3-bhk-for-sale-sector-104-gurgaon",
    priority: "0.9",
    lastmod: "2026-08-20",
  },
  {
    path: "/3-bhk-for-sale-emaar-emerald-estate-sector-65-gurgaon-1395-sqft",
    priority: "0.9",
    lastmod: "2026-09-05",
  },
  {
    path: "/projects/emaar-emerald-estate-sector-65-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-09-05",
  },
  {
    path: "/projects/bptp-astaire-gardens-sector-70a-gurgaon-residences",
    priority: "0.9",
    lastmod: "2026-09-07",
  },
  {
    path: "/ireo-skyon-3-bhk-for-sale-sector-60-gurgaon",
    priority: "0.9",
    lastmod: "2026-08-29",
  },
  {
    path: "/emaar-emerald-hills-sector-65-gurgaon-residences",
    priority: "0.9",
    lastmod: "2026-08-24",
  },
  {
    path: "/dwarka-expressway-flats-for-sale-gurgaon",
    priority: "0.95",
    lastmod: "2026-09-19",
  },
  {
    path: "/projects/dlf-the-arbour-sector-63-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-08-24",
  },
  {
    path: "/projects/godrej-sora-sector-53-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-08-25",
  },
  {
    path: "/tonino-lamborghini-residences-sector-71-gurgaon",
    priority: "0.9",
    lastmod: "2026-08-25",
  },
  {
    path: "/projects/m3m-golf-hills-sector-79-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-08-24",
  },
  {
    path: "/projects/ansals-highland-park-sector-103-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-08-24",
  },
  {
    path: "/projects/aipl-riviera-sector-103-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-08-24",
  },
  {
    path: "/projects/godrej-vrikshya-sector-103-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-09-18",
  },
  {
    path: "/projects/emaar-urban-oasis-sector-62-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-09-18",
  },
  {
    path: "/projects/dlf-the-primus-sector-82a-gurgaon-apartments",
    priority: "0.9",
    lastmod: "2026-08-24",
  },
  {
    path: "/capital-residences-360-3-bhk-for-sale-sector-70a-gurgaon",
    priority: "0.9",
    lastmod: "2026-08-21",
  },
  {
    path: "/3-bhk-builder-floor-for-sale-vatika-inxt-floors-sector-82a-gurgaon",
    priority: "0.9",
    lastmod: "2026-08-25",
  },
  { path: "/property-sector-79-gurgaon", priority: "0.8" },
  { path: "/property-sector-62-gurgaon", priority: "0.8", lastmod: "2026-08-23" },
  { path: "/property-sector-60-gurgaon", priority: "0.8", lastmod: "2026-08-29" },
  { path: "/property-sector-59-gurgaon", priority: "0.8", lastmod: "2026-08-23" },
  {
    path: "/projects/tata-raisina-residency-sector-59-gurgaon-apartments",
    priority: "0.8",
    lastmod: "2026-08-23",
  },
  { path: "/desperate-deals-gurgaon", priority: "0.8" },
  { path: "/desperate-deal-in-gurgaon-microtek-greenburg", priority: "0.8" },
  { path: "/lavish-luxury-floor-gurgaon-dwarka-expressway", priority: "0.8", lastmod: "2026-12-10" },
  {
    path: "/best-areas-gurgaon-property-investment",
    priority: "0.95",
    lastmod: "2026-09-19",
  },
  { path: "/apartments-for-sale-dlf-phase-1-gurgaon", priority: "0.7" },
  { path: "/higher-floor-apartments-golf-course-extension-road", priority: "0.7" },
  { path: "/senior-citizen-housing-gurgaon", priority: "0.7" },
  { path: "/nri-sell-property-gurgaon", priority: "0.95", lastmod: "2026-09-19" },
  { path: "/locations/gurgaon", priority: "0.95", lastmod: "2026-09-19" },
  { path: "/locations/golf-course-road", priority: "0.9", lastmod: "2026-09-19" },
  { path: "/locations/golf-course-extension-road", priority: "0.95", lastmod: "2026-09-19" },
  { path: "/locations/dwarka-expressway", priority: "0.9", lastmod: "2026-09-19" },
  { path: "/locations/southern-peripheral-road", priority: "0.9", lastmod: "2026-09-19" },
  { path: "/locations/sohna-road", priority: "0.9", lastmod: "2026-09-19" },
  { path: "/locations/new-gurgaon", priority: "0.9", lastmod: "2026-09-19" },
  { path: "/home-loans", priority: "0.95" },
  { path: "/homeloan", priority: "1.0", lastmod: "2026-10-21" },
  { path: "/emi-calculator", priority: "0.6" },
  {
    path: "/haryana-stamp-duty-registration-calculator",
    priority: "0.9",
    lastmod: "2026-09-11",
  },
  { path: "/gurugram-growth-story", priority: "0.6", lastmod: "2026-09-08" },
  { path: "/about", priority: "0.5" },
  { path: "/contact", priority: "0.7", lastmod: "2026-09-19" },
];

const PROJECT_HUB_SITEMAP_EXCLUSIONS = new Set([
  "dlf-the-arbour",
  "dlf-the-arbour-sector-63",
  "dlf-the-primus",
  "dlf-the-primus-sector-82a",
  "m3m-golf-hills",
  "m3m-golf-hills-sector-79",
  "aipl-riviera",
  "aipl-riviera-sector-103",
  "riviera-at-aipl-lake-city",
  "ansal-highland-park",
  "ansals-highland-park",
  "ansal-highland-park-sector-103",
  "dlf-skycourt",
  "dlf-skycourt-sector-86",
  "dlf-the-skycourt-sector-86",
  "godrej-101",
  "godrej-101-sector-79",
  "godrej-vrikshya",
  "godrej-vrikshya-sector-103",
  "godrej-vrikshya-sector-103-gurgaon",
  "emaar-urban-oasis-sector-62",
  "emaar-emerald-estate",
  "emaar-emerald-estate-sector-65",
  "emaar-emerald-hills",
  "emaar-emerald-hills-sector-65",
  "tata-raisina-residency-sector-59",
  "bptp-astaire-gardens",
  "bptp-astaire-gardens-sector-70a",
  "bptp-astaire-gardens-sector-70a-gurgaon",
]);

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function absoluteUrl(value: string) {
  return value.startsWith("http://") || value.startsWith("https://")
    ? value
    : `${SITE_ORIGIN}${value.startsWith("/") ? value : `/${value}`}`;
}

function safeLastmod(value: string | null | undefined) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `\n    <lastmod>${date.toISOString().slice(0, 10)}</lastmod>`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const [propertiesResult, projectHubsResult] = await Promise.allSettled([
          listSitemapProperties(),
          listProjectHubSitemapEntries(),
        ]);
        if (propertiesResult.status === "rejected" || projectHubsResult.status === "rejected") {
          const reason =
            propertiesResult.status === "rejected"
              ? propertiesResult.reason
              : projectHubsResult.status === "rejected"
                ? projectHubsResult.reason
                : "unknown sitemap upstream failure";
          console.error("[Sitemap] Upstream data unavailable:", reason);
          return new Response("Sitemap temporarily unavailable", {
            status: 503,
            headers: {
              "content-type": "text/plain; charset=utf-8",
              "cache-control": "no-store",
              "retry-after": "300",
            },
          });
        }
        const properties = propertiesResult.value;
        const projectHubs = projectHubsResult.value;
        const hasRentalInventory = properties.some((property) => property.listing_type === "rent");
        const entries = [
          // Only publish final, canonical paths. Legacy aliases belong in redirects,
          // not in the sitemap where they waste crawl budget and dilute canonical signals.
          ...STATIC_PATHS.filter((p) => internalHref(p.path) === p.path).map(
            (p) =>
              `  <url>\n    <loc>${escapeXml(`${SITE_ORIGIN}${p.path}`)}</loc>${safeLastmod(p.lastmod)}\n    <priority>${p.priority}</priority>\n  </url>`,
          ),
          ...(hasRentalInventory
            ? [
                `  <url>\n    <loc>${escapeXml(`${SITE_ORIGIN}/flats-for-rent-in-gurgaon`)}</loc>\n    <priority>0.95</priority>\n  </url>`,
              ]
            : []),
          ...projectHubs
            .filter(
              (hub) =>
                Boolean(hub.slug?.trim()) &&
                !PROJECT_HUB_SITEMAP_EXCLUSIONS.has(hub.slug) &&
                internalHref(projectApartmentPath(hub.slug)) === projectApartmentPath(hub.slug),
            )
            .map(
              (hub) =>
                `  <url>\n    <loc>${escapeXml(`${SITE_ORIGIN}${projectApartmentPath(hub.slug)}`)}</loc>${safeLastmod(hub.updated_at)}\n    <priority>0.8</priority>\n  </url>`,
            ),
          ...properties
            .filter(
              (p) =>
                Boolean(p.slug?.trim()) &&
                internalHref(`/property/${p.slug}`) === `/property/${p.slug}`,
            )
            .map((p) => {
              const image = p.cover_image_url
                ? `\n    <image:image>\n      <image:loc>${escapeXml(absoluteUrl(p.cover_image_url))}</image:loc>\n    </image:image>`
                : "";
              return `  <url>\n    <loc>${escapeXml(`${SITE_ORIGIN}/property/${p.slug}`)}</loc>${safeLastmod(p.updated_at)}\n    <priority>0.8</priority>${image}\n  </url>`;
            }),
        ];

        const seen = new Set<string>();
        const urls = entries
          .filter((entry) => {
            const loc = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
            if (!loc || seen.has(loc)) return false;
            seen.add(loc);
            return true;
          })
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=300, must-revalidate",
            "vercel-cdn-cache-control":
              "public, s-maxage=3600, stale-while-revalidate=86400, stale-if-error=86400",
          },
        });
      },
    },
  },
});
