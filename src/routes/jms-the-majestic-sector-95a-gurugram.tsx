import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { CONTACT, LOAN_DISCLAIMER } from "@/data/site";
import { trackContact } from "@/lib/analytics";
import { SITE_ORIGIN } from "@/lib/seo";

const PAGE_PATH = "/jms-the-majestic-sector-95a-gurugram";
const canonical = `${SITE_ORIGIN}${PAGE_PATH}`;
const title = "JMS The Majestic Sector 95A Gurugram | Project Details & Enquiry";
const description =
  "Explore JMS Group The Majestic in Sector 95A, Gurugram. Review brochure-listed amenities, low-rise residences, Type A–F layouts, location highlights and request current price and availability.";
const whatsappUrl = `${CONTACT.whatsapp}?text=${encodeURIComponent("Hello, I am interested in JMS Group The Majestic, Sector 95A, Gurugram. Please share the latest price, available units, floor plans, RERA details and site visit options.")}`;

const facts = [
  ["Project", "JMS Group – The Majestic"],
  ["Location", "Sector 95A, Gurugram"],
  ["Positioning", "Low-rise regal living"],
  ["Layouts", "Type A to Type F"],
  ["Floor formats", "Stilt, basement, typical & terrace"],
  ["Price", "Request current price"],
] as const;

const amenities = [
  "Kids play area",
  "Swimming pool",
  "Banquet hall",
  "Jogging track",
  "Badminton court",
  "Basketball court",
  "Wellness centre",
  "Accent paving",
  "Shaded pavilion",
] as const;

const homeFeatures = [
  "Modular kitchen",
  "Chimney and hob",
  "Microwave",
  "Water purifier provision",
  "Digital lock",
  "Air conditioning",
  "Wardrobes",
  "Water purifier and geyser",
  "Vanity",
  "LED lights and fans",
] as const;

const faqs = [
  ["Where is JMS The Majestic located?", "The supplied JMS Group brochure identifies The Majestic at Sector 95A, Gurugram. Buyers should confirm the exact site location and pin with the developer before a visit."],
  ["What type of residential project is The Majestic?", "The brochure positions the project as low-rise regal living and presents multiple residential layout options."],
  ["Which floor-plan types are shown?", "The brochure includes Type A, Type B, Type C, Type D, Type E and Type F layouts, with stilt, basement, typical-floor and terrace drawings."],
  ["What amenities are shown in the brochure?", "The brochure lists a kids play area, swimming pool, banquet hall, jogging track, badminton court, basketball court, wellness centre, accent paving and shaded pavilion."],
  ["What is the current price of JMS The Majestic?", "The brochure supplied for this page does not provide a current price list. Request a fresh, unit-specific quotation covering the complete cost and payment schedule."],
  ["What are the apartment sizes and configurations?", "The brochure pages available to us show Type A–F layouts, but do not provide a clearly verifiable configuration and area schedule in the extracted material. Ask for the latest approved unit schedule."],
  ["What is the RERA registration number?", "The supplied brochure does not establish a RERA registration number. Buyers should obtain the registration details and verify the project record on the Haryana RERA portal before making a payment."],
  ["What is the possession date?", "A possession or completion date is not confirmed by the supplied brochure. Verify the current RERA timeline and the written allotment documents."],
  ["Can Shubh Estate Brokers help with home loans?", "Shubh Estate Brokers can assist with lender discussions and home-loan structuring. Any loan is subject to the lender's project approval, borrower eligibility and documentation."],
  ["Is Shubh Estate Brokers the developer?", "No. Shubh Estate Brokers is an independent real-estate advisory and brokerage firm. JMS Group is identified as the project group in the supplied brochure."],
] as const;

export const Route = createFileRoute("/jms-the-majestic-sector-95a-gurugram")({
  head: () => ({
    meta: [
      { title: `${title} | Shubh Estate Brokers` },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              name: title,
              description,
              url: canonical,
              about: {
                "@type": "ApartmentComplex",
                name: "JMS Group The Majestic",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Gurugram",
                  addressRegion: "Haryana",
                  addressCountry: "IN",
                  streetAddress: "Sector 95A",
                },
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
                { "@type": "ListItem", position: 2, name: "Projects in Gurgaon", item: `${SITE_ORIGIN}/projects-in-gurgaon` },
                { "@type": "ListItem", position: 3, name: "JMS The Majestic Sector 95A", item: canonical },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map(([name, answer]) => ({
                "@type": "Question",
                name,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ],
        }),
      },
    ],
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
              <span>Sector 95A</span>
            </nav>
            <Badge className="mt-7 border-gold/35 bg-gold/10 text-gold hover:bg-gold/10">
              JMS Group · Sector 95A · Gurugram
            </Badge>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[.25em] text-gold">
              Low-rise regal living
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">
              JMS Group<br />The Majestic
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
              A brochure-led project overview for buyers exploring low-rise living in Sector 95A, Gurugram — with layouts, lifestyle facilities and a clear route to request verified project information.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="xl" variant="gold"><a href="#enquire">Request price & availability <ArrowRight /></a></Button>
              <Button asChild size="xl" variant="goldOutline">
                <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackContact("whatsapp", "jms_majestic_95a_hero")}>
                  WhatsApp <MessageCircle />
                </a>
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6">
            <p className="eyebrow">Project snapshot</p>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 p-4">
                  <dt className="text-xs text-white/55">{label}</dt>
                  <dd className="mt-2 font-display text-lg">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="eyebrow">Project overview</p>
            <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">A regal low-rise residential address</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              The JMS Group brochure presents The Majestic as a low-rise residential development and describes it as “The New Address of Royalty”. Its visual presentation highlights landscaped common areas, contemporary residences and a curated set of community amenities.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              The brochure's location page identifies Sector 95A, Gurugram. Exact site coordinates, current construction status, approvals and statutory disclosures should be checked against the latest developer documents before a purchase decision.
            </p>
          </div>
          <aside className="rounded-3xl border border-gold/25 bg-gold/5 p-7">
            <ShieldCheck className="size-7 text-gold" />
            <h2 className="mt-4 font-display text-2xl text-navy">Banking-grade property review</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Shubh Estate Brokers can help buyers assess the quoted price, compare financing options, coordinate document checks and understand the transaction before committing.
            </p>
            <p className="mt-4 text-sm font-medium text-navy">Home-loan assistance is subject to lender policy, borrower eligibility and project documentation.</p>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/25 py-14 sm:py-20">
        <div className="container-page">
          <p className="eyebrow">Lifestyle amenities</p>
          <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">Facilities shown in the project brochure</h2>
          <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">The following amenities are listed in the supplied brochure. Confirm final scope, specifications and delivery commitments in the current agreement and sanctioned project documents.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-card p-5">
                <CheckCircle2 className="size-5 text-gold" /><p className="mt-3 text-sm font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <p className="eyebrow">Home comforts</p>
        <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">Features highlighted by JMS Group</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">The brochure's lifestyle and specification pages mention the following fittings and conveniences. The final unit-wise specification should prevail.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {homeFeatures.map((item) => <div key={item} className="rounded-xl bg-muted p-4 text-sm">{item}</div>)}
        </div>
      </section>

      <section className="surface-navy py-14 text-white sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Layouts & floor plans</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Explore Type A to Type F</h2>
            <p className="mt-5 leading-7 text-white/70">
              The brochure contains separate layout drawings for Types A, B, C, D, E and F. It shows stilt, basement, typical-floor and terrace layouts. Ask us for the relevant plan and the latest area statement for the unit you are considering.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {["Type A", "Type B", "Type C", "Type D", "Type E", "Type F"].map((type) => (
              <div key={type} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="font-display text-2xl">{type}</p>
                <p className="mt-2 text-sm text-white/60">Stilt · Basement · Typical · Terrace plans shown in brochure</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Location</p>
            <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">Sector 95A, Gurugram</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              The brochure's strategic-location and location-map pages refer to access towards NH-48, KMP Expressway and the wider Gurugram growth corridor. Treat the brochure's travel-time and proposed-infrastructure references as indicative only; confirm the actual route, distance and operational status independently.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <MapPin className="mt-1 size-5 shrink-0 text-gold" />
              <div><p className="font-medium text-navy">Site location confirmation</p><p className="mt-1 text-sm leading-6 text-muted-foreground">Request the exact Google Maps pin and project approach route before scheduling a visit.</p></div>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card p-7">
            <p className="eyebrow">Price & availability</p>
            <h3 className="mt-3 font-display text-2xl text-navy">Request the latest unit-wise offer</h3>
            <p className="mt-4 leading-7 text-muted-foreground">The supplied brochure does not establish a current price list, unit sizes, RERA number or possession date. We will help you obtain the latest written details rather than publish unverified figures.</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {["Current base price and complete cost sheet", "Available unit types and area statement", "Payment schedule and additional charges", "RERA registration and approval documents", "Construction and possession status"].map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="size-4 shrink-0 text-gold" />{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/25 py-14 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="eyebrow">Buyer questions</p><h2 className="mt-3 font-display text-3xl text-navy">JMS The Majestic FAQ</h2></div>
          <div className="space-y-3">
            {faqs.map(([q, a]) => <details key={q} className="rounded-2xl border border-border bg-card p-5"><summary className="cursor-pointer font-display text-lg text-navy">{q}</summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{a}</p></details>)}
          </div>
        </div>
      </section>

      <section id="enquire" className="container-page scroll-mt-24 py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_.85fr]">
          <div>
            <p className="eyebrow">Private enquiry</p>
            <h2 className="mt-3 font-display text-4xl text-navy">Discuss JMS The Majestic</h2>
            <p className="mt-5 leading-7 text-muted-foreground">Tell us your preferred layout, budget and buying timeline. We can coordinate current pricing, documents and a site visit.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="gold"><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackContact("whatsapp", "jms_majestic_95a_enquiry")}>WhatsApp <MessageCircle /></a></Button>
              <Button asChild variant="navy"><a href={CONTACT.phoneHref} onClick={() => trackContact("phone", "jms_majestic_95a_enquiry")}>Call {CONTACT.phone} <Phone /></a></Button>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card p-7 shadow-sm">
            <EnquiryForm interest="JMS The Majestic Sector 95A Gurugram" compact includeRequirements />
          </div>
        </div>
      </section>

      <section className="container-page pb-16 text-xs leading-6 text-muted-foreground">
        <p>Project information on this page is based primarily on the JMS Group brochure supplied to Shubh Estate Brokers. Images, plans, specifications, amenities, approvals, prices, inventory and timelines must be reconfirmed with the developer. Shubh Estate Brokers is an independent property advisory and is not the developer.</p>
        <div className="mt-3">{LOAN_DISCLAIMER}</div>
      </section>
    </main>
  );
}
