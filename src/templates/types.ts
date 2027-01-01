import type { ConfirmSurface } from "../blocks/cart-confirm/cart-confirm";
import type { NoticeLayout } from "../blocks/notice-board/notice-board";
import type { GridSpec } from "../blocks/product-grid/product-grid";
import type { TopStripLayout } from "../blocks/top-strip/top-strip";

export type TemplateMain = "shop" | "class" | "stay" | "quote" | "place" | "care" | "portfolio" | "office";

export type TemplateLetter = "a" | "b" | "c" | "d" | "e" | "f";

export type SurfaceTone = "white" | "gallery" | "night" | "aurora";

export type ShopSkin = "editorial" | "catalog" | "showroom" | "aurora" | "night" | "stage";

export type CommonSkin = Exclude<ShopSkin, "stage">;

export type Look = {
  tone: SurfaceTone;
  radius: 0 | 4 | 6 | 16 | "pill";
  frame?: "gallery";
  shape?: "square" | "soft" | "round";
  kit?: "off";
  section?: number;
  pad?: number;
};

export type HeaderVariant = "center" | "transparent" | "dark" | "left" | "pill" | "cta" | "band" | "gallery" | ShopSkin;

export type { GridSpec };

export type HomeSlot = { kind: string; variant?: string; grid?: GridSpec };

export type DetailSlot = { kind: string; variant?: string; side?: boolean; full?: boolean };

export type TemplateDesign = {
  id: string;
  main: TemplateMain;
  letter: TemplateLetter;
  name: string;
  look: Look;
  header: HeaderVariant;
  skin?: ShopSkin;
  strip?: TopStripLayout;
  notice?: NoticeLayout;
  confirm?: ConfirmSurface;
  cta?: string;
  home: HomeSlot[];
  detail: DetailSlot[];
};
