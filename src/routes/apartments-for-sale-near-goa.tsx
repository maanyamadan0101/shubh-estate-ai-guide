import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck, Waves } from "lucide-react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { CONTACT } from "@/data/site";
import { SITE_ORIGIN } from "@/lib/seo";

const hero = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=85";
const gallery = [
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
];

const faqs = [
  ["Where is River Front Residences located?", "The supplied promotional material identifies Village Banda, Taluka Sawantwadi, District Sindhudurg, Maharashtra, near the Goa–Maharashtra border. Buyers should confirm the exact survey number, state, district and registration details against the title documents and statutory approvals."],
  ["What apartment configurations are advertised?", "The supplied creative advertises Studio, 1 BHK and 2 BHK managed luxury residences. Exact unit sizes, layouts, furnishing and management inclusions should be confirmed in the current inventory and agreement."],
  ["What is the advertised starting price?", "The supplied advertisement mentions studio pricing from ₹81 lakh onwards. This is an indicative historical advertisement, not a live quotation. Request a dated written cost sheet before making a decision."],
  ["How far are the beaches?", "The project is promoted as being near the North Goa tourism corridor. We will share verified road distances and travel times for the exact project entrance after reconfirming them. No beach distance is assumed on this page."],
  ["Can I expect rental income or appreciation?", "Tourism and second-home demand may support a rental or resale proposition, but occupancy, rental income, expenses, liquidity and capital appreciation are uncertain. No return is guaranteed."],
  ["What should I verify before booking?", "Confirm land title, exact state and village, sanctioned plans, RERA applicability and registration where required, completion status, water and access arrangements, taxes, maintenance, management agreement and the complete payment schedule through independent professionals."]
];

export const Route = createFileRoute("/apartments-for-sale-near-goa")({
  head: () => ({
    meta: [
      { title: "Apartments Near Goa for Sale | River Front Residences" },
      { name: "description", content: "Explore advertised Studio, 1 BHK and 2 BHK residences in the Goa–Maharashtra coastal corridor. Check current price, location, approvals and availability with Shubh Estate Brokers." },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: "Apartments Near Goa | River Front Residences" },
      { property: "og:description", content: "A coastal second-home opportunity in the Goa–Maharashtra corridor. Request current details and independent buyer-side guidance." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_ORIGIN + "/apartments-for-sale-near-goa" },
      { property: "og:image", content: hero },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [{ rel: "canonical", href: SITE_ORIGIN + "/apartments-for-sale-near-goa" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebPage",
        name: "Apartments Near Goa for Sale | River Front Residences",
        url: SITE_ORIGIN + "/apartments-for-sale-near-goa",
        about: { "@type": "Residence", name: "River Front Residences", address: {
          "@type": "PostalAddress", addressLocality: "Village Banda, Sawantwadi",
          addressRegion: "Maharashtra", addressCountry: "IN"
        }}
      })},
      { type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faqs.map(([q,a]) => ({ "@type": "Question", name:q, acceptedAnswer:{ "@type":"Answer", text:a }}))
      })}
    ]
  }),
  component: ApartmentsNearGoa
});

function ApartmentsNearGoa() {
  return <div className="bg-background">
    <section className="relative isolate min-h-[660px] overflow-hidden bg-[#101c26] text-white md:min-h-[760px]">
      <img src={hero} alt="Conceptual image of a contemporary luxury coastal residence" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-65" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08131d]/95 via-[#0b1823]/65 to-[#0b1823]/15" />
      <div className="container-page flex min-h-[660px] items-center py-20 md:min-h-[760px]">
        <div className="max-w-3xl animate-rise">
          <p className="eyebrow text-[#e2c47d]">River Front Residences · Goa–Maharashtra coastal corridor</p>
          <h1 className="mt-5 max-w-3xl text-5xl leading-[1.05] text-white md:text-7xl">A coastal address. <span className="text-[#e6c77f]">A different pace of life.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-xl">Explore advertised Studio, 1 BHK and 2 BHK residences in the Goa–Maharashtra border region—an opportunity to consider for a second home, personal use or a carefully evaluated property investment.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#configurations" className="inline-flex items-center gap-2 rounded-md bg-[#d5b46a] px-6 py-3.5 font-semibold text-[#17202a] transition hover:bg-[#e8ce91]">Explore residences <ArrowRight size={17}/></a>
            <a href="#enquire" className="inline-flex items-center rounded-md border border-white/60 px-6 py-3.5 font-semibold text-white hover:bg-white/10">Request current details</a>
          </div>
          <p className="mt-5 max-w-2xl text-xs leading-6 text-white/70">Location note: the supplied advertisement identifies Village Banda, Sawantwadi, Sindhudurg, Maharashtra. This is near Goa, not within Goa state. Exact project address and approvals must be independently confirmed.</p>
        </div>
      </div>
    </section>

    <section className="border-b border-border bg-[#101c26] text-white">
      <div className="container-page grid gap-5 py-7 sm:grid-cols-3">
        <div><p className="text-2xl font-display text-[#e6c77f]">Studio</p><p className="mt-1 text-sm text-white/70">Advertised configuration</p></div>
        <div><p className="text-2xl font-display text-[#e6c77f]">1 & 2 BHK</p><p className="mt-1 text-sm text-white/70">Additional advertised options</p></div>
        <div><p className="text-2xl font-display text-[#e6c77f]">₹81 lakh*</p><p className="mt-1 text-sm text-white/70">Historical advertised studio starting price; reconfirm</p></div>
      </div>
    </section>

    <section id="configurations" className="container-page py-20">
      <div className="max-w-2xl"><p className="eyebrow">The residences</p><h2 className="mt-3 text-4xl md:text-5xl">Choose a space that fits the way you travel, live and invest.</h2><p className="mt-5 leading-8 text-muted-foreground">The supplied campaign material presents Studio, 1 BHK and 2 BHK managed luxury residences. Ask for the latest unit-wise plans, carpet areas, furnishing schedule, maintenance and management terms before comparing options.</p></div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {["Studio","1 BHK","2 BHK"].map((name,i)=><article key={name} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"><img src={gallery[i]} alt={name + " residence conceptual interior"} className="h-56 w-full object-cover" loading="lazy"/><div className="p-6"><p className="eyebrow">River Front Residences</p><h3 className="mt-2 text-2xl">{name}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">Request current layout, area, specifications and all-inclusive cost for this configuration.</p><a href="#enquire" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Check details <ArrowRight size={16}/></a></div></article>)}
      </div>
    </section>

    <section className="bg-[#f3f0e9] py-20 text-[#1c2931]">
      <div className="container-page grid items-center gap-12 md:grid-cols-2">
        <div><p className="eyebrow">The coastal proposition</p><h2 className="mt-3 text-4xl md:text-5xl">A second-home decision deserves more than a holiday brochure.</h2><p className="mt-5 leading-8 text-[#53616a]">The wider Konkan and North Goa region attracts leisure travellers, second-home seekers and people looking for a slower coastal setting. The real investment case, however, depends on the exact micro-location, access, legal status, total ownership cost and realistic rental economics.</p><ul className="mt-7 space-y-4">{["Understand the exact Maharashtra-side project location","Compare actual road access to beaches, airport and daily conveniences","Review rental management scope and operating costs","Assess title, approvals, liquidity and resale competition"].map(x=><li key={x} className="flex gap-3 text-sm"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#a17b2c]"/>{x}</li>)}</ul></div>
        <div className="relative"><img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85" alt="Arabian Sea coastline and waves" className="h-[440px] w-full rounded-xl object-cover shadow-xl" loading="lazy"/><div className="absolute bottom-5 left-5 right-5 rounded-lg bg-white/90 p-5 backdrop-blur"><p className="font-display text-2xl">Coastal living, considered carefully.</p><p className="mt-1 text-sm text-muted-foreground">Beach distances and drive times will be shared only after route verification.</p></div></div>
      </div>
    </section>

    <section className="container-page py-20">
      <div className="grid gap-5 md:grid-cols-3">
        {[{icon:MapPin,title:"Location clarity",body:"Confirm the exact state, village, survey number, access road and verified travel distances."},{icon:Waves,title:"Lifestyle potential",body:"Explore the broader Konkan coast and North Goa leisure circuit without assuming every beach is minutes away."},{icon:ShieldCheck,title:"Buyer-side checks",body:"Review ownership, approvals, RERA applicability, management terms and total cost before committing."}].map(({icon:Icon,title,body})=><div key={title} className="rounded-xl border border-border p-6"><Icon className="size-7 text-[#b18a39]"/><h3 className="mt-4 text-xl">{title}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{body}</p></div>)}
      </div>
    </section>

    <section className="surface-navy py-20 text-white">
      <div className="container-page grid gap-10 md:grid-cols-2">
        <div><p className="eyebrow">Investment perspective</p><h2 className="mt-3 text-4xl md:text-5xl">Evaluate the opportunity. Don't buy a promise.</h2><p className="mt-5 leading-8 text-white/75">Tourism, destination appeal and second-home interest can influence demand. They do not guarantee occupancy, rent, resale liquidity or appreciation. A sound decision starts with verified documents, a realistic entry price and a complete ownership-cost estimate.</p><p className="mt-5 text-sm leading-7 text-white/65">Shubh Estate Brokers can help coordinate an independent buyer-side review and documentation process. Legal opinions and statutory confirmations should be obtained from qualified professionals and the relevant authorities.</p></div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-7"><p className="eyebrow">Our advisory approach</p><ul className="mt-5 space-y-4">{["Price and competing-inventory assessment","Title and approval verification coordination","Payment schedule and additional-cost review","Rental assumptions and operating-cost analysis","Negotiation and transaction assistance"].map(x=><li key={x} className="flex gap-3 text-sm"><CheckCircle2 className="size-5 shrink-0 text-[#e2c47d]"/>{x}</li>)}</ul></div>
      </div>
    </section>

    <section className="container-page py-20">
      <div className="mx-auto max-w-3xl"><p className="eyebrow">Frequently asked questions</p><h2 className="mt-3 text-4xl">Before you shortlist</h2><div className="mt-8 divide-y divide-border border-y border-border">{faqs.map(([q,a])=><details key={q} className="group py-5"><summary className="cursor-pointer list-none pr-8 font-semibold marker:hidden">{q}<span className="float-right text-[#a17b2c] group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{a}</p></details>)}</div></div>
    </section>

    <section id="enquire" className="bg-[#f3f0e9] py-20">
      <div className="container-page grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div><p className="eyebrow">Speak with an advisor</p><h2 className="mt-3 text-4xl md:text-5xl">Request the latest price, plans and availability.</h2><p className="mt-5 leading-8 text-muted-foreground">Share your preferred configuration and budget. Shubh Estate Brokers will help you obtain current project information and understand the checks to complete before proceeding.</p><div className="mt-7 space-y-3 text-sm"><p><strong>Call:</strong> <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p><p><strong>Email:</strong> <a href={"mailto:"+CONTACT.email}>{CONTACT.email}</a></p><p><strong>Advisory:</strong> Banking-grade real estate judgement from Gurugram.</p></div></div>
        <div className="rounded-xl bg-white p-6 text-[#1c2931] shadow-xl md:p-8"><h3 className="text-2xl">Apartment enquiry</h3><p className="mb-6 mt-2 text-sm text-muted-foreground">No obligation. Request verified details before you decide.</p><EnquiryForm interest="Goa coastal apartment enquiry – River Front Residences" includeRequirements submitLabel="Request price & availability"/></div>
      </div>
    </section>
    <section className="container-page py-8 text-xs leading-6 text-muted-foreground">Disclaimer: Project descriptions and the ₹81 lakh starting price are based on supplied promotional material and are subject to current written confirmation. The supplied advertisement identifies Village Banda, Taluka Sawantwadi, District Sindhudurg, Maharashtra. This page is not an offer to sell. Verify exact land particulars, title, planning permissions, RERA applicability, sanctioned plans, amenities, distances, taxes and all payment terms independently. Rental income and capital appreciation are not assured.</section>
  </div>;
}
