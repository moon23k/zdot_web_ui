import { cva, type VariantProps } from "class-variance-authority";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

const linkVariants = cva("", {
  variants: {
    variant: {
      inline: "ez:underline-offset-4 ez:hover:underline",
      quiet: cn("ez:text-muted ez:no-underline ez:hover:text-fg", focusRing),
    },
  },
  defaultVariants: { variant: "inline" },
});

export function Link({ variant, className, ...rest }: VariantProps<typeof linkVariants> & ComponentProps<typeof NextLink>) {
  return <NextLink className={cn(linkVariants({ variant }), className)} {...rest} />;
}
