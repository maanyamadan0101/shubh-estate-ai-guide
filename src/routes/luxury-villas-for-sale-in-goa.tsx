import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Waves } from "lucide-react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { CONTACT } from "@/data/site";
import { SITE_ORIGIN } from "@/lib/seo";

const hero = "https://yugeninfra.com/_next/image?q=75&url=%2Fuploads%2Fprojects%2Fla-mandre%2Fhero-1.webp&w=3840";
const exterior = "https://yugeninfra.com/_next/image?q=75&url=%2Fuploads%2Fprojects%2Fla-mandre%2Fgallery-exterior.webp&w=3840";
const faqs = [
  ["Is La Mandre currently available from the developer?", "Yugen Infra's official project page describes La Mandre as successfully delivered and sold out. This page therefore does not advertise fresh developer inventory. Contact Shubh Estate Brokers for any independently verified resale enquiry or comparable luxury villa opportunities."],
  ["Where is La Mandre located?", "The Goa RERA project record identifies Survey No. 18/5 at Mandrem, Pernem, North Goa, Goa. Registration number PRGO02231931. The project record shows the project as completed."],
  ["What type of villas were developed?", "The developer describes La Mandre as a 13-villa community of premium 4 BHK coastal villas, with private pools and Portuguese-Goan architectural character."],
  ["How close is La Mandre to the beaches and airport?", "Yugen Infra's website states approximately 10 minutes to Mandrem Beach, 15 minutes to Arambol and Ashwem beaches, and 40 minutes to Mopa International Airport. These are developer-stated estimates; actual journey times vary with route and traffic."],
  ["What amenities are described?", "The developer lists a gated community, round-the-clock security, 24×7 electricity and water supply, rainwater harvesting, landscaped gardens, a central fountain and a walking track. The supplied specification brochure also describes private pools with cabana and garden."],
  ["Are the old villa prices still valid?", "No current price or availability is represented here. The supplied cost sheet is a historical reference and the developer currently describes the project as sold out. Any resale price must be verified directly for the specific unit."]
];

export const Route = createFileRoute("/luxury-villas-for-sale-in-goa")({
  head: () => ({
    meta: [
      { title: "Luxury Villas in Goa | La Mandre, Mandrem – Resale Enquiry" },
      { name: "description", content: "Discover La Mandre's delivered 4 BHK private-pool villas near Mandrem Beach, North Goa. Developer inventory is sold out; enquire about verified resale or comparable luxury villas." },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: "La Mandre | Luxury Private-Pool Villas in North Goa" },
      { property: "og:description", content: "A completed 13-villa community near Mandrem Beach. Enquire about independently verified resale opportunities and similar luxury villas." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_ORIGIN + "/luxury-villas-for-sale-in-goa" },
      { property: "og:image", content: hero },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [{ rel: "canonical", href: SITE_ORIGIN + "/luxury-villas-for-sale-in-goa" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify({
        "@context":"https://schema.org", "@type":"WebPage",
        name:"La Mandre – Luxury Villas in Mandrem, North Goa",
        url:SITE_ORIGIN+"/luxury-villas-for-sale-in-goa",
        about:{"@type":"Residence","name":"La Mandre","address":{"@type":"PostalAddress","streetAddress":"Survey No. 18/5, Mandrem, Pernem","addressRegion":"Goa","addressCountry":"IN"}}
      })},
      { type:"application/ld+json", children:JSON.stringify({
        "@context":"https://schema.org","@type":"FAQPage",
        mainEntity:faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))
      })}
    ]
  }),
  component: LuxuryVillasGoa
});

function LuxuryVillasGoa() {
  return <div className="bg-background">
    <section className="relative isolate min-h-[700px] overflow-hidden bg-[#100f0d] text-white md:min-h-[790px]">
      <img src={hero} alt="La Mandre luxury villa community in Mandrem, North Goa" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-65" fetchPriority="high"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/55 to-black/10"/>
      <div className="container-page flex min-h-[700px] items-center py-20 md:min-h-[790px]">
        <div className="max-w-3xl animate-rise">
          <p className="eyebrow text-[#e5c77e]">Yugen Infra · La Mandre · Mandrem, North Goa</p>
          <h1 className="mt-5 text-5xl leading-[1.04] md:text-7xl">A private villa. <span className="text-[#e5c77e]">The North Goa coast.</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">Explore the story of La Mandre—a completed collection of 13 premium 4 BHK villas with private pools and Portuguese-Goan architectural character, close to Mandrem Beach.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#enquire" className="inline-flex items-center gap-2 rounded-md bg-[#d5b46a] px-6 py-3.5 font-semibold text-[#17202a] hover:bg-[#e8ce91]">Enquire about resale options <ArrowRight size={17}/></a><a href="#project" className="inline-flex items-center rounded-md border border-white/60 px-6 py-3.5 font-semibold hover:bg-white/10">Explore La Mandre</a></div>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4 py-2 text-sm text-white"><span className="size-2 rounded-full bg-amber-300"/> Developer inventory: delivered and sold out</div>
        </div>
      </div>
    </section>

    <section className="bg-[#15130f] text-white"><div className="container-page grid gap-6 py-8 sm:grid-cols-4">{[["13","Villas in the community"],["4 BHK","Villa configuration"],["Private pool","For each villa, as described"],["10 min*","Developer-stated to Mandrem Beach"]].map(([v,l])=><div key={l}><p className="font-display text-3xl text-[#e5c77e]">{v}</p><p className="mt-1 text-xs text-white/65">{l}</p></div>)}</div></section>

    <section id="project" className="container-page py-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div><p className="eyebrow">The project</p><h2 className="mt-3 text-4xl md:text-5xl">Indo-Portuguese character. Contemporary coastal living.</h2><p className="mt-5 leading-8 text-muted-foreground">La Mandre is described by Yugen Infra as a gated community of 13 premium 4 BHK villas near Mandrem Beach in North Goa. The developer's project page records the development as successfully delivered and sold out.</p><p className="mt-4 text-sm leading-7 text-muted-foreground">The Goa RERA record lists registration number PRGO02231931 and project status as Completed, with the registered address at Survey No. 18/5, Mandrem, Pernem, Goa.</p><a href="https://yugeninfra.com/projects/la-mandre" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">View developer project information <ArrowRight size={16}/></a></div>
        <img src={exterior} alt="Exterior architecture of La Mandre villas" className="h-[480px] w-full rounded-xl object-cover shadow-xl" loading="lazy"/>
      </div>
    </section>

    <section className="bg-[#f3f0e9] py-20 text-[#1c2931]"><div className="container-page"><div className="max-w-2xl"><p className="eyebrow">A considered coastal setting</p><h2 className="mt-3 text-4xl md:text-5xl">Mandrem, Ashwem, Arambol and the North Goa coastline.</h2><p className="mt-5 leading-8 text-[#53616a]">La Mandre's location combines a quieter coastal setting with access to North Goa's beaches, cafés and hospitality destinations. Distances below are indicative timings published by the developer, not guaranteed journey times.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["10 min","Mandrem Beach"],["15 min","Arambol & Ashwem beaches"],["40 min","Mopa International Airport"],["45 min","Panaji City"]].map(([time,place])=><div key={place} className="rounded-xl border border-[#d7d0c2] bg-white p-6"><MapPin className="size-5 text-[#a17b2c]"/><p className="mt-4 font-display text-3xl">{time}</p><p className="mt-1 text-sm text-[#65717a]">{place}</p></div>)}</div></div></section>

    <section className="container-page py-20"><div className="grid gap-6 md:grid-cols-2"><div className="overflow-hidden rounded-xl"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80" alt="Luxury villa living room concept" className="h-72 w-full object-cover" loading="lazy"/><div className="p-6"><h3 className="text-2xl">Private pool and garden living</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">The supplied specification brochure describes a private swimming pool with cabana and garden for the villas.</p></div></div><div className="overflow-hidden rounded-xl"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80" alt="Premium villa interior concept" className="h-72 w-full object-cover" loading="lazy"/><div className="p-6"><h3 className="text-2xl">Thoughtful finishes and amenities</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">The supplied specifications refer to modular kitchens, branded fittings, air-conditioning, landscaped areas, security, water and power provisions and rainwater harvesting. Unit-specific inclusions must be checked.</p></div></div></div></section>

    <section className="surface-navy py-20 text-white"><div className="container-page grid gap-10 md:grid-cols-2"><div><p className="eyebrow">Investment perspective</p><h2 className="mt-3 text-4xl md:text-5xl">A destination-led asset still needs disciplined due diligence.</h2><p className="mt-5 leading-8 text-white/75">North Goa's tourism appeal and coastal setting can contribute to buyer interest. Actual investment performance depends on the purchase price, title, operating arrangements, maintenance, taxes, occupancy, rental competition and resale liquidity. Appreciation and rental income are not guaranteed.</p></div><div className="rounded-xl border border-white/15 bg-white/5 p-7"><p className="eyebrow">Shubh Estate Brokers buyer-side review</p><ul className="mt-5 space-y-4">{["Independent title and ownership-document coordination","RERA, completion and occupancy-document checks","Unit condition and specification review","Resale pricing and comparable-inventory assessment","Negotiation and transaction coordination"].map(x=><li key={x} className="flex gap-3 text-sm"><CheckCircle2 className="size-5 shrink-0 text-[#e2c47d]"/>{x}</li>)}</ul></div></div></section>

    <section className="container-page py-20"><div className="mx-auto max-w-3xl"><p className="eyebrow">Frequently asked questions</p><h2 className="mt-3 text-4xl">La Mandre buyer questions</h2><div className="mt-8 divide-y divide-border border-y border-border">{faqs.map(([q,a])=><details key={q} className="group py-5"><summary className="cursor-pointer list-none pr-8 font-semibold">{q}<span className="float-right text-[#a17b2c] group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{a}</p></details>)}</div></div></section>

    <section id="enquire" className="bg-[#f3f0e9] py-20"><div className="container-page grid gap-10 md:grid-cols-[0.9fr_1.1fr]"><div><p className="eyebrow">Private villa consultation</p><h2 className="mt-3 text-4xl md:text-5xl">Looking for a La Mandre resale or a similar Goa villa?</h2><p className="mt-5 leading-8 text-muted-foreground">Share your budget, preferred location and timeline. We will check whether a verifiable resale opportunity is available or shortlist comparable luxury villas in North Goa.</p><div className="mt-7 space-y-3 text-sm"><p><strong>Call:</strong> <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p><p><strong>Email:</strong> <a href={"mailto:"+CONTACT.email}>{CONTACT.email}</a></p><p><strong>Advisory:</strong> Banking-grade property judgement from Gurugram.</p></div></div><div className="rounded-xl bg-white p-6 text-[#1c2931] shadow-xl md:p-8"><h3 className="text-2xl">Villa enquiry</h3><p className="mb-6 mt-2 text-sm text-muted-foreground">Request resale verification or comparable options.</p><EnquiryForm interest="Goa luxury villa resale enquiry – La Mandre or similar" includeRequirements submitLabel="Request a private consultation"/></div></div></section>
    <section className="container-page py-8 text-xs leading-6 text-muted-foreground">Disclaimer: La Mandre's original developer inventory is described as delivered and sold out by Yugen Infra. Any resale is subject to independent verification of seller authority, title, encumbrances, current ownership, condition, price and transaction documents. Developer-stated distances are approximate. Historical price sheets are not current offers. This page is for information and buyer enquiry only and does not promise availability, rental income or capital appreciation.</section>
  </div>;
}
