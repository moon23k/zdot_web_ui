import NextLink from "next/link";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { Icon } from "../icon";

export function MoreLink({ href, children, head, soft, round = soft, className }: { href: string; children: ReactNode; head?: boolean; soft?: boolean; round?: boolean; className?: string }) {
  return (
    <NextLink
      data-slot="more-link"
      href={href}
      className={cn(
        "ez:group/more ez:inline-flex ez:min-h-11 ez:shrink-0 ez:items-center ez:gap-3 ez:text-site-body ez:font-normal ez:whitespace-nowrap ez:text-fg ez:no-underline",
        head && "ez:max-md:-mr-1.5 ez:max-md:min-w-11 ez:max-md:justify-end",
        focusRing,
        className,
      )}
    >
      <span className={cn(head && "ez:max-md:sr-only")}>{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "ez:flex ez:size-9 ez:items-center ez:justify-center ez:border ez:border-solid ez:border-site-line ez:transition-colors ez:group-hover/more:border-muted",
          round ? "ez:rounded-full" : "ez:rounded-[min(var(--ezd-radius-md),12px)]",
          soft && "ez:bg-surface-alt",
          head && "ez:max-md:hidden",
        )}
      >
        <Icon name="right" size="sm" />
      </span>
      {head && <Icon name="next" className="ez:md:hidden" />}
    </NextLink>
  );
}
