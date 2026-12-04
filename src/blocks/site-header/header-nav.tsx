"use client";

import NextLink from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "../../utils/cn";
import { homeHref } from "../../utils/home";
import { itemsOf, type NavCategory } from "./nav-items";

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
