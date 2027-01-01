import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Button, ButtonLink } from "../button/button";
import { PageTitle } from "../page-title/page-title";

const emptyAction = "ez:min-h-11 ez:px-6 ez:text-site-lead";

const ALIGN = {
  center: "ez:justify-items-center ez:px-4 ez:text-center",
  start: "ez:justify-items-start ez:p-0 ez:text-left",
} as const;

const SIZE = {
  body: "ez:gap-4 ez:py-12",
  page: "ez:gap-8 ez:py-16",
} as const;

export type EmptyStateAlign = keyof typeof ALIGN;

export type EmptyStateSize = keyof typeof SIZE;

export type EmptyStateAction = { label: string; icon?: ReactNode; variant?: "primary" | "outline" } & ({ href: string; onPress?: never } | { onPress: () => void; href?: never });

function Action({ action }: { action: EmptyStateAction }) {
  const body = (
    <>
      {action.icon}
      {action.label}
    </>
  );
  const variant = action.variant ?? "outline";
  return action.href ? (
    <ButtonLink href={action.href} variant={variant} className={emptyAction}>
      {body}
    </ButtonLink>
  ) : (
    <Button variant={variant} onClick={action.onPress} className={emptyAction}>
      {body}
    </Button>
  );
}

export function EmptyState({
  title,
  action,
  align = "center",
  size = "body",
  className,
  children,
}: {
  title: string;
  action?: EmptyStateAction;
  align?: EmptyStateAlign;
  size?: EmptyStateSize;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div data-slot="empty-state" data-align={align} data-size={size} className={cn("ez:grid ez:text-fg", SIZE[size], ALIGN[align], className)}>
      {size === "page" ? (
        <PageTitle>{title}</PageTitle>
      ) : (
        <p className={cn("ez:m-0 ez:font-normal", align === "start" && "ez:text-muted")}>{title}</p>
      )}
      {action && <Action action={action} />}
      {children}
    </div>
  );
}
