import type { ComponentProps } from "react";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";

const sizes = {
  section: "ez:text-site-section",
  heading: "ez:text-site-heading",
  display: "ez:text-site-section ez:lg:text-site-display-md",
};

export function SectionTitle({ size = "section", className, children, ...rest }: { size?: keyof typeof sizes } & ComponentProps<"h2">) {
  return (
    <h2 data-slot="section-title" data-el="title" data-script={scriptOf(children)} className={cn("ez:m-0", sizes[size], className)} {...rest}>
      {children}
    </h2>
  );
}
