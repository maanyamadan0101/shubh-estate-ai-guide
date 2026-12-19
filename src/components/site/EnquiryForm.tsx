import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";
import { getLeadAttribution, initLeadAttribution } from "@/lib/lead-attribution";

const schema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().min(8, "Please enter a valid phone number").max(20),
  email: z.string().trim().email("Please enter a valid email").max(255).or(z.literal("")),
  preferred_area: z.string().trim().max(150),
  budget: z.string().trim().max(80),
  requirement: z.string().trim().max(80),
  callback_time: z.string().trim().max(80),
  message: z.string().trim().max(700),
  purchase_timeline: z.string().trim().max(80),
  possession_preference: z.string().trim().max(80),
  financing_status: z.string().trim().max(80),
  country: z.string().trim().max(80),
  property_type: z.string().trim().max(60),
  configuration: z.string().trim().max(80),
  website: z.string().max(200),
  privacy_consent: z.literal(true),
});

const buyerSchema = schema.extend({
  property_type: z.string().trim().min(1, "Please choose a property type"),
  configuration: z.string().trim().min(1, "Please choose a BHK / configuration"),
  preferred_area: z.string().trim().min(2, "Please enter your preferred sectors or locations").max(150),
  budget: z.string().trim().min(1, "Please choose your buying budget"),
  purchase_timeline: z.string().trim().min(1, "Please choose your purchase timeline"),
  financing_status: z.string().trim().min(1, "Please tell us whether you need home-loan assistance"),
});

function leadCategory(interest: string, propertyId?: string) {
  if (/home loan|mortgage|finance/i.test(interest)) return "home_loan";
  if (/nri/i.test(interest)) return "nri";
  if (/rent|tenant/i.test(interest)) return "rental";
  if (/site visit|viewing|visit/i.test(interest)) return "site_visit";
  if (/resale/i.test(interest)) return "resale";
  return propertyId ? "buyer" : "general";
}

function ctaLabel(interest: string, propertyId?: string) {
  if (/private viewing/i.test(interest)) return "Request Private Viewing";
  if (/site visit|viewing|visit/i.test(interest)) return "Book Site Visit";
  if (/home loan|mortgage|finance/i.test(interest)) return "Check Home Loan Eligibility";
  if (/resale/i.test(interest)) return "Get Resale Options";
  if (/inventory|availability|available units/i.test(interest)) return "Check Available Units";
  if (/price|valuation/i.test(interest)) return "Get Current Price";
  return propertyId ? "Check Price & Availability" : "Request a Callback";
}

export function EnquiryForm({
  propertyId,
  interest = "Property enquiry",
  compact = false,
  quick = false,
  includeRequirements = false,
  buyerRequirement = false,
  sourcePage,
  submitLabel,
}: {
  propertyId?: string;
  interest?: string;
  compact?: boolean;
  quick?: boolean;
  includeRequirements?: boolean;
  buyerRequirement?: boolean;
  sourcePage?: string;
  submitLabel?: string;
}) {
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    preferred_area: "",
    budget: "",
    requirement: "",
    callback_time: "",
    message: "",
    purchase_timeline: "",
    possession_preference: "",
    financing_status: "",
    country: "",
    property_type: "",
    configuration: "",
    website: "",
    privacy_consent: false,
  });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    initLeadAttribution();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = (buyerRequirement ? buyerSchema : schema).safeParse(form);
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Please check the form";
      setErrorMessage(message);
      toast.error(message);
      return;
    }

    setErrorMessage("");
    setSending(true);
    try {
      const attribution = getLeadAttribution();
      const category = leadCategory(interest, propertyId);
      const currentPage = sourcePage ?? (typeof window !== "undefined" ? window.location.pathname : "");
      const requirementSummary = [
        parsed.data.preferred_area
          ? `Preferred project / area: ${parsed.data.preferred_area}`
          : null,
        parsed.data.budget ? `Budget: ${parsed.data.budget}` : null,
        parsed.data.requirement ? `Requirement: ${parsed.data.requirement}` : null,
        parsed.data.callback_time ? `Preferred callback: ${parsed.data.callback_time}` : null,
        parsed.data.purchase_timeline ? `Purchase timeline: ${parsed.data.purchase_timeline}` : null,
        parsed.data.possession_preference ? `Possession preference: ${parsed.data.possession_preference}` : null,
        parsed.data.financing_status ? `Financing status: ${parsed.data.financing_status}` : null,
        parsed.data.country ? `Current country: ${parsed.data.country}` : null,
        parsed.data.property_type ? `Property type: ${parsed.data.property_type}` : null,
        parsed.data.configuration ? `BHK / configuration: ${parsed.data.configuration}` : null,
        parsed.data.message ? `Notes: ${parsed.data.message}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          full_name: parsed.data.full_name,
          phone: parsed.data.phone,
          email: parsed.data.email,
          message: requirementSummary,
          privacy_consent: parsed.data.privacy_consent,
          interest,
          property_id: propertyId ?? null,
          source: propertyId ? "property_enquiry" : "general_enquiry",
          lead_category: category,
          current_page: currentPage,
          website: parsed.data.website,
          ...attribution,
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Could not send your enquiry.");
      }

      const commonParams = {
        lead_type: interest,
        lead_category: category,
        property_id: propertyId ?? "general",
        form_location: quick
          ? "lead_assistant_callback"
          : propertyId
            ? "property_enquiry_form"
            : "general_enquiry_form",
        page_path: currentPage,
        ...attribution,
      };

      trackEvent("generate_lead", commonParams);
      trackEvent(propertyId ? "property_enquiry" : "contact_form_submit", commonParams);

      setDone(true);
      toast.success("Thank you — an advisor will contact you shortly.");
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "Could not send your enquiry. Please call us instead.";
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-sm" role="status" aria-live="polite">
        <p className="font-display text-xl">Enquiry received</p>
        <p className="mt-2 text-muted-foreground">
          An advisor will contact you shortly to discuss your requirement.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative space-y-3" noValidate>
      <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <div className={compact ? "space-y-3" : "grid gap-3 sm:grid-cols-2"}>
        <Input
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          placeholder="Your name"
          aria-label="Your name"
          autoComplete="name"
          maxLength={100}
          required
        />
        <Input
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="Phone / WhatsApp number"
          aria-label="Phone number"
          inputMode="tel"
          autoComplete="tel"
          maxLength={20}
          required
        />
      </div>
      {!quick ? (
        <>
          <Input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email (optional)"
            aria-label="Email"
            inputMode="email"
            autoComplete="email"
            maxLength={255}
          />
          {buyerRequirement ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-medium text-foreground">
                Property type
                <select
                  value={form.property_type}
                  onChange={(e) => setForm({ ...form, property_type: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  required
                >
                  <option value="">Select property type</option>
                  <option>Apartment</option>
                  <option>Builder floor</option>
                  <option>Villa</option>
                  <option>Plot</option>
                  <option>Commercial / office</option>
                </select>
              </label>
              <label className="text-xs font-medium text-foreground">
                BHK / configuration
                <select
                  value={form.configuration}
                  onChange={(e) => setForm({ ...form, configuration: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  required
                >
                  <option value="">Select configuration</option>
                  <option>1 BHK</option>
                  <option>2 BHK</option>
                  <option>3 BHK</option>
                  <option>4 BHK</option>
                  <option>5+ BHK</option>
                  <option>Not sure / advise me</option>
                </select>
              </label>
              <label className="text-xs font-medium text-foreground sm:col-span-2">
                Preferred sectors / locations
                <Input
                  value={form.preferred_area}
                  onChange={(e) => setForm({ ...form, preferred_area: e.target.value })}
                  placeholder="For example: Sector 51, Golf Course Extension, Dwarka Expressway"
                  className="mt-1.5"
                  maxLength={150}
                  required
                />
              </label>
              <label className="text-xs font-medium text-foreground">
                Buying budget
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  required
                >
                  <option value="">Select budget</option>
                  <option>Under ₹1 Cr</option>
                  <option>₹1–2 Cr</option>
                  <option>₹2–3 Cr</option>
                  <option>₹3–5 Cr</option>
                  <option>₹5–10 Cr</option>
                  <option>₹10 Cr+</option>
                </select>
              </label>
              <label className="text-xs font-medium text-foreground">
                Purchase timeline
                <select
                  value={form.purchase_timeline}
                  onChange={(e) => setForm({ ...form, purchase_timeline: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  required
                >
                  <option value="">Select timeline</option>
                  <option>Immediately / within 30 days</option>
                  <option>1–3 months</option>
                  <option>3–6 months</option>
                  <option>6–12 months</option>
                  <option>Exploring</option>
                </select>
              </label>
              <label className="text-xs font-medium text-foreground sm:col-span-2">
                Do you need home-loan assistance?
                <select
                  value={form.financing_status}
                  onChange={(e) => setForm({ ...form, financing_status: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  required
                >
                  <option value="">Select one</option>
                  <option>Yes</option>
                  <option>No</option>
                  <option>Unsure</option>
                </select>
              </label>
            </div>
          ) : null}
          {includeRequirements && !buyerRequirement ? (
            <>
              <Input
                value={form.preferred_area}
                onChange={(e) => setForm({ ...form, preferred_area: e.target.value })}
                placeholder="Preferred project or area"
                aria-label="Preferred project or area"
                maxLength={150}
              />
              <label>
                <span className="sr-only">Budget</span>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  aria-label="Budget"
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="">Budget</option>
                  <option value="Under ₹2 Cr">Under ₹2 Cr</option>
                  <option value="₹2–3 Cr">₹2–3 Cr</option>
                  <option value="₹3–5 Cr">₹3–5 Cr</option>
                  <option value="₹5–10 Cr">₹5–10 Cr</option>
                  <option value="₹10 Cr+">₹10 Cr+</option>
                </select>
              </label>
              <label>
                <span className="sr-only">Requirement</span>
                <select
                  value={form.requirement}
                  onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                  aria-label="Requirement"
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="">Requirement</option>
                  <option value="End use">End use</option>
                  <option value="Investment">Investment</option>
                  <option value="Current resale">Current resale</option>
                  <option value="Fresh booking">Fresh booking</option>
                  <option value="Home-loan guidance">Home-loan guidance</option>
                </select>
              </label>
              <label>
                <span className="sr-only">Purchase timeline</span>
                <select value={form.purchase_timeline} onChange={(e) => setForm({ ...form, purchase_timeline: e.target.value })} aria-label="Purchase timeline" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                  <option value="">Purchase timeline</option><option>Immediately / within 30 days</option><option>1–3 months</option><option>3–6 months</option><option>6–12 months</option><option>Exploring</option>
                </select>
              </label>
              <label>
                <span className="sr-only">Possession preference</span>
                <select value={form.possession_preference} onChange={(e) => setForm({ ...form, possession_preference: e.target.value })} aria-label="Possession preference" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                  <option value="">Possession preference</option><option>Ready to move</option><option>Under construction</option><option>New launch</option><option>Flexible</option>
                </select>
              </label>
              <label>
                <span className="sr-only">Financing status</span>
                <select value={form.financing_status} onChange={(e) => setForm({ ...form, financing_status: e.target.value })} aria-label="Financing status" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                  <option value="">Financing status</option><option>Self-funded</option><option>Home loan required</option><option>Loan pre-approved</option><option>Need eligibility guidance</option>
                </select>
              </label>
              {/nri/i.test(interest) ? (
                <Input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="Current country (e.g. UAE, UK, USA)" aria-label="Current country" maxLength={80} />
              ) : null}
              <label>
                <span className="sr-only">Preferred callback time</span>
                <select
                  value={form.callback_time}
                  onChange={(e) => setForm({ ...form, callback_time: e.target.value })}
                  aria-label="Preferred callback time"
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="">Preferred callback time</option>
                  <option value="10 AM–1 PM">10 AM–1 PM</option>
                  <option value="1 PM–4 PM">1 PM–4 PM</option>
                  <option value="4 PM–8 PM">4 PM–8 PM</option>
                </select>
              </label>
            </>
          ) : null}
          <Textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell us what you're looking for (optional)"
            aria-label="Message"
            rows={3}
            maxLength={700}
          />
        </>
      ) : null}
      <label className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
        <input
          type="checkbox"
          checked={form.privacy_consent}
          onChange={(e) => setForm({ ...form, privacy_consent: e.target.checked })}
          required
          className="mt-0.5 size-4 shrink-0"
        />
        <span>
          I agree that Shubh Estate Brokers may use these details to respond to this enquiry and coordinate the services requested. I have read the{" "}
          <Link to="/privacy-policy" className="font-medium text-gold underline">Privacy Policy</Link>.
        </span>
      </label>
      {errorMessage ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive" role="alert">
          {errorMessage}
        </p>
      ) : null}
      <Button type="submit" variant="gold" className="w-full" disabled={sending}>
        {sending ? "Sending…" : (submitLabel ?? ctaLabel(interest, propertyId))}
      </Button>
    </form>
  );
}
