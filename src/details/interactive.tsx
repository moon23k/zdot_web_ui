"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Fold } from "../sections/kit";
import { cn } from "../utils/cn";
import type { DetailData } from "./data";
import { scriptOf } from "../utils/writing";

export type DetailBlockProps = { data: DetailData; variant?: string };

export function Info({ data, variant }: DetailBlockProps) {
  const items = data.info ?? [];
  const [tab, setTab] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  if (!items.length) return null;
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = items.length - 1;
    const next = { ArrowRight: tab === last ? 0 : tab + 1, ArrowLeft: tab === 0 ? last : tab - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setTab(next);
    tabs.current[next]?.focus();
  };
  if (variant === "tabs") {
    return (
      <section data-slot="detail-info" className="ez:grid ez:gap-4">
        <div role="tablist" onKeyDown={move} className="ez:flex ez:gap-x-9 ez:overflow-x-auto ez:border-0 ez:border-b ez:border-solid ez:border-site-line">
          {items.map((it, i) => (
            <button
              data-script={scriptOf(it.title)}
              key={it.title}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={tab === i}
              aria-controls={`${id}-panel`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              className={cn(
                "ez:-mb-px ez:min-h-14 ez:shrink-0 ez:cursor-pointer ez:border-0 ez:border-b ez:border-solid ez:bg-transparent ez:px-0 ez:font-body ez:text-site-lead ez:text-fg",
                tab === i ? "ez:border-primary ez:font-medium" : "ez:border-transparent ez:text-muted",
              )}
            >
              {it.title}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${tab}`}>
          {items[tab]?.node}
        </div>
      </section>
    );
  }
  return (
    <section data-slot="detail-info">
      {items.map((it) => (
        <Fold key={it.title} title={it.title} open={it.open}>
          {it.node}
        </Fold>
      ))}
    </section>
  );
}
