import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

export { fieldset, legend } from "../../components/field-group";

export function Choice({
  label,
  className,
  ...input
}: { label: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label data-slot="choice" className={cn("ez:flex ez:cursor-pointer ez:items-start ez:gap-x-2.5 ez:text-fg", className)}>
      <input className={cn("ez:m-0 ez:mt-1 ez:size-5 ez:shrink-0 ez:accent-primary", focusRing)} {...input} />
      <span className="ez:grid ez:gap-1">
        <span>{label}</span>
      </span>
    </label>
  );
}
