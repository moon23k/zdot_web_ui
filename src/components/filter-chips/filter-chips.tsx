import NextLink from "next/link";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { Icon } from "../icon";
import { Link } from "../link";

const FILL = { neutral: "ez:bg-surface-alt", stage: "ez:bg-stage", select: "ez:bg-select" };

export type FilterChip = { label: string; href: string; on?: boolean };

export type FilterChipsProps = {
  items: FilterChip[];
  resetHref?: string;
  label?: string;
  fill?: keyof typeof FILL;
  pill?: boolean;
  wrap?: boolean;
  className?: string;
};

export function FilterChips({ items, resetHref, label = "조건", fill = "neutral", pill, wrap, className }: FilterChipsProps) {
  if (!items.length) return null;
  return (
    <nav
      data-slot="filter-chips"
      aria-label={label}
      className={cn(
        "ez:flex ez:min-w-0 ez:items-center ez:gap-2",
        wrap ? "ez:flex-wrap" : "ez:max-md:-mx-page ez:max-md:overflow-x-auto ez:max-md:px-page ez:max-md:[scrollbar-width:none]",
        className,
      )}
    >
      {items.map((c) => (
        <NextLink
          key={c.label}
          href={c.href}
          aria-current={c.on ? "true" : undefined}
          className={cn(
            "ez:box-border ez:inline-flex ez:h-9 ez:shrink-0 ez:items-center ez:gap-1 ez:border ez:border-solid ez:px-3 ez:text-site-note ez:whitespace-nowrap ez:no-underline ez:md:gap-2",
            pill ? "ez:rounded-full" : "ez:rounded-md",
            c.on ? cn("ez:border-transparent ez:text-fg", FILL[fill]) : "ez:border-site-line ez:text-muted ez:hover:text-fg",
            focusRing,
          )}
        >
          {c.label}
          {c.on && <span className="ez:sr-only"> 해제</span>}
          {c.on && <Icon name="x" size="sm" />}
        </NextLink>
      ))}
      {resetHref && items.some((c) => c.on) && (
        <span className={cn("ez:shrink-0", wrap ? "ez:basis-full" : "ez:md:ml-2")}>
          <Link variant="quiet" href={resetHref} className="ez:inline-flex ez:min-h-11 ez:items-center ez:text-site-note">
            초기화
          </Link>
        </span>
      )}
    </nav>
  );
}
