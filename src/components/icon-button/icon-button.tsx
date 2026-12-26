import { cva, type VariantProps } from "class-variance-authority";
import NextLink from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

const iconButtonVariants = cva(
  ["ez:inline-flex ez:size-11 ez:shrink-0 ez:items-center ez:justify-center ez:rounded-sm ez:no-underline", focusRing],
  {
    variants: {
      tone: {
        muted: "ez:text-muted ez:hover:text-fg",
        fg: "ez:text-fg",
      },
    },
    defaultVariants: { tone: "muted" },
  },
);

type Named = VariantProps<typeof iconButtonVariants> & { "aria-label": string };

export function IconButton({ tone, className, type = "button", ...rest }: Named & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      data-slot="icon-button"
      className={cn(
        iconButtonVariants({ tone }),
        "ez:border-0 ez:bg-transparent ez:p-0 ez:cursor-pointer ez:disabled:cursor-default ez:disabled:text-site-off",
        className,
      )}
      {...rest}
    />
  );
}

export function IconButtonLink({ tone, className, ...rest }: Named & ComponentProps<typeof NextLink>) {
  return <NextLink data-slot="icon-button" className={cn(iconButtonVariants({ tone }), className)} {...rest} />;
}
