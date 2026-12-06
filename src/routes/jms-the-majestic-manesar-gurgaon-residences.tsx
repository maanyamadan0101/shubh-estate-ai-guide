import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, FileText, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { CONTACT, LOAN_DISCLAIMER } from "@/data/site";
import { trackContact } from "@/lib/analytics";
import { SITE_ORIGIN } from "@/lib/seo";

const PAGE_PATH = "/jms-the-majestic-manesar-gurgaon-residences";
const canonical = `${SITE_ORIGIN}${PAGE_PATH}`;
const title = "JMS The Majestic Manesar | 3 BHK Floors, Price & Floor Plans";
const description =
  "Explore JMS Group The Majestic in IMT Manesar, Gurugram: advertised 10:90 payment plan, premium 3.5 BHK apartments, unit pricing, amenities and HARERA details.";
const reraUrl = "https://haryanarera.gov.in/view_project/searchprojectDetail/3501";
const reraBrochureUrl = "https://haryanarera.gov.in/project/view_uploaded_Document_open/bd8e940038NTkyNjc%3D";
const officialProjectUrl = "https://jmsgroup.co.in/projects/the-majestic/";
const wa = `${CONTACT.whatsapp}?text=${encodeURIComponent("Hello, I am interested in fresh booking at JMS Group The Majestic, IMT Manesar. Please share current fresh inventory, December 2026 price list, floor plans and site visit availability.")}`;

type Unit = { floor: string; size: number; buc: number };
type Layout = { type: string; plot: string; units: Unit[] };
const layouts: Layout[] = [
  { type: "A", plot: "179.32", units: [
    { floor: "1st Floor + Basement", size: 2084, buc: 17743381 },
    { floor: "2nd Floor + Basement", size: 2100, buc: 17443381 },
    { floor: "3rd Floor + Basement", size: 2158, buc: 17443381 },
    { floor: "4th Floor + Terrace", size: 2453, buc: 18643381 },
  ]},
  { type: "B1", plot: "151.66", units: [
    { floor: "1st Floor + Basement", size: 1691, buc: 15129907 },
    { floor: "2nd Floor + Basement", size: 1704, buc: 14829907 },
    { floor: "3rd Floor + Basement", size: 1750, buc: 14829907 },
    { floor: "4th Floor + Terrace", size: 1993, buc: 15844907 },
  ]},
  { type: "B2", plot: "154.66", units: [
    { floor: "1st Floor + Basement", size: 1724, buc: 15403445.4 },
    { floor: "2nd Floor + Basement", size: 1737, buc: 15103445.4 },
    { floor: "3rd Floor + Basement", size: 1785, buc: 15103445.4 },
    { floor: "4th Floor + Terrace", size: 2032, buc: 16303445.4 },
  ]},
  { type: "B3", plot: "156.72", units: [
    { floor: "1st Floor + Basement", size: 1747, buc: 15591296.8 },
    { floor: "2nd Floor + Basement", size: 1760, buc: 15291296.8 },
    { floor: "3rd Floor + Basement", size: 1808, buc: 15291296.8 },
    { floor: "4th Floor + Terrace", size: 2059, buc: 16491296.8 },
  ]},
  { type: "C1", plot: "164.68", units: [
    { floor: "1st Floor + Basement", size: 1836, buc: 16317169.2 },
    { floor: "2nd Floor + Basement", size: 1849, buc: 16017169.2 },
    { floor: "3rd Floor + Basement", size: 1900, buc: 16017169.2 },
    { floor: "4th Floor + Terrace", size: 2163, buc: 17217169.2 },
  ]},
  { type: "C2", plot: "165.16", units: [
    { floor: "1st Floor + Basement", size: 1841, buc: 16360940.4 },
    { floor: "2nd Floor + Basement", size: 1855, buc: 16060940.4 },
    { floor: "3rd Floor + Basement", size: 1906, buc: 16060940.4 },
    { floor: "4th Floor + Terrace", size: 2170, buc: 17260940.4 },
  ]},
  { type: "C3", plot: "165.68", units: [
    { floor: "1st Floor + Basement", size: 1847, buc: 16408359.2 },
    { floor: "2nd Floor + Basement", size: 1860, buc: 16108359.2 },
    { floor: "3rd Floor + Basement", size: 1912, buc: 16108359.2 },
    { floor: "4th Floor + Terrace", size: 2176, buc: 17308359.2 },
  ]},
  { type: "C4", plot: "167.39", units: [
    { floor: "1st Floor + Basement", size: 1866, buc: 16564294.1 },
    { floor: "2nd Floor + Basement", size: 1880, buc: 16264294.1 },
    { floor: "3rd Floor + Basement", size: 1931, buc: 16264294.1 },
    { floor: "4th Floor + Terrace", size: 2199, buc: 17464294.1 },
  ]},
  { type: "C5", plot: "169.24", units: [
    { floor: "1st Floor + Basement", size: 1928, buc: 16732995.6 },
    { floor: "2nd Floor + Basement", size: 1922, buc: 16432995.6 },
    { floor: "3rd Floor + Basement", size: 1974, buc: 16432995.6 },
    { floor: "4th Floor + Terrace", size: 2242, buc: 17632995.6 },
  ]},
  { type: "C6", plot: "169.68", units: [
    { floor: "1st Floor + Basement", size: 1932, buc: 16773119.2 },
    { floor: "2nd Floor + Basement", size: 1927, buc: 16473119.2 },
    { floor: "3rd Floor + Basement", size: 1979, buc: 16473119.2 },
    { floor: "4th Floor + Terrace", size: 2247, buc: 17673119.2 },
  ]},
  { type: "D1", plot: "175.23", units: [
    { floor: "1st Floor + Basement", size: 2012, buc: 17279223.7 },
    { floor: "2nd Floor + Basement", size: 2027, buc: 16979223.7 },
    { floor: "3rd Floor + Basement", size: 2082, buc: 16979223.7 },
    { floor: "4th Floor + Terrace", size: 2337, buc: 18179223.7 },
  ]},
  { type: "D2", plot: "175.41", units: [
    { floor: "1st Floor + Basement", size: 2014, buc: 17295637.9 },
    { floor: "2nd Floor + Basement", size: 2028, buc: 16995637.9 },
    { floor: "3rd Floor + Basement", size: 2084, buc: 16995637.9 },
    { floor: "4th Floor + Terrace", size: 2339, buc: 18195637.9 },
  ]},
  { type: "E1", plot: "176.83", units: [
    { floor: "1st Floor + Basement", size: 2058, buc: 17508108.95 },
    { floor: "2nd Floor + Basement", size: 2074, buc: 17208108.95 },
    { floor: "3rd Floor + Basement", size: 2131, buc: 17208108.95 },
    { floor: "4th Floor + Terrace", size: 2396, buc: 18391511.95 },
  ]},
  { type: "E2", plot: "176.05", units: [
    { floor: "1st Floor + Basement", size: 1962, buc: 17353999.5 },
    { floor: "2nd Floor + Basement", size: 1977, buc: 17053999.5 },
    { floor: "3rd Floor + Basement", size: 2031, buc: 17053999.5 },
    { floor: "4th Floor + Terrace", size: 2313, buc: 18253999.5 },
  ]},
  { type: "F", plot: "172.42", units: [
    { floor: "1st Floor + Basement", size: 1957, buc: 17091421.96 },
    { floor: "2nd Floor + Basement", size: 1972, buc: 16791421.96 },
    { floor: "3rd Floor + Basement", size: 2025, buc: 16791421.96 },
    { floor: "4th Floor + Terrace", size: 2294, buc: 17945244.96 },
  ]},
  { type: "G", plot: "171.79", units: [
    { floor: "1st Floor + Basement", size: 1915, buc: 16965530.1 },
    { floor: "2nd Floor + Basement", size: 1929, buc: 16665530.1 },
    { floor: "3rd Floor + Basement", size: 1982, buc: 16665530.1 },
    { floor: "4th Floor + Terrace", size: 2257, buc: 17865530.1 },
  ]},
];
const money = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
const faqs = [
  ["Where is JMS The Majestic located?", "The registered project location is Sector M-9, M-10, M-13 and M-14 of Manesar, within the revenue estate of villages Bans Haria and Bans Khusla, Tehsil Harsaru, District Gurugram, Haryana."],
  ["What is the HARERA registration number?", "The project is registered as GGM/966/698/2025/69 dated 3 July 2025, with project ID RERA-GRG-1964-2025. Verify the live record on the Haryana RERA website before booking."],
  ["What configurations are listed?", "The December 2026 price list lists 3 BHK units across Types A, B1–B3, C1–C6, D1–D2, E1–E2, F and G. The listed sizes range from 1,691 to 2,453 sq. ft."],
  ["What is the price of JMS The Majestic?", "The supplied December 2026 builder price list shows BUC amounts from approximately ₹1.48 crore to ₹1.86 crore across the listed units. GST, PLC, IFMS, possession, stamp duty, registration and other applicable charges are additional."],
  ["Does JMS The Majestic advertise a 10:90 payment plan?", "The JMS Group promotional creative supplied to Shubh Estate Brokers displays a 10:90 payment plan. The creative does not specify the exact booking amount, qualifying units, offer validity or detailed payment triggers. Obtain the current signed offer letter and unit-specific payment schedule from the developer."],
  ["What is the registered completion date?", "The HARERA project filing records a likely completion date of 30 June 2028. This is the registered project timeline, not a guarantee of handover or occupation certificate."],
];
const amenities = [
  "Kids’ play area", "Swimming pool", "Banquet hall", "Jogging track",
  "Badminton court", "Basketball court", "Wellness centre", "Accent paving",
  "Shaded pavilion", "Landscaped central greens",
];

export const Route = createFileRoute("/jms-the-majestic-manesar-gurgaon-residences")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebPage", name: title, url: canonical, description },
          { "@type": "RealEstateAgent", name: CONTACT.name, url: SITE_ORIGIN, telephone: "+919911050561",
            address: { "@type": "PostalAddress", streetAddress: "15th Floor, Ocus Quantum Mall, Sector 51", addressLocality: "Gurugram", addressRegion: "Haryana", postalCode: "122003", addressCountry: "IN" } },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
            { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_ORIGIN}/projects-in-gurgaon` },
            { "@type": "ListItem", position: 3, name: "JMS The Majestic Manesar", item: canonical },
          ]},
          { "@type": "FAQPage", mainEntity: faqs.map(([name, answer]) => ({
            "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: answer }
          })) },
        ],
      }),
    }],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="overflow-hidden bg-background">
      <section className="surface-navy text-white">
        <div className="container-page grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-white/60">
              <Link to="/">Home</Link><span className="px-2">/</span>
              <Link to="/projects-in-gurgaon">Projects</Link><span className="px-2">/</span>
              <span>IMT Manesar</span>
            </nav>
            <Badge className="mt-7 border-gold/35 bg-gold/10 text-gold hover:bg-gold/10">
              HARERA Registered · IMT Manesar · Gurugram
            </Badge>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[.25em] text-gold">JMS Group · Low-rise residential floors</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">JMS The Majestic, Manesar</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
              Explore premium 3.5 BHK apartments with the 10:90 payment plan advertised in the supplied JMS Group creative, alongside project details, unit pricing and registered particulars.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="xl" variant="gold"><a href="#enquire">Enquire for fresh booking <ArrowRight /></a></Button>
              <Button asChild size="xl" variant="goldOutline">
                <a href={wa} target="_blank" rel="noreferrer" onClick={() => trackContact("whatsapp", "jms_majestic_hero")}>WhatsApp <MessageCircle /></a>
              </Button>
            </div>
            <p className="mt-4 text-xs text-white/55">10:90 offer advertised by JMS Group · Terms apply · Confirm eligible unit and written schedule</p>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6">
            <p className="eyebrow">Project snapshot</p>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ["Developer", "JMS Realty Developers LLP"],
                ["Configuration", "3 BHK"],
                ["Unit sizes", "1,691–2,453 sq. ft."],
                ["Plot areas", "151.66–179.32 sq. yd."],
                ["Project location", "IMT Manesar, Gurugram"],
                ["HARERA", "69 of 2025"],
              ].map(([label, value]) => <div key={label} className="rounded-2xl border border-white/10 p-4">
                <dt className="text-xs text-white/55">{label}</dt><dd className="mt-2 font-display text-lg">{value}</dd>
              </div>)}
            </dl>
          </div>
        </div>
      </section>


      <section className="border-y border-gold/30 bg-gold/5 py-14 sm:py-20">
        <div className="container-page grid items-center gap-8 lg:grid-cols-[1fr_.9fr]">
          <div>
            <Badge className="border-gold/40 bg-gold/10 text-navy hover:bg-gold/10">JMS Group advertised offer</Badge>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[.25em] text-gold">Featured payment proposition</p>
            <h2 className="mt-3 font-display text-4xl text-navy sm:text-5xl">10:90 Payment Plan*</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">The JMS Group creative supplied to Shubh Estate Brokers advertises a 10:90 payment plan and describes the homes as premium 3.5 BHK apartments. The supplied December 2026 unit price list separately labels its layouts as 3 BHK. Confirm the exact configuration and unit type covered by this offer in the developer’s current written documents. The offer is presented as 10% initially and 90% at the possession stage; exact payment triggers, validity, eligible inventory, taxes and exclusions remain subject to the developer’s written terms.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="xl" variant="gold"><a href="#enquire">Enquire for 10:90 offer <ArrowRight /></a></Button>
              <Button asChild size="xl" variant="outline"><a href={wa} target="_blank" rel="noreferrer" onClick={() => trackContact("whatsapp", "jms_1090_offer_detail")}>Request offer letter <MessageCircle /></a></Button>
            </div>
            <p className="mt-4 text-xs leading-6 text-muted-foreground">*As advertised in the supplied JMS Group creative. Terms and conditions apply. The advertisement does not specify the exact booking amount, qualifying units, offer expiry or detailed payment triggers. It describes 3.5 BHK apartments, while the supplied December 2026 price list labels the layouts 3 BHK. Obtain written clarification, the signed offer letter and unit-specific schedule from the developer.</p>
          </div>
          <div className="rounded-3xl bg-navy p-7 text-white shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-gold">10:90 split · illustrative</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5"><p className="text-xs text-white/65">Initial</p><p className="mt-2 font-display text-5xl">10%</p></div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5"><p className="text-xs text-white/65">At possession</p><p className="mt-2 font-display text-5xl">90%</p></div>
            </div>
            <p className="mt-5 text-sm leading-7 text-white/75">Confirm whether GST, PLC, IFMS, possession charges, stamp duty and registration are payable separately and whether the offer applies to your selected unit.</p>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="eyebrow">Registered project location</p>
            <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">The Majestic in IMT Manesar, Gurugram</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              The Haryana RERA filing identifies the project at Sector M-9, M-10, M-13 and M-14 of Manesar, Gurugram Manesar Urban Complex, within the revenue estate of villages Bans Haria and Bans Khusla, Tehsil Harsaru, District Gurugram, Haryana. This registered description is used here in preference to the inconsistent Sector 95A reference appearing in some marketing material.
            </p>
            <a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy underline underline-offset-4" href={reraUrl} target="_blank" rel="noreferrer"><MapPin className="size-4" /> View official HARERA project record</a>
          </div>
          <aside className="rounded-3xl border border-gold/25 bg-gold/5 p-7">
            <ShieldCheck className="size-7 text-gold" />
            <h2 className="mt-4 font-display text-2xl text-navy">Banking-grade buyer assistance</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Shubh Estate Brokers is an independent property advisory and brokerage firm. We assist buyers with unit comparison, cost-sheet review, home-loan coordination, document scrutiny and transaction support. We are not the developer.
            </p>
            <p className="mt-4 text-sm font-medium text-navy">Home loan up to 90% may be available, subject to lender policy, borrower eligibility and property approval.</p>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/25 py-14 sm:py-20">
        <div className="container-page">
          <p className="eyebrow">Layouts & configurations</p>
          <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">Compare all 3 BHK typologies</h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
            The supplied brochure contains architectural drawings for Types A–F, with separate stilt, basement, typical-floor and terrace plans. The December price list also includes Type G. Select a type below to compare the floor options and BUC figures. Ask us for the matching approved drawing and unit-specific availability before booking.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {layouts.map((layout) => <details key={layout.type} className="rounded-2xl border border-border bg-card p-5" open={layout.type === "A"}>
              <summary className="cursor-pointer list-none">
                <div className="flex items-center justify-between gap-3">
                  <div><p className="font-display text-xl text-navy">Type {layout.type}</p><p className="mt-1 text-sm text-muted-foreground">{layout.plot} sq. yd. plot · 3 BHK</p></div>
                  <Badge variant="outline">View unit options</Badge>
                </div>
              </summary>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[440px] text-left text-sm">
                  <thead><tr className="border-b text-muted-foreground"><th className="py-2 pr-3">Floor</th><th className="py-2 pr-3">Size (sq. ft.)</th><th className="py-2 text-right">BUC</th></tr></thead>
                  <tbody>{layout.units.map((unit) => <tr key={unit.floor} className="border-b last:border-0">
                    <td className="py-3 pr-3">{unit.floor}</td><td className="py-3 pr-3">{unit.size.toLocaleString("en-IN")}</td><td className="py-3 text-right font-semibold">{money(unit.buc)}</td>
                  </tr>)}</tbody>
                </table>
              </div>
            </details>)}
          </div>
          <div className="mt-8 rounded-3xl border border-gold/30 bg-card p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div><p className="eyebrow">Original architectural drawings</p><h3 className="mt-2 font-display text-2xl text-navy">Stilt, basement, typical-floor and terrace plans</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Open the project brochure filed with HARERA to inspect the architectural plan sheets. The user-supplied JMS brochure also contains the Type A–F plan drawings on pages 11–22.</p></div>
              <Button asChild variant="gold"><a href={reraBrochureUrl} target="_blank" rel="noreferrer">Open RERA-filed brochure <FileText /></a></Button>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-border">
                <img src="https://jmsgroup.co.in/the-majestic-manesar-gurgaon/images/webp/TYPE-B-STILT-PLAN_-RIGHT.webp" alt="JMS The Majestic Type B stilt parking and access plan" className="h-72 w-full bg-white object-contain" loading="lazy" />
                <figcaption className="p-3 text-sm text-muted-foreground">Type B – stilt-level plan · JMS Group project imagery</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-border">
                <img src="https://jmsmajesticpremium.com/front_assets/uploads/property/3bhk-floor-plan-jms-group-the-ma_21740.webp" alt="JMS The Majestic Type A stilt and basement plan" className="h-72 w-full bg-white object-contain" loading="lazy" />
                <figcaption className="p-3 text-sm text-muted-foreground">Type A – stilt and basement plan · JMS project imagery</figcaption>
              </figure>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-background">
              <div className="flex flex-col gap-2 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
                <div><p className="font-display text-lg text-navy">HARERA-filed brochure and plan sheets</p><p className="text-xs text-muted-foreground">Official filing document · Open in a new tab for full-screen viewing</p></div>
                <a className="text-sm font-semibold text-navy underline underline-offset-4" href={reraBrochureUrl} target="_blank" rel="noreferrer">Open full PDF</a>
              </div>
              <iframe title="JMS The Majestic HARERA-filed brochure and floor-plan sheets" src={reraBrochureUrl} className="h-[680px] w-full bg-white" loading="lazy" />
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Plan images are indicative brochure drawings. Confirm the unit-specific approved plan, dimensions, area basis and rights in the agreement for sale.</p>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <p className="eyebrow">December 2026 builder price list</p>
        <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">Unit-wise BUC pricing</h2>
        <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
          The figures below reproduce the BUC column in the price list supplied for December 2026. BUC is shown as stated by the builder; it should not be treated as the final all-inclusive acquisition cost.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border p-5"><p className="text-xs text-muted-foreground">Lowest listed BUC</p><p className="mt-2 font-display text-2xl text-navy">₹1.48 Cr*</p></div>
          <div className="rounded-2xl border border-border p-5"><p className="text-xs text-muted-foreground">Highest listed BUC</p><p className="mt-2 font-display text-2xl text-navy">₹1.86 Cr*</p></div>
          <div className="rounded-2xl border border-border p-5"><p className="text-xs text-muted-foreground">Listed unit sizes</p><p className="mt-2 font-display text-2xl text-navy">1,691–2,453 sq. ft.</p></div>
        </div>
        <div className="mt-6 rounded-2xl border border-border bg-secondary/20 p-5">
          <h3 className="font-display text-xl text-navy">Additional charges and PLC</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ["24-metre road", "10% of BUC / Total Price"],
              ["Corner", "10% of BUC / Total Price"],
              ["Highest PLC", "16% of BUC / Total Price"],
              ["Green", "5% of BUC / Total Price"],
            ].map(([name, value]) => <div key={name} className="flex justify-between gap-4 border-b border-border py-2 text-sm"><span>{name}</span><strong>{value}</strong></div>)}
          </div>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">GST, possession charges, IFMS, stamp duty, registration charges and other applicable charges are additional as stated in the supplied price list. PLC applicability is unit-specific and must be confirmed in the written cost sheet.</p>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">*The displayed range is rounded for quick reference. Exact unit-wise BUC amounts are shown in the expandable typology tables above. Price list dated December 2026; confirm current validity and fresh inventory with the developer.</p>
      </section>

      <section className="border-y border-border bg-secondary/25 py-14 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div><p className="eyebrow">Payment options</p><h2 className="mt-3 font-display text-3xl text-navy">Construction-linked plan</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">As reproduced from the supplied December price list. The first instalment is ₹5 lakh, stated as not more than 10% of BUC / Total Price.</p>
            <ol className="mt-5 space-y-3 text-sm">
              {[
                ["Booking", "₹5 lakh"],
                ["Within 30 days / agreement for sale registration", "Up to 30% of BUC / Total Price, inclusive of the ₹5 lakh booking amount"],
                ["Completion of basement", "10%"],
                ["Completion of 1st floor slab", "10%"],
                ["Completion of 2nd floor slab", "10%"],
                ["Completion of 3rd floor slab", "10%"],
                ["Completion of 4th floor slab", "10%"],
                ["Internal plaster", "5%"],
                ["Flooring", "5%"],
                ["Offer of possession", "10% of BUC + possession, stamp duty, registration and other applicable charges"],
              ].map(([stage, amount]) => <li key={stage} className="flex justify-between gap-4 border-b border-border pb-3"><span>{stage}</span><strong className="text-right">{amount}</strong></li>)}
            </ol>
          </div>
          <div><p className="eyebrow">Alternative payment option</p><h2 className="mt-3 font-display text-3xl text-navy">Possession-linked plan</h2>
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">At booking</p><p className="mt-1 font-display text-2xl text-navy">₹10 lakh</p><p className="mt-1 text-xs text-muted-foreground">Not more than 10% of BUC / Total Price, as per list</p></div>
              <div className="rounded-2xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Within 30 days / agreement for sale registration</p><p className="mt-1 font-display text-2xl text-navy">Up to 35%</p><p className="mt-1 text-xs text-muted-foreground">Inclusive of the ₹10 lakh booking amount</p></div>
              <div className="rounded-2xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">On offer of possession</p><p className="mt-1 font-display text-2xl text-navy">65%</p><p className="mt-1 text-xs text-muted-foreground">Plus stamp duty, registration and other applicable charges</p></div>
            </div>
            <p className="mt-5 text-xs leading-6 text-muted-foreground">The construction-linked and possession-linked schedules shown here are reproduced from the supplied December 2026 price list. The separate 10:90 offer is advertised in the JMS Group creative supplied to us and is subject to its own current written terms. Do not assume these schedules can be combined. Obtain the signed offer letter, unit-specific payment schedule and agreement for sale from the developer. Do not pay into an individual or broker account.</p>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <p className="eyebrow">Amenities from the supplied brochure</p>
        <h2 className="mt-3 font-display text-3xl text-navy">Community amenities</h2>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {amenities.map((item) => <div key={item} className="rounded-2xl border border-border bg-card p-4 text-sm"><CheckCircle2 className="size-5 text-gold" /><p className="mt-3">{item}</p></div>)}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Amenities are listed as presented in the supplied marketing brochure; confirm the approved amenities schedule, specifications and delivery obligations in the agreement and project documents.</p>
      </section>

      <section className="surface-navy py-14 text-white sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div><p className="eyebrow">Regulatory information</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">Check the project record before booking</h2>
            <p className="mt-5 leading-7 text-white/70">The official Haryana RERA record identifies JMS Realty Developers LLP as promoter and records the project as approved with registration certificate uploaded.</p>
            <a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold underline underline-offset-4" href={reraUrl} target="_blank" rel="noreferrer">Open HARERA record <ArrowRight className="size-4" /></a>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6">
            <dl className="grid gap-4 sm:grid-cols-2">
              {[
                ["Project", "JMS Group The Majestic"],
                ["Promoter", "JMS Realty Developers LLP"],
                ["Registration", "GGM/966/698/2025/69"],
                ["Project ID", "RERA-GRG-1964-2025"],
                ["Registration date", "3 July 2025"],
                ["Registered likely completion", "30 June 2028"],
              ].map(([label, value]) => <div key={label}><dt className="text-xs text-white/55">{label}</dt><dd className="mt-1 font-medium">{value}</dd></div>)}
            </dl>
            <p className="mt-5 text-xs leading-6 text-white/55">The completion date is the likely completion date recorded in the RERA filing. It is not a representation of actual completion, possession or occupation-certificate status.</p>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="eyebrow">Buyer questions</p><h2 className="mt-3 font-display text-3xl text-navy">JMS The Majestic FAQs</h2></div>
          <div className="space-y-3">{faqs.map(([q, a]) => <details key={q} className="rounded-2xl border border-border bg-card p-5"><summary className="cursor-pointer font-display text-lg text-navy">{q}</summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{a}</p></details>)}</div>
        </div>
      </section>

      <section id="enquire" className="container-page scroll-mt-24 py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_.85fr]">
          <div><p className="eyebrow">Fresh booking enquiry</p><h2 className="mt-3 font-display text-4xl text-navy">Request fresh inventory and a site visit</h2>
            <p className="mt-5 leading-7 text-muted-foreground">Tell us your preferred floor, typology and budget. We will request the latest builder-confirmed fresh inventory and help you assess the BUC, PLC, additional charges, payment schedule, documents and home-loan options.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="gold"><a href={wa} target="_blank" rel="noreferrer" onClick={() => trackContact("whatsapp", "jms_majestic_enquiry")}>WhatsApp <MessageCircle /></a></Button>
              <Button asChild variant="navy"><a href={CONTACT.phoneHref} onClick={() => trackContact("phone", "jms_majestic_enquiry")}>Call {CONTACT.phone} <Phone /></a></Button>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card p-7 shadow-sm"><EnquiryForm interest="JMS The Majestic Manesar - Fresh Booking" compact includeRequirements /></div>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="rounded-3xl border border-gold/30 bg-gold/5 p-7 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <p className="eyebrow">Explore the wider location story</p>
            <h2 className="mt-2 font-display text-2xl text-navy">Low Budget Luxury Floors in Gurgaon – JMS Manesar</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">Read our separate guide to Manesar's established corporate and industrial ecosystem, notified Global City plans, proposed metro corridor and the proposed Pachgaon entertainment destination — with current-status caveats.</p>
          </div>
          <a className="mt-5 inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy underline underline-offset-4 sm:mt-0" href="/lowbudget-luxury-floors-gurgaon-jms">Explore the location guide <ArrowRight className="size-4" /></a>
        </div>
      </section>

      <section className="container-page pb-16 text-xs leading-6 text-muted-foreground">
        <h2 className="font-semibold text-foreground">Important information and buyer verification</h2>
        <p className="mt-2">Project facts and registered location are taken from the Haryana RERA record. Unit sizes, BUC and PLC are transcribed from the builder price list supplied for December 2026. The 10:90 payment plan is shown in the JMS Group promotional creative supplied to us and is subject to current written terms and conditions. Amenities and plan references are from the supplied project brochure. Prices and availability can change; fresh inventory must be reconfirmed in writing. BUC is not the final all-inclusive cost. GST, PLC, IFMS, possession charges, stamp duty, registration and other applicable charges may be payable. The RERA likely completion date is not a guarantee of handover. Images and plans are indicative; verify the approved unit-specific drawings, area definitions, specifications, title documents and agreement for sale before booking. Shubh Estate Brokers is an independent advisory and brokerage firm and is not the developer.</p>
        <p className="mt-3"><a className="underline" href={officialProjectUrl} target="_blank" rel="noreferrer">JMS Group official project information</a> · <a className="underline" href={reraUrl} target="_blank" rel="noreferrer">HARERA registration record</a></p>
        <div className="mt-5 rounded-2xl border border-border p-5">{LOAN_DISCLAIMER}</div>
      </section>
    </main>
  );
}
