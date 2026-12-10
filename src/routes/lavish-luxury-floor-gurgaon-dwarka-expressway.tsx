import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { CheckCircle2, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { SITE_ORIGIN } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";
import { getLeadAttribution, initLeadAttribution } from "@/lib/lead-attribution";

const path = "/lavish-luxury-floor-gurgaon-dwarka-expressway";
const canonical = `${SITE_ORIGIN}${path}`;
const title = "ROF Pravasa Sector 88A Gurugram | 3 BHK Luxury Floors, Dwarka Expressway";
const description =
  "ROF Pravasa, Sector 88A Gurugram: HARERA-registered 3 BHK independent floors from ₹2.40 Cr (indicative). Floor-wise prices, 30:70 plan and independent advisory by Shubh Estate Brokers.";
const RERA = "RC/REP/HARERA/GGM/918/650/2025/21";
const PHONE = "tel:+919911050561";
const WHATSAPP = `https://wa.me/919911050561?text=${encodeURIComponent(
  "Hi, I am interested in ROF Pravasa 3 BHK floors in Sector 88A Gurugram. Please share current price and availability.",
)}`;

const PRICES = [
  { type: "Type A1 & L", floor: "1st floor", area: 1848, price: 24500000 },
  { type: "Type A1 & L", floor: "2nd floor", area: 1848, price: 24000000 },
  { type: "Type A1 & L", floor: "3rd floor", area: 1848, price: 24000000 },
  { type: "Type A1 & L", floor: "4th floor", area: 2524, price: 26000000 },
  { type: "Type D", floor: "1st floor", area: 2017, price: 25500000 },
  { type: "Type D", floor: "2nd floor", area: 2017, price: 25000000 },
  { type: "Type D", floor: "3rd floor", area: 2017, price: 25000000 },
  { type: "Type D", floor: "4th floor", area: 2744, price: 27000000 },
];
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const FAQS = [
  { q: "Where is ROF Pravasa located?", a: "ROF Pravasa is in Sector 88A, Gurugram, Haryana, in the Dwarka Expressway growth corridor." },
  { q: "What configuration does ROF Pravasa offer?", a: "The project is positioned as 3 BHK residential independent floors." },
  { q: "What is the price of ROF Pravasa floors?", a: "As per the builder price sheet supplied to us, prices range from ₹2,40,00,000 to ₹2,70,00,000 depending on floor type and level. These are indicative; current price and inventory must be confirmed with the builder." },
  { q: "Which floor types and sizes are listed?", a: "Type A1 & L: 1,848 sq ft on the 1st to 3rd floors and 2,524 sq ft on the 4th floor. Type D: 2,017 sq ft on the 1st to 3rd floors and 2,744 sq ft on the 4th floor." },
  { q: "What is the ROF Pravasa payment plan?", a: "The builder sheet shows a possession-linked 30:70 plan: 10% of the total sale value (TSV) at booking, a further payment within 45 days so that 30% of TSV is paid in total, and the balance to complete 100% of TSV plus government and other charges on offer of possession." },
  { q: "What is the HARERA registration number?", a: `The project is registered with HARERA Gurugram under ${RERA}, dated 04 March 2025. Registration is not a guarantee of delivery or title; buyers should still complete their own due diligence.` },
  { q: "Are there charges beyond the listed price?", a: "Yes. GST and PLC are as applicable, meter charges are at actual cost, and government charges, power backup, IFMS and taxes are as applicable, per the builder's terms." },
  { q: "How can I check current availability?", a: "Submit the enquiry form, call +91 99110 50561 or message us on WhatsApp. We confirm current price and inventory with the builder before you decide." },
  { q: "What does Shubh Estate Brokers' advisory cover?", a: "We are an independent advisory and brokerage, not the developer. We help with objective price comparison, title and legal due diligence, negotiation, home-loan structuring (subject to lender approval) and transaction coordination." },
];

export const Route = createFileRoute("/lavish-luxury-floor-gurgaon-dwarka-expressway")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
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
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${canonical}#webpage`,
              url: canonical,
              name: title,
              description,
              about: { "@id": `${canonical}#residence` },
              publisher: { "@id": `${SITE_ORIGIN}/#agent` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
                { "@type": "ListItem", position: 2, name: "Dwarka Expressway", item: `${SITE_ORIGIN}/dwarka-expressway-flats-for-sale-gurgaon` },
                { "@type": "ListItem", position: 3, name: "ROF Pravasa, Sector 88A", item: canonical },
              ],
            },
            {
              "@type": "Residence",
              "@id": `${canonical}#residence`,
              name: "ROF Pravasa",
              description: "Residential 3 BHK independent floors in Sector 88A, Gurugram. HARERA registration " + RERA + ".",
              address: { "@type": "PostalAddress", addressLocality: "Sector 88A, Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
            },
            {
              "@type": "RealEstateAgent",
              "@id": `${SITE_ORIGIN}/#agent`,
              name: "Shubh Estate Brokers",
              url: SITE_ORIGIN,
              telephone: "+91-99110-50561",
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }),
      },
    ],
  }),
  component: RofPravasaPage,
});

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-gold">{children}</p>;
}

function RofPravasaPage() {
  return (
    <div className="bg-ivory text-foreground">
      <nav aria-label="Breadcrumb" className="container-page py-4 text-sm text-muted-foreground">
        <ol className="flex flex-wrap gap-2">
          <li><Link to="/" className="hover:text-foreground">Home</Link> /</li>
          <li><Link to="/dwarka-expressway-flats-for-sale-gurgaon" className="hover:text-foreground">Dwarka Expressway</Link> /</li>
          <li aria-current="page">ROF Pravasa, Sector 88A</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-forest text-forest-foreground">
        <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Eyebrow>ROF Pravasa · Sector 88A · Gurugram</Eyebrow>
            <h1 className="mt-5 font-display text-4xl leading-tight md:text-6xl">
              ROF Pravasa: luxury 3 BHK independent floors in Sector 88A, Gurugram
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 opacity-85">
              HARERA-registered independent floors on the Dwarka Expressway side of Gurugram, presented by
              Shubh Estate Brokers, a founder-led, banking-grade advisory. We are an independent advisor, not the developer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#enquire" className="inline-flex items-center rounded-full bg-muted-gold px-6 py-3 text-sm font-semibold text-forest">
                Request Price &amp; Availability
              </a>
              <a href={PHONE} className="inline-flex items-center gap-2 rounded-full border border-muted-gold/60 px-6 py-3 text-sm font-semibold">
                <Phone className="size-4" aria-hidden="true" /> Speak to an Advisor
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-muted-gold/30 p-6">
            <p className="text-sm opacity-75">Indicative starting price</p>
            <p className="mt-1 font-display text-4xl text-muted-gold">₹2.40 Cr*</p>
            <p className="mt-3 text-xs leading-6 opacity-70">
              *As per the supplied builder price sheet. Prices and availability are subject to builder confirmation;
              GST, PLC and other charges extra as applicable.
            </p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Project highlights" className="border-b border-border">
        <ul className="container-page grid gap-6 py-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Location", "Sector 88A, Gurugram"],
            ["Configuration", "3 BHK independent floors"],
            ["HARERA", RERA],
            ["Payment plan", "Builder's possession-linked 30:70"],
          ].map(([k, v]) => (
            <li key={k} className="min-w-0">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{k}</p>
              <p className="mt-1 break-words font-medium">{v}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="container-page space-y-20 py-16 md:py-24">
        <section aria-labelledby="intro" className="max-w-3xl">
          <Eyebrow>At a glance</Eyebrow>
          <h2 id="intro" className="mt-3 font-display text-3xl md:text-4xl">A more considered way to live</h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            ROF Pravasa is a residential project of 3 BHK independent floors in Sector 88A, Gurugram. The builder's price
            sheet lists two floor types, Type A1 &amp; L and Type D, with super areas from 1,848 sq ft to 2,744 sq ft. The
            project is registered with HARERA Gurugram under {RERA}, dated 04 March 2025.
          </p>
          <p className="mt-4 leading-8 text-muted-foreground">
            Independent floors suit buyers who want a home on its own level rather than a high-rise apartment. We share the
            builder's brochure and club plan with you directly so you can review the amenities as documented by the
            developer; we do not restate amenity claims we have not verified.
          </p>
        </section>

        <section aria-labelledby="location">
          <Eyebrow>Location</Eyebrow>
          <h2 id="location" className="mt-3 font-display text-3xl md:text-4xl">Location &amp; connectivity</h2>
          <p className="mt-5 max-w-3xl leading-8 text-muted-foreground">
            Sector 88A lies in the New Gurugram belt served by the Dwarka Expressway, which links Gurugram with Dwarka
            in Delhi. Commute times vary by route and traffic, so we suggest a site visit at the hours you would usually
            travel. Read our overview of{" "}
            <Link to="/dwarka-expressway-flats-for-sale-gurgaon" className="text-forest underline">homes on the Dwarka Expressway</Link>.
          </p>
        </section>

        <section aria-labelledby="prices">
          <Eyebrow>Floor types &amp; prices</Eyebrow>
          <h2 id="prices" className="mt-3 font-display text-3xl md:text-4xl">Floor-wise area and price</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            As per supplied builder price sheet; confirm current price and inventory before booking.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <caption className="sr-only">ROF Pravasa floor type, level, area and price</caption>
              <thead className="bg-forest text-forest-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3">Floor type</th>
                  <th scope="col" className="px-4 py-3">Floor</th>
                  <th scope="col" className="px-4 py-3">Area (sq ft)</th>
                  <th scope="col" className="px-4 py-3">Price</th>
                </tr>
              </thead>
              <tbody>
                {PRICES.map((r) => (
                  <tr key={r.type + r.floor} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-medium">{r.type}</th>
                    <td className="px-4 py-3">{r.floor}</td>
                    <td className="px-4 py-3">{r.area.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3 font-semibold">{inr(r.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="plan">
          <Eyebrow>Payment plan</Eyebrow>
          <h2 id="plan" className="mt-3 font-display text-3xl md:text-4xl">Possession-linked 30:70 plan</h2>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
            Percentages are cumulative shares of the total sale value (TSV), per the builder's sheet.
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["10%", "At booking", "10% of TSV is paid when you book."],
              ["30%", "Within 45 days", "A further payment so that 30% of TSV is paid in total (not an extra 30%)."],
              ["100%", "On offer of possession", "The balance to complete 100% of TSV, plus government and other charges."],
            ].map(([pct, when, text], i) => (
              <li key={when} className="rounded-2xl border border-border bg-card p-6">
                <p className="text-xs text-muted-foreground">Stage {i + 1}</p>
                <p className="mt-2 font-display text-4xl text-forest">{pct}</p>
                <p className="mt-1 font-semibold">{when}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-border" aria-hidden="true">
            <div className="h-full w-[30%] bg-muted-gold" />
          </div>
          <p className="mt-6 text-sm leading-7 text-muted-foreground">
            <strong className="text-foreground">Charges:</strong> GST &amp; PLC as applicable; meter charges at actual cost;
            government charges, power backup, IFMS &amp; taxes as applicable.
          </p>
        </section>

        <section aria-labelledby="why" className="rounded-3xl bg-forest p-8 text-forest-foreground md:p-12">
          <Eyebrow>Independent advisory</Eyebrow>
          <h2 id="why" className="mt-3 font-display text-3xl md:text-4xl">Why buy through Shubh Estate Brokers</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 opacity-80">
            We are not the builder or an exclusive channel partner. Our role is to represent your interest as the buyer.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              ["Founder-led, banking-grade advisory", "Led by Arun Madaan, with an objective view of price and value."],
              ["Independent legal & title due diligence", "Document checks before you commit any money."],
              ["Transparent price negotiation", "Clear comparison of floors, charges and total cost."],
              ["Home-loan structuring", "Lender comparison and paperwork help; sanction is subject to lender approval."],
              ["Transaction coordination", "Booking, agreements and registration support end to end."],
            ].map(([h, t]) => (
              <li key={h} className="flex gap-3">
                <CheckCircle2 className="mt-1 size-5 shrink-0 text-muted-gold" aria-hidden="true" />
                <div className="min-w-0"><p className="font-semibold">{h}</p><p className="mt-1 text-sm opacity-80">{t}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <Link to="/property-buying-advisory-gurgaon" className="underline">Buying advisory</Link>
            <Link to="/home-loans" className="underline">Home loans</Link>
            <Link to="/blog/gurgaon-property-due-diligence-checklist-2026" className="underline">Due diligence checklist</Link>
            <Link to="/projects-in-gurgaon" className="underline">Other Gurgaon projects</Link>
          </div>
        </section>

        <section aria-labelledby="faq" className="max-w-3xl">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq" className="mt-3 font-display text-3xl md:text-4xl">ROF Pravasa: common questions</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer font-medium">{f.q}</summary>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="enquire" aria-labelledby="enquire-h" className="grid scroll-mt-24 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>Enquire</Eyebrow>
            <h2 id="enquire-h" className="mt-3 font-display text-3xl md:text-4xl">Request current price &amp; availability</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              Share your requirement. An advisor will confirm current pricing and inventory with the builder and call you back.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={PHONE} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold">
                <Phone className="size-4" aria-hidden="true" /> +91 99110 50561
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
          <LeadForm />
        </section>
      </div>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-ivory p-3 md:hidden">
        <a href="#enquire" className="rounded-full bg-forest py-3 text-center text-sm font-semibold text-forest-foreground">Price &amp; Availability</a>
        <a href={PHONE} className="rounded-full border border-forest py-3 text-center text-sm font-semibold">Call Advisor</a>
      </div>
      <div className="h-20 md:hidden" aria-hidden="true" />
    </div>
  );
}

const leadSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{7,19}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255).or(z.literal("")),
  budget: z.string().max(80),
  preference: z.string().max(120),
  timeline: z.string().max(80),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree to be contacted" }) }),
  website: z.string().max(200),
});

const selectCls = "h-11 w-full rounded-md border border-input bg-background px-3 text-sm";

function LeadForm() {
  const [form, setForm] = useState({ full_name: "", phone: "", email: "", budget: "", preference: "", timeline: "", consent: false, website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  useEffect(() => { initLeadAttribution(); }, []);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const parsed = leadSchema.safeParse(form);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Please check the form"); return; }
    setStatus("sending");
    try {
      const d = parsed.data;
      const attribution = getLeadAttribution();
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          full_name: d.full_name, phone: d.phone, email: d.email,
          message: [
            "Project: ROF Pravasa, Sector 88A",
            d.budget && `Budget: ${d.budget}`,
            d.preference && `Configuration / floor preference: ${d.preference}`,
            d.timeline && `Purchase timeline: ${d.timeline}`,
            "Consent to contact: yes",
          ].filter(Boolean).join("\n"),
          interest: "Price & availability - ROF Pravasa Sector 88A",
          source: "general_enquiry",
          lead_category: "buyer",
          current_page: path,
          website: d.website,
          ...attribution,
        }),
      });
      const payload = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !payload.ok) throw new Error(payload.error || "Could not send your enquiry.");
      trackEvent("generate_lead", { lead_type: "ROF Pravasa", page_path: path, form_location: "project_landing" });
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Could not send your enquiry. Please call us instead.");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-border bg-card p-8">
        <ShieldCheck className="size-8 text-forest" aria-hidden="true" />
        <p className="mt-3 font-display text-2xl">Enquiry received</p>
        <p className="mt-2 text-sm text-muted-foreground">An advisor will call you shortly with current price and availability.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">Name*<input className={selectCls + " mt-1"} value={form.full_name} onChange={set("full_name")} autoComplete="name" maxLength={100} required /></label>
        <label className="block text-sm">Phone / WhatsApp*<input className={selectCls + " mt-1"} value={form.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" maxLength={20} required /></label>
      </div>
      <label className="block text-sm">Email (optional)<input type="email" className={selectCls + " mt-1"} value={form.email} onChange={set("email")} autoComplete="email" maxLength={255} /></label>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-sm">Budget
          <select className={selectCls + " mt-1"} value={form.budget} onChange={set("budget")}>
            <option value="">Select</option><option>₹2.40–2.50 Cr</option><option>₹2.50–2.60 Cr</option><option>₹2.60–2.70 Cr</option><option>Above ₹2.70 Cr</option>
          </select>
        </label>
        <label className="block text-sm">Floor preference
          <select className={selectCls + " mt-1"} value={form.preference} onChange={set("preference")}>
            <option value="">Select</option><option>Type A1 &amp; L</option><option>Type D</option><option>1st floor</option><option>2nd / 3rd floor</option><option>4th floor</option><option>Open to advice</option>
          </select>
        </label>
        <label className="block text-sm">Timeline
          <select className={selectCls + " mt-1"} value={form.timeline} onChange={set("timeline")}>
            <option value="">Select</option><option>Immediately</option><option>Within 3 months</option><option>3–6 months</option><option>Just exploring</option>
          </select>
        </label>
      </div>
      <input type="text" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input type="checkbox" checked={form.consent} onChange={set("consent")} className="mt-1 size-4" />
        <span>I agree to be contacted by Shubh Estate Brokers by phone, WhatsApp or email about this enquiry. See our <Link to="/privacy-policy" className="underline">privacy policy</Link>.</span>
      </label>
      {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
      <button type="submit" disabled={status === "sending"} className="w-full rounded-full bg-forest py-3 text-sm font-semibold text-forest-foreground disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Request Price & Availability"}
      </button>
    </form>
  );
}
