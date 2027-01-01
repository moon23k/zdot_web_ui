import type { CSSProperties, ReactNode } from "react";
import { Button } from "../../components/button";
import { OPTION_GRID, OptionCell } from "../../components/option-cell";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";
import { wideBar, wideDivider, wideField, wideGo, wideLabel } from "../kit/wide";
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

export function WideStarter({ data }: { data?: QuoteStarter }) {
  const questions = starterState(data) === "open" ? (data?.questions ?? []) : [];
  if (!data || !questions.length) return null;
  return (
    <form
      method="get"
      action={data.href ?? QUOTE_HREF}
      data-slot="hero-search"
      style={{ "--ezd-wide-cols": `repeat(${questions.length}, minmax(0, 1fr)) auto` } as CSSProperties}
      className={cn(wideBar, "ez:md:grid-cols-[var(--ezd-wide-cols)]", questions.length > 1 ? "ez:md:w-full ez:lg:w-5/6" : "ez:md:w-5/6 ez:lg:w-2/3")}
    >
      {questions.map((q, i) => (
        <fieldset key={q.id} className={cn(wideField, "ez:m-0 ez:border-0", i > 0 && wideDivider)}>
          <legend data-script={scriptOf(q.label)} className={cn(wideLabel, "ez:float-left ez:mb-1 ez:p-0")}>{q.label}</legend>
          <div className={cn(OPTION_GRID, "ez:gap-2 ez:max-md:grid ez:max-md:grid-cols-2")}>
            {q.options.map((o) => (
              <OptionCell key={o} name={q.id} value={o} className="ez:min-h-11 ez:border-site-edge ez:text-site-body" />
            ))}
          </div>
        </fieldset>
      ))}
      <div className={wideGo}>
        <Button type="submit" className="ez:w-full">
          {QUOTE_TITLE.request}
        </Button>
      </div>
    </form>
  );
}
