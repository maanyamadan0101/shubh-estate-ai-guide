import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Button } from "@/components/ui/button";
import { SITE_ORIGIN } from "@/lib/seo";

const PAGE_PATH = "/yashika-green-square-sector-99a-gurgaon-3-bhk";
const canonical = `${SITE_ORIGIN}${PAGE_PATH}`;
const title = "Yashika Green Square 3 BHK in Sector 99A Gurgaon | Shubh Estate Brokers";
const description = "Explore Yashika Green Square in Sector 99A, Gurugram. 3 BHK affordable apartments with approx. 645.5 sq. ft. carpet area, RERA details, project information and buyer enquiry support.";

export const Route = createFileRoute("/yashika-green-square-sector-99a-gurgaon-3-bhk")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
    ],
    links: [{ rel: "canonical", href: canonical }],
  }),
  component: YashikaGreenSquarePage,
});

function YashikaGreenSquarePage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
      { "@type": "ListItem", position: 2, name: "Affordable Flats in Gurgaon", item: `${SITE_ORIGIN}/affordable-flats-for-sale-in-gurgaon` },
      { "@type": "ListItem", position: 3, name: "Yashika Green Square 3 BHK", item: canonical },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="border-b border-border bg-navy text-navy-foreground">
        <div className="container-page py-12 sm:py-16">
          <Link to="/affordable-flats-for-sale-in-gurgaon" className="inline-flex items-center gap-2 text-sm text-navy-foreground/75 hover:text-gold">
            <ArrowLeft className="size-4" /> Affordable flats in Gurgaon
          </Link>
          <p className="mt-7 text-xs font-semibold uppercase tracking-[.2em] text-gold">Affordable group housing · Dwarka Expressway corridor</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight sm:text-5xl">Yashika Green Square – 3 BHK Apartments in Sector 99A, Gurugram</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-navy-foreground/80">A project-level overview for buyers researching affordable housing near Dwarka Expressway. Unit areas and project particulars below are subject to confirmation against the approved plan, allotment documents and current promoter records.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg"><a href="#enquiry">Enquire for 3 BHK Availability <ArrowRight className="ml-2 size-4" /></a></Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 bg-white/5 text-white hover:bg-white/10"><a href="#unit-details">View Unit Details</a></Button>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-8">
          <section id="unit-details" className="scroll-mt-24">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-gold">3 BHK unit details</p>
            <h2 className="mt-2 font-display text-3xl">Carpet area approximately 645.5 sq. ft.</h2>
            <p className="mt-3 leading-7 text-muted-foreground">Publicly available unit schedules list 3 BHK carpet areas of approximately 645.484 to 645.732 sq. ft. Balcony areas differ across apartment types. The carpet area excludes the separately identified balcony area; confirm the exact unit type and approved plan before comparing it with another project.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Configuration</p><p className="mt-1 font-display text-2xl">3 BHK</p></div>
              <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Carpet area</p><p className="mt-1 font-display text-2xl">Approx. 645.5 sq. ft.</p></div>
              <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Balcony</p><p className="mt-1 font-display text-xl">Varies by unit type</p></div>
              <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Current price</p><p className="mt-1 font-display text-xl">On request</p></div>
            </div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">Area figures are based on publicly available project/unit schedules and are not a substitute for the allotment letter, sanctioned floor plan or architect-certified area statement. Ask for the exact Type 4, Type 5, Type 7 or applicable variant before booking or resale purchase.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl">Project overview</h2>
            <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-card">
              {[
                ["Project", "Yashika Green Square"],
                ["Location", "Sector 99A, Village Gopalpur, Gurugram"],
                ["Promoter", "Dishita Infra Private Limited"],
                ["Project category", "Affordable Group Housing Colony"],
                ["Licensed / registered area", "4.25 acres"],
                ["RERA registration", "GGM/737/469/2023/81 dated 24 July 2023"],
                ["RERA-stated completion date", "31 January 2028"],
              ].map(([label, value]) => <div key={label} className="grid gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr]"><span className="text-sm text-muted-foreground">{label}</span><span className="text-sm font-medium">{value}</span></div>)}
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">The completion date is the date stated in the RERA registration record, not a guarantee of handover on that date. Check the latest RERA quarterly updates and the agreement before relying on a possession timeline.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl">How affordable housing sizes compare</h2>
            <p className="mt-3 leading-7 text-muted-foreground">Haryana's Affordable Housing Policy defines a carpet-area range of 28 to 60 sq. metres (approximately 301 to 646 sq. ft.) for covered affordable housing apartments. This creates a broadly comparable size band across qualifying projects, but it does not mean every apartment has the same area. The exact configuration, carpet area and balcony are project- and unit-specific.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl">Buyer checks before proceeding</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              {[
                "Match the seller's unit number and apartment type with the allotment letter and approved floor plan.",
                "Verify carpet area and balcony area separately; do not compare super area with carpet area.",
                "Check current RERA disclosures, construction progress, payment demands and any outstanding dues.",
                "Confirm transfer eligibility, charges, title documents and lender legal/technical approval for a resale unit.",
                "Obtain a current written cost sheet; no current asking price or live availability is represented on this page.",
              ].map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 size-4 shrink-0 text-gold" />{item}</li>)}
            </ul>
          </section>

          <section className="rounded-xl border border-border bg-secondary/30 p-5">
            <div className="flex items-center gap-2 font-semibold"><ShieldCheck className="size-5 text-gold" /> Shubh Estate Brokers – due-diligence first</div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">We help buyers compare unit-level pricing, coordinate site visits, review available transaction documents and arrange home-loan assistance through multiple banking relationships. We are a property advisory and brokerage firm, not the developer or a bank.</p>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold"><MapPin className="size-4 text-gold" /> Sector 99A, Gurugram</div>
          <h2 className="mt-4 font-display text-2xl">Check current 3 BHK options</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Ask for current resale inventory, exact unit type, floor, balcony area and a written total-cost estimate.</p>
          <Button asChild className="mt-5 w-full" variant="gold"><a href="#enquiry">Send an Enquiry <ArrowRight className="ml-2 size-4" /></a></Button>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">No live unit, price or seller mandate is confirmed by this project information page.</p>
        </aside>
      </section>

      <section id="enquiry" className="scroll-mt-24 container-page pb-14">
        <div className="grid gap-8 rounded-2xl border border-gold/30 bg-card p-6 sm:p-9 lg:grid-cols-[1fr_24rem]">
          <div><p className="text-xs font-semibold uppercase tracking-[.18em] text-gold">Buyer enquiry</p><h2 className="mt-2 font-display text-3xl">Enquire about Yashika Green Square 3 BHK</h2><p className="mt-3 leading-7 text-muted-foreground">Share your budget and purchase timeline. We will check whether a suitable unit is currently available and confirm its documents and unit-specific details before arranging a visit.</p></div>
          <EnquiryForm interest="Yashika Green Square 3 BHK - Sector 99A" compact includeRequirements submitLabel="Check 3 BHK Availability" />
        </div>
      </section>
    </>
  );
}
