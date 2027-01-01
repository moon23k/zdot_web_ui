"use client";

import NextLink from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { cn } from "../../utils/cn";
import type { MenuItem } from "../site-header/header-pin";
import { NavPanel, type NavPanelLook } from "../site-header/nav-panel";

export type MenuLink = MenuItem;

export type MenuLinksProps = { items: MenuLink[]; className?: string; currentClassName?: string; panel?: NavPanelLook; columns?: boolean };

type QueryKeys = readonly string[];

function Links({ items, className, currentClassName, panel, columns, isOn }: MenuLinksProps & { isOn: (item: MenuLink, index: number) => boolean }) {
  const groups = items.filter((n) => n.children);
  return items.map((n, i) => {
    const on = isOn(n, i);
    const link = (
      <NextLink key={n.href} href={n.href} aria-current={on ? "page" : undefined} className={cn(className, on && currentClassName)}>
        {n.label}
      </NextLink>
    );
    if (!n.children?.length) return link;
    return (
      <NavPanel key={n.href} groups={columns ? groups : [n]} look={panel}>
        {link}
      </NavPanel>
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
  const current = props.items.findIndex((n) => [n, ...(n.children ?? [])].some((m) => same(m.href, path, query, queryKeys)));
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
