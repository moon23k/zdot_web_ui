import type { ComponentProps } from "react";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";

export function PageTitle({ className, children, ...rest }: ComponentProps<"h1">) {
  return (
    <h1
      data-slot="page-title"
      data-el="title"
      data-script={scriptOf(children)}
      className={cn("ez:m-0 ez:text-site-page-sm ez:lg:text-site-page", className)}
      {...rest}
    >
      {children}
    </h1>
  );
}
