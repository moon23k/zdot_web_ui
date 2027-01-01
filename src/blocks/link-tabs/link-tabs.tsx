import NextLink from "next/link";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

const ON = { weight: "ez:font-medium ez:text-fg", line: "ez:fx-tab ez:text-fg" };

export type LinkTab = { label: string; href: string; on?: boolean; count?: number | null };

export type LinkTabsProps = {
  items: LinkTab[];
  label: string;
  look?: keyof typeof ON;
  current?: "page" | "true";
  stack?: boolean;
  className?: string;
};

export function LinkTabs({ items, label, look = "weight", current = "page", stack, className }: LinkTabsProps) {
  return (
    <nav
      data-slot="link-tabs"
      aria-label={label}
      className={cn(
        "ez:-mx-page ez:flex ez:min-w-0 ez:gap-x-6 ez:overflow-x-auto ez:px-page ez:text-site-body ez:whitespace-nowrap ez:md:mx-0 ez:md:px-0",
        stack && "ez:lg:flex-col ez:lg:self-start ez:lg:overflow-visible",
        className,
      )}
    >
      {items.map((t) => (
        <NextLink
          key={t.href}
          href={t.href}
          aria-current={t.on ? current : undefined}
          className={cn("ez:inline-flex ez:min-h-11 ez:shrink-0 ez:items-center ez:gap-x-1.5 ez:no-underline ez:hover:text-fg", stack && "ez:lg:min-h-8", t.on ? ON[look] : "ez:text-muted", focusRing)}
        >
          {t.label}
          {t.count != null && <span className={cn("ez:text-site-small ez:font-normal ez:text-muted", stack && "ez:lg:ml-auto")}>{t.count}</span>}
        </NextLink>
      ))}
    </nav>
  );
}
