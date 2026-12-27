import NextLink from "next/link";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { Icon } from "../icon";

export type BreadcrumbItem = { label: string; href: string };

export function Breadcrumbs({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav data-slot="breadcrumbs" aria-label="현재 위치" className={cn("ez:text-site-small ez:text-muted", className)}>
      <ol className="ez:m-0 ez:flex ez:list-none ez:flex-wrap ez:items-center ez:gap-x-1.5 ez:gap-y-site-text ez:p-0">
        {items.map((c, i) => (
          <li key={c.href} className={i === items.length - 1 ? "ez:sr-only" : "ez:flex ez:items-center ez:gap-x-1.5"}>
            {i > 0 && i < items.length - 1 && <Icon name="next" size="sm" />}
            {i === items.length - 1 ? (
              <span aria-current="page">{c.label}</span>
            ) : (
              <NextLink href={c.href} className={cn("ez:text-muted ez:no-underline ez:hover:text-fg", focusRing)}>
                {c.label}
              </NextLink>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
