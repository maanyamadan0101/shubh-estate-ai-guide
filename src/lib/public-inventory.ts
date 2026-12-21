import { formatINR } from "@/lib/seo";

/** Public DTOs deliberately contain no database, source-row or exact-unit identifiers. */
export type ListingRow = {
  title: string;
  slug: string;
  description: string | null;
  property_type: string;
  status: string;
  listing_type: string;
  bhk: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  balconies: number | null;
  area_sqft: number | null;
  carpet_area_sqft: number | null;
  price: number;
  /** Used only by curated static content; it is not selected from the live table. */
  price_text?: string | null;
  furnishing: string | null;
  facing: string | null;
  floor_number: number | null;
  total_floors: number | null;
  parking?: number | null;
  servant_room?: boolean | null;
  study_room?: boolean | null;
  sector: string | null;
  locality: string | null;
  city: string;
  rera_number: string | null;
  cover_image_url: string | null;
  is_luxury?: boolean | null;
  has_lift?: boolean | null;
  updated_at?: string;
  display_price?: string;
  floor?: string | null;
  detail_href?: string;
};

export type PrivateListingRow = ListingRow & { id: string };

export const PUBLIC_LIST_COLUMNS = `
  title, slug, description, property_type, status, listing_type, bhk,
  bedrooms, bathrooms, balconies, area_sqft, carpet_area_sqft, price,
  furnishing, facing, floor_number, total_floors, parking, servant_room,
  study_room, sector, locality, city, rera_number, cover_image_url,
  is_luxury, updated_at
`.replace(/\s+/g, " ").trim();

/** Server-side only: the UUID is needed to join features, then is removed. */
export const PRIVATE_LIST_READ_COLUMNS = `id, ${PUBLIC_LIST_COLUMNS}`;

export type PublicPropertyRecord = {
  title: string;
  slug: string;
  description: string | null;
  property_type: string;
  status: string;
  listing_type: string;
  bhk: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  balconies: number | null;
  area_sqft: number | null;
  carpet_area_sqft: number | null;
  price: number;
  price_per_sqft: number | null;
  price_text?: string | null;
  furnishing: string | null;
  facing: string | null;
  floor_number: number | null;
  total_floors: number | null;
  parking: number | null;
  servant_room: boolean | null;
  study_room: boolean | null;
  sector: string | null;
  locality: string | null;
  city: string;
  state: string;
  rera_number: string | null;
  tags: string[];
  cover_image_url: string | null;
  is_featured: boolean;
  is_luxury: boolean | null;
  meta_title: string | null;
  meta_description: string | null;
  og_title: string | null;
  og_description: string | null;
  canonical_url: string | null;
  possession_date: string | null;
  updated_at: string;
};

export type PrivatePropertyRecord = PublicPropertyRecord & {
  id: string;
  project_id: string | null;
  builder_id: string | null;
};

export const PUBLIC_DETAIL_COLUMNS = `
  title, slug, description, property_type, status, listing_type, bhk,
  bedrooms, bathrooms, balconies, area_sqft, carpet_area_sqft, price,
  price_per_sqft, furnishing, facing, floor_number, total_floors, parking,
  servant_room, study_room, sector, locality, city, state, rera_number, tags,
  cover_image_url, is_featured, is_luxury, meta_title, meta_description,
  og_title, og_description, canonical_url, possession_date, updated_at
`.replace(/\s+/g, " ").trim();

/** Server-side only: join keys never appear in the public DTO. */
export const PRIVATE_DETAIL_READ_COLUMNS = `id, project_id, builder_id, ${PUBLIC_DETAIL_COLUMNS}`;

export function toPublicListing(row: ListingRow): ListingRow {
  const headline = row.price_text
    ? row.price_text.split("|")[0]?.trim() || row.price_text
    : formatINR(row.price);
  return {
    title: row.title,
    slug: row.slug,
    description: row.description,
    property_type: row.property_type,
    status: row.status,
    listing_type: row.listing_type,
    bhk: row.bhk,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    balconies: row.balconies,
    area_sqft: row.area_sqft,
    carpet_area_sqft: row.carpet_area_sqft,
    price: row.price,
    price_text: row.price_text ?? null,
    display_price: headline,
    furnishing: row.furnishing,
    facing: row.facing,
    floor_number: row.floor_number,
    total_floors: row.total_floors,
    parking: row.parking ?? 0,
    servant_room: row.servant_room ?? false,
    study_room: row.study_room ?? false,
    sector: row.sector,
    locality: row.locality,
    city: row.city,
    rera_number: row.rera_number,
    cover_image_url: row.cover_image_url,
    is_luxury: row.is_luxury ?? false,
    has_lift: row.has_lift ?? false,
    ...(row.updated_at !== undefined ? { updated_at: row.updated_at } : {}),
    floor: row.floor_number === null || row.floor_number === undefined ? null : `Floor ${row.floor_number}`,
    detail_href: `/property/${row.slug}`,
  };
}

export function toPublicProperty(row: PublicPropertyRecord): PublicPropertyRecord {
  return {
    title: row.title,
    slug: row.slug,
    description: row.description,
    property_type: row.property_type,
    status: row.status,
    listing_type: row.listing_type,
    bhk: row.bhk,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    balconies: row.balconies,
    area_sqft: row.area_sqft,
    carpet_area_sqft: row.carpet_area_sqft,
    price: row.price,
    price_per_sqft: row.price_per_sqft,
    price_text: row.price_text ?? null,
    furnishing: row.furnishing,
    facing: row.facing,
    floor_number: row.floor_number,
    total_floors: row.total_floors,
    parking: row.parking,
    servant_room: row.servant_room,
    study_room: row.study_room,
    sector: row.sector,
    locality: row.locality,
    city: row.city,
    state: row.state,
    rera_number: row.rera_number,
    tags: row.tags,
    cover_image_url: row.cover_image_url,
    is_featured: row.is_featured,
    is_luxury: row.is_luxury,
    meta_title: row.meta_title,
    meta_description: row.meta_description,
    og_title: row.og_title,
    og_description: row.og_description,
    canonical_url: row.canonical_url,
    possession_date: row.possession_date,
    updated_at: row.updated_at,
  };
}
