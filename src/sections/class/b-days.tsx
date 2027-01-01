"use client";

import { useId } from "react";
import { Icon } from "../../components/icon";
import { IconButton } from "../../components/icon-button";
import { cn } from "../../utils/cn";
import type { Session } from "../template/data";
import { useScheduleDays } from "./days";
import { SessionGroups } from "./session-groups";

const insetRing = "ez:outline-none ez:focus-visible:outline-2 ez:focus-visible:-outline-offset-2 ez:focus-visible:outline-primary";

export function DayStrip({ sessions }: { sessions: Session[] }) {
  const { days, selected, groups, select, canPrev, canNext, prev, next } = useScheduleDays(sessions, { span: 7, follow: 2 });
  const id = useId();
  const shown = groups.flatMap((g) => g.sessions);
  return (
    <div className="ez:grid">
      <div className="ez:grid ez:grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] ez:overflow-hidden ez:rounded-md ez:border ez:border-solid ez:border-site-line">
        <IconButton onClick={prev} disabled={!canPrev} aria-label="이전 주" className="ez:h-auto ez:w-full ez:focus-visible:-outline-offset-2">
          <Icon name="back" size="sm" />
        </IconButton>
        <div role="group" aria-label="날짜" className="ez:grid ez:grid-cols-7 ez:border-0 ez:border-x ez:border-solid ez:border-site-line">
          {days.map((d, i) => {
            const on = d.ymd === selected;
            return (
              <button
                key={d.ymd}
                type="button"
                onClick={() => select(d.ymd)}
                disabled={!d.count}
                aria-pressed={on}
                aria-controls={id}
                aria-label={`${d.month}월 ${d.date}일 ${d.weekday}요일${d.count ? `, 수업 ${d.count}개` : ""}`}
                className={cn(
                  "ez:flex ez:min-w-0 ez:flex-col ez:items-center ez:gap-site-text ez:border-0 ez:bg-transparent ez:px-0 ez:pt-3 ez:pb-3 ez:font-body ez:cursor-pointer ez:disabled:cursor-default ez:md:pt-4 ez:md:pb-4",
                  i > 0 && "ez:border-l ez:border-solid ez:border-site-line",
                  on && "ez:bg-surface-alt",
                  insetRing,
                )}
              >
                <span className="ez:relative ez:text-site-small ez:text-muted">
                  {d.weekday}
                  {on && <span aria-hidden="true" className="ez:absolute ez:-top-0.5 ez:-right-2.5 ez:size-1.5 ez:rounded-full ez:bg-primary" />}
                </span>
                <span
                  aria-hidden="true"
                  className={cn("ez:text-site-item ez:md:text-site-heading", on ? "ez:font-medium ez:text-fg" : d.count ? "ez:font-normal ez:text-fg" : "ez:font-normal ez:text-muted")}
                >
                  {d.date}
                </span>
                {d.count > 0 && (
                  <span aria-hidden="true" className="ez:text-site-small ez:text-muted">
                    {d.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <IconButton onClick={next} disabled={!canNext} aria-label="다음 주" className="ez:h-auto ez:w-full ez:focus-visible:-outline-offset-2">
          <Icon name="next" size="sm" />
        </IconButton>
      </div>
      <SessionGroups sessions={shown} id={id} />
    </div>
  );
}
