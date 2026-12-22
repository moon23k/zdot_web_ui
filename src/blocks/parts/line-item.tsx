import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";

export const lineList = "ez:m-0 ez:p-0 ez:list-none";

export function LineItem({
  name,
  option,
  meta,
  amount,
  media,
  children,
}: {
  name: string;
  option?: string | null;
  meta?: ReactNode;
  amount: ReactNode;
  media?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <li
      data-slot="line-item"
      className={cn(
        "ez:grid ez:items-start ez:gap-x-3 ez:gap-y-2 ez:border-0 ez:border-b ez:border-solid ez:border-primary-border ez:py-4",
        media ? "ez:grid-cols-[auto_1fr_auto]" : "ez:grid-cols-[1fr_auto]",
      )}
    >
      {media}
      <div className="ez:grid ez:gap-site-text ez:min-w-0">
        <span data-script={scriptOf(name)} className="ez:text-site-body ez:text-fg">{name}</span>
        {option && <span data-script={scriptOf(option)} className="ez:text-site-small ez:text-muted">{option}</span>}
        {meta}
      </div>
      <div className="ez:grid ez:justify-items-end ez:gap-site-text">
        <strong className="ez:text-site-body ez:font-medium ez:text-fg">{amount}</strong>
      </div>
      {children && <div className="ez:col-span-full ez:flex ez:items-center ez:gap-3">{children}</div>}
    </li>
  );
}
