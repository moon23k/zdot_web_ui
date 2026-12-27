import type { CSSProperties, ReactNode } from "react";
import { Button } from "../../components/button";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";
import { wideBar, wideControl, wideDivider, wideField, wideGo, wideLabel } from "../kit/wide";
import type { QuoteStarter } from "../template/data";
import { QUOTE_HREF, QUOTE_TITLE } from "./shared";

export type StarterState = "blank" | "closed" | "open";

export function starterState(data: QuoteStarter | undefined): StarterState {
  if (!data?.questions) return "blank";
  return data.open === false || !data.questions.length ? "closed" : "open";
}

export function StarterForm({ data, className, children }: { data: QuoteStarter; className?: string; children: ReactNode }) {
  return (
    <form method="get" action={data.href ?? QUOTE_HREF} aria-label={QUOTE_TITLE.request} data-slot="quote-starter-form" className={className}>
      {children}
    </form>
  );
}

export const OPTION_GRID = "ez:flex ez:flex-wrap ez:*:grow";

export function OptionCell({ name, value, className, labelClassName }: { name: string; value: string; className?: string; labelClassName?: string }) {
  return (
    <label
      className={cn(
        "ez:relative ez:flex ez:min-w-0 ez:cursor-pointer ez:items-center ez:justify-center ez:rounded-chip ez:border ez:border-solid ez:px-2 ez:text-center ez:break-keep ez:has-checked:border-primary ez:has-focus-visible:outline-2 ez:has-focus-visible:outline-offset-2 ez:has-focus-visible:outline-primary",
        className,
      )}
    >
      <input type="radio" name={name} value={value} className="ez:sr-only" />
      <span className={labelClassName}>{value}</span>
    </label>
  );
}

export function WideStarter({ data }: { data?: QuoteStarter }) {
  const questions = starterState(data) === "open" ? (data?.questions ?? []) : [];
  if (!data || !questions.length) return null;
  return (
    <form
      method="get"
      action={data.href ?? QUOTE_HREF}
      data-slot="hero-search"
      style={{ "--ezd-wide-cols": `repeat(${questions.length}, minmax(0, 1fr)) auto` } as CSSProperties}
      className={cn(wideBar, "ez:md:grid-cols-[var(--ezd-wide-cols)]", questions.length > 1 ? "ez:md:w-5/6 ez:lg:w-2/3" : "ez:md:w-2/3 ez:lg:w-1/2")}
    >
      {questions.map((q, i) => (
        <label key={q.id} className={cn(wideField, i > 0 && wideDivider)}>
          <span data-script={scriptOf(q.label)} className={cn(wideLabel, "ez:truncate")}>{q.label}</span>
          <select name={q.id} defaultValue="" className={cn(wideControl, "ez:cursor-pointer ez:pr-6")}>
            <option value="">선택</option>
            {q.options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <Icon name="down" className="ez:pointer-events-none ez:absolute ez:right-5 ez:bottom-3.5 ez:size-4 ez:text-muted ez:lg:right-6" />
        </label>
      ))}
      <div className={wideGo}>
        <Button type="submit" className="ez:w-full">
          {QUOTE_TITLE.request}
        </Button>
      </div>
    </form>
  );
}
