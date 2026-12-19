// Server reads may include the database id for joins. Public server functions
// must pass rows through these explicit allowlists before returning them.
export const PUBLIC_LIST_COLUMNS =
  "id,title,slug,bhk,property_type,listing_type,status,price,area_sqft,carpet_area_sqft,floor_number,total_floors,facing,furnishing,sector,locality,city,cover_image_url,is_luxury,updated_at";

export const PUBLIC_DETAIL_COLUMNS =
  "id,project_id,builder_id,title,slug,description,bhk,property_type,listing_type,status,price,area_sqft,carpet_area_sqft,bathrooms,balconies,floor_number,total_floors,facing,furnishing,parking,servant_room,study_room,sector,locality,city,rera_number,cover_image_url,is_luxury,meta_title,meta_description,og_title,og_description,updated_at";

export type ListingRow = {
  title: string;
  slug: string;
  bhk: string | null;
  property_type: string;
  listing_type: string;
  status: string;
  price: number;
  price_text?: string | null;
  display_price?: string | null;
  area_sqft: number | null;
  carpet_area_sqft?: number | null;
  floor_number?: number | null;
  total_floors?: number | null;
  floor?: string | null;
  facing?: string | null;
  furnishing?: string | null;
  sector: string | null;
  locality: string | null;
  city: string;
  cover_image_url: string | null;
  is_luxury: boolean;
  has_lift?: boolean;
  detail_href?: string | null;
  updated_at?: string | null;
};

export type PrivateListingRow = ListingRow & { id: string };

export type PrivatePropertyRow = PrivateListingRow & {
  project_id: string | null;
  builder_id: string | null;
  description: string | null;
  bathrooms: number | null;
  balconies: number | null;
  parking: number | null;
  servant_room: boolean;
  study_room: boolean;
  rera_number: string | null;
  meta_title: string | null;
  meta_description: string | null;
  og_title: string | null;
  og_description: string | null;
};

export function toPublicListing(row: ListingRow): ListingRow {
  return {
    title: row.title,
    slug: row.slug,
    bhk: row.bhk,
    property_type: row.property_type,
    listing_type: row.listing_type,
    status: row.status,
    price: row.price,
    price_text: row.price_text ?? null,
    display_price: row.display_price ?? null,
    area_sqft: row.area_sqft,
    carpet_area_sqft: row.carpet_area_sqft ?? null,
    floor_number: row.floor_number ?? null,
    total_floors: row.total_floors ?? null,
    floor: row.floor ?? null,
    facing: row.facing ?? null,
    furnishing: row.furnishing ?? null,
    sector: row.sector,
    locality: row.locality,
    city: row.city,
    cover_image_url: row.cover_image_url,
    is_luxury: row.is_luxury,
    has_lift: row.has_lift ?? false,
    detail_href: row.detail_href ?? null,
    updated_at: row.updated_at ?? null,
  };
}

export function toPublicProperty(row: PrivatePropertyRow) {
  return {
    ...toPublicListing(row),
    description: row.description,
    bathrooms: row.bathrooms,
    balconies: row.balconies,
    parking: row.parking,
    servant_room: row.servant_room,
    study_room: row.study_room,
    rera_number: row.rera_number,
    meta_title: row.meta_title,
    meta_description: row.meta_description,
    og_title: row.og_title,
    og_description: row.og_description,
  };
}
