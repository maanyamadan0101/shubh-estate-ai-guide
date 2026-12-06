import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CheckCircle2, MapPin, MessageCircle, ShieldCheck, TrainFront } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { CONTACT } from "@/data/site";
import { trackContact } from "@/lib/analytics";
import { SITE_ORIGIN } from "@/lib/seo";

const PATH = "/lowbudget-luxury-floors-gurgaon-jms";
const canonical = `${SITE_ORIGIN}${PATH}`;
const title = "JMS The Majestic 10:90 Payment Plan | Luxury Floors Gurgaon";
const description =
  "Explore the advertised 10:90 payment plan at JMS The Majestic, Manesar, Gurugram. View 3.5 BHK apartments, builder pricing, offer conditions and fresh-booking details.";
const projectPath = "/jms-the-majestic-manesar-gurgaon-residences";
const reraUrl = "https://haryanarera.gov.in/view_project/searchprojectDetail/3501";
const globalCityGazette = "https://egazette.servantsofknowledge.in/details/in.gazette.haryana.2026-11-30.Extra-Ordinary_4-84-2026-4CI/";
const globalCityReport = "https://www.hindustantimes.com/cities/gurugram-news/haryana-notifies-406-hectare-global-city-in-gurugram-as-mixed-land-use-zone-101796235989567.html";
const disneylandReport = "https://www.hindustantimes.com/cities/gurugram-news/manesar-to-get-a-disneyland-saini-101751565062554-amp.html";
const metroRelease = "https://prms.prharyana.gov.in/press-release/5841";
const marutiSource = "https://www.marutisuzuki.com/corporate/media/press-releases/2024/april/maruti-suzuki-expands-manufacturing-capability-at-manesar-plant-09042024";
const hondaSource = "https://global.honda/en/about/group/manufacturing-facilities/index.html";
const densoSource = "https://www.denso.com/in/en/about-us/company-information/dnha/";
const whatsappUrl = `${CONTACT.whatsapp}?text=${encodeURIComponent("Hello, I am exploring low-budget luxury floors in Gurgaon and fresh booking at JMS The Majestic, Manesar. Please share current availability, full cost sheet, floor plans and site visit details.")}`;

const faqs = [
  ["Where can I find low-budget luxury floors in Gurgaon near Manesar?", "JMS The Majestic is a 3 BHK low-rise floor project in the registered Manesar location, Gurugram. Buyers should compare its unit size, floor position, BUC, PLC and total acquisition cost before deciding whether it fits their budget."],
  ["What is the price of JMS The Majestic Manesar?", "The supplied December 2026 builder price list shows unit-wise BUC figures of approximately ₹1.48 crore to ₹1.86 crore. These are not all-inclusive prices. GST, PLC, IFMS, possession charges, stamp duty, registration and other applicable charges may be additional."],
  ["Is fresh booking available at JMS The Majestic?", "This page is intended for fresh-booking enquiries. Availability is not guaranteed by this website and must be confirmed in writing with the developer for the exact unit and floor."],
  ["Is Global City coming up near Manesar?", "Haryana's 30 November 2026 notification formally includes a 406-hectare Global City mixed-use zone in the Gurugram-Manesar Urban Complex plan, covering Sectors 36, 36B, 37 and 37B. Its development is planned by HSIIDC. It is a separate development and not part of JMS The Majestic."],
  ["Is Disneyland confirmed in Manesar?", "Haryana publicly announced a proposed 500-acre entertainment destination near Pachgaon Chowk in July 2025. It should be treated as a proposal, not an operational park, confirmed Disney-branded investment or guaranteed development."],
  ["Will the proposed metro connect Manesar?", "The Haryana Government's September 2026 update described a proposed 35.25-km Sector 56–Panchgaon corridor with 28 stations, including IMT Manesar and Global City. The revised DPR was being finalised; this is not an operational metro service."],
  ["Which companies operate in the Manesar industrial area?", "Examples include Maruti Suzuki's Manesar manufacturing facility, Honda Motorcycle & Scooter India's Manesar plant and DENSO Haryana in IMT Manesar. These are examples of the existing employment ecosystem, not a promise of jobs or rental returns."],
];

export const Route = createFileRoute("/lowbudget-luxury-floors-gurgaon-jms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { name: "keywords", content: "low budget luxury floors Gurgaon, affordable luxury floors Gurgaon, luxury floors near Manesar, 3 BHK floors IMT Manesar, JMS The Majestic Manesar, JMS floors price, property near Global City Gurugram, homes near Manesar industrial area" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: `${SITE_ORIGIN}/shubh-estate-logo.png` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebPage", name: title, url: canonical, description, about: { "@type": "Residence", name: "JMS The Majestic, Manesar" } },
          { "@type": "RealEstateAgent", name: CONTACT.name, url: SITE_ORIGIN, telephone: "+919911050561",
            address: { "@type": "PostalAddress", streetAddress: "15th Floor, Ocus Quantum Mall, Sector 51", addressLocality: "Gurugram", addressRegion: "Haryana", postalCode: "122003", addressCountry: "IN" } },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
            { "@type": "ListItem", position: 2, name: "Projects in Gurgaon", item: `${SITE_ORIGIN}/projects-in-gurgaon` },
            { "@type": "ListItem", position: 3, name: "Low Budget Luxury Floors Gurgaon – JMS", item: canonical },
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
        <div className="container-page grid min-h-[560px] items-center gap-10 py-16 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-white/60">
              <Link to="/">Home</Link><span className="px-2">/</span>
              <Link to="/projects-in-gurgaon">Projects in Gurgaon</Link><span className="px-2">/</span>
              <span>Luxury Floors near Manesar</span>
            </nav>
            <Badge className="mt-7 border-gold/35 bg-gold/10 text-gold hover:bg-gold/10">JMS The Majestic · IMT Manesar · Gurugram</Badge>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[.25em] text-gold">Value-led low-rise living</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Low-Budget Luxury Floors in Gurgaon, near Manesar</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Explore the advertised 10:90 payment plan at JMS The Majestic, Manesar — a low initial payment proposition for eligible 3.5 BHK apartments, subject to the developer’s offer terms. Review the project, pricing and written payment conditions before booking.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="xl" variant="gold"><a href="#enquire">Check fresh booking <ArrowRight /></a></Button>
              <Button asChild size="xl" variant="goldOutline"><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackContact("whatsapp", "lowbudget_jms_hero")}>WhatsApp <MessageCircle /></a></Button>
            </div>
            <p className="mt-4 text-xs text-white/55">10:90 offer as displayed in the supplied JMS Group creative. Eligibility, validity, due dates and applicable charges must be confirmed in the developer’s current written offer. Live inventory subject to confirmation.</p>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-5 grid grid-cols-2 gap-3">
              {[
                ["Project", "JMS The Majestic"],
                ["Location", "Manesar, Gurugram"],
                ["Configuration", "3 BHK floors"],
                ["Unit size", "1,691–2,453 sq. ft."],
                ["Floor choices", "Basement / terrace options"],
                ["Booking", "Fresh enquiry"],
              ].map(([label, value]) => <div key={label} className="rounded-2xl border border-white/10 p-4"><dt className="text-xs text-white/55">{label}</dt><dd className="mt-2 font-display text-base">{value}</dd></div>)}
            </dl>
            <p className="mt-4 text-xs leading-5 text-white/55">Unit sizes and typologies refer to the supplied December 2026 builder price list. Confirm the unit-specific approved plan and area basis.</p>
          </div>
        </div>
      </section>


      <section className="border-y border-gold/30 bg-gold/5 py-14 sm:py-20">
        <div className="container-page grid items-center gap-8 lg:grid-cols-[1fr_.9fr]">
          <div>
            <Badge className="border-gold/40 bg-gold/10 text-navy hover:bg-gold/10">Featured JMS Group offer</Badge>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[.25em] text-gold">A payment plan designed to ease the upfront outlay</p>
            <h2 className="mt-3 font-display text-4xl text-navy sm:text-5xl">10:90 Payment Plan*</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">Pay 10% initially and the balance 90% at the possession stage, as advertised in the JMS Group creative supplied to us. The exact booking amount, qualifying inventory, payment trigger, offer validity and conditions must be confirmed in the developer’s signed offer and agreement.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="xl" variant="gold"><a href="#enquire">Check 10:90 eligibility <ArrowRight /></a></Button>
              <Button asChild size="xl" variant="outline"><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackContact("whatsapp", "jms_1090_offer")}>Get written offer details <MessageCircle /></a></Button>
            </div>
            <p className="mt-4 text-xs leading-6 text-muted-foreground">*Promotional offer shown in the supplied JMS Group advertisement. Terms and conditions apply. Not a blanket assurance for every unit or buyer. Obtain the current unit-specific payment schedule directly from the developer before paying or signing.</p>
          </div>
          <div className="rounded-3xl bg-navy p-7 text-white shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-gold">Illustration only</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5"><p className="text-xs text-white/65">Initial payment</p><p className="mt-2 font-display text-5xl">10%</p></div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5"><p className="text-xs text-white/65">At possession</p><p className="mt-2 font-display text-5xl">90%</p></div>
            </div>
            <p className="mt-5 text-sm leading-7 text-white/75">Ask for the official offer letter and unit-wise cost sheet. Check whether taxes, PLC, IFMS, possession charges, stamp duty and registration are outside the advertised split.</p>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="eyebrow">The residential proposition</p>
            <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">A low-rise 3 BHK option in the Manesar–Gurugram growth belt</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              JMS The Majestic is a residential floor project in the Manesar area of Gurugram. Its supplied builder price list covers 3 BHK layouts across multiple typologies, with different floor positions, basement configurations and terrace options. For buyers comparing luxury floors in Gurgaon, the decision should be based on the exact floor, usable layout, plot, total cost and project documentation — not the headline BUC alone. Many buyers also search online for independent floors in Gurgaon or low-rise independent floors in Gurgaon; verify the legal nature of the unit, land share, access, common areas and rights in the registered project documents rather than assuming these terms are interchangeable.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              The project’s registered location is described in the Haryana RERA record as Sector M-9, M-10, M-13 and M-14 of Manesar, within the revenue estate of villages Bans Haria and Bans Khusla, Tehsil Harsaru, District Gurugram, Haryana. Verify the site address and unit details against the allotment and agreement documents.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
              <a className="text-navy underline underline-offset-4" href={reraUrl} target="_blank" rel="noreferrer">Check HARERA record</a>
              <Link className="text-navy underline underline-offset-4" to={projectPath}>View full JMS project details</Link>
            </div>
          </div>
          <aside className="rounded-3xl border border-gold/25 bg-gold/5 p-7">
            <ShieldCheck className="size-7 text-gold" />
            <h3 className="mt-4 font-display text-2xl text-navy">A decision, not just a site visit</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">Shubh Estate Brokers provides independent buyer assistance: compare floor options, review the builder cost sheet, coordinate home-loan eligibility and organise document scrutiny before you commit.</p>
            <p className="mt-4 text-sm font-medium text-navy">Home loan up to 90% may be available, subject to lender policy, borrower eligibility, valuation and project approval.</p>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/25 py-14 sm:py-20">
        <div className="container-page">
          <p className="eyebrow">Why this micro-market matters</p>
          <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">Manesar: an established industrial base with planned urban expansion</h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">The strongest location argument is not a speculative promise. It is the combination of companies already operating in the Manesar employment cluster and separately notified or proposed infrastructure and mixed-use projects across the wider Gurugram–Manesar region.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-border bg-card p-6">
              <Building2 className="size-6 text-gold" />
              <h3 className="mt-3 font-display text-xl text-navy">Existing corporate and manufacturing ecosystem</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">IMT Manesar already hosts major manufacturing operations. Maruti Suzuki reported Manesar plant capacity of 9 lakh vehicles per year after adding an assembly line in April 2024. Honda Motorcycle & Scooter India identifies its first plant and head office at Manesar, while DENSO lists its Haryana manufacturing facility in Sector 3, IMT Manesar.</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><CheckCircle2 className="mr-2 inline size-4 text-gold" />Maruti Suzuki – Manesar manufacturing facility</li>
                <li><CheckCircle2 className="mr-2 inline size-4 text-gold" />Honda Motorcycle & Scooter India – Manesar plant</li>
                <li><CheckCircle2 className="mr-2 inline size-4 text-gold" />DENSO Haryana – Sector 3, IMT Manesar</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
                <a className="underline underline-offset-4" href={marutiSource} target="_blank" rel="noreferrer">Maruti source</a>
                <a className="underline underline-offset-4" href={hondaSource} target="_blank" rel="noreferrer">Honda source</a>
                <a className="underline underline-offset-4" href={densoSource} target="_blank" rel="noreferrer">DENSO source</a>
              </div>
            </article>
            <article className="rounded-2xl border border-border bg-card p-6">
              <MapPin className="size-6 text-gold" />
              <h3 className="mt-3 font-display text-xl text-navy">Global City, Gurugram</h3>
              <Badge className="mt-2" variant="outline">Notified mixed-use zone</Badge>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">A Haryana Government notification dated 30 November 2026 includes 406 hectares across Sectors 36, 36B, 37 and 37B as the Global City mixed-use zone, with 300 FAR. Permitted uses include industrial, commercial, residential, institutional, recreation and entertainment. HSIIDC is the designated government development agency. This is a separate large-scale development, not part of JMS The Majestic.</p>
              <a className="mt-4 inline-block text-xs font-semibold underline underline-offset-4" href={globalCityGazette} target="_blank" rel="noreferrer">Read Haryana Gazette notification</a>
              <a className="ml-4 inline-block text-xs font-semibold underline underline-offset-4" href={globalCityReport} target="_blank" rel="noreferrer">Read project update</a>
            </article>
            <article className="rounded-2xl border border-border bg-card p-6">
              <TrainFront className="size-6 text-gold" />
              <h3 className="mt-3 font-display text-xl text-navy">Proposed Sector 56–Panchgaon metro corridor</h3>
              <Badge className="mt-2" variant="outline">DPR finalisation stage in Sep 2026 update</Badge>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">Haryana's 11 September 2026 update described a proposed 35.25-km corridor with 28 stations, planned to connect Sector 56, Global City, New Gurugram, IMT Manesar and Panchgaon. Officials were directed to finalise the revised DPR. It is a proposed corridor, not a functioning metro line or a confirmed station-side benefit for this project.</p>
              <a className="mt-4 inline-block text-xs font-semibold underline underline-offset-4" href={metroRelease} target="_blank" rel="noreferrer">Read Haryana Government update</a>
            </article>
            <article className="rounded-2xl border border-border bg-card p-6">
              <MapPin className="size-6 text-gold" />
              <h3 className="mt-3 font-display text-xl text-navy">Proposed entertainment destination near Pachgaon</h3>
              <Badge className="mt-2" variant="outline">Proposal announced in July 2025</Badge>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">The Haryana Chief Minister publicly discussed a proposed 500-acre entertainment destination near Pachgaon Chowk, Manesar, in July 2025. Media reports referred to it as a Disneyland proposal. No claim is made here that Disney has committed, the park has been approved for construction, or a delivery date is fixed. Buyers should treat it as a proposal only.</p>
              <a className="mt-4 inline-block text-xs font-semibold underline underline-offset-4" href={disneylandReport} target="_blank" rel="noreferrer">Read report on the proposal</a>
            </article>
          </div>
          <p className="mt-6 text-xs leading-6 text-muted-foreground">Regional developments can influence long-term interest, but they do not guarantee property appreciation, rental income, employment, construction completion or improved travel times. Check current government notifications and approvals before relying on any proposed project.</p>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="eyebrow">Price transparency</p><h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">What does a JMS floor cost?</h2>
            <p className="mt-4 leading-7 text-muted-foreground">The supplied December 2026 builder price list shows unit-wise BUC figures from approximately ₹1.48 crore to ₹1.86 crore, depending on typology and floor. The BUC figure is not the final payable amount.</p>
            <p className="mt-4 leading-7 text-muted-foreground">PLC, GST, IFMS, possession-related charges, stamp duty, registration and other applicable costs must be added as per the latest signed builder cost sheet. Ask for the exact unit-wise breakup before comparing projects.</p>
            <Link className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy underline underline-offset-4" to={projectPath}>See all 16 typologies and unit-wise BUC pricing <ArrowRight className="size-4" /></Link>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="eyebrow">Buyer checklist</p>
            <h3 className="mt-2 font-display text-2xl text-navy">Compare the complete purchase cost</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {["Basic Unit Cost (BUC)", "Floor and typology", "Preferential Location Charges (PLC)", "GST and statutory levies", "IFMS and possession charges", "Stamp duty and registration", "Payment milestones and interest", "Home-loan eligibility and margin"].map((item) => <li key={item} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold" />{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="surface-navy py-14 text-white sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div><p className="eyebrow">Explore the project in detail</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">JMS The Majestic, Manesar</h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/70">Review all Type A–G floor configurations, floor-wise BUC figures, payment options, brochure plans, RERA details and buyer FAQs on the dedicated project page.</p>
          </div>
          <Button asChild size="xl" variant="gold"><Link to={projectPath}>View detailed JMS project page <ArrowRight /></Link></Button>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="eyebrow">Frequently asked questions</p><h2 className="mt-3 font-display text-3xl text-navy">Luxury floors near Manesar – FAQs</h2></div>
          <div className="space-y-3">{faqs.map(([q, a]) => <details key={q} className="rounded-2xl border border-border bg-card p-5"><summary className="cursor-pointer font-display text-lg text-navy">{q}</summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{a}</p></details>)}</div>
        </div>
      </section>

      <section id="enquire" className="container-page scroll-mt-24 py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_.9fr]">
          <div><p className="eyebrow">Fresh booking enquiry</p><h2 className="mt-3 font-display text-4xl text-navy">Request current inventory and a site visit</h2>
            <p className="mt-5 leading-7 text-muted-foreground">Share your preferred floor, budget and purchase timeline. Mention “10:90 offer” in your enquiry. Shubh Estate Brokers will help you request builder-confirmed fresh inventory, the official offer letter, latest complete cost sheet and project documents.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="gold"><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackContact("whatsapp", "lowbudget_jms_enquiry")}>WhatsApp <MessageCircle /></a></Button>
              <Button asChild variant="navy"><a href={CONTACT.phoneHref} onClick={() => trackContact("phone", "lowbudget_jms_enquiry")}>Call {CONTACT.phone}</a></Button>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card p-7 shadow-sm"><EnquiryForm interest="Low Budget Luxury Floors Gurgaon - JMS The Majestic Manesar" compact includeRequirements /></div>
        </div>
      </section>

      <section className="container-page pb-16 text-xs leading-6 text-muted-foreground">
        <h2 className="font-semibold text-foreground">Important buyer disclosure</h2>
        <p className="mt-2">This page is an independent property advisory page by Shubh Estate Brokers and is not the developer's official website. Project location and registration particulars should be verified against the Haryana RERA record and executed documents. Price figures are transcribed from a builder price list supplied for December 2026 and are subject to written reconfirmation; BUC is not the all-inclusive cost. The 10:90 payment plan is presented as shown in the JMS Group promotional creative supplied to us; terms and conditions apply. The image does not state the exact booking amount, qualifying inventory, offer validity, due-date trigger or exclusions. Obtain the current signed offer letter, unit-wise payment schedule and complete cost sheet from the developer. Fresh inventory, price validity, floor plans, specifications and payment milestones must be confirmed in writing by the developer. Global City is a separately notified planned mixed-use development. The Sector 56–Panchgaon metro is proposed and was at revised-DPR finalisation stage in the cited September 2026 update. The Pachgaon entertainment / Disneyland reference is a proposal reported in July 2025, not a confirmed operational project. None of these developments guarantees capital appreciation, rental yield, jobs, possession or travel-time outcomes. Images, layouts and amenities should be checked against approved project documents. Home loan availability is subject to lender policy and borrower eligibility.</p>
        <p className="mt-3">Shubh Estate Brokers · Banking-Grade Real Estate Advisory & Brokerage · Gurugram, Haryana</p>
      </section>
    </main>
  );
}
