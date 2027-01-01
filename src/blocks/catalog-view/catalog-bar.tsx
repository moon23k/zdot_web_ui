import NextLink from "next/link";
import type { ReactNode } from "react";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import type { CatalogLink } from "./index";

export function SortMenu({ sorts, className }: { sorts: CatalogLink[]; className?: string }) {
  const current = sorts.find((s) => s.on) ?? sorts[0];
  if (!current) return null;
  return (
    <nav aria-label="정렬" className={cn("ez:shrink-0", className)}>
      <details className="ez:group ez:relative">
        <summary className={cn("ez:flex ez:min-h-11 ez:cursor-pointer ez:list-none ez:items-center ez:gap-x-1 ez:text-site-body ez:text-fg ez:[&::-webkit-details-marker]:hidden", focusRing)}>
          {current.label}
          <Icon name="down" size="sm" className="ez:text-muted ez:transition-transform ez:group-open:rotate-180" />
        </summary>
        <ul className="ez:absolute ez:right-0 ez:z-10 ez:m-0 ez:mt-1 ez:grid ez:min-w-40 ez:list-none ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:p-2">
          {sorts.map((s) => (
            <li key={s.href}>
              <NextLink
                href={s.href}
                aria-current={s.on ? "true" : undefined}
                className={cn("ez:flex ez:min-h-10 ez:items-center ez:rounded-sm ez:px-3 ez:text-site-body ez:no-underline ez:hover:bg-surface-alt", s.on ? "ez:text-fg" : "ez:text-muted", focusRing)}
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

function SortLinks({ sorts, className }: { sorts: CatalogLink[]; className?: string }) {
  return (
    <nav aria-label="정렬 순서" className={cn("ez:flex ez:gap-x-4", className)}>
      {sorts.map((s) => (
        <NextLink
          key={s.href}
          href={s.href}
          aria-current={s.on ? "true" : undefined}
          className={cn("ez:inline-flex ez:min-h-11 ez:items-center ez:text-site-body ez:whitespace-nowrap ez:no-underline ez:hover:text-fg", s.on ? "ez:text-fg" : "ez:text-muted", focusRing)}
        >
          {s.label}
        </NextLink>
      ))}
    </nav>
  );
}

export function CatalogBar({ count, sorts, sort = "menu", start, children, className }: { count?: number | null; sorts: CatalogLink[]; sort?: "menu" | "links"; start?: boolean; children?: ReactNode; className?: string }) {
  return (
    <div data-slot="catalog-bar" className={cn("ez:flex ez:flex-col ez:gap-x-8 ez:gap-y-1 ez:md:flex-row ez:md:flex-wrap ez:md:items-center", className)}>
      {children}
      <div className={cn("ez:flex ez:items-center ez:gap-x-8 ez:md:ml-auto", start && "ez:lg:ml-0")}>
        {count != null && <span className="ez:text-site-body ez:whitespace-nowrap ez:text-muted">{count}개</span>}
        {sort === "links" && <SortLinks sorts={sorts} className="ez:max-md:hidden" />}
        <SortMenu sorts={sorts} className={cn("ez:max-md:ml-auto", sort === "links" && "ez:md:hidden")} />
      </div>
    </div>
  );
}
