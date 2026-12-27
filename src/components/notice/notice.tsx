import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

const muted = "ez:text-site-small ez:text-muted";

const tones = {
  error: "ez:text-site-small ez:text-danger",
  money: muted,
  irreversible: muted,
  legal: muted,
  state: muted,
};

export type NoticeTone = keyof typeof tones;

export function Notice({
  tone,
  className,
  children,
}: {
  tone: NoticeTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <p data-slot="notice" role={tone === "error" ? "alert" : "status"} className={cn("ez:m-0", tones[tone], className)}>
      {children}
    </p>
  );
}
