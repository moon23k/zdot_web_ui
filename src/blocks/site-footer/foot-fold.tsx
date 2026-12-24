"use client";

import { useId, useState, type ReactNode } from "react";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

export function FootFold({ title = "이용 안내", children, className }: { title?: string; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div data-slot="foot-fold" className={cn("ez:max-md:col-span-full ez:max-md:w-full ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:md:contents", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={cn("ez:flex ez:h-12 ez:w-full ez:cursor-pointer ez:items-center ez:justify-between ez:border-0 ez:bg-transparent ez:p-0 ez:font-body ez:text-site-note ez:text-fg ez:md:hidden", focusRing)}
      >
        {title}
        <Icon name="down" className={cn("ez:transition-transform", open && "ez:rotate-180")} />
      </button>
      <div id={id} className={cn("ez:max-md:pb-4 ez:md:contents", !open && "ez:max-md:hidden")}>
        {children}
      </div>
    </div>
  );
}
