import { cn } from "../../utils/cn";

const MAX = 99;

export function CountBadge({ count, className }: { count?: number | null; className?: string }) {
  if (!count) return null;
  return (
    <span
      data-slot="count-badge"
      aria-hidden="true"
      className={cn("ez:relative ez:pl-1.5 ez:text-site-small ez:text-muted", className)}
    >
      <span className="ez:absolute ez:-top-0.5 ez:-left-1.25 ez:size-1.75 ez:rounded-full ez:bg-primary" />
      {count > MAX ? `${MAX}+` : count}
    </span>
  );
}
