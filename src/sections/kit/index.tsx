import type { ReactNode } from "react";
import { Photo } from "../../components/photo";
import { cn } from "../../utils/cn";
import { infoRows } from "../../utils/styles";

export { Bar, BlankButton, BlankPrice, BlankStars, Lines } from "../../blocks/parts/blank";

export type Row = { label: ReactNode; value?: ReactNode };

export function Pic({
  src,
  alt = "",
  ratio,
  className,
  tone,
  strong,
  iconClassName,
}: {
  src?: string | null;
  alt?: string;
  ratio?: number;
  className?: string;
  tone?: number;
  strong?: boolean;
  iconClassName?: string;
}) {
  return (
    <div data-el={ratio ? "photo" : undefined} style={ratio ? { aspectRatio: ratio } : undefined} className={cn("ez:relative ez:w-full", className)}>
      <Photo
        src={src}
        alt={alt}
        tone={tone}
        strong={strong}
        iconClassName={iconClassName}
        className={cn(ratio && "ez:absolute ez:inset-0 ez:aspect-auto ez:h-full")}
        sizes="(max-width: 768px) 100vw, 640px"
      />
    </div>
  );
}

export function Rows({ rows }: { rows: Row[] }) {
  if (!rows.length) return null;
  return (
    <table className={infoRows.table}>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={infoRows.row}>
            {typeof r.label === "string" ? (
              <th scope="row" className={infoRows.label}>
                {r.label}
              </th>
            ) : (
              <td className="ez:border-0 ez:py-site-box ez:pr-3 ez:align-baseline ez:text-site-small">{r.label}</td>
            )}
            {r.value !== undefined && <td className={infoRows.value}>{r.value}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Fold({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="ez:group ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:last:border-b">
      <summary className="ez:flex ez:min-h-14 ez:cursor-pointer ez:list-none ez:items-center ez:justify-between ez:gap-3 ez:py-4 ez:font-normal ez:[&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="ez:text-muted ez:transition-transform ez:group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="ez:pb-4">{children}</div>
    </details>
  );
}

export type Status = "open" | "full";
