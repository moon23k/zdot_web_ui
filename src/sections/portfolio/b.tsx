import NextLink from "next/link";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { Bar, Lines, Pic } from "../kit";
import { visitRows } from "../landing/parts";
import { ContactLinks } from "../../components/contact-links";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { caseHref, contactItems, contactMain, LANDING_LABEL, paragraphs, telHref } from "../landing/shared";
import type { Case } from "../template/data";
import { PortfolioNavLinks } from "./nav";
import { PORTFOLIO_ID, PORTFOLIO_TITLE } from "./shared";
import type { PortfolioFooterProps, PortfolioHeaderProps } from "./types";
import { scriptOf } from "../../utils/writing";
import { linkTarget } from "../shop/shared";
import { Link } from "../../components/link";

const COLUMN = { no: "번호", name: "이름", category: "카테고리", area: "지역 · 규모", list: "작업 목록" } as const;

const rule = "ez:border-0 ez:border-solid ez:border-site-line";

const wrap = "ez:mx-auto ez:w-full ez:max-w-wrap ez:px-page";

const caption = "ez:grid ez:grid-cols-[auto_minmax(0,1fr)] ez:items-baseline ez:gap-x-2 ez:md:grid-cols-[minmax(0,2.5rem)_minmax(0,1fr)_auto] ez:md:gap-x-4";

const row = "ez:grid ez:grid-cols-6 ez:gap-x-4 ez:md:grid-cols-12 ez:md:gap-x-gutter";

const cell = {
  no: "ez:min-w-0 ez:truncate ez:md:col-span-2",
  name: "ez:col-span-3 ez:min-w-0 ez:truncate ez:md:col-span-4",
  category: "ez:col-span-2 ez:min-w-0 ez:truncate ez:md:col-span-2",
  area: "ez:min-w-0 ez:truncate ez:max-md:hidden ez:md:col-span-4",
};

const heading = "ez:m-0 ez:font-display ez:text-fg";

const plain = cn("ez:text-fg ez:no-underline ez:hover:text-muted", focusRing);

const quiet = cn("ez:text-muted ez:no-underline ez:hover:text-fg", focusRing);

const out = { target: "_blank", rel: "noopener noreferrer" } as const;

function serial(i: number): string {
  return String(i + 1).padStart(2, "0");
}

export function Header({ name, logoUrl, nav }: PortfolioHeaderProps) {
  const contactHash = `#${PORTFOLIO_ID.contact}`;
  const lead = nav.filter((n) => !n.href.endsWith(contactHash));
  const contact = nav.filter((n) => n.href.endsWith(contactHash));
  return (
    <header data-slot="site-header" className="ez:bg-surface">
      <div className={wrap}>
        <FoldRow fit={`${name}|${nav.map((n) => n.label).join("|")}`} className={cn(rule, "ez:group ez:flex ez:min-h-16 ez:items-center ez:gap-8 ez:border-b ez:py-4 ez:lg:py-6 ez:data-fold:flex-wrap ez:data-fold:gap-y-2")}>
          <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:text-site-item ez:font-normal ez:leading-normal ez:text-fg ez:no-underline", focusRing)}>
            <SiteLogo name={name} src={logoUrl} />
          </NextLink>
          {nav.length > 0 && (
            <nav aria-label="주요 메뉴" className="ez:ml-auto ez:flex ez:shrink-0 ez:items-center ez:gap-4 ez:whitespace-nowrap ez:text-site-body ez:group-data-fold:ml-0 ez:group-data-fold:w-full ez:group-data-fold:flex-wrap ez:md:gap-8">
              <PortfolioNavLinks items={lead} className={cn(quiet, "ez:py-1")} />
              <PortfolioNavLinks items={contact} className={cn(rule, "ez:border ez:px-4 ez:py-1 ez:text-fg ez:no-underline ez:hover:border-site-edge", focusRing)} />
            </nav>
          )}
        </FoldRow>
      </div>
    </header>
  );
}

function WorkItem({ item, index }: { item: Case | null; index: number }) {
  const line = cn(rule, caption, "ez:mt-2 ez:border-y ez:py-2 ez:text-site-body ez:leading-normal");
  if (!item) {
    return (
      <li className="ez:grid ez:min-w-0 ez:content-start">
        <Pic ratio={1.5} tone={index} />
        <span className={line}>
          <Bar size="short" />
          <Bar className="ez:max-md:order-3 ez:max-md:col-span-full" />
          <Bar size="short" />
        </span>
      </li>
    );
  }
  return (
    <li className="ez:min-w-0">
      <NextLink href={caseHref(item.id)} className={cn("ez:group ez:grid ez:content-start ez:no-underline", focusRing)}>
        <Pic src={item.image} ratio={1.5} tone={index} />
        <span className={line}>
          <span className="ez:text-muted">{serial(index)}</span>
          <span className="ez:min-w-0 ez:break-keep ez:text-fg ez:group-hover:text-muted ez:max-md:order-3 ez:max-md:col-span-full">{item.title}</span>
          <span className="ez:whitespace-nowrap ez:text-muted">{item.category}</span>
        </span>
      </NextLink>
    </li>
  );
}

function ListRow({ item, index }: { item: Case | null; index: number }) {
  const line = cn(rule, row, "ez:items-baseline ez:border-b ez:py-3");
  if (!item) {
    return (
      <li className={line}>
        <span className={cell.no}>
          <Bar size="short" />
        </span>
        <span className={cell.name}>
          <Bar size="long" />
        </span>
        <span className={cell.category}>
          <Bar size="short" />
        </span>
        <span className={cell.area}>
          <Bar />
        </span>
      </li>
    );
  }
  return (
    <li>
      <NextLink href={caseHref(item.id)} className={cn(line, "ez:group ez:no-underline", focusRing)}>
        <span className={cn(cell.no, "ez:text-muted")}>{serial(index)}</span>
        <span data-script={scriptOf(item.title)} className={cn(cell.name, "ez:text-fg ez:group-hover:text-muted")}>{item.title}</span>
        <span data-script={scriptOf(item.category)} className={cn(cell.category, "ez:text-fg")}>{item.category}</span>
        <span data-script={scriptOf(item.meta)} className={cn(cell.area, "ez:text-muted")}>{item.meta}</span>
      </NextLink>
    </li>
  );
}

export function Work({ data, context }: SectionProps<"case_grid">) {
  const cases = data.cases ?? [];
  const cards: (Case | null)[] = cases.length ? cases : [null, null, null, null];
  const rows: (Case | null)[] = cases.length ? cases : [null, null, null];
  const aside = data.intro !== undefined || data.store_info !== undefined;
  return (
    <section data-slot="case-grid" data-blank={cases.length ? undefined : ""} className="ez:grid ez:gap-y-16 ez:text-fg ez:lg:grid-cols-12 ez:lg:gap-x-gutter">
      <div className={cn("ez:grid ez:min-w-0 ez:content-start ez:gap-16", aside ? "ez:lg:col-span-8" : "ez:lg:col-span-12")}>
        <div id={PORTFOLIO_ID.work} className="ez:grid ez:min-w-0 ez:content-start ez:gap-8">
          <h2 data-el="title" className={cn(heading, "ez:flex ez:items-baseline ez:gap-1 ez:text-site-item ez:font-normal")}>
            {PORTFOLIO_TITLE.work}
            {cases.length > 0 && <span className="ez:font-body ez:text-site-small ez:font-normal ez:text-muted">{cases.length}</span>}
          </h2>
          <ul className="ez:m-0 ez:grid ez:list-none ez:gap-x-gutter ez:gap-y-12 ez:p-0 ez:max-md:grid-cols-2 ez:max-md:gap-x-3 ez:max-md:gap-y-5 ez:md:grid-cols-2">
            {cards.map((c, i) => (
              <WorkItem key={c ? c.id : i} item={c} index={i} />
            ))}
          </ul>
        </div>
        <div className="ez:grid ez:min-w-0 ez:content-start">
          <h3 className={cn(rule, heading, "ez:border-b ez:pb-4 ez:text-site-heading")}>{COLUMN.list}</h3>
          <div className={cn(rule, row, "ez:border-b ez:pt-4 ez:pb-3 ez:text-site-small ez:text-muted")}>
            <span className={cell.no}>{COLUMN.no}</span>
            <span className={cell.name}>{COLUMN.name}</span>
            <span className={cell.category}>{COLUMN.category}</span>
            <span className={cell.area}>{COLUMN.area}</span>
          </div>
          <ul className="ez:m-0 ez:grid ez:list-none ez:p-0 ez:text-site-body ez:leading-normal">
            {rows.map((c, i) => (
              <ListRow key={c ? c.id : i} item={c} index={i} />
            ))}
          </ul>
        </div>
      </div>
      {aside && (
        <div className="ez:grid ez:min-w-0 ez:content-start ez:gap-10 ez:max-lg:-order-1 ez:lg:sticky ez:lg:top-8 ez:lg:col-span-4 ez:lg:self-start">
          {data.intro !== undefined && <Intro data={data.intro} context={context} />}
          {data.store_info !== undefined && <Contact data={data.store_info} context={context} />}
        </div>
      )}
    </section>
  );
}

export function Intro({ data }: SectionProps<"intro">) {
  const body = paragraphs(data.body);
  return (
    <section data-slot="intro" id={PORTFOLIO_ID.intro} data-blank={body.length ? undefined : ""} className="ez:grid ez:min-w-0 ez:content-start ez:gap-4 ez:text-fg">
      <h2 data-el="title" className="ez:sr-only">{PORTFOLIO_TITLE.intro}</h2>
      {body.length ? (
        body.map((p, i) => (
          <p data-el="body" data-script={scriptOf(p)} key={i} className="ez:m-0 ez:whitespace-pre-line ez:text-site-item ez:font-normal ez:leading-relaxed ez:text-fg">
            {p}
          </p>
        ))
      ) : (
        <>
          <Lines />
          <Lines />
        </>
      )}
    </section>
  );
}

export function Contact({ data }: SectionProps<"store_info">) {
  return (
    <section data-slot="store-info" id={PORTFOLIO_ID.contact} data-blank={data.address ? undefined : ""} className="ez:grid ez:min-w-0 ez:content-start ez:gap-6 ez:text-fg">
      <h2 data-el="title" className="ez:sr-only">{PORTFOLIO_TITLE.contact}</h2>
      <dl className={cn(rule, "ez:m-0 ez:grid ez:border-y ez:py-2")}>
        {visitRows(data).map((r) => (
          <div key={r.label} className="ez:grid ez:grid-cols-[4.5rem_minmax(0,1fr)] ez:items-baseline ez:gap-3 ez:md:grid-cols-[minmax(0,7rem)_minmax(0,1fr)] ez:md:gap-4 ez:py-2 ez:text-site-body">
            <dt className="ez:font-normal ez:text-muted">{r.label}</dt>
            <dd className="ez:m-0 ez:min-w-0 ez:text-fg">{r.value}</dd>
          </div>
        ))}
      </dl>
      <ContactLinks main={contactMain(data.links, data.phone)} items={contactItems({ phone: data.phone, map: data.href, links: data.links })} className="ez:mt-0" />
    </section>
  );
}

export function Footer({ storeName, phone, hours, address, legal, links, terms }: PortfolioFooterProps) {
  return (
    <footer data-slot="site-footer" className="ez:text-fg">
      <div className={wrap}>
        <div className={cn(rule, "ez:border-t ez:pt-8 ez:pb-12")}>
          <div className="ez:grid ez:gap-x-gutter ez:gap-y-4 ez:md:gap-y-6 ez:text-site-small ez:leading-relaxed ez:md:grid-cols-2 ez:lg:grid-cols-12">
            <p data-el="body" className="ez:m-0 ez:font-normal ez:lg:col-span-4">{storeName}</p>
            {(address || phone || hours) && (
              <div className="ez:grid ez:min-w-0 ez:content-start ez:lg:col-span-3 ez:lg:col-start-6">
                {address && <p data-el="body" className="ez:m-0 ez:text-muted">{address}</p>}
                {phone && (
                  <a href={telHref(phone)} className={cn(plain, "ez:justify-self-start")}>
                    {phone}
                  </a>
                )}
                {hours && <p data-el="body" className="ez:m-0">{`${LANDING_LABEL.hours} ${hours}`}</p>}
              </div>
            )}
            {links.length > 0 && (
              <FootFold>
              <ul className="ez:m-0 ez:grid ez:min-w-0 ez:list-none ez:content-start ez:p-0 ez:lg:col-span-2 ez:lg:col-start-9">
                {links.map((l) => (
                  <li key={l.key}>
                    <a href={l.href} {...out} className={plain}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              </FootFold>
            )}
            <nav aria-label={LANDING_LABEL.terms} className="ez:flex ez:min-w-0 ez:flex-wrap ez:gap-x-4 ez:gap-y-1 ez:md:grid ez:md:gap-0 ez:md:content-start ez:lg:col-span-2 ez:lg:col-start-11 ez:lg:justify-items-end">
              {terms.map((t) => (
                <Link key={t.href} href={t.href} {...linkTarget(t)} variant="quiet" className={t.strong ? "ez:text-fg" : undefined}>
                  {t.label}
                </Link>
              ))}
            </nav>
          </div>
          <p data-el="body" data-script={scriptOf(legal)} className="ez:m-0 ez:mt-4 ez:md:mt-12 ez:max-w-225 ez:text-site-small ez:leading-relaxed ez:text-muted">{legal}</p>
        </div>
      </div>
    </footer>
  );
}
