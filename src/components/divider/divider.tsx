import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export function Divider({ className, ...rest }: HTMLAttributes<HTMLHRElement>) {
  return <hr data-slot="divider" className={cn("ez:m-0 ez:border-0 ez:border-t ez:border-solid ez:border-site-line", className)} {...rest} />;
}
