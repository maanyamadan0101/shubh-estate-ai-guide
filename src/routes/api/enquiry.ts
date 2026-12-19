import { createFileRoute } from "@tanstack/react-router";
import { notifyOwner } from "@lovable.dev/email-js";
import { z } from "zod";
import { isPublicSlug } from "@/lib/public-slug";
import { sendEnquiryNotification } from "@/lib/enquiry-email.server";
import { sendEvolutionGoEnquiryNotification } from "@/lib/evolution-go-enquiry.server";

const enquirySchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(8).max(30),
  email: z.string().trim().email().max(255).or(z.literal("")),
  privacy_consent: z.literal(true),
  message: z.string().trim().max(2500).default(""),
  interest: z.string().trim().max(200).default("Property enquiry"),
  source: z.enum(["contact_page", "property_enquiry", "general_enquiry"]).default("general_enquiry"),
  property_id: z.string().trim().max(240).refine((value) => isPublicSlug(value), "Invalid property reference").nullable().optional(),
  lead_category: z.string().trim().max(50).default("general"),
  current_page: z.string().trim().max(240).default(""),
  landing_page: z.string().trim().max(240).default(""),
  referrer: z.string().trim().max(240).default(""),
  utm_source: z.string().trim().max(100).default(""),
  utm_medium: z.string().trim().max(100).default(""),
  utm_campaign: z.string().trim().max(150).default(""),
  utm_term: z.string().trim().max(150).default(""),
  utm_content: z.string().trim().max(150).default(""),
  website: z.string().max(200).default(""),
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function attributionReference(input: z.infer<typeof enquirySchema>) {
  return [
    input.lead_category ? `Lead category: ${input.lead_category}` : "",
    input.current_page ? `Enquiry page: ${input.current_page}` : "",
    input.landing_page ? `Landing page: ${input.landing_page}` : "",
    input.referrer ? `Referrer: ${input.referrer}` : "",
    input.utm_source ? `UTM source: ${input.utm_source}` : "",
    input.utm_medium ? `UTM medium: ${input.utm_medium}` : "",
    input.utm_campaign ? `UTM campaign: ${input.utm_campaign}` : "",
    input.utm_term ? `UTM term: ${input.utm_term}` : "",
    input.utm_content ? `UTM content: ${input.utm_content}` : "",
  ]
    .filter(Boolean)
    .join(" | ")
    .slice(0, 1500);
}

export const Route = createFileRoute("/api/enquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const parsed = enquirySchema.safeParse(await request.json());
          if (!parsed.success) return json({ error: "Please check your enquiry details and try again." }, 400);
          const input = parsed.data;

          // Honeypot: accept bot submissions quietly without storing or emailing them.
          if (input.website.trim()) return json({ ok: true });

          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          let matchedProperty: { id: string; title: string; slug: string } | null = null;
          if (input.property_id) {
            const { data, error } = await supabaseAdmin
              .from("properties")
              .select("id,title,slug")
              .eq("slug", input.property_id)
              .eq("is_published", true)
              .maybeSingle();
            if (error) throw new Error(`Could not match property enquiry: ${error.message}`);
            matchedProperty = data;
          }

          const propertyReference = input.property_id
            ? matchedProperty
              ? `Property: ${matchedProperty.title} (${matchedProperty.slug})`
              : `Public property reference: ${input.property_id}`
            : "";
          const storedMessage = [
            input.message,
            propertyReference,
            attributionReference(input),
            `Privacy consent accepted at ${new Date().toISOString()} (privacy-policy version 2026-09-15).`,
          ].filter(Boolean).join("\n").slice(0, 6000) || null;

          const { data: enquiry, error } = await supabaseAdmin
            .from("enquiries")
            .insert({
              property_id: matchedProperty?.id ?? null,
              full_name: input.full_name,
              phone: input.phone,
              email: input.email || null,
              message: storedMessage,
              interest: input.interest || null,
              source: input.property_id ? "property_enquiry" : input.source,
            })
            .select("id")
            .single();

          if (error) throw new Error(`Could not save enquiry: ${error.message}`);

          // Store the lead first. Email and WhatsApp notifications are best-effort
          // and must never cause a saved enquiry to be reported as failed.
          await Promise.all([
            sendEnquiryNotification({
              enquiryId: enquiry.id,
              category: input.property_id ? "property_enquiry" : "contact",
              fullName: input.full_name,
              phone: input.phone,
              email: input.email || null,
              interest: input.interest || null,
              source: input.source,
              propertyId: input.property_id || null,
              reference: attributionReference(input) || null,
              message: input.message || null,
            }),
            sendEvolutionGoEnquiryNotification({
              enquiryId: enquiry.id,
              fullName: input.full_name,
              phone: input.phone,
              email: input.email || null,
              interest: input.interest || null,
              source: input.source,
              propertyId: input.property_id || null,
              message: input.message || null,
              currentPage: input.current_page || null,
            }),
          ]);

          return json({ ok: true, id: enquiry.id });
        } catch (error) {
          console.error("[Enquiry API]", error);
          return json(
            { error: "Could not submit your enquiry. Please try again or call Shubh Estate Brokers." },
            500,
          );
        }
      },
    },
  },
});
