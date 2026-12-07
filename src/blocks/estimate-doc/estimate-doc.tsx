import Image from "next/image";
import type { ReactNode } from "react";
import { Won } from "../../components/price";
import { cn } from "../../utils/cn";
import { infoRows } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";

export type EstimateDocItem = { name: string; amount: number };

export type EstimateDocRow = { label: string; value: ReactNode };

const cell = "ez:w-auto ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:py-3 ez:align-baseline";

export function EstimateDoc({
  store,
  logo,
  version,
  number,
  items,
  total,
  rows = [],
  children,
  className,
}: {
  store: string;
  logo?: string | null;
  version: number;
  number?: string | null;
  items: EstimateDocItem[];
  total: number;
  rows?: EstimateDocRow[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      data-slot="estimate-doc"
      aria-label="견적서"
      className={cn("ez:grid ez:max-w-180 ez:gap-6 ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:p-5 ez:text-fg ez:md:p-8", className)}
    >
      <header className="ez:flex ez:items-center ez:gap-3">
        {logo && (
          <span data-slot="estimate-logo" className="ez:relative ez:size-10 ez:shrink-0 ez:overflow-hidden ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-surface">
            <Image src={logo} alt="" fill unoptimized sizes="40px" className="ez:object-contain" />
          </span>
        )}
        <span className="ez:grid ez:min-w-0 ez:flex-1">
          <span data-script={scriptOf(store)} className="ez:truncate">{store}</span>
          {number && <span className="ez:text-site-small ez:text-muted">요청서 번호 {number}</span>}
        </span>
        <span className="ez:grid ez:shrink-0 ez:justify-items-end">
          <h2 className="ez:m-0 ez:text-site-item ez:font-normal">견적서</h2>
          <span className="ez:text-site-small ez:text-muted">{version}차</span>
        </span>
      </header>
      <table className="ez:w-full ez:border-collapse ez:text-site-body">
        <thead>
          <tr>
            <th scope="col" className={cn(cell, "ez:pt-0 ez:pr-4 ez:text-left ez:text-site-small ez:font-normal ez:text-muted")}>항목</th>
            <th scope="col" className={cn(cell, "ez:pt-0 ez:text-right ez:text-site-small ez:font-normal ez:text-muted")}>금액</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={`${item.name}-${i}`}>
              <td data-script={scriptOf(item.name)} className={cn(cell, "ez:pr-4 ez:text-left ez:text-fg")}>{item.name}</td>
              <td className={cn(cell, "ez:text-right ez:whitespace-nowrap ez:tabular-nums ez:text-fg")}>
                <Won amount={item.amount} />
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" className="ez:w-auto ez:border-0 ez:pt-4 ez:pr-4 ez:text-left ez:align-baseline ez:font-normal ez:text-fg">합계</th>
            <td className="ez:border-0 ez:pt-4 ez:text-right ez:align-baseline ez:text-site-figure ez:font-medium ez:whitespace-nowrap ez:tabular-nums ez:text-fg">
              <Won amount={total} />
            </td>
          </tr>
        </tfoot>
      </table>
      {rows.length > 0 && (
        <table className={infoRows.table}>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className={infoRows.row}>
                <th scope="row" className={infoRows.label}>{row.label}</th>
                <td className={infoRows.value}>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {children}
    </section>
  );
}
