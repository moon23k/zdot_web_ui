"use client";

import NextLink from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { cn } from "../../utils/cn";

export type MenuLink = { label: string; href: string };

export type MenuLinksProps = { items: MenuLink[]; className?: string; currentClassName?: string };

type QueryKeys = readonly string[];

function Links({ items, className, currentClassName, isOn }: MenuLinksProps & { isOn: (item: MenuLink, index: number) => boolean }) {
  return items.map((n, i) => {
    const on = isOn(n, i);
    return (
      <NextLink key={n.href} href={n.href} aria-current={on ? "page" : undefined} className={cn(className, on && currentClassName)}>
        {n.label}
      </NextLink>
    );
  });
}

function PathLinks(props: MenuLinksProps) {
  const path = usePathname() ?? "";
  return <Links {...props} isOn={(n) => !n.href.includes("#") && n.href === path} />;
}

function same(href: string, path: string, query: Pick<URLSearchParams, "get">, keys: QueryKeys): boolean {
  if (href.includes("#")) return false;
  const url = new URL(href, "http://x");
  if (url.pathname !== path) return false;
  return keys.every((key) => (url.searchParams.get(key) ?? "") === (query.get(key) ?? ""));
}

function QueryLinks({ queryKeys, ...props }: MenuLinksProps & { queryKeys: QueryKeys }) {
  const path = usePathname() ?? "";
  const query = useSearchParams() ?? new URLSearchParams();
  const current = props.items.findIndex((n) => same(n.href, path, query, queryKeys));
  return <Links {...props} isOn={(_, i) => i === current} />;
}

export function MenuLinks({ queryKeys, ...props }: MenuLinksProps & { queryKeys?: QueryKeys }) {
  if (!queryKeys) return <PathLinks {...props} />;
  return (
    <Suspense fallback={<Links {...props} isOn={() => false} />}>
      <QueryLinks {...props} queryKeys={queryKeys} />
    </Suspense>
  );
}
