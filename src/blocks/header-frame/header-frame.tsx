import NextLink from "next/link";
import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";
import { FoldRow } from "../site-header/fold-row";
import { SiteLogo } from "../site-header/site-logo";

const GROUND = { clear: "ez:bg-transparent", surface: "ez:bg-surface" };

const HEIGHT = { sm: "ez:lg:min-h-19", md: "ez:lg:min-h-20", lg: "ez:lg:min-h-24" };

export type HeaderFrameProps = {
  name: string;
  logoUrl?: string | null;
  menu?: ReactNode;
  fit?: string;
  nav: ReactNode;
  navClassName?: string;
  actions?: ReactNode;
  variant?: string;
  ground?: keyof typeof GROUND;
  line?: boolean;
  height?: keyof typeof HEIGHT;
};

export function HeaderFrame({ name, logoUrl, menu, fit = name, nav, navClassName, actions, variant, ground = "clear", line, height = "sm" }: HeaderFrameProps) {
  return (
    <header
      data-slot="site-header"
      data-variant={variant}
      className={cn(line && "ez:border-0 ez:border-b ez:border-solid ez:border-site-line", GROUND[ground])}
    >
      <FoldRow
        fit={fit}
        className={cn(
          "ez:group ez:mx-auto ez:grid ez:min-h-16 ez:max-w-wrap ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-6 ez:px-page",
          HEIGHT[height],
          "ez:lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] ez:lg:data-fold:grid-cols-[minmax(0,1fr)_auto] ez:lg:data-fold:gap-y-0 ez:lg:data-fold:py-2",
        )}
      >
        <div className="ez:flex ez:min-w-0 ez:max-w-full ez:items-center ez:gap-x-1 ez:justify-self-start">
          {menu}
          <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:text-site-heading ez:text-fg ez:no-underline", focusRing)}>
            <SiteLogo name={name} src={logoUrl} />
          </NextLink>
        </div>
        <nav aria-label="주요 메뉴" className={cn("ez:flex ez:min-w-0 ez:justify-center ez:gap-x-6", navClassName, "ez:overflow-hidden ez:whitespace-nowrap ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:col-span-full ez:group-data-fold:flex-wrap ez:group-data-fold:justify-start ez:group-data-fold:py-2")}>
          {nav}
        </nav>
        <div className="ez:flex ez:items-center ez:justify-self-end ez:gap-1">{actions}</div>
      </FoldRow>
    </header>
  );
}
