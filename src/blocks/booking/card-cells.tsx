import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

const LEAD_COLS = ["ez:grid-cols-[minmax(0,1fr)_auto]", "ez:grid-cols-[auto_minmax(0,1fr)]"];

export function CardCells({ cells, children }: { cells: { label: string; value: ReactNode; lead?: boolean }[]; children?: ReactNode }) {
  const lead = cells.findIndex((c) => c.lead);
  return (
    <div data-slot="card-cells" className="ez:grid ez:overflow-hidden ez:rounded-sm ez:border ez:border-solid ez:border-site-line">
      <div className={cn("ez:grid", cells.length === 1 ? "ez:grid-cols-1" : (LEAD_COLS[lead] ?? "ez:grid-cols-2"))}>
        {cells.map((c, i) => (
          <div
            key={c.label}
            className={cn("ez:grid ez:gap-site-text ez:px-4 ez:py-3", c.lead && "ez:bg-primary-tint", i > 0 && "ez:border-0 ez:border-l ez:border-solid ez:border-site-line")}
          >
            <span className="ez:text-site-caption ez:text-muted">{c.label}</span>
            <span className={c.lead ? "ez:text-site-heading" : "ez:font-normal"}>{c.value}</span>
          </div>
        ))}
      </div>
      {children && <div className="ez:grid ez:gap-3 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:px-4 ez:py-3">{children}</div>}
    </div>
  );
}
