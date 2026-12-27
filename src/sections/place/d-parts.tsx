import NextLink from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "../../components/button";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { Photo } from "../../components/photo";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing, pcCols } from "../../utils/styles";
import { Bar, Lines } from "../kit";
import { WideFrame } from "../kit/wide";
import { LandingNavLinks } from "../landing/nav";
import { ContactLinks } from "../../components/contact-links";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { bookingLink, contactItems, contactMain, LANDING_LABEL, paragraphs, telHref, visitRows } from "../landing/shared";
import type { LandingFooterProps, LandingHeaderProps } from "../landing/types";
import type { MenuGroup } from "../template/data";
import { Won } from "../../components/price";
import { SectionTitle } from "../../components/section-title";
import { scriptOf } from "../../utils/writing";
import { linkTarget } from "../shop/shared";
import { Link } from "../../components/link";

export const glass = "ez:fx-glass";

export const hair = "ez:border-0 ez:border-solid ez:border-hairline";

export const wash = "ez:fx-aurora-wash ez:fx-round-xl ez:p-4 ez:lg:p-10";

export const card = "ez:fx-round-lg ez:overflow-hidden";

export const big = "ez:fx-round-xl ez:overflow-hidden";

const box = "ez:fx-round-md";

const quiet = cn("ez:text-muted ez:no-underline ez:hover:text-fg", focusRing);

const out = { target: "_blank", rel: "noopener noreferrer" } as const;

export type Act = { key: string; href: string; label: string; external?: boolean };

export function Go({ act, primary, size = "big" }: { act: Act; primary?: boolean; size?: "big" | "small" }) {
  return (
    <ButtonLink variant={primary ? "primary" : "glass"} size={size === "big" ? "md" : "sm"} href={act.href} {...(act.external ? out : {})} className={primary ? "ez:fx-press" : undefined}>
      {act.label}
    </ButtonLink>
  );
}

export function Head({ title, aside }: { title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="ez:flex ez:flex-wrap ez:items-end ez:justify-between ez:gap-x-6 ez:gap-y-4">
      <SectionTitle className="ez:font-display ez:text-fg">{title}</SectionTitle>
      {aside}
    </div>
  );
}

function reach(links: LandingHeaderProps["links"], phone: string | null | undefined, label: string = LANDING_LABEL.book): Act | null {
  const book = bookingLink(links);
  if (book) return { key: book.key, href: book.href, label, external: true };
  if (phone) return { key: "call", href: telHref(phone), label: LANDING_LABEL.call };
  return null;
}

export function AuroraHeader({ name, logoUrl, phone, nav, links, book }: LandingHeaderProps & { book?: string }) {
  const cta = reach(links, phone, book);
  const rest = links.filter((l) => l.key !== cta?.key);
  return (
    <header data-slot="site-header" data-variant="aurora" className="ez:relative ez:z-10">
      <div className="ez:mx-auto ez:max-w-wrap ez:px-page ez:pt-4 ez:lg:pt-6">
        <FoldRow fit={`${name}|${phone ?? ""}|${[...nav, ...links].map((n) => n.label).join("|")}`} className={cn(glass, "ez:group ez:flex ez:h-14 ez:items-center ez:gap-6 ez:rounded-full ez:pr-2 ez:pl-5 ez:text-site-body ez:lg:grid ez:lg:h-17 ez:lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] ez:lg:pr-3 ez:lg:pl-8 ez:lg:data-fold:flex ez:lg:data-fold:h-auto ez:lg:data-fold:flex-wrap ez:lg:data-fold:gap-y-0 ez:lg:data-fold:rounded-lg ez:lg:data-fold:py-2")}>
          <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:justify-self-start ez:text-site-item ez:font-normal ez:text-fg ez:no-underline", focusRing)}>
            <SiteLogo name={name} src={logoUrl} />
          </NextLink>
          <nav aria-label="주요 메뉴" className="ez:flex ez:gap-x-9 ez:whitespace-nowrap ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:w-full ez:group-data-fold:flex-wrap ez:group-data-fold:py-3">
            <LandingNavLinks items={nav} className={quiet} currentClassName="ez:text-fg" />
          </nav>
          <div className="ez:ml-auto ez:flex ez:shrink-0 ez:items-center ez:justify-end ez:gap-6 ez:whitespace-nowrap ez:lg:ml-0 ez:lg:group-data-fold:ml-auto">
            {rest.map((l) => (
              <Link key={l.key} href={l.href} {...out} variant="quiet" className="ez:max-xl:hidden">
                {l.label}
              </Link>
            ))}
            {phone && (
              <Link href={telHref(phone)} variant="quiet" className="ez:max-md:hidden">
                {phone}
              </Link>
            )}
            {cta && (
              <span data-twin="bar">
                <Go act={cta} primary size="small" />
              </span>
            )}
          </div>
        </FoldRow>
      </div>
    </header>
  );
}

export function AuroraHero({ data, variant }: SectionProps<"hero">) {
  const title = data.title?.trim() || null;
  const image = data.image ?? data.images?.[0] ?? null;
  return <WideFrame variant={variant ?? "aurora"} title={title} image={image} blank={!title && !image} />;
}

export function MenuPanel({ groups }: { groups: (MenuGroup | null)[] }) {
  return (
    <div className={wash}>
      <div className={cn("ez:grid ez:gap-x-10", pcCols(3, groups.length))}>
        {groups.map((g, i) => (
          <div key={g ? g.id ?? "rest" : i} className={cn(hair, "ez:min-w-0 ez:border-t ez:pt-6 ez:pb-4 ez:first:border-t-0 ez:md:border-t-0")}>
            {g ? (
              g.name && <h3 data-script={scriptOf(g.name)} className="ez:m-0 ez:pb-3 ez:text-site-small ez:font-normal ez:text-muted">{g.name}</h3>
            ) : (
              <span className="ez:block ez:pb-3 ez:text-site-small">
                <Bar size="short" />
              </span>
            )}
            <ul className="ez:m-0 ez:grid ez:list-none ez:p-0">
              {g
                ? g.items.map((item) => (
                    <li key={item.id} className={cn(hair, "ez:flex ez:items-baseline ez:justify-between ez:gap-3 ez:border-t ez:py-4 ez:text-site-item ez:font-normal")}>
                      <span className="ez:min-w-0">{item.name}</span>
                      <span className="ez:shrink-0"><Won value={item.price} /></span>
                    </li>
                  ))
                : [0, 1, 2].map((n) => (
                    <li key={n} className={cn(hair, "ez:flex ez:items-baseline ez:justify-between ez:gap-3 ez:border-t ez:py-4 ez:text-site-item")}>
                      <Bar size="long" />
                      <Bar size="short" />
                    </li>
                  ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AuroraIntro({ data, title, id }: SectionProps<"intro"> & { title: string; id: string }) {
  const [first, ...rest] = paragraphs(data.body);
  const image = data.image ?? data.images?.[0] ?? null;
  return (
    <section data-slot="intro" id={id} data-blank={first ? undefined : ""} className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={title} />
      <div className="ez:grid ez:items-center ez:gap-10 ez:lg:grid-cols-12 ez:lg:gap-x-6">
        <div className="ez:grid ez:min-w-0 ez:content-start ez:gap-6 ez:lg:col-span-5 ez:lg:pr-18">
          {first ? (
            <p data-el="body" className="ez:m-0 ez:whitespace-pre-line ez:text-site-heading ez:lg:text-site-page-sm">{first}</p>
          ) : (
            <>
              <Lines />
              <Lines />
            </>
          )}
          {rest.map((p, i) => (
            <p data-el="body" data-script={scriptOf(p)} key={i} className="ez:m-0 ez:whitespace-pre-line ez:text-site-body ez:leading-loose ez:text-muted">
              {p}
            </p>
          ))}
        </div>
        <div className={cn(big, "ez:min-w-0 ez:lg:col-span-7")}>
          <Photo src={image} alt="" sizes="(max-width: 1024px) 100vw, 58vw" tone={1} className="ez:aspect-4/3 ez:lg:aspect-auto ez:lg:h-120" />
        </div>
      </div>
    </section>
  );
}

export function AuroraStore({
  data,
  title,
  id,
  photo,
  extra = [],
  book,
}: SectionProps<"store_info"> & { book?: string; title: string; id: string; photo: boolean; extra?: { label: string; value: ReactNode }[] }) {
  const rows = [...visitRows(data), ...extra];
  return (
    <section data-slot="store-info" id={id} data-blank={data.address ? undefined : ""} className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={title} />
      <div className={cn(wash, "ez:grid ez:gap-4 ez:lg:grid-cols-12")}>
        <div className={cn("ez:flex ez:min-w-0 ez:flex-col", photo ? "ez:lg:col-span-5" : "ez:lg:col-span-12")}>
          <dl className={cn("ez:m-0 ez:grid", !photo && "ez:md:grid-cols-2 ez:md:gap-x-12")}>
            {rows.map((r) => (
              <div key={r.label} className={cn(hair, "ez:flex ez:items-baseline ez:justify-between ez:gap-6 ez:border-b ez:py-4")}>
                <dt className="ez:shrink-0 ez:whitespace-nowrap ez:text-muted">{r.label}</dt>
                <dd className="ez:m-0 ez:min-w-0 ez:text-right">{r.value}</dd>
              </div>
            ))}
          </dl>
          <ContactLinks look="glass" main={contactMain(data.links, data.phone, book)} items={contactItems({ phone: data.phone, map: data.href, links: data.links })} className="ez:md:mt-auto ez:md:pt-8" />
        </div>
        {photo && (
          <div className={cn(box, "ez:grid ez:min-w-0 ez:overflow-hidden ez:lg:col-span-7")}>
            <Photo src={data.image} alt="" sizes="(max-width: 1024px) 100vw, 58vw" tone={3} className="ez:aspect-4/3 ez:lg:aspect-auto ez:lg:h-full ez:lg:min-h-95" />
          </div>
        )}
      </div>
    </section>
  );
}

function Column({ name, span, flow, children }: { name: string; span: string; flow?: boolean; children: ReactNode }) {
  return (
    <div role="group" aria-label={name} className={cn("ez:grid ez:min-w-0 ez:content-start ez:text-muted", flow && "ez:max-md:flex ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1", span)}>
      {children}
    </div>
  );
}

export function AuroraFooter({ storeName, phone, hours, address, legal, business, nav, links, terms }: LandingFooterProps) {
  return (
    <footer data-slot="site-footer" data-variant="aurora" className="ez:text-fg">
      <div className="ez:mx-auto ez:max-w-wrap ez:px-page ez:pt-4 ez:pb-16">
        <div className="ez:grid ez:gap-4 ez:text-site-small ez:leading-loose ez:md:grid-cols-12 ez:md:gap-y-10 ez:md:gap-x-6">
          <div className="ez:grid ez:min-w-0 ez:content-start ez:gap-3 ez:md:col-span-4">
            <p data-el="body" data-script={scriptOf(storeName)} className="ez:m-0 ez:text-site-item ez:font-normal">{storeName}</p>
            {(address || phone || hours) && (
              <div className="ez:grid ez:content-start ez:text-muted">
                {address && <span>{address}</span>}
                {phone && (
                  <Link href={telHref(phone)} variant="quiet" className="ez:justify-self-start">
                    {phone}
                  </Link>
                )}
                {hours && <span>{hours}</span>}
              </div>
            )}
          </div>
          {(nav.length > 0 || links.length > 0) && (
            <FootFold>
            <Column name={LANDING_LABEL.links} span="ez:md:col-span-2">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} variant="quiet" className="ez:justify-self-start">
                  {n.label}
                </Link>
              ))}
              {links.map((l) => (
                <Link key={l.key} href={l.href} {...out} variant="quiet" className="ez:justify-self-start">
                  {l.label}
                </Link>
              ))}
            </Column>
            </FootFold>
          )}
          {terms.length > 0 && (
            <Column name={LANDING_LABEL.terms} flow span="ez:md:col-span-2">
              {terms.map((t) => (
                <Link key={t.href} href={t.href} {...linkTarget(t)} variant="quiet" className={cn("ez:justify-self-start", t.strong && "ez:text-fg")}>
                  {t.label}
                </Link>
              ))}
            </Column>
          )}
          <Column name={LANDING_LABEL.business} span="ez:md:col-span-4">
            {business.length > 0 ? business.map((r) => <span key={r.label}>{`${r.label} ${r.value}`}</span>) : <span>{legal}</span>}
          </Column>
        </div>
      </div>
    </footer>
  );
}
