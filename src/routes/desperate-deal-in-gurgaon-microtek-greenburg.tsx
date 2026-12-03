import { createFileRoute } from "@tanstack/react-router";
import { Camera, MessageCircle, Phone } from "lucide-react";
import { SeoIntentLanding } from "@/components/site/SeoIntentLanding";
import { SITE_ORIGIN } from "@/lib/seo";

const path = "/desperate-deal-in-gurgaon-microtek-greenburg";
const canonical = `https://www.shubhestatebroker.in${path}`;
const title = "Desperate Property Deal in Gurgaon | Microtek Greenburg Sector 86";
const description =
  "Grab a desperate deal at Microtek Greenburg, Sector 86 Gurgaon. Premium 3 BHK + Servant, 2,285 sq. ft., club-facing, semi-furnished apartment at ₹3.40 Cr negotiable.";
const waText = encodeURIComponent(
  "Hi, I am interested in the Microtek Greenburg 3 BHK + Servant (2,285 sq. ft.) desperate deal in Sector 86 Gurugram. Please share actual unit photos/video and details.",
);
const WHATSAPP = `https://wa.me/919911050561?text=${waText}`;
const PHONE = "tel:+919911050561";

const FAQS = [
  {
    q: "What is the asking price of this Microtek Greenburg apartment?",
    a: "The asking price is ₹3.40 crore and is negotiable. The price is subject to confirmation with the seller and final transaction terms.",
  },
  {
    q: "What is the configuration and size?",
    a: "It is a 3 BHK + servant room apartment of 2,285 sq. ft. in Microtek Greenburg, Sector 86, Gurugram.",
  },
  {
    q: "Is the apartment furnished?",
    a: "It is semi-furnished, with cupboards in all rooms, false ceiling and lighting, curtains and decorative jali shutters, glass bathroom partitions, a chandelier, designer fans and carpet grass in the balcony.",
  },
  {
    q: "Can I get a home loan for this property?",
    a: "Home loan assistance of up to 90% may be possible, strictly subject to buyer eligibility, lender approval and property/document verification. No loan amount is guaranteed.",
  },
  {
    q: "Can I see photos or a video of the actual unit?",
    a: "Yes. Actual unit photos and video can be shared on request over WhatsApp, and a private site visit can be arranged.",
  },
];

export const Route = createFileRoute("/desperate-deal-in-gurgaon-microtek-greenburg")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "product" },
      { property: "og:url", content: canonical },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
            {
              "@type": "ListItem",
              position: 2,
              name: "Desperate Deals in Gurgaon",
              item: `${SITE_ORIGIN}/desperate-deals-gurgaon`,
            },
            { "@type": "ListItem", position: 3, name: "Microtek Greenburg 3 BHK + Servant", item: canonical },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Apartment",
          name: "Microtek Greenburg 3 BHK + Servant, Sector 86 Gurugram",
          description,
          url: canonical,
          numberOfBedrooms: 3,
          floorSize: { "@type": "QuantitativeValue", value: 2285, unitCode: "FTK", unitText: "square feet" },
          address: {
            "@type": "PostalAddress",
            streetAddress: "Microtek Greenburg, Sector 86",
            addressLocality: "Gurugram",
            addressRegion: "Haryana",
            addressCountry: "IN",
          },
          offers: {
            "@type": "Offer",
            price: 34000000,
            priceCurrency: "INR",
            url: canonical,
            description: "₹3.40 crore asking price, negotiable and subject to confirmation.",
          },
        }),
      },
    ],
  }),
  component: MicrotekGreenburgDealPage,
});

function MicrotekGreenburgDealPage() {
  return (
    <SeoIntentLanding
      eyebrow="Desperate Deal · Microtek Greenburg · Sector 86 Gurugram"
      title="Desperate Deal in Gurgaon: Microtek Greenburg 3 BHK + Servant, Sector 86"
      body="2,285 sq. ft. · Club-facing PLC unit · Semi-furnished · ₹3.40 Cr asking (negotiable)"
      intro="A motivated seller is offering a 3 BHK + servant apartment in Microtek Greenburg, Sector 86, Gurugram. The 2,285 sq. ft. home is a club-facing PLC unit and comes semi-furnished, so buyers can move towards possession without starting the interiors from scratch. The asking price is ₹3.40 crore and is negotiable."
      heroActions={
        <div className="flex flex-wrap gap-3">
          <a href={PHONE} className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy">
            <Phone className="size-4" aria-hidden="true" /> Call +91 99110 50561
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-5 py-3 text-sm font-semibold">
            <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp for details
          </a>
        </div>
      }
      interest="Private site visit - Microtek Greenburg 3 BHK desperate deal Sector 86"
      ctaTitle="Book a private site visit or ask for the best price"
      ctaBody="Share your details and Shubh Estate Brokers will confirm availability and the current asking price with the seller, send actual unit photos/video and arrange a private visit."
      media={<MediaRequestPanel />}
      faqs={FAQS}
      sections={[
        {
          title: "Key facts at a glance",
          paragraphs: [
            "The details below are as supplied by the seller and will be reconfirmed before any site visit or token payment.",
          ],
          bullets: [
            "Project: Microtek Greenburg, Sector 86, Gurugram.",
            "Configuration: 3 BHK + servant room.",
            "Size: 2,285 sq. ft.",
            "Position: club-facing, PLC unit.",
            "Condition: semi-furnished.",
            "Asking price: ₹3.40 crore, negotiable.",
          ],
        },
        {
          title: "Furnishings and features included",
          paragraphs: ["The seller has listed the following fittings as part of the semi-furnished apartment:"],
          bullets: [
            "Cupboards in all rooms.",
            "False ceiling and lighting.",
            "Curtains and decorative jali shutters.",
            "Glass bathroom partitions.",
            "Chandelier and designer fans.",
            "Carpet grass in the balcony.",
          ],
        },
        {
          title: "Why this is a time-sensitive opportunity",
          paragraphs: [
            "This listing comes from a seller who wants to close the sale, which is why we have placed it under our Desperate Deals in Gurgaon. Motivated-seller listings usually leave more room to negotiate, but they also tend to move quickly once serious buyers see them. If the size, location and finish suit your needs, it is sensible to view the apartment early.",
          ],
        },
        {
          title: "Home loan assistance up to 90%*",
          paragraphs: [
            "Shubh Estate Brokers can help eligible buyers compare lenders and manage documentation for a home loan of up to 90%.",
            "*Strictly subject to buyer eligibility, lender approval and property/document verification. No loan amount or approval is guaranteed.",
          ],
        },
        {
          title: "Price transparency",
          paragraphs: [
            "₹3.40 crore is the seller's asking price, not a valuation or a final price. It is negotiable and subject to confirmation with the seller at the time of your enquiry. Before paying any token, verify title, society dues, transfer requirements and the actual condition of the unit.",
          ],
        },
      ]}
      related={[
        { href: "/desperate-deals-gurgaon", label: "All desperate deals in Gurgaon" },
        { href: "/flats-for-sale-in-gurgaon", label: "Flats for sale in Gurgaon" },
        { href: "/dwarka-expressway-flats-for-sale-gurgaon", label: "Dwarka Expressway flats for sale" },
        { href: "/home-loans", label: "Home loan assistance in Gurugram" },
        { href: "/emi-calculator", label: "EMI calculator" },
        { href: "/contact", label: "Contact Shubh Estate Brokers" },
      ]}
    />
  );
}

function MediaRequestPanel() {
  return (
    <section aria-labelledby="microtek-media" className="rounded-2xl border border-gold/40 bg-card p-6 md:p-8">
      <Camera className="size-8 text-gold" aria-hidden="true" />
      <h2 id="microtek-media" className="mt-4 font-display text-2xl md:text-3xl">
        Actual unit photos and video on request
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
        We do not show stock or other projects' photos for this listing. Actual photos and a
        walkthrough video of this Microtek Greenburg apartment can be shared with you on WhatsApp.
      </p>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy">
        <MessageCircle className="size-4" aria-hidden="true" /> Request photos on WhatsApp
      </a>
    </section>
  );
}
