import type { ReactNode } from "react";
import { DotLine } from "../../components/dot-line";
import type { NavCategory } from "../../blocks/site-header/header-nav";
import type { Business, ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { swipe } from "../../utils/styles";
import { discountRate, registrationText, won } from "../../utils/format";
import type { FooterLink, ShopFooterProps, ShopHeaderProps, ShopNavItem } from "./types";

export const SHOP_TITLE = { fresh: "신상품", best: "베스트", categories: "카테고리", reviews: "리뷰", all: "전체 상품", more: "전체 보기", curation: "기획전" } as const;

export const PRODUCTS_HREF = "/products";

export const FRESH_HREF = "/products?sort=recent";

export const BEST_HREF = "/products?sort=popular";

export function categoryHref(id: string): string {
  return `/products?category=${encodeURIComponent(id)}`;
}

export function shopNav(categories: NavCategory[]): ShopHeaderProps["nav"] {
  return {
    all: { label: SHOP_TITLE.all, href: PRODUCTS_HREF },
    fresh: { label: SHOP_TITLE.fresh, href: FRESH_HREF },
    best: { label: SHOP_TITLE.best, href: BEST_HREF },
    categories: categories.slice(0, 6).map((c) => ({ label: c.name, href: categoryHref(c.id) })),
  };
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
    sample: p.sample,
    cover: p.cover_url,
    cutout: p.cover_cutout_url ?? null,
  };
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

export const BIZ_CHECK_LABEL = "사업자정보 확인";

export function bizCheckHref(registrationNo: string | null | undefined): string | null {
  const digits = registrationNo?.replace(/\D/g, "") ?? "";
  return digits ? `https://www.ftc.go.kr/bizCommPop.do?wrkr_no=${digits}` : null;
}

export function linkTarget(link: { external?: boolean }): { target?: "_blank"; rel?: string } {
  return link.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function termLinks(policies: { key: string; title: string }[], policyHref: (key: string) => string, business: Business | null): FooterLink[] {
  const check = bizCheckHref(business?.registration_no);
  const terms: FooterLink[] = policies.filter((p) => LEGAL.has(p.key)).map((p) => ({ label: p.title, href: policyHref(p.key), strong: p.key === "privacy" }));
  return check ? [...terms, { label: BIZ_CHECK_LABEL, href: check, external: true }] : terms;
}

export type LegalFacts = {
  name: string;
  ceo: string | null;
  address: string | null;
  registration: string | null;
  mailOrder: string | null;
  mailOrderExempt: boolean;
  phone: string | null;
  email: string | null;
  hosting: string;
};

export function legalFacts(storeName: string, business: Business | null, hosting: string): LegalFacts {
  return {
    name: business?.name || storeName,
    ceo: business?.ceo_name || null,
    address: business?.address || null,
    registration: business?.registration_no ? registrationText(business.registration_no) : null,
    mailOrder: business?.mail_order_no || null,
    mailOrderExempt: Boolean(business?.mail_order_exempt),
    phone: business?.cs_phone || null,
    email: business?.cs_email || null,
    hosting,
  };
}

export function legalParts(storeName: string, business: Business | null, hosting: string): string[] {
  const f = legalFacts(storeName, business, hosting);
  const parts = [
    f.name,
    f.ceo && `대표 ${f.ceo}`,
    f.address,
    f.registration && `사업자등록번호 ${f.registration}`,
    f.mailOrderExempt ? "통신판매업 신고 면제" : f.mailOrder && `통신판매업 신고 ${f.mailOrder}`,
    f.phone && `고객센터 ${f.phone}`,
    f.email && `이메일 ${f.email}`,
    `호스팅 제공 ${f.hosting}`,
  ];
  return parts.filter((p): p is string => Boolean(p));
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
}: {
  storeName: string;
  business: Business | null;
  hosting: string;
  policies: { key: string; title: string }[];
  hours?: string | null;
  policyHref: (key: string) => string;
}): ShopFooterProps {
  const guide: FooterLink[] = [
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
