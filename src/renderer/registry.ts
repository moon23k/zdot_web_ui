import type { Case, PlaceLink, QuoteFigures, QuoteStarter, Room, TemplateSectionData, Session } from "../sections/template/data";
import type { Row } from "../sections/kit";
import type { GridSpec } from "../templates/types";
import type { ShelfSetting } from "../sections/shop/shelf";
import type { Category, Faq, ProductSummary, Shipping } from "../types";

export type SiteContext = {
  products: ProductSummary[];
  categories: Category[];
  faqs: Faq[];
  shipping: Shipping | null;
  main?: string;
  storeName?: string;
  logo?: string | null;
  shelf?: ShelfSetting | null;
  home?: string | null;
};

export type SectionData = {
  hero: {
    title?: string | null;
    sub?: string | null;
    href?: string | null;
    image?: string | null;
    images?: string[];
    products?: { id: string; name: string; list_price?: number; sale_price?: number; cover_url?: string | null; cover_cutout_url?: string | null; sold_out?: boolean; href?: string }[];
    facts?: { label: string; value: string }[];
    rooms?: Room[];
    sessions?: Session[];
    booking?: TemplateSectionData["booking_strip"];
    cases?: Case[];
    map?: string | null;
    figures?: QuoteFigures;
    tiers?: Row[];
    request?: QuoteStarter;
    address?: string | null;
    kinds?: string[];
    trust_line?: TemplateSectionData["trust_line"];
    hours?: string | null;
    phone?: string | null;
    links?: PlaceLink[];
    intro?: TemplateSectionData["intro"];
  };
  product_grid: { count?: number; title?: string; closed?: boolean };
  faq: Record<string, never>;
  category_menu: Record<string, never>;
} & TemplateSectionData;

export type SectionKind = keyof SectionData;

export type SectionProps<K extends SectionKind = SectionKind> = { data: SectionData[K]; context: SiteContext; variant?: string; grid?: GridSpec };

const kinds: Record<SectionKind, true> = {
  add_ons: true,
  amenities: true,
  best_grid: true,
  booking_strip: true,
  case_grid: true,
  category_menu: true,
  category_tiles: true,
  class_list: true,
  class_schedule: true,
  curation: true,
  faq: true,
  gallery: true,
  gates: true,
  hero: true,
  house_rules: true,
  intro: true,
  location: true,
  menu: true,
  numbers: true,
  package_cards: true,
  pay_plan: true,
  photo_band: true,
  price_tiers: true,
  process_steps: true,
  product_grid: true,
  quote_starter: true,
  reviews: true,
  room_list: true,
  shop_guide: true,
  store_info: true,
  testimonial: true,
  trust_line: true,
};

export const sectionKinds = Object.keys(kinds) as SectionKind[];
