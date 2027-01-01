import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../icon";

const VARIANT = {
  box: "ez:h-11 ez:rounded-md ez:border ez:px-4 ez:focus-within:outline-2 ez:focus-within:-outline-offset-1 ez:focus-within:outline-primary",
  pill: "ez:h-14 ez:rounded-full ez:border ez:pr-2 ez:pl-5 ez:lg:h-17 ez:lg:pr-3 ez:lg:pl-8",
  line: "ez:h-12 ez:border-0 ez:border-b ez:focus-within:border-fg",
};

export function SearchField({
  action,
  label,
  placeholder = label,
  name = "q",
  variant = "box",
  end,
  className,
  ...input
}: {
  action: string;
  label: string;
  variant?: keyof typeof VARIANT;
  end?: ReactNode;
} & Omit<ComponentProps<"input">, "type" | "aria-label">) {
  return (
    <form
      role="search"
      data-slot="search-field"
      action={action}
      className={cn("ez:flex ez:items-center ez:gap-x-2.5 ez:border-solid ez:border-site-field ez:bg-surface ez:text-muted", VARIANT[variant], className)}
    >
      <Icon name="search" />
      <input
        autoComplete="off"
        {...input}
        type="search"
        name={name}
        aria-label={label}
        placeholder={placeholder}
        className={cn(
          "ez:h-full ez:min-w-0 ez:flex-1 ez:border-0 ez:bg-transparent ez:p-0 ez:font-body ez:text-site-body ez:text-fg ez:outline-none ez:focus-visible:outline-none ez:placeholder:text-muted",
          end && "ez:[&::-webkit-search-cancel-button]:hidden",
        )}
      />
      {end}
    </form>
  );
}
