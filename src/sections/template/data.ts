import type { ProductSummary } from "../../types";
import type { Row, Status } from "../kit";

export type Tile = { title: string; image?: string | null; href?: string; price?: string | null };

export type Session = {
  id: string;
  date: string;
  day?: string;
  time: string;
  name: string;
  length?: string;
  count?: number | null;
  image?: string | null;
  status: Status;
  seats_left?: number | null;
  price?: string;
  href?: string;
  ymd?: string;
  kind?: string | null;
};

export type ClassCard = { id: string; name: string; image?: string | null; chips?: string[]; price?: string; next?: string; href?: string; kind?: string | null; length?: string | null; capacity?: number | null; left?: number | null; sample?: boolean };

export type RoomRates = { weekday: number; weekend: number; peak?: number | null; peak_weekend?: number | null };

export type RoomStay = { nights: number; total: number; left: number; state: "open" | "nights" | "guests" | "full" };

export type Room = {
  id: string;
  name: string;
  image?: string | null;
  specs: string[];
  price: string;
  amount?: string;
  unit?: string;
  left?: number | null;
  href?: string;
  sample?: boolean;
  base_guests?: number;
  max_guests?: number;
  check_in?: string;
  check_out?: string;
  price_from?: number;
  min_nights?: number;
  max_nights?: number;
  extra_adult_fee?: number;
  extra_child_fee?: number;
  rates?: RoomRates | null;
  stay?: RoomStay | null;
  book?: string | null;
};

export type AddOn = { name: string; price: number; vary?: boolean; unit: "stay" | "night" | "hour"; pay_at: "online" | "onsite"; image?: string | null };

export type CancelData = { rows?: Row[]; groups?: { title: string; rows: Row[] }[] };

export const SOLD_OUT_TODAY = "오늘 마감";

export type Case = { id: string; title: string; image?: string | null; meta?: string; scope?: string; href?: string; category?: string | null };

export type QuoteQuestion = { id: string; label: string; options: string[] };

export type QuoteStarter = { open?: boolean; href?: string; questions?: QuoteQuestion[]; rest?: string[]; phone?: string | null; hours?: string | null; rating?: { average: number; count: number } | null };

export type QuoteFigures = { cases: number; average: number | null; reviews: number };

export type PlaceLink = { key: string; label: string; href: string };

export type MenuItem = { id: string; name: string; price: string; image?: string | null; category?: string | null; sample?: boolean };

export type MenuGroup = { id: string | null; name: string | null; items: MenuItem[] };

export type Review = { rating: number; body: string; name: string; date?: string; product?: string | null; photos?: string[] | null };

export type TemplateSectionData = {
  photo_band: { image?: string | null; images?: string[]; body?: string | null };
  category_tiles: { items?: Tile[] };
  testimonial: { quote?: string | null; name?: string | null; count?: number | null; average?: number | null; items?: Review[]; image?: string | null };
  curation: { items?: Tile[]; image?: string | null };
  best_grid: { items?: ProductSummary[] };
  shop_guide: { phone?: string | null; hours?: string | null; returns?: string | null; inquiry?: string | null };
  store_info: { title?: string | null; address?: string | null; lat?: number | null; lng?: number | null; hours?: string | null; phone?: string | null; image?: string | null; href?: string | null; links?: PlaceLink[]; company?: { label: string; value: string }[] };
  reviews: { average?: number | null; count?: number | null; items?: Review[] };
  trust_line: { items?: string[]; figures?: QuoteFigures };
  process_steps: { steps?: string[] };
  numbers: { items?: { value: string; label: string }[] };
  class_schedule: { sessions?: Session[] };
  class_list: { classes?: ClassCard[] };
  gates: { items?: Tile[] };
  booking_strip: { price?: string | null; href?: string | null; check_in?: string | null; check_out?: string | null; guests?: string | null; max?: number | null };
  gallery: { images?: string[]; alts?: string[] };
  amenities: { items?: { name: string; group?: string }[] };
  house_rules: { check_in?: string | null; check_out?: string | null; rules?: string[]; cancel?: CancelData };
  pay_plan: CancelData;
  location: { address?: string | null; lat?: number | null; lng?: number | null; note?: string | null; href?: string | null; phone?: string | null; hours?: string | null; cancel?: string | null; returns?: string | null; links?: PlaceLink[]; image?: string | null };
  add_ons: { items?: AddOn[]; image?: string | null };
  room_list: { rooms?: Room[] };
  price_tiers: { items?: Row[] };
  package_cards: { tabs?: string[]; items?: { name: string; price: string; image?: string | null; includes?: string[]; href?: string }[] };
  case_grid: { categories?: string[]; cases?: Case[]; intro?: TemplateSectionData["intro"]; store_info?: TemplateSectionData["store_info"] };
  quote_starter: QuoteStarter;
  menu: { groups?: MenuGroup[]; image?: string | null; images?: string[] };
  intro: { body?: string | null; image?: string | null; images?: string[] };
};
