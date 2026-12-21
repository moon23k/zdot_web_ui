"use client";

import NextLink from "next/link";
import { useId, useState } from "react";
import { DotLine } from "../../components/dot-line";
import { Icon } from "../../components/icon";
import { linkTarget } from "../../sections/shop/shared";
import type { FooterLink } from "../../sections/shop/types";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";

const link = "ez:text-fg ez:no-underline ez:hover:text-fg/60";

export function BrandFooter({ title, links, facts, className }: { title: string; links: FooterLink[]; facts: string[]; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <footer data-slot="brand-footer" className={className}>
      <div className="ez:border-0 ez:border-t ez:border-solid ez:border-fg/15 ez:pt-6">
        {links.length > 0 && (
          <DotLine
            className="ez:text-site-small"
            items={links.map((l) =>
              l.external ? (
                <a key={l.href} href={l.href} {...linkTarget(l)} className={cn(link, "ez:font-normal", focusRing)}>
                  {l.label}
                </a>
              ) : (
                <NextLink key={l.href} href={l.href} className={cn(link, l.strong ? "ez:font-medium" : "ez:font-normal", focusRing)}>
                  {l.label}
                </NextLink>
              ),
            )}
          />
        )}
        <div className={cn("ez:text-site-small ez:text-fg/60", links.length > 0 && "ez:mt-2")}>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((v) => !v)}
            className={cn("ez:inline-flex ez:cursor-pointer ez:items-center ez:gap-1 ez:border-0 ez:bg-transparent ez:p-0 ez:font-body ez:text-site-small ez:text-fg/60 ez:lg:hidden", focusRing)}
          >
            {title}
            <Icon name="down" size="sm" className={cn("ez:transition-transform", open && "ez:rotate-180")} />
          </button>
          <span className="ez:hidden ez:lg:inline">{title}</span>
        </div>
        <div id={id} data-fold hidden={!open} className="ez:mt-site-text ez:lg:block ez:lg:max-w-180">
          <DotLine items={facts} className="ez:text-site-small ez:text-fg/60" />
        </div>
      </div>
    </footer>
  );
}
