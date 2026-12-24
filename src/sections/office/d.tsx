import NextLink from "next/link";
import { homeHref } from "../../utils/home";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing, swipe } from "../../utils/styles";
import { Bar, Pic } from "../kit";
import { visitRows } from "../landing/parts";
import { caseHref, LANDING_LABEL, menuItems } from "../landing/shared";
import { auroraMenuLook, menuSplit, MenuPhotos } from "../landing/menu-photos";
import type { Case, MenuItem } from "../template/data";
import { AuroraHeader, AuroraHero, AuroraIntro, AuroraStore, card as photoCard, Head, wash } from "../place/d-parts";
import { OFFICE_ID, OFFICE_TITLE } from "./shared";
import type { OfficeHeaderProps } from "./types";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";

export { AuroraFooter as Footer } from "../place/d-parts";

export function Header(props: OfficeHeaderProps) {
  return <AuroraHeader {...props} book={LANDING_LABEL.consult} />;
}

const card = "ez:grid ez:min-w-0 ez:content-start ez:gap-3 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:py-4 ez:first:border-t-0 ez:md:border-t-0";

const price = "ez:m-0 ez:text-site-page-sm";

export function Hero(props: SectionProps<"hero">) {
  return <AuroraHero {...props} book={LANDING_LABEL.consult} more={{ href: homeHref(`/#${OFFICE_ID.services}`, props.context.home), label: OFFICE_TITLE.services }} />;
}

export function Menu({ data }: SectionProps<"menu">) {
  const groups = (data.groups ?? []).filter((g) => g.items.length);
  const items = menuItems(groups);
  const { pictured, listed } = menuSplit(groups);
  const rest = menuItems(listed);
  const shown: (MenuItem | null)[] = items.length ? rest : [null, null, null, null];
  return (
    <section data-slot="menu" id={OFFICE_ID.services} data-blank={items.length ? undefined : ""} className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={OFFICE_TITLE.services} />
      <MenuPhotos items={pictured} look={auroraMenuLook} />
      {shown.length > 0 && (
        <div className={wash}>
          <ul className="ez:m-0 ez:grid ez:list-none ez:gap-4 ez:p-0 ez:md:grid-cols-2 ez:lg:grid-cols-4">
            {shown.map((m, i) =>
              m ? (
                <li key={m.id} className={card}>
                  <h3 data-script={scriptOf(m.name)} className="ez:name-2 ez:m-0 ez:text-site-item ez:font-normal">{m.name}</h3>
                  {m.price && <p data-el="body" className={price}><Won value={m.price} /></p>}
                </li>
              ) : (
                <li key={i} aria-hidden="true" className={card}>
                  <span className="ez:text-site-item">
                    <Bar />
                  </span>
                  <span className="ez:text-site-page-sm">
                    <Bar size="short" />
                  </span>
                </li>
              ),
            )}
          </ul>
        </div>
      )}
    </section>
  );
}

function caseLine(c: Case): string {
  return [c.category, c.scope ?? c.meta].filter((v): v is string => Boolean(v?.trim())).join("\u00a0· ");
}

export function Cases({ data }: SectionProps<"case_grid">) {
  const cases = data.cases ?? [];
  const shown: (Case | null)[] = cases.length ? cases : [null, null, null];
  return (
    <section data-slot="case-grid" id={OFFICE_ID.cases} data-blank={cases.length ? undefined : ""} className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={OFFICE_TITLE.cases} />
      <ul className={cn("ez:m-0 ez:grid ez:list-none ez:gap-x-6 ez:gap-y-10 ez:p-0 ez:md:grid-cols-2 ez:lg:grid-cols-3 ez:max-md:*:w-71", swipe)}>
        {shown.map((c, i) => {
          if (!c)
            return (
              <li key={i} className="ez:grid ez:min-w-0 ez:content-start">
                <Pic ratio={4 / 3} tone={i} className={photoCard} />
                <span className="ez:px-1.5 ez:pt-4 ez:text-site-item">
                  <Bar size="long" />
                </span>
              </li>
            );
          const line = caseLine(c);
          return (
            <li key={c.id} className="ez:min-w-0">
              <NextLink href={caseHref(c.id)} className={cn("ez:group ez:grid ez:content-start ez:text-fg ez:no-underline", focusRing)}>
                <Pic src={c.image} ratio={4 / 3} tone={i} className={photoCard} />
                <span data-script={scriptOf(c.title)} className="ez:name-2 ez:px-1.5 ez:pt-4 ez:text-site-item ez:font-normal ez:group-hover:text-muted">{c.title}</span>
                {line && <span data-script={scriptOf(line)} className="ez:px-1.5 ez:pt-1 ez:text-site-body ez:text-muted">{line}</span>}
              </NextLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Intro(props: SectionProps<"intro">) {
  return <AuroraIntro {...props} title={OFFICE_TITLE.intro} id={OFFICE_ID.intro} />;
}

export function Store(props: SectionProps<"store_info">) {
  const shown = new Set(visitRows(props.data).map((r) => r.label));
  const extra = (props.data.company ?? []).filter((r) => !shown.has(r.label));
  return <AuroraStore {...props} book={LANDING_LABEL.consult} title={OFFICE_TITLE.contact} id={OFFICE_ID.company} photo={false} extra={extra} />;
}
