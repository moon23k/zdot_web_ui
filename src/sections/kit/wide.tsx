import NextLink from "next/link";
import type { ReactNode } from "react";
import { Button } from "../../components/button";
import { Icon } from "../../components/icon";
import { Photo } from "../../components/photo";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";

export const wideBar =
  "ez:max-md:fx-round-lg ez:relative ez:z-1 ez:grid ez:overflow-hidden ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:text-fg ez:md:absolute ez:md:bottom-0 ez:md:left-0 ez:md:[--nest-out:1rem] ez:md:rounded-tr-nest-out ez:md:border-0";

export const wideField = "ez:relative ez:grid ez:min-w-0 ez:gap-1 ez:px-5 ez:py-3 ez:lg:px-6";

export const wideLabel = "ez:text-site-note ez:text-muted";

export const wideControl =
  "ez:m-0 ez:w-full ez:min-w-0 ez:appearance-none ez:border-0 ez:bg-transparent ez:p-0 ez:font-body ez:text-site-body ez:text-fg ez:outline-none ez:placeholder:text-muted";

export const wideDivider = "ez:border-0 ez:border-solid ez:border-site-line ez:max-md:border-t ez:md:border-l";

export const wideGo = "ez:flex ez:items-center ez:px-4 ez:pb-4 ez:md:p-3";

export function WideFrame({
  variant,
  title,
  image,
  href,
  label,
  blank,
  after,
  children,
}: {
  variant?: string;
  title: string | null;
  image: string | null;
  href?: string | null;
  label?: string;
  blank?: boolean;
  after?: ReactNode;
  children?: ReactNode;
}) {
  const photo = <Photo src={image} alt={title ?? ""} preload sizes="(max-width: 1440px) 100vw, 1344px" tone={0} className="ez:absolute ez:inset-0 ez:aspect-auto ez:h-full ez:rounded-none" />;
  return (
    <section data-slot="hero" data-frame="wide" data-variant={variant ?? "wide"} data-blank={blank ? "" : undefined} className="ez:pt-4 ez:text-fg ez:lg:pt-8">
      {title && <h1 data-script={scriptOf(title)} className="ez:sr-only">{title}</h1>}
      <div className="ez:relative ez:grid ez:gap-3 ez:md:block ez:md:aspect-[2/1] ez:md:overflow-hidden ez:md:fx-round-xl">
        <div className="ez:fx-round-xl ez:relative ez:aspect-[4/3] ez:overflow-hidden ez:md:absolute ez:md:inset-0 ez:md:aspect-auto">
          {href ? (
            <NextLink href={href} aria-label={title ?? label} className={cn("ez:absolute ez:inset-0 ez:block", focusRing)}>
              {photo}
            </NextLink>
          ) : (
            photo
          )}
        </div>
        {children}
      </div>
      {after && <div className="ez:mt-8 ez:lg:mt-12">{after}</div>}
    </section>
  );
}

export function WideSearch({ action, placeholder, sorts, sort }: { action: string; placeholder: string; sorts: readonly (readonly [string, string])[]; sort?: string }) {
  return (
    <form role="search" action={action} data-slot="hero-search" className={cn(wideBar, "ez:[--nest-in:min(var(--ezd-button-radius),calc(var(--ezd-control)/2))] ez:[--nest-gap:1.0625rem] ez:md:[--nest-gap:0.75rem] ez:md:w-2/3 ez:md:grid-cols-[minmax(0,1fr)_minmax(0,14rem)_auto] ez:lg:w-1/2")}>
      <label className={wideField}>
        <input type="search" name="q" aria-label="검색" placeholder={placeholder} className={cn(wideControl, "ez:[&::-webkit-search-cancel-button]:hidden")} />
      </label>
      <label className={cn(wideField, wideDivider)}>
        <select name="sort" aria-label="정렬" defaultValue={sort ?? sorts[0]?.[0]} className={cn(wideControl, "ez:cursor-pointer ez:pr-6")}>
          {sorts.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <Icon name="down" className="ez:pointer-events-none ez:absolute ez:top-1/2 ez:right-5 ez:size-4 ez:-translate-y-1/2 ez:text-muted ez:lg:right-6" />
      </label>
      <div className={wideGo}>
        <Button type="submit" className="ez:w-full">
          <Icon name="search" className="ez:size-5" />
          검색
        </Button>
      </div>
    </form>
  );
}
