"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function FoldRow({ fit, className, children }: { fit: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;
    const measure = () => {
      delete row.dataset.fold;
      const have = row.getBoundingClientRect().width;
      const { width, maxWidth } = row.style;
      row.style.width = "max-content";
      row.style.maxWidth = "none";
      const need = row.getBoundingClientRect().width;
      row.style.width = width;
      row.style.maxWidth = maxWidth;
      if (need > have + 1) row.dataset.fold = "";
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const watch = new ResizeObserver(measure);
    watch.observe(row.parentElement ?? row);
    void document.fonts?.ready.then(measure);
    return () => watch.disconnect();
  }, [fit]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
