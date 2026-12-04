import type { NeighborStore } from "../../renderer/registry";
import type { Business, Design } from "../../types";

export type BrandSignature = { id: string; name: string; price: number; sale_price: number | null; image_url: string | null; url: string };

export type BrandCover = { kind: "scene" | "photo"; scene?: string | null; url: string };

export type BrandScene = { scene: string; label: string; url: string };

export type BrandVisit = { address?: string | null; hours?: string | null; closed?: string | null; open_now?: boolean | null; lat?: number | null; lng?: number | null };

export type BrandLinks = { phone?: string | null; kakao?: string | null; naver_booking?: string | null; instagram?: string | null };

export type BrandCourseStop = { day: string; name: string; image_url: string | null; url: string | null };

export type BrandPage = {
  enabled: boolean;
  name: string;
  tagline: string | null;
  logo_url: string | null;
  cover?: BrandCover | null;
  design: Design | null;
  meta: { industry?: string | null; area?: string | null };
  intro: string | null;
  signature: BrandSignature[];
  scenes: BrandScene[];
  visit: BrandVisit | null;
  links: BrandLinks;
  neighbors: { items: NeighborStore[] | null } | null;
  courses?: BrandCourseStop[] | null;
  share: { url: string; qr_url: string };
};

export type BrandLegal = { storeName: string; business: Business | null; hosting: string; policies: { key: string; title: string }[] };
