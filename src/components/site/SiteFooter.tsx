import { Link } from "@tanstack/react-router";
import { CalendarClock, Facebook, Instagram, Laptop, Mail, MapPin, MessageCircle, Phone, Star, Youtube } from "lucide-react";
import { ProjectVideoPreviews } from "@/components/site/ProjectVideoPreviews";
import { CONTACT, LOAN_DISCLAIMER } from "@/data/site";
import { trackContact, trackEvent } from "@/lib/analytics";

const LOCATION_LINKS = [
  ["gurgaon", "Property in Gurgaon"],
  ["golf-course-road", "Golf Course Road"],
  ["golf-course-extension-road", "Golf Course Extension Road"],
  ["dwarka-expressway", "Dwarka Expressway"],
  ["southern-peripheral-road", "Southern Peripheral Road (SPR)"],
  ["sohna-road", "Sohna Road"],
  ["new-gurgaon", "New Gurgaon"],
] as const;

// Keep only search-intent URLs that are not already linked elsewhere in this footer.
const POPULAR_SEARCH_LINKS = [
  ["/gurgaon-property-guide", "Gurgaon Property Guide: Rent, Buy, Sell & Offices"],
  ["/blog/gurgaon-property-due-diligence-checklist-2026", "Property Due Diligence Checklist"],
  ["/dwarka-expressway-flats-for-sale-gurgaon", "Dwarka Expressway Flats for Sale"],
  ["/best-areas-gurgaon-property-investment", "Property Investment Areas"],
  ["/ready-to-move-flats-in-gurgaon", "Ready-to-Move Apartments for Sale in Gurgaon"],
  ["/3-bhk-builder-floor-for-sale-vatika-inxt-floors-sector-82a-gurgaon", "Builder Floors in Gurgaon"],
  ["/3-bhk-for-sale-emaar-emerald-estate-sector-65-gurgaon-1395-sqft", "3 BHK Resale Sector 65"],
  ["/puri-emerald-bay-3-bhk-for-sale-sector-104-gurgaon", "3 BHK Dwarka Expressway"],
] as const;

export function SiteFooter() {
  return (
    <>
      <ProjectVideoPreviews />
      <footer className="mt-24 surface-navy">
        <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl">Shubh Estate Brokers</p>
            <p className="mt-2 max-w-sm text-sm text-navy-foreground/70">{CONTACT.tagline}</p>
            <address className="mt-6 space-y-3 text-sm not-italic text-navy-foreground/80">
              <span className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                {CONTACT.address}
              </span>
              <a href={CONTACT.phoneHref} onClick={() => trackContact("phone", "site_footer_primary")} className="flex gap-3 hover:text-gold">
                <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                {CONTACT.phone}
              </a>
              <a href={CONTACT.alternatePhoneHref} onClick={() => trackContact("phone", "site_footer_alternate")} className="flex gap-3 hover:text-gold">
                <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                {CONTACT.alternatePhone}
              </a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" onClick={() => trackContact("whatsapp", "site_footer")} className="flex gap-3 hover:text-gold">
                <MessageCircle className="size-4 shrink-0 text-gold" aria-hidden="true" />
                WhatsApp Arun Madaan
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex gap-3 hover:text-gold">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                {CONTACT.email}
              </a>
              <span className="flex gap-3">
                <CalendarClock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{CONTACT.weekdayHours}<br />{CONTACT.saturdayHours}</span>
              </span>
              <span className="flex gap-3">
                <Laptop className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                {CONTACT.serviceModes}
              </span>
              <div className="mt-2 flex flex-wrap gap-3" aria-label="Social media profiles">
                <a href={CONTACT.facebook} target="_blank" rel="noreferrer" aria-label="Follow Shubh Estate Brokers on Facebook" className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/15 px-3 py-2 text-xs hover:border-gold hover:text-gold">
                  <Facebook className="size-4" aria-hidden="true" /> Facebook
                </a>
                <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Follow Shubh Estate Brokers on Instagram" className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/15 px-3 py-2 text-xs hover:border-gold hover:text-gold">
                  <Instagram className="size-4" aria-hidden="true" /> Instagram
                </a>
                <a href={CONTACT.youtube} target="_blank" rel="noreferrer" aria-label="Watch Shubh Estate Brokers on YouTube" className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/15 px-3 py-2 text-xs hover:border-gold hover:text-gold">
                  <Youtube className="size-4" aria-hidden="true" /> YouTube
                </a>
              </div>
              <a href={CONTACT.googleBusinessProfile} target="_blank" rel="noreferrer" onClick={() => trackEvent("google_business_profile_click", { location: "site_footer", page_path: window.location.pathname })} className="flex gap-3 hover:text-gold">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                View our Google Business Profile
              </a>
              <a href={CONTACT.googleReview} target="_blank" rel="noreferrer" onClick={() => trackEvent("google_review_click", { location: "site_footer", page_path: window.location.pathname })} className="flex gap-3 hover:text-gold">
                <Star className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                Read or leave a genuine Google review
              </a>
            </address>
          </div>

          <nav aria-label="Property services">
            <p className="eyebrow">Buy & Finance</p>
            <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
              <li><Link to="/flats-for-sale-in-gurgaon" className="hover:text-gold">Apartments for Sale in Gurgaon</Link></li>
              <li><Link to="/ready-to-move-flats-in-gurgaon" className="hover:text-gold">Ready-to-Move Apartments for Sale in Gurgaon</Link></li>
              <li><Link to="/projects-in-gurgaon" className="hover:text-gold">Residential Projects in Gurgaon</Link></li>
              <li><Link to="/under-construction-projects-gurgaon" className="hover:text-gold">New & Under-Construction Projects</Link></li>
              <li><Link to="/luxury" className="hover:text-gold">Luxury Property Gurgaon</Link></li>
              <li><Link to="/apartments-for-sale-near-goa" className="hover:text-gold">Apartments Near Goa</Link></li>
              <li><Link to="/luxury-villas-for-sale-in-goa" className="hover:text-gold">Luxury Villas in Goa</Link></li>
              <li><Link to="/property-buying-advisory-gurgaon" className="hover:text-gold">Property Buying Advisory</Link></li>
              <li><Link to="/home-loans" className="hover:text-gold">Home Loan & Mortgage Assistance</Link></li>
              <li><Link to="/emi-calculator" className="hover:text-gold">EMI Calculator</Link></li>
              <li><a href="/haryana-stamp-duty-registration-calculator" className="hover:text-gold">Haryana Stamp Duty Calculator</a></li>
            </ul>
          </nav>

          <nav aria-label="Owner services">
            <p className="eyebrow">Owner Services</p>
            <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
              <li><a href="/office-space-for-rent-in-gurgaon" className="hover:text-gold">Office Space for Rent in Gurgaon</a></li>
              <li><Link to="/sell-property-gurgaon" className="hover:text-gold">Sell Property in Gurgaon</Link></li>
              <li><Link to="/rent-out-property-in-gurgaon" className="hover:text-gold">Rent Out Property in Gurgaon</Link></li>
              <li><Link to="/mandate-to-sell-property-in-gurgaon" className="hover:text-gold">Give Selling Mandate</Link></li>
              <li><Link to="/property-services-gurgaon" className="hover:text-gold">Property Management, Valuation & Due Diligence</Link></li>
              <li><Link to="/nri-property-buying-gurgaon" className="hover:text-gold">NRI Property Buying in Gurgaon</Link></li>
              <li><Link to="/nri-sell-property-gurgaon" className="hover:text-gold">NRI Property Seller Services</Link></li>
            </ul>
          </nav>

          <nav aria-label="Gurgaon property locations">
            <p className="eyebrow">Locations</p>
            <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
              {LOCATION_LINKS.map(([slug, label]) => (
                <li key={slug}><Link to="/locations/$slug" params={{ slug }} className="hover:text-gold">{label}</Link></li>
              ))}
            </ul>
            <p className="eyebrow mt-8">Company</p>
            <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
              <li><Link to="/about" className="hover:text-gold">About & Founder</Link></li>
              <li><Link to="/blog" className="hover:text-gold">Gurgaon Property Insights</Link></li>
              <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-gold">Privacy Policy</Link></li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-navy-foreground/10">
          <div className="container-page space-y-4 py-8">
            <p className="text-xs text-navy-foreground/65">
              Popular Gurgaon property searches:{" "}
              {POPULAR_SEARCH_LINKS.map(([href, label], index) => (
                <span key={href}>{index > 0 ? " · " : ""}<a href={href} className="hover:text-gold">{label}</a></span>
              ))}
            </p>
            <p className="text-xs text-navy-foreground/65">
              Search by intent: ready-to-move flats, resale apartments, builder floors and project-specific homes are linked above so visitors can move from a corridor guide to current inventory, financing and seller support.
            </p>
            <p className="text-xs leading-relaxed text-navy-foreground/55">{LOAN_DISCLAIMER}</p>
            <p className="text-xs text-navy-foreground/55">© {new Date().getFullYear()} Shubh Estate Brokers, Gurugram. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
