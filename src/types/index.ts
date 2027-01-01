import type { Schemas } from "./contract";

export type { Schemas };

export type Design = {
  font?: {
    set?: string;
    display?: string;
    body?: string;
    display_weight?: number;
    load?: { family: string; weights: number[] }[];
    styles?: Partial<Record<"title" | "subtitle" | "body", { weight: number; style: "normal" | "italic" }>>;
    title_scale?: number;
    title_weight?: number;
    title_tracking_em?: number;
  };
  shape?: { radius_sm?: number; radius_md?: number; radius_lg?: number; button_shape?: "rounded" | "pill" | "square"; line?: number };
  density?: { section_gap?: number; grid_gutter?: number };
  motion?: { duration_ms?: number };
  imagery?: { photo_ratio?: string; overlay_opacity?: number };
  color?: Partial<
    Record<
      | "primary"
      | "on_primary"
      | "primary_hover"
      | "primary_tint"
      | "primary_border"
      | "surface"
      | "surface_alt"
      | "text"
      | "text_muted"
      | "secondary",
      string
    >
  >;
  palette?: { color: string; harmony: "tonal" };
};

export type SectionFont = "gothic" | "serif" | "round" | "hand";

export type SectionTextStyle = {
  font?: SectionFont | null;
  color?: string | null;
  size?: -2 | -1 | 0 | 1 | 2 | 3 | null;
  align?: "left" | "center" | "right" | null;
};

export type SectionBoxStyle = {
  bg?: string | null;
  border?: "none" | "line" | null;
  border_color?: string | null;
  radius?: number | null;
  padding?: number | null;
  shadow?: number | null;
  bg_alpha?: number | null;
};

export type SectionPhotoRatio = "original" | "1:1" | "4:5" | "4:3" | "3:2" | "16:9" | "9:16";

export type SectionPhotoStyle = {
  ratio?: SectionPhotoRatio | null;
  shape?: "rect" | "round" | "arch" | "circle" | null;
  brightness?: -2 | -1 | 0 | 1 | 2 | null;
};

export type SectionPart = "title" | "body" | "photo";

export type SectionStyle = {
  title?: SectionTextStyle | null;
  body?: SectionTextStyle | null;
  box?: SectionBoxStyle | null;
  photo?: SectionPhotoStyle | null;
  hide?: SectionPart[] | null;
};

export type Section = { kind: string; v?: number; data: Record<string, unknown>; style?: SectionStyle | null };

export type ProductBadge = "sold_out" | "sale" | "new" | "best";

export type ProductSummary = Schemas["CustomerProductSummary"] & { badge?: ProductBadge | null };

export type Variant = Schemas["CustomerVariant"];

export type ProductDetail = ProductSummary &
  Pick<Schemas["CustomerProduct"], "option_name" | "variants" | "images"> &
  Partial<Pick<Schemas["CustomerProduct"], "non_returnable">>;

export type OrderStatus = Schemas["OrderStatus"];

export type CustomerProvider = Schemas["CustomerProvider"];

export type Business = {
  name: string;
  ceo_name: string;
  address: string;
  registration_no: string;
  mail_order_no: string | null;
  mail_order_exempt?: boolean;
  cs_phone: string | null;
  cs_email: string | null;
};

export type Shipping = {
  base_fee: number;
  free_threshold: number | null;
  return_fee: number;
  exchange_fee: number;
  return_days: number;
};

export type CartLineData = Schemas["CartLineOut"];

export type StayBreakdown = Schemas["StayBreakdownOut"];

export type Quote = Pick<
  Schemas["OrderOut"],
  | "items_total"
  | "product_discount"
  | "coupon_discount"
  | "delivery_fee"
  | "region_fee"
  | "shipping_discount"
  | "point_used"
  | "total"
>;

export type Faq = { id: string; question: string; answer: string };

export type Category = { id: string; name: string; product_count?: number | null; cover_url?: string | null };

export type FormState = { ok?: boolean; error?: string; message?: string; redirect?: string; fields?: Record<string, string> };

export type FormAction = (state: FormState, data: FormData) => Promise<FormState>;
