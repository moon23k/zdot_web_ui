"use client";

import { useEffect, useState } from "react";
import { buttonVariants } from "../../components/button";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

export type BarAction = { label: string; href: string; external?: boolean };

export function ActionBar({ action, tel, yieldTo }: { action: BarAction; tel?: string | null; yieldTo?: string }) {
  const [away, setAway] = useState(false);
  useEffect(() => {
    if (!yieldTo) return;
    const check = () => {
      const box = document.querySelector(yieldTo)?.getBoundingClientRect();
      setAway(Boolean(box && box.bottom > 0 && box.top < window.innerHeight));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [yieldTo]);
  return (
    <div
      data-slot="action-bar"
      className={cn(
        "ez:fixed ez:inset-x-0 ez:bottom-0 ez:z-30 ez:gap-2 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:bg-surface ez:px-page ez:pt-2 ez:pb-[calc(0.75rem+env(safe-area-inset-bottom))]",
        away && "ez:invisible",
      )}
    >
      {tel && (
        <a href={tel} aria-label="전화하기" className={cn("ez:flex ez:size-13 ez:shrink-0 ez:items-center ez:justify-center ez:rounded-button ez:border ez:border-solid ez:border-site-line ez:text-fg ez:no-underline", focusRing)}>
          <Icon name="phone" />
        </a>
      )}
      <a
        href={action.href}
        {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cn(buttonVariants(), "ez:min-h-13 ez:min-w-0 ez:flex-1 ez:px-0 ez:text-site-body")}
      >
        {action.label}
      </a>
    </div>
  );
}
