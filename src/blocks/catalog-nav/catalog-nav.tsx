import NextLink from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "../../components/button";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing, moreLink, tabOn } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";

export type CatalogNavLink = { label: string; href: string; on?: boolean; count?: number | null };

const SIZE = { body: "ez:text-site-body", lead: "ez:text-site-lead" } as const;

export type CatalogTabsSize = keyof typeof SIZE;

export function CatalogTabs({
  items,
  label = "카테고리",
  layout = "row",
  align = "start",
  size = "body",
  title,
  className,
}: {
  items: CatalogNavLink[];
  label?: string;
  layout?: "row" | "side";
  align?: "start" | "center";
  size?: CatalogTabsSize;
  title?: ReactNode;
  className?: string;
}) {
  if (!items.length) return null;
  const side = layout === "side";
  return (
    <nav aria-label={label} data-slot="catalog-tabs" data-layout={layout} className={cn("ez:min-w-0", className)}>
      {title}
      <ul
        className={cn(
          "ez:m-0 ez:flex ez:list-none ez:gap-6 ez:overflow-x-auto ez:p-0 ez:whitespace-nowrap ez:max-md:-mx-page ez:max-md:px-page ez:md:gap-8",
          align === "center" && "ez:md:flex-wrap ez:md:justify-center",
          side && "ez:lg:grid ez:lg:gap-1 ez:lg:overflow-visible",
        )}
      >
        {items.map((t) => (
          <li key={t.href} className="ez:shrink-0">
            <NextLink
              href={t.href}
              data-script={scriptOf(t.label)}
              aria-current={t.on ? "page" : undefined}
              className={cn("ez:inline-flex ez:min-h-11 ez:items-center ez:gap-1.5 ez:no-underline", SIZE[size], t.on ? tabOn : "ez:text-muted ez:hover:text-fg", focusRing)}
            >
              {t.label}
              {t.count != null && <span className="ez:text-site-small ez:font-normal ez:text-muted">{t.count}</span>}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SortMenu({ items, className }: { items: CatalogNavLink[]; className?: string }) {
  const current = items.find((s) => s.on) ?? items[0];
  if (!current) return null;
  return (
    <nav aria-label="정렬" data-slot="sort-menu" className={cn("ez:shrink-0", className)}>
      <details className="ez:group ez:relative">
        <summary
          className={cn(
            "ez:flex ez:min-h-11 ez:cursor-pointer ez:list-none ez:items-center ez:gap-1.5 ez:text-site-body ez:text-muted ez:hover:text-fg ez:[&::-webkit-details-marker]:hidden",
            focusRing,
          )}
        >
          {current.label}
          <Icon name="down" size="sm" className="ez:transition-transform ez:group-open:rotate-180" />
        </summary>
        <ul className="ez:absolute ez:right-0 ez:z-10 ez:m-0 ez:mt-1 ez:grid ez:min-w-40 ez:list-none ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:p-2">
          {items.map((s) => (
            <li key={s.href}>
              <NextLink
                href={s.href}
                aria-current={s.on ? "true" : undefined}
                className={cn("ez:flex ez:min-h-10 ez:items-center ez:rounded-sm ez:px-3 ez:text-site-body ez:no-underline ez:hover:bg-surface-alt", s.on ? "ez:font-medium ez:text-fg" : "ez:text-muted", focusRing)}
              >
                {s.label}
              </NextLink>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

export const LOAD_MORE_LABEL = "더 보기";

export function LoadMore({ href, shown, total, className }: { href?: string | null; shown?: number; total?: number | null; className?: string }) {
  if (!href) return null;
  return (
    <div data-slot="load-more" className={cn("ez:mt-14 ez:flex ez:flex-col ez:items-center ez:gap-4 ez:lg:mt-16", className)}>
      {total && shown != null ? (
        <span className="ez:text-site-small ez:text-muted ez:tabular-nums">
          {Math.min(shown, total)} / {total}
        </span>
      ) : null}
      <ButtonLink href={href} variant="outline">
        {LOAD_MORE_LABEL}
      </ButtonLink>
    </div>
  );
}

export function MoreLink({ href, children = "전체 보기", className }: { href: string; children?: ReactNode; className?: string }) {
  return (
    <NextLink href={href} data-slot="more-link" className={cn(moreLink, focusRing, className)}>
      {children}
    </NextLink>
  );
}
