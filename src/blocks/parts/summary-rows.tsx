import { cn } from "../../utils/cn";
import { won } from "../../utils/format";
import { numeralStep } from "../../utils/styles";
import { Won } from "../../components/price";

export type SummaryRow = { label: string; value: number | string; minus?: boolean; strong?: boolean };

const amount = (row: SummaryRow) => (typeof row.value === "string" ? row.value : row.minus ? `− ${won(row.value)}` : won(row.value));

type Sum = { label: string; value: number };

export function SummaryRows({ lead, rows = [], total, after }: { lead?: Sum; rows?: SummaryRow[]; total?: Sum; after?: SummaryRow[] }) {
  return (
    <dl data-slot="summary" className="ez:m-0 ez:grid ez:gap-3 ez:text-fg">
      {lead && (
        <div className={cn("ez:grid ez:gap-1", rows.length > 0 && "ez:mb-1 ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:pb-4")}>
          <dt className="ez:text-site-small ez:text-muted">{lead.label}</dt>
          <dd className={cn(numeralStep, "ez:m-0 ez:text-site-page-sm")}><Won amount={lead.value} /></dd>
        </div>
      )}
      {rows.map((row, i) => (
        <div key={`${i}-${row.label}`} className="ez:flex ez:items-baseline ez:justify-between ez:gap-3 ez:text-site-lead">
          <dt className={row.strong ? undefined : "ez:text-muted"}>{row.label}</dt>
          <dd className={cn("ez:m-0", typeof row.value === "string" && "ez:text-muted", row.minus && "ez:text-primary")}><Won value={amount(row)} /></dd>
        </div>
      ))}
      {total && (
        <div className={cn("ez:flex ez:items-baseline ez:justify-between ez:gap-3", rows.length > 0 && "ez:mt-4 ez:border-0 ez:border-t ez:border-solid ez:border-site-field ez:pt-6")}>
          <dt className="ez:text-site-lead">{total.label}</dt>
          <dd className="ez:m-0 ez:text-site-heading"><Won amount={total.value} /></dd>
        </div>
      )}
      {after?.map((row, i) => (
        <div key={`${i}-${row.label}`} className="ez:flex ez:items-baseline ez:justify-between ez:gap-3 ez:text-site-small ez:text-muted">
          <dt>{row.label}</dt>
          <dd className="ez:m-0"><Won value={amount(row)} /></dd>
        </div>
      ))}
    </dl>
  );
}
