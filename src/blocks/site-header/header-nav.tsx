"use client";

import NextLink from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "../../utils/cn";
import { homeHref } from "../../utils/home";

export type NavCategory = { id: string; name: string };

type NavItem = { label: string; href: string; match: (path: string, query: URLSearchParams) => boolean };

const listed = (path: string, query: URLSearchParams) => path === "/products" && !query.get("category") && !query.get("sort");
const never = () => false;

const FIXED: Record<string, NavItem[]> = {
  stay: [
    { label: "객실", href: "/#rooms", match: (path) => path.startsWith("/products") },
    { label: "갤러리", href: "/#gallery", match: never },
    { label: "이용 안내", href: "/#rules", match: never },
    { label: "오시는 길", href: "/#location", match: never },
  ],
  class: [
    { label: "클래스", href: "/classes", match: (path) => path === "/classes" || path.startsWith("/products") },
    { label: "일정", href: "/#schedule", match: never },
    { label: "후기", href: "/#reviews", match: never },
  ],
  quote: [
    { label: "포트폴리오", href: "/cases", match: (path) => path.startsWith("/cases") },
    { label: "서비스", href: "/#services", match: never },
    { label: "진행 과정", href: "/#process", match: never },
    { label: "소개", href: "/#studio", match: never },
  ],
};

function shopItems(categories: NavCategory[]): NavItem[] {
  const fresh = { label: "신상품", href: "/products", match: listed };
  if (!categories.length) {
    return [
      fresh,
      { label: "베스트", href: "/products?sort=popular", match: (path, query) => path === "/products" && query.get("sort") === "popular" },
    ];
  }
  return [
    fresh,
    ...categories.slice(0, 6).map((c) => ({
      label: c.name,
      href: `/products?category=${encodeURIComponent(c.id)}`,
      match: (path: string, query: URLSearchParams) => path === "/products" && query.get("category") === c.id,
    })),
  ];
}

function itemsOf(main: string, categories: NavCategory[]): NavItem[] {
  return FIXED[main] ?? shopItems(categories);
}

export function navLinks(main: string, categories: NavCategory[] = [], home?: string | null): { label: string; href: string }[] {
  return itemsOf(main, categories).map((n) => ({ label: n.label, href: homeHref(n.href, home) }));
}

export function NavLinks({ main, categories = [], current, home }: { main: string; categories?: NavCategory[]; current?: number; home?: string | null }) {
  return itemsOf(main, categories).map((n, i) => {
    const on = i === current;
    return (
      <NextLink
        key={n.href}
        href={homeHref(n.href, home)}
        aria-current={on ? "page" : undefined}
        className={cn(
          "ez:inline-flex ez:items-center ez:no-underline ez:hover:text-fg",
          on ? "ez:font-medium ez:text-fg" : "ez:text-muted",
        )}
      >
        {n.label}
      </NextLink>
    );
  });
}

export function LiveNavLinks({ main, categories = [], home }: { main: string; categories?: NavCategory[]; home?: string | null }) {
  const path = usePathname();
  const query = useSearchParams();
  const current = itemsOf(main, categories).findIndex((n) => n.match(path, query));
  return <NavLinks main={main} categories={categories} current={current < 0 ? undefined : current} home={home} />;
}
