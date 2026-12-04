import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { chip, pickOn } from "../../utils/styles";

export type OptionPickerItem = { value: string; label: ReactNode; extra?: ReactNode; disabled?: boolean };

export function OptionPicker({
  name,
  items,
  value,
  defaultValue,
  onChange,
  className,
}: {
  name: string;
  items: OptionPickerItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}) {
  return (
    <div role="radiogroup" data-slot="option-picker" className={cn("ez:flex ez:flex-wrap ez:gap-2", className)}>
      {items.map((it) => (
        <label
          key={it.value}
          data-choice=""
          className={cn(
            chip,
            pickOn,
            "ez:has-focus-visible:outline-2 ez:has-focus-visible:outline-offset-2 ez:has-focus-visible:outline-primary",
            "ez:has-disabled:cursor-not-allowed ez:has-disabled:text-site-off ez:has-disabled:line-through",
          )}
        >
          <input
            type="radio"
            name={name}
            value={it.value}
            checked={value === undefined ? undefined : value === it.value}
            defaultChecked={value === undefined && defaultValue !== undefined ? defaultValue === it.value : undefined}
            disabled={it.disabled}
            onChange={() => onChange?.(it.value)}
            className="ez:sr-only"
          />
          {it.label}
          {it.extra != null && <span>{it.extra}</span>}
        </label>
      ))}
    </div>
  );
}
