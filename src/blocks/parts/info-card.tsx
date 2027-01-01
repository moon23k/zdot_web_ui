import type { ComponentProps, ReactNode } from "react";
import { Photo } from "../../components/photo";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";

export function InfoCard({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      data-slot="info-card"
      className={cn("ez:box-border ez:grid ez:w-full ez:max-w-120 ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:p-4 ez:text-left ez:text-fg", className)}
      {...props}
    />
  );
}

export function ItemCard({
  src,
  name,
  note,
  end,
  children,
  className,
  ...props
}: Omit<ComponentProps<"section">, "name"> & { src?: string | null; name: string; note?: ReactNode; end?: ReactNode }) {
  return (
    <InfoCard data-slot="item-card" className={cn("ez:flex ez:items-center ez:gap-4", className)} {...props}>
      {src !== undefined && <Photo src={src} alt="" sizes="72px" iconClassName="ez:hidden" className={cn("ez:shrink-0 ez:aspect-[4/5]", end ? "ez:w-12" : "ez:w-18")} />}
      <span className="ez:grid ez:min-w-0 ez:flex-1 ez:gap-1">
        <span data-script={scriptOf(name)} className="ez:line-clamp-2">{name}</span>
        {note && <span className="ez:flex ez:min-w-0 ez:text-site-small ez:text-muted">{note}</span>}
        {children}
      </span>
      {end && <span className="ez:shrink-0 ez:whitespace-nowrap">{end}</span>}
    </InfoCard>
  );
}
