import type { ReactNode } from "react";
import { DotLine } from "../../components/dot-line";
import { PhotoCaption } from "../../components/photo";
import type { NavCategory } from "../../blocks/site-header/header-nav";
import { badgeOf } from "../../blocks/product-card";
import type { Business, ProductBadge, ProductSummary } from "../../types";
import type { StoreLinks } from "../landing/shared";
import type { SectionData } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { swipe } from "../../utils/styles";
import { discountRate, won } from "../../utils/format";
import { legalParts, termLinks } from "../../utils/legal";
import { scriptOf } from "../../utils/writing";
import type { FooterLink, ShopFooterProps, ShopHeaderProps, ShopNavItem } from "./types";

export { BIZ_CHECK_LABEL, bizCheckHref, legalFacts, legalParts, linkTarget, termLinks, type LegalFacts } from "../../utils/legal";

export const SHOP_TITLE = { fresh: "신상품", best: "베스트", categories: "카테고리", reviews: "리뷰", all: "전체 상품", more: "전체 보기", curation: "기획전", notices: "공지사항" } as const;

export const PRODUCTS_HREF = "/products";

export const FRESH_HREF = "/products?sort=recent";

export const BEST_HREF = "/products?sort=popular";

export const NOTICES_HREF = "/notices";

export function categoryHref(id: string): string {
  return `/products?category=${encodeURIComponent(id)}`;
}

export function shopNav(categories: NavCategory[]): ShopHeaderProps["nav"] {
  return {
    all: { label: SHOP_TITLE.all, href: PRODUCTS_HREF },
    fresh: { label: SHOP_TITLE.fresh, href: FRESH_HREF },
    best: { label: SHOP_TITLE.best, href: BEST_HREF },
    categories: categories.slice(0, 6).map((c) => ({
      label: c.name,
      href: categoryHref(c.id),
      children: (c.children ?? []).map((s) => ({ label: s.name, href: categoryHref(s.id) })),
    })),
  };
}

export function shopMenu(nav: ShopHeaderProps["nav"]): ShopNavItem[] {
  return nav.categories.length ? nav.categories : [nav.all, nav.fresh, nav.best];
}

export function shopMore(signedIn?: boolean, { notices = false }: { notices?: boolean } = {}): ShopNavItem[] {
  return [
    ...(notices ? [{ label: SHOP_TITLE.notices, href: NOTICES_HREF }] : []),
    { label: "주문 조회", href: signedIn ? "/orders" : "/orders/lookup" },
  ];
}

export function shopLinks(signedIn?: boolean): ShopHeaderProps["links"] {
  const account: ShopNavItem = signedIn ? { label: "마이페이지", href: "/me" } : { label: "로그인", href: "/login" };
  return { search: "/products?search=1", account, likes: signedIn ? "/me/likes" : "/login", cart: "/cart" };
}

export type ProductView = {
  href: string;
  name: string;
  price: string;
  list: string | null;
  rate: number;
  soldOut: boolean;
  badge: ProductBadge | null;
  sample: boolean;
  cover: string | null;
  cutout: string | null;
};

export function productView(p: ProductSummary): ProductView {
  const rate = p.sold_out ? 0 : discountRate(p.list_price, p.sale_price);
  return {
    href: `/products/${p.id}`,
    name: p.name,
    price: won(p.sale_price),
    list: rate > 0 ? won(p.list_price) : null,
    rate,
    soldOut: p.sold_out,
    badge: badgeOf(p),
    sample: p.sample,
    cover: p.cover_url,
    cutout: p.cover_cutout_url ?? null,
  };
}

export function shelfHead(data: SectionData["product_grid"]): { title: string; href: string | null; slide: boolean } {
  return { title: data.title ?? SHOP_TITLE.fresh, href: data.closed ? null : FRESH_HREF, slide: !data.closed };
}

export function CategoryCaption({ title, count }: { title: string; count?: number | null }) {
  return (
    <PhotoCaption>
      <span data-script={scriptOf(title)} className="ez:underline-offset-4 ez:group-hover:underline">{title}</span>
      {count != null && <span className="ez:ml-1.5">{count}</span>}
    </PhotoCaption>
  );
}

const LEGAL = new Set(["terms", "privacy"]);

export function ListPrice({ list, className }: { list: string | null; className?: string }) {
  if (!list) return null;
  return (
    <s className={cn("ez:block ez:text-site-small ez:font-normal ez:text-muted", className)}>
      <span className="ez:sr-only">정가 </span>
      {list}
    </s>
  );
}

export function legalLine(storeName: string, business: Business | null, hosting: string): ReactNode {
  return <DotLine items={legalParts(storeName, business, hosting)} />;
}

export function shopFooter({
  storeName,
  business,
  hosting,
  policies,
  hours,
  policyHref,
  links,
  notices = false,
}: {
  storeName: string;
  business: Business | null;
  hosting: string;
  policies: { key: string; title: string }[];
  hours?: string | null;
  policyHref: (key: string) => string;
  links?: StoreLinks | null;
  notices?: boolean;
}): ShopFooterProps {
  const guide: FooterLink[] = [
    ...(notices ? [{ label: SHOP_TITLE.notices, href: NOTICES_HREF }] : []),
    ...policies.filter((p) => !LEGAL.has(p.key)).map((p) => ({ label: p.key === "returns" ? "교환 · 반품" : p.title, href: policyHref(p.key) })),
    { label: "1:1 문의", href: "/inquiries/new" },
    { label: "비회원 주문 조회", href: "/orders/lookup" },
  ];
  return {
    storeName,
    phone: business?.cs_phone ?? null,
    hours: hours ?? null,
    legal: legalLine(storeName, business, hosting),
    shop: [
      { label: SHOP_TITLE.fresh, href: FRESH_HREF },
      { label: SHOP_TITLE.best, href: BEST_HREF },
      { label: SHOP_TITLE.all, href: PRODUCTS_HREF },
    ],
    guide,
    account: [
      { label: "로그인", href: "/login" },
      { label: "주문 내역", href: "/orders" },
      { label: "찜", href: "/me/likes" },
      { label: "장바구니", href: "/cart" },
    ],
    terms: termLinks(policies, policyHref, business),
    instagram: links?.instagram?.trim() || null,
  };
}

export const ROW_ITEM = { 2: "ez:w-1/2", 3: "ez:w-1/2 ez:md:w-1/3", 4: "ez:w-1/2 ez:lg:w-1/4", 5: "ez:w-1/2 ez:md:w-1/3 ez:lg:w-1/5" } as const;

const TWO_UP = { 3: "ez:max-md:hidden", 4: "ez:max-lg:hidden" } as const;

export function lastOdd(index: number, count: number, cols: keyof typeof TWO_UP): string | undefined {
  return count > 2 && count % 2 === 1 && index === count - 1 ? TWO_UP[cols] : undefined;
}

export function fives<T>(items: T[]): T[] {
  return items.length >= 5 ? items.slice(0, items.length - (items.length % 5)) : items;
}

export function shownCount(count: number | undefined, max: number): number {
  return count == null ? max : Math.min(count, max);
}

export function alone(index: number, count: number): string | undefined {
  if (count <= 2 || index !== count - 1) return undefined;
  return cn(count % 2 === 1 && "ez:max-md:hidden", count % 3 === 1 && "ez:md:max-lg:hidden") || undefined;
}

export const STRIP = { row: "ez:max-md:flex-nowrap ez:max-md:justify-start ez:max-md:overflow-x-auto", item: "ez:max-md:w-2/5 ez:max-md:shrink-0" } as const;

export const SLIDE = { row: cn(swipe, "ez:max-md:ml-0 ez:max-md:flex-nowrap"), item: "ez:max-md:block ez:max-md:w-37 ez:max-md:px-0" } as const;

export const FILL_COLS = { 1: "ez:md:grid-cols-1", 2: "ez:md:grid-cols-2", 3: "ez:md:grid-cols-3", 4: "ez:md:grid-cols-2 ez:lg:grid-cols-4" } as const;

export function fillCols(count: number): string {
  return FILL_COLS[Math.max(1, Math.min(4, count)) as keyof typeof FILL_COLS];
}
