import type { InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";

export const OPTION_GRID = "ez:flex ez:flex-wrap ez:*:grow";

export function OptionCell({
  value,
  label = value,
  detail,
  className,
  ...input
}: { value: string; label?: string; detail?: string } & Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value">) {
  return (
    <label
      data-slot="option-cell"
      data-choice=""
      className={cn(
        "ez:relative ez:min-w-0 ez:cursor-pointer ez:rounded-chip ez:border ez:border-solid ez:border-muted ez:has-checked:border-primary ez:has-focus-visible:outline-2 ez:has-focus-visible:outline-offset-2 ez:has-focus-visible:outline-primary",
        detail === undefined ? "ez:flex ez:items-center ez:justify-center ez:px-2 ez:text-center ez:break-keep" : "ez:grid ez:gap-site-text ez:px-3.5 ez:py-3 ez:text-site-small",
        input.disabled && "ez:cursor-not-allowed ez:border-site-line ez:text-site-off",
        className,
      )}
    >
      <input type="radio" value={value} className="ez:sr-only" {...input} />
      <span className={cn(detail !== undefined && "ez:text-site-lead", input.disabled && "ez:line-through")}>{label}</span>
      {detail !== undefined && <span data-script={scriptOf(detail)} className="ez:text-site-caption">{detail}</span>}
    </label>
  );
}
