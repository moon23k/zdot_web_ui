import { cva, type VariantProps } from "class-variance-authority";
import NextLink from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import type { ButtonSize, ButtonVariant } from "../../theme/contract";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

type Variant = ButtonVariant | "glass";

const quiet = "ez:bg-transparent ez:border-site-edge ez:text-fg ez:font-medium ez:hover:border-muted";

export const buttonVariants = cva(
  [
    "ez:inline-flex ez:items-center ez:justify-center ez:gap-x-2.5 ez:box-border ez:m-0 ez:whitespace-nowrap",
    "ez:rounded-button ez:border ez:border-solid ez:border-transparent",
    "ez:font-body ez:no-underline ez:cursor-pointer ez:select-none",
    "ez:transition-colors ez:disabled:cursor-not-allowed",
    "ez:disabled:border-transparent ez:disabled:bg-off ez:disabled:text-off-ink",
    "ez:aria-disabled:border-transparent ez:aria-disabled:bg-off ez:aria-disabled:text-off-ink",
    focusRing,
  ],
  {
    variants: {
      variant: {
        primary: "ez:bg-primary ez:text-on-primary ez:font-medium ez:hover:bg-primary-hover",
        secondary: quiet,
        ghost: "ez:bg-transparent ez:text-fg ez:font-medium ez:hover:bg-surface-alt",
        outline: quiet,
        danger: "ez:bg-danger ez:text-on-danger ez:hover:bg-danger/90",
        glass: "ez:fx-glass ez:border-glass-edge ez:text-fg ez:font-medium",
      } satisfies Record<Variant, string>,
      size: {
        md: "ez:min-h-(--ezd-control) ez:px-7 ez:text-site-lead ez:font-medium",
        sm: "ez:min-h-(--ezd-control-sm) ez:px-4.5 ez:text-site-small ez:font-medium",
      } satisfies Partial<Record<ButtonSize, string>>,
      block: { true: "ez:w-full" },
      icon: { true: "ez:aspect-square ez:px-0" },
    },
    compoundVariants: [{ variant: "glass", size: "md", class: "ez:min-h-12 ez:gap-2 ez:text-site-body ez:lg:min-h-13" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Variants = VariantProps<typeof buttonVariants>;

const quietBusy = "ez:disabled:border-site-edge ez:disabled:bg-transparent ez:disabled:text-fg";

const busy: Record<Variant, string> = {
  primary: "ez:disabled:bg-primary ez:disabled:text-on-primary",
  secondary: quietBusy,
  ghost: "ez:disabled:bg-transparent ez:disabled:text-fg",
  outline: quietBusy,
  danger: "ez:disabled:bg-danger ez:disabled:text-on-danger",
  glass: "ez:disabled:border-glass-edge ez:disabled:bg-glass ez:disabled:text-fg",
};

export function Button({
  variant,
  size,
  block,
  icon,
  loading = false,
  disabled,
  className,
  type = "button",
  children,
  ...rest
}: Variants & { loading?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      data-slot="button"
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size, block, icon }), loading && busy[variant ?? "primary"], className)}
      {...rest}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="ez:size-4 ez:shrink-0 ez:animate-spin ez:rounded-full ez:border-2 ez:border-solid ez:border-current ez:border-r-transparent"
        />
      )}
      {children}
    </button>
  );
}

export function ButtonLink({ variant, size, block, icon, className, ...rest }: Variants & ComponentProps<typeof NextLink>) {
  return (
    <NextLink data-slot="button" className={cn(buttonVariants({ variant, size, block, icon }), className)} {...rest} />
  );
}
