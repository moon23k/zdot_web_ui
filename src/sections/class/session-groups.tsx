import type { ReactNode } from "react";
import { Button, ButtonLink } from "../../components/button";
import { Won } from "../../components/price";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";
import { Bar, BlankPrice } from "../kit";
import type { Session } from "../template/data";
import { CLASS_TITLE, sessionView } from "./shared";

const rowGrid =
  "ez:grid ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-x-4 ez:gap-y-2 ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:py-4 ez:@3xl:grid-cols-[5.5rem_minmax(0,1fr)_8.75rem_7.5rem_7.5rem] ez:@3xl:gap-x-5";

const price = "ez:text-site-figure ez:font-normal ez:text-fg";

const seats = "ez:text-site-note ez:whitespace-nowrap ez:text-muted";

function SessionRow({ session }: { session: Session }) {
  const v = sessionView(session);
  const spec = [v.kind, v.length, v.count].filter(Boolean).join(" · ");
  const left = v.full ? null : v.seats;
  const dim = v.full && "ez:opacity-45";
  return (
    <li data-slot="session-row" data-full={v.full || undefined} className={rowGrid}>
      <span className={cn("ez:col-span-2 ez:text-site-item ez:font-normal ez:text-fg ez:@3xl:col-span-1", dim)}>{v.time}</span>
      <span className="ez:grid ez:min-w-0 ez:gap-site-text">
        <span data-script={scriptOf(v.name)} className={cn("ez:truncate ez:text-site-item ez:text-fg", dim)}>{v.name}</span>
        {spec && <span data-script={scriptOf(spec)} className={cn("ez:truncate ez:text-site-small ez:text-muted", dim)}>{spec}</span>}
        <span className="ez:mt-1 ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-3 ez:@3xl:hidden">
          {left && <span className={seats}>{left}</span>}
          {v.price && <span className={cn(price, dim)}><Won value={v.price} /></span>}
        </span>
      </span>
      <span className={cn(seats, "ez:@max-3xl:hidden")}>{left}</span>
      <span className={cn(price, "ez:text-right ez:@max-3xl:hidden", dim)}><Won value={v.price} /></span>
      {v.full ? (
        <Button variant="outline" size="sm" disabled className="ez:@3xl:w-full">
          {CLASS_TITLE.full}
        </Button>
      ) : (
        <ButtonLink href={v.href} variant="outline" size="sm" aria-label={`${v.name} ${v.date} ${v.time} ${CLASS_TITLE.book}`} className="ez:@3xl:w-full">
          {CLASS_TITLE.book}
        </ButtonLink>
      )}
    </li>
  );
}

function grouped(sessions: Session[]): { key: string; label: string; sessions: Session[] }[] {
  const map = new Map<string, Session[]>();
  for (const s of sessions) {
    const key = s.ymd ?? s.date;
    map.set(key, [...(map.get(key) ?? []), s]);
  }
  return [...map].map(([key, rows]) => {
    const { date, day } = sessionView(rows[0]);
    return { key, label: [date, day].filter(Boolean).join(" "), sessions: rows };
  });
}

export function SessionGroups({
  sessions,
  id,
  as: Label = "h3",
  labels = true,
  labelClassName = "ez:border-b ez:pt-5 ez:pb-2 ez:text-site-note ez:text-muted",
  row = (s) => <SessionRow key={s.id} session={s} />,
}: {
  sessions: Session[];
  id?: string;
  as?: "h2" | "h3";
  labels?: boolean;
  labelClassName?: string;
  row?: (session: Session) => ReactNode;
}) {
  return (
    <div id={id} className="ez:@container ez:grid">
      {grouped(sessions).map((g) => (
        <div key={g.key} className="ez:grid">
          {labels && <Label className={cn("ez:m-0 ez:border-0 ez:border-solid ez:border-site-line ez:font-body ez:font-normal", labelClassName)}>{g.label}</Label>}
          <ul className="ez:m-0 ez:list-none ez:p-0">{g.sessions.map(row)}</ul>
        </div>
      ))}
    </div>
  );
}

export function BlankSessions({ count = 3 }: { count?: number }) {
  return (
    <ul className="ez:@container ez:m-0 ez:list-none ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:p-0">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className={rowGrid}>
          <span className="ez:text-site-item ez:@max-3xl:hidden">
            <Bar size="short" />
          </span>
          <span className="ez:grid ez:gap-site-text">
            <span className="ez:text-site-body">
              <Bar />
            </span>
            <span className="ez:text-site-small">
              <Bar size="short" />
            </span>
          </span>
          <span className="ez:text-right ez:@3xl:col-start-4">
            <BlankPrice className="ez:text-site-figure" />
          </span>
        </li>
      ))}
    </ul>
  );
}
