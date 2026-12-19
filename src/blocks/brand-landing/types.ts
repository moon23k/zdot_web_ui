import type { Business, Design } from "../../types";

export type BrandSignature = { id: string; name: string; price: number; sale_price: number | null; image_url: string | null; url: string };

export type BrandCover = { kind: "scene" | "photo"; scene?: string | null; url: string };

export type HeroEffect = "none" | "fade" | "push" | "stack" | "zoom" | "coverflow" | "flip";

export type HeroBackground =
  | { kind: "solid"; color: string }
  | { kind: "gradient"; start: string; end: string; direction: "down" | "diagonal" | "right" | "radial" }
  | { kind: "image"; asset_id: string; url: string; x: number; y: number; blur: number; brightness: number };

export type BrandHero = {
  photos: { asset_id: string; line?: string | null; url: string }[];
  background?: HeroBackground | null;
  motion: { effect: HeroEffect; seconds: number };
};

export type BrandScene = { scene: string; label: string; url: string };

export type BrandVisit = { address?: string | null; hours?: string | null; closed?: string | null; open_now?: boolean | null; lat?: number | null; lng?: number | null };

export type BrandLinks = { phone?: string | null; kakao?: string | null; naver_booking?: string | null; instagram?: string | null };

export type BrandPage = {
  enabled: boolean;
  name: string;
  tagline: string | null;
  logo_url: string | null;
  cover?: BrandCover | null;
  hero?: BrandHero | null;
  design: Design | null;
  meta: { industry?: string | null; area?: string | null };
  intro: string | null;
  signature: BrandSignature[];
  scenes: BrandScene[];
  visit: BrandVisit | null;
  links: BrandLinks;
  share: { url: string; qr_url: string };
};

export type BrandLegal = { storeName: string; business: Business | null; hosting: string; policies: { key: string; title: string }[] };

export type HeroMark = { x: number; y: number };
export type HeroEdit = { at: number; line: boolean; mark: HeroMark | null };
