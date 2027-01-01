import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";
import { Photo } from "./photo";

const mark = "ez:inline-flex ez:h-4.5 ez:max-w-full ez:items-center ez:rounded-chip ez:bg-veil ez:px-1 ez:text-site-badge ez:whitespace-nowrap ez:text-white";

const round = "ez:inline-flex ez:shrink-0 ez:items-center ez:justify-center ez:rounded-full ez:bg-veil ez:text-white";

const label = "ez:inline-flex ez:h-6 ez:max-w-full ez:items-center ez:px-2 ez:text-site-badge ez:font-normal ez:whitespace-nowrap";

const BADGE_TONE = {
  veil: "",
  surface: "ez:bg-surface ez:text-fg",
  raised: "ez:bg-raised ez:text-fg",
  muted: "ez:bg-surface-alt ez:text-muted",
  primary: "ez:bg-primary ez:text-on-primary",
  tint: "ez:bg-aurora-1 ez:text-fg",
  line: "ez:bg-surface ez:text-fg ez:ring-1 ez:ring-aurora-1 ez:ring-inset",
  glass: "ez:bg-glass ez:text-fg ez:backdrop-blur-sm",
};

export type PhotoBadgeTone = keyof typeof BADGE_TONE;

export function PhotoBadge({ children, tone = "veil", pill, className }: { children: ReactNode; tone?: PhotoBadgeTone; pill?: boolean; className?: string }) {
  return (
    <span data-slot="photo-badge" className={cn(tone === "veil" ? mark : cn(label, BADGE_TONE[tone], pill ? "ez:rounded-full" : "ez:rounded-chip"), className)}>
      <span className="ez:min-w-0 ez:truncate">{children}</span>
    </span>
  );
}

export type PhotoCountProps = { at: number; total: number; more?: never; className?: string } | { more: number; at?: never; total?: never; className?: string };

export function PhotoCount({ at, total, more, className }: PhotoCountProps) {
  return (
    <span data-slot="photo-count-badge" className={cn(mark, className)}>
      {more === undefined ? `${at}/${total}` : `+${more}`}
    </span>
  );
}

export function PhotoPlay({ duration, label = "재생", className }: { duration?: string; label?: string; className?: string }) {
  return (
    <span data-slot="photo-play" className={cn("ez:inline-flex ez:flex-col ez:items-center ez:gap-2", className)}>
      <span role="img" aria-label={label} className={cn(round, "ez:size-11")}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="ez:size-5">
          <path fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" d="M8.5 6v12l9.5-6z" />
        </svg>
      </span>
      {duration && <PhotoBadge>{duration}</PhotoBadge>}
    </span>
  );
}

export function PhotoSource({ name, image, className }: { name: string; image?: string | null; className?: string }) {
  return (
    <span data-slot="photo-source" className={cn("ez:inline-flex ez:max-w-full ez:min-w-0 ez:items-center ez:gap-x-1.5 ez:text-white", className)}>
      <Photo src={image} alt="" sizes="20px" className="ez:size-5 ez:shrink-0 ez:aspect-square ez:rounded-full" />
      <span data-script={scriptOf(name)} className="ez:min-w-0 ez:truncate ez:text-site-badge ez:font-normal">
        {name}
      </span>
    </span>
  );
}

export function PhotoAction({ className, type = "button", ...rest }: { "aria-label": string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      data-slot="photo-action"
      className={cn(
        round,
        "ez:relative ez:size-7 ez:border-0 ez:p-0 ez:cursor-pointer ez:after:absolute ez:after:-inset-2 ez:disabled:cursor-default ez:disabled:bg-off ez:disabled:text-off-ink",
        focusRing,
        className,
      )}
      {...rest}
    />
  );
}

export function PhotoCaption({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span data-slot="photo-caption" className={cn("ez:block ez:w-full ez:bg-linear-to-t ez:from-veil ez:to-transparent ez:px-2 ez:pt-6 ez:pb-2 ez:text-site-note ez:text-white", className)}>
      <span data-script={typeof children === "string" ? scriptOf(children) : undefined} className="ez:line-clamp-2">
        {children}
      </span>
    </span>
  );
}

export function PhotoThumb({ src, alt, className }: { src: string | null | undefined; alt: string; className?: string }) {
  return <Photo src={src} alt={alt} sizes="40px" className={cn("ez:size-10 ez:shrink-0 ez:aspect-square ez:rounded-sm ez:border ez:border-solid ez:border-white", className)} />;
}
