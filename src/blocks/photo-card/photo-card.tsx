import NextLink from "next/link";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";
import { Bar } from "../parts/blank";

const HOVER = {
  none: "",
  underline: "ez:underline-offset-4 ez:group-hover:underline",
  muted: "ez:group-hover:text-muted",
};

const stack = "ez:grid ez:min-w-0 ez:content-start";

export type PhotoCardProps = {
  title: string;
  photo: ReactNode;
  href?: string;
  meta?: string | null;
  metaLines?: 2;
  row?: { label: string; value: string } | null;
  hover?: keyof typeof HOVER;
  inset?: boolean;
  slot?: string;
};

export function PhotoCard({ title, photo, href, meta, metaLines, row, hover = "none", inset, slot = "photo-card" }: PhotoCardProps) {
  const pad = inset && "ez:px-1.5";
  const body = (
    <>
      {photo}
      <span data-script={scriptOf(title)} className={cn("ez:name-2 ez:mt-4 ez:text-site-item ez:font-normal ez:text-fg", pad, href && HOVER[hover])}>{title}</span>
      {meta && <span data-script={scriptOf(meta)} className={cn(metaLines && "ez:name-2", "ez:mt-1 ez:text-site-body ez:text-muted", pad)}>{meta}</span>}
      {row && (
        <span className="ez:border-0 ez:border-solid ez:border-site-line ez:mt-3 ez:flex ez:flex-wrap ez:gap-x-2.5 ez:border-t ez:pt-3 ez:text-site-note">
          <span className="ez:shrink-0 ez:text-muted">{row.label}</span>
          <span className="ez:min-w-0 ez:break-keep ez:text-fg">{row.value}</span>
        </span>
      )}
    </>
  );
  if (!href) return <div data-slot={slot} className={cn(stack, "ez:text-fg")}>{body}</div>;
  return (
    <NextLink data-slot={slot} href={href} className={cn(hover !== "none" && "ez:group", stack, "ez:text-fg ez:no-underline", focusRing)}>
      {body}
    </NextLink>
  );
}

export function PhotoCardBlank({ photo, inset, slot = "photo-card" }: { photo: ReactNode; inset?: boolean; slot?: string }) {
  const pad = inset && "ez:px-1.5";
  return (
    <div data-slot={slot} data-blank="" aria-hidden="true" className={stack}>
      {photo}
      <span className={cn("ez:pt-4 ez:text-site-item", pad)}>
        <Bar size="long" />
      </span>
      <span className={cn("ez:pt-1 ez:text-site-small", pad)}>
        <Bar size="short" />
      </span>
    </div>
  );
}
