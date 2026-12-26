import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { scriptOf } from "../../utils/writing";

const wrap = "ez:mx-auto ez:w-full ez:max-w-wrap ez:box-border ez:px-page";

const line = "ez:border-0 ez:border-solid ez:border-site-line";

export type FooterFrameProps = {
  name: string;
  legal?: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  variant?: string;
};

export function FooterFrame({ name, legal, lead, children, variant }: FooterFrameProps) {
  return (
    <footer data-slot="site-footer" data-variant={variant} className={cn(line, "ez:border-t ez:text-fg")}>
      <div className={cn(wrap, "ez:grid ez:grid-cols-2 ez:gap-x-8 ez:pt-12 ez:md:gap-y-10 ez:md:pb-10 ez:md:grid-cols-4 ez:lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]")}>
        <div className="ez:col-span-2 ez:flex ez:flex-col ez:max-md:pb-4 ez:md:col-span-4 ez:lg:col-span-1">{lead}</div>
        {children}
      </div>
      <div className={wrap}>
        <div className={cn(line, "ez:grid ez:gap-x-8 ez:gap-y-site-text ez:border-t ez:pt-4 ez:pb-10 ez:md:pt-8 ez:lg:grid-cols-[1.6fr_4fr]")}>
          <p data-el="body" data-script={scriptOf(name)} className="ez:m-0 ez:text-site-item ez:font-normal ez:text-fg ez:lg:row-span-2">{name}</p>
          {legal && <p data-el="body" data-script={scriptOf(legal)} className="ez:m-0 ez:text-site-small ez:text-muted">{legal}</p>}
          <p data-el="body" className="ez:m-0 ez:text-site-small ez:text-muted">© {name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
