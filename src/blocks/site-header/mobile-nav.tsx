"use client";

import NextLink from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

export type MobileNavItem = { label: string; href: string };

export const MOBILE_NAV_LABEL = "메뉴";

const KEYS = ["category", "sort", "view"] as const;

const link = cn("ez:inline-flex ez:min-h-11 ez:shrink-0 ez:items-center ez:text-muted ez:no-underline ez:hover:text-fg", focusRing);

const on = "ez:font-medium ez:text-fg";

function same(href: string, path: string, query: Pick<URLSearchParams, "get">): boolean {
  if (href.includes("#")) return false;
  const url = new URL(href, "http://x");
  if (url.pathname !== path) return false;
  return KEYS.every((key) => (url.searchParams.get(key) ?? "") === (query.get(key) ?? ""));
}

function Links({ items, current }: { items: MobileNavItem[]; current: number }) {
  return items.map((n, i) => (
    <NextLink key={n.href} href={n.href} aria-current={i === current ? "page" : undefined} className={cn(link, i === current && on)}>
      {n.label}
    </NextLink>
  ));
}

function Live({ items }: { items: MobileNavItem[] }) {
  const path = usePathname() ?? "";
  const query = useSearchParams() ?? new URLSearchParams();
  return <Links items={items} current={items.findIndex((n) => same(n.href, path, query))} />;
}

export function MobileNav({ items, className }: { items: MobileNavItem[]; className?: string }) {
  const unique = items.filter((n, i) => items.findIndex((m) => m.href === n.href) === i);
  if (!unique.length) return null;
  return (
    <nav aria-label={MOBILE_NAV_LABEL} data-slot="mobile-nav" className={cn("ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:lg:hidden", className)}>
      <div className="ez:flex ez:gap-6 ez:overflow-x-auto ez:px-page ez:whitespace-nowrap ez:text-site-body">
        <Suspense fallback={<Links items={unique} current={-1} />}>
          <Live items={unique} />
        </Suspense>
      </div>
    </nav>
  );
}
