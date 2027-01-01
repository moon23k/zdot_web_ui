import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../../utils/cn";

const stateMark = cva("ez:inline-flex ez:items-center ez:text-site-small", {
  variants: {
    variant: {
      dot: "ez:gap-2 ez:self-center",
      surface: "ez:h-6 ez:shrink-0 ez:whitespace-nowrap ez:rounded-chip ez:border ez:border-solid ez:px-2",
    },
    tone: { active: "ez:text-fg", muted: "ez:text-muted" },
  },
  compoundVariants: [
    { variant: "surface", tone: "active", class: "ez:border-primary-border ez:bg-primary-tint" },
    { variant: "surface", tone: "muted", class: "ez:border-site-line ez:bg-surface-alt" },
  ],
  defaultVariants: { variant: "surface", tone: "active" },
});

export function StateDot({ active }: { active: boolean }) {
  return <span aria-hidden="true" className={cn("ez:size-1.5 ez:shrink-0 ez:rounded-full", active ? "ez:bg-primary" : "ez:bg-site-off")} />;
}

export function StateMark({
  variant = "surface",
  tone = "active",
  className,
  children,
  ...rest
}: VariantProps<typeof stateMark> & ComponentProps<"span">) {
  return (
    <span data-slot="state-mark" className={cn(stateMark({ variant, tone }), className)} {...rest}>
      {variant === "dot" && <StateDot active={tone === "active"} />}
      {children}
    </span>
  );
}
