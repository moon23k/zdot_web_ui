import type { ComponentProps } from "react";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";

const sizes = {
  section: "ez:text-site-heading ez:lg:text-site-page-sm",
  display: "ez:text-site-heading ez:lg:text-site-display-md",
  heading: "ez:text-site-heading",
};

export function SectionTitle({ size = "section", className, children, ...rest }: { size?: keyof typeof sizes } & ComponentProps<"h2">) {
  return (
    <h2 data-slot="section-title" data-el="title" data-script={scriptOf(children)} className={cn("ez:m-0", sizes[size], className)} {...rest}>
      {children}
    </h2>
  );
}
