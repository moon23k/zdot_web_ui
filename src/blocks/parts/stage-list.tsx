import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { StateDot } from "../../components/state-mark";

export type Stage = { label: string; value: string };

export function StageList({ stages, current, children }: { stages: Stage[]; current?: number; children?: ReactNode }) {
  return (
    <ol data-slot="stage-list" className="ez:m-0 ez:grid ez:list-none ez:gap-1 ez:p-0 ez:text-site-small">
      {stages.map((stage, i) => {
        const active = i === current;
        return (
          <li
            key={stage.label}
            aria-current={active ? "step" : undefined}
            className={cn(
              "ez:grid ez:grid-cols-[auto_minmax(0,1fr)] ez:items-center ez:gap-x-3 ez:gap-y-1 ez:rounded-md ez:px-4 ez:py-3",
              active ? "ez:bg-primary-tint ez:text-fg" : "ez:text-muted",
            )}
          >
            <StateDot active={active} />
            <span className={cn("ez:flex ez:flex-wrap ez:gap-x-3", active ? "ez:text-site-body" : "ez:justify-between")}>
              <span>{stage.label}</span>
              <span>{stage.value}</span>
            </span>
            {active && children && <span className="ez:col-start-2 ez:text-muted">{children}</span>}
          </li>
        );
      })}
    </ol>
  );
}
