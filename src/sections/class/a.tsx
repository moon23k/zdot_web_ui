import NextLink from "next/link";
import type { ReactNode } from "react";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { ContactLinks } from "../../components/contact-links";
import { EmptyState } from "../../components/empty-state";
import { Icon } from "../../components/icon";
import { MoreLink } from "../../components/more-link";
import { Photo } from "../../components/photo";
import { StarRow } from "../../components/star-row";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing, textLink } from "../../utils/styles";
import { Bar, BlankPrice, BlankStars, Lines } from "../kit";
import { contactItems } from "../landing/shared";
import { lastOdd, linkTarget, ROW_ITEM } from "../shop/shared";
import { StoreMap } from "../../blocks/store-map";
import type { FooterLink } from "../shop/types";
import type { ClassCard, Session } from "../template/data";
import { ClassNavLinks } from "./nav";
import { CLASS_TITLE, CLASSES_HREF, SCHEDULE_HREF, sessionView } from "./shared";
import type { ClassFooterProps, ClassHeaderProps, ClassListProps } from "./types";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";

const bleed = "ez:mx-[calc(50%-50vw)]";

const line = "ez:border-0 ez:border-solid ez:border-site-line";

const link = cn(textLink, "ez:font-normal ez:text-site-body");

const body = "ez:mt-site-title";

const row = "ez:-mx-gutter-half ez:flex ez:flex-wrap ez:justify-center ez:gap-y-row";

const cell = cn(ROW_ITEM[3], "ez:px-gutter-half");

function Head({ title, href, align = "center" }: { title: string; href?: string; align?: "center" | "start" }) {
  return (
    <div className={cn("ez:relative ez:grid", align === "center" ? "ez:justify-items-center ez:text-center" : "ez:justify-items-start")}>
      <h2 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:font-display ez:text-site-heading ez:lg:text-site-title">{title}</h2>
      {href && (
        <MoreLink head href={href} className="ez:absolute ez:top-1/2 ez:right-0 ez:-translate-y-1/2 ez:md:hidden">
          {CLASS_TITLE.more}
        </MoreLink>
      )}
    </div>
  );
}

function Foot({ href }: { href: string }) {
  return (
    <div className="ez:mt-12 ez:flex ez:justify-center ez:max-md:hidden ez:lg:mt-16">
      <MoreLink href={href}>{CLASS_TITLE.more}</MoreLink>
    </div>
  );
}

function spec(c: ClassCard): string {
  return [c.length && `${CLASS_TITLE.length} ${c.length}`, c.capacity != null && `${CLASS_TITLE.capacity} ${c.capacity}명`].filter(Boolean).join(" · ");
}

function tagged(classes: ClassCard[]): boolean {
  return classes.some((c) => c.kind || c.sample);
}

function Card({ c, preload, tags }: { c: ClassCard; preload?: boolean; tags: boolean }) {
  const detail = spec(c);
  const labels = [c.kind, c.sample && "예시"].filter(Boolean).join(" · ");
  return (
    <NextLink href={c.href ?? CLASSES_HREF} data-slot="class-card" data-sample={c.sample || undefined} className={cn("ez:group ez:grid ez:min-w-0 ez:grid-cols-1 ez:content-start ez:text-fg ez:no-underline", focusRing)}>
      <Photo src={c.image} alt={c.name} preload={preload} sizes="(max-width: 768px) 50vw, 440px" className="ez:aspect-[4/5]" />
      <span className="ez:grid ez:justify-items-center ez:pt-5 ez:text-center ez:lg:pt-6">
        {tags && <span className="ez:mb-3 ez:block ez:h-4 ez:text-site-small ez:leading-none ez:text-muted">{labels}</span>}
        <span data-script={scriptOf(c.name)} className="ez:name-2 ez:text-site-body ez:font-normal ez:underline-offset-4 ez:group-hover:underline ez:lg:text-site-item">{c.name}</span>
        {detail && <span data-script={scriptOf(detail)} className="ez:mt-site-text ez:text-site-body ez:text-muted">{detail}</span>}
        {c.price && <span className="ez:mt-site-text ez:text-site-body"><Won value={c.price} /></span>}
        {c.next && <span data-script={scriptOf(c.next)} className="ez:mt-site-text ez:text-site-body ez:text-muted">{c.next}</span>}
      </span>
    </NextLink>
  );
}

function BlankCard({ tone }: { tone: number }) {
  return (
    <div className="ez:grid ez:min-w-0 ez:content-start">
      <Photo src={null} alt="" tone={tone} className="ez:aspect-[4/5]" />
      <span className="ez:grid ez:justify-items-center ez:gap-2 ez:pt-5 ez:text-center ez:lg:pt-6">
        <span className="ez:mt-6 ez:text-site-item">
          <Bar />
        </span>
        <span className="ez:text-site-body">
          <Bar size="short" />
        </span>
        <BlankPrice className="ez:font-normal ez:text-site-body" />
      </span>
    </div>
  );
}

function SessionRow({ s }: { s: Session }) {
  const v = sessionView(s);
  const meta = [v.kind, v.length, v.count].filter(Boolean).join(" · ");
  const seats = (
    <span className="ez:text-site-body ez:text-muted">{v.seats}</span>
  );
  return (
    <li
      data-slot="session-row"
      data-full={v.full || undefined}
      className={cn(
        line,
        "ez:grid ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-x-4 ez:gap-y-site-text ez:border-b ez:px-2 ez:py-5 ez:text-site-body ez:lg:grid-cols-[15fr_11fr_56fr_15fr_14fr_11fr] ez:lg:gap-6 ez:lg:py-6",
        v.full ? "ez:text-muted" : "ez:text-fg",
      )}
    >
      <span className="ez:col-span-2 ez:flex ez:items-baseline ez:gap-x-2.5 ez:lg:col-span-1">
        <span className="ez:text-site-item ez:font-normal ez:leading-none ez:lg:text-site-rank">{v.date}</span>
        {v.day && <span className="ez:text-site-body ez:text-muted">{v.day}</span>}
        <span className="ez:lg:hidden">{v.time}</span>
      </span>
      <span className="ez:max-lg:hidden">{v.time}</span>
      <span className="ez:grid ez:min-w-0 ez:gap-site-text">
        <span data-script={scriptOf(v.name)} className="ez:text-site-item ez:font-normal">{v.name}</span>
        {meta && <span data-script={scriptOf(meta)} className="ez:text-site-note ez:text-muted">{meta}</span>}
        {v.seats && <span className="ez:lg:hidden">{seats}</span>}
      </span>
      <span className="ez:max-lg:hidden">{seats}</span>
      <span className="ez:flex ez:flex-col ez:items-end ez:gap-site-text ez:lg:contents">
        <span className="ez:text-right"><Won value={v.price} /></span>
        <span className="ez:text-right">
          {!v.full && (
            <NextLink href={v.href} aria-label={`${v.name} ${v.date} ${v.time} ${CLASS_TITLE.book}`} className={cn(link, focusRing)}>
              {CLASS_TITLE.book}
            </NextLink>
          )}
        </span>
      </span>
    </li>
  );
}

function BlankRow() {
  return (
    <li className={cn(line, "ez:grid ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-x-4 ez:gap-y-site-text ez:border-b ez:px-2 ez:py-5 ez:lg:grid-cols-[15fr_11fr_56fr_15fr_14fr_11fr] ez:lg:gap-6 ez:lg:py-6")}>
      <span className="ez:col-span-2 ez:text-site-rank ez:lg:col-span-1">
        <Bar size="short" />
      </span>
      <span className="ez:max-lg:hidden">
        <Bar size="short" />
      </span>
      <span className="ez:grid ez:gap-site-text ez:text-site-item">
        <Bar />
        <span className="ez:text-site-note">
          <Bar size="short" />
        </span>
      </span>
      <span className="ez:max-lg:hidden">
        <Bar size="short" />
      </span>
      <span className="ez:text-right">
        <BlankPrice className="ez:font-normal" />
      </span>
      <span className="ez:max-lg:hidden" />
    </li>
  );
}

function Rows({ sessions }: { sessions: Session[] }) {
  return (
    <ul className={cn(line, "ez:m-0 ez:list-none ez:border-t ez:p-0")}>
      {sessions.length ? sessions.map((s) => <SessionRow key={s.id} s={s} />) : [0, 1, 2].map((i) => <BlankRow key={i} />)}
    </ul>
  );
}

export function Header({ name, logoUrl, nav, links, menu }: ClassHeaderProps) {
  return (
    <header data-slot="site-header" data-variant="float" className="ez:bg-surface">
      <div className={cn(line, "ez:border-b")}>
        <FoldRow fit={`${name}|${[nav.classes, ...nav.anchors].map((n) => n.label).join("|")}`} className="ez:group ez:mx-auto ez:grid ez:min-h-16 ez:max-w-wrap ez:grid-cols-[auto_minmax(0,1fr)_auto] ez:items-center ez:gap-x-3 ez:px-page ez:lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] ez:lg:gap-x-6 ez:lg:data-fold:grid-cols-[minmax(0,1fr)_auto] ez:lg:data-fold:gap-y-0 ez:lg:data-fold:py-2">
          {menu ?? <span className="ez:lg:hidden" />}
          <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:gap-8 ez:overflow-hidden ez:whitespace-nowrap ez:text-site-body ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:col-span-full ez:group-data-fold:flex-wrap">
            <ClassNavLinks items={[nav.classes, ...nav.anchors]} className="ez:py-2 ez:text-fg ez:no-underline" currentClassName="ez:font-medium" />
          </nav>
          <NextLink
            data-script={scriptOf(name)}
            href="/"
            className={cn(
              "ez:min-w-0 ez:max-w-full ez:font-display ez:text-site-heading ez:leading-none ez:text-fg ez:no-underline ez:lg:justify-self-center ez:lg:text-center ez:lg:text-site-logo ez:lg:group-data-fold:justify-self-start ez:lg:group-data-fold:text-left",
              focusRing,
            )}
          >
            <SiteLogo name={name} src={logoUrl} />
          </NextLink>
          <div className="ez:flex ez:items-center ez:justify-end ez:gap-1 ez:whitespace-nowrap">
            <NextLink href={links.orders.href} aria-label={links.orders.label} className={cn("ez:inline-flex ez:size-11 ez:items-center ez:justify-center ez:text-fg ez:no-underline", focusRing)}>
              <Icon name="calendar" size="lg" />
            </NextLink>
            <NextLink href={links.account.href} aria-label={links.account.label} className={cn("ez:inline-flex ez:size-11 ez:items-center ez:justify-center ez:text-fg ez:no-underline", focusRing)}>
              <Icon name="user" size="lg" />
            </NextLink>
          </div>
        </FoldRow>
      </div>
    </header>
  );
}

export function Hero({ data }: SectionProps<"hero">) {
  const title = data.title?.trim() || null;
  const image = data.image ?? data.images?.[0] ?? null;
  const sub = title ? data.sub?.trim() || null : null;
  const blank = !title && !image;
  const over = Boolean(image);
  return (
    <section
      data-slot="hero"
      data-variant={over ? "full" : "plain"}
      data-blank={blank ? "" : undefined}
      data-bleed=""
      className={cn("ez:relative ez:h-130 ez:overflow-hidden ez:lg:h-195", bleed)}
    >
      <Photo src={image} alt="" preload sizes="100vw" tone={0} className="ez:absolute ez:inset-0 ez:aspect-auto ez:h-full ez:rounded-none" />
      {over && <span aria-hidden="true" className="ez:absolute ez:inset-x-0 ez:top-0 ez:h-32 ez:bg-linear-to-b ez:from-surface/85 ez:to-transparent ez:lg:h-50" />}
      {title && over && <span aria-hidden="true" className="ez:absolute ez:inset-x-0 ez:bottom-0 ez:h-3/5 ez:bg-linear-to-t ez:from-surface/90 ez:via-surface/60 ez:to-transparent" />}
      {title && (
        <div className="ez:absolute ez:inset-x-0 ez:bottom-12 ez:mx-auto ez:max-w-wrap ez:px-page ez:lg:bottom-37.5">
          <div className="ez:flex ez:flex-col ez:items-start ez:gap-5 ez:text-fg ez:lg:gap-8">
            <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:max-w-4xl ez:font-display ez:text-site-page-sm ez:text-balance ez:md:text-site-page ez:lg:text-site-display-lg">{title}</h1>
            {sub && (
              <p data-el="body" data-slot="hero-sub" className="ez:m-0 ez:max-w-xl ez:text-site-body">
                {sub}
              </p>
            )}
            <MoreLink href={data.href ?? CLASSES_HREF}>{CLASS_TITLE.view}</MoreLink>
          </div>
        </div>
      )}
    </section>
  );
}

export function Classes({ data }: SectionProps<"class_list">) {
  const classes = (data.classes ?? []).slice(0, 3);
  const count = classes.length || 3;
  const tags = tagged(classes);
  return (
    <section data-slot="class-list" id="classes" data-blank={classes.length ? undefined : ""} className="ez:grid ez:text-fg">
      <Head title={CLASS_TITLE.classes} href={classes.length ? CLASSES_HREF : undefined} />
      <div className={cn(body, row)}>
        {classes.length
          ? classes.map((c, i) => (
              <div key={c.id} className={cn(cell, lastOdd(i, count, 3))}>
                <Card c={c} tags={tags} />
              </div>
            ))
          : [0, 1, 2].map((i) => (
              <div key={i} className={cn(cell, lastOdd(i, count, 3))}>
                <BlankCard tone={i} />
              </div>
            ))}
      </div>
      {classes.length > 0 && <Foot href={CLASSES_HREF} />}
    </section>
  );
}

export function Studio({ data, context }: SectionProps<"photo_band">) {
  const image = data.images?.[1] ?? data.image ?? data.images?.[0] ?? null;
  const name = context.storeName?.trim() || null;
  const intro = data.body?.trim() || null;
  return (
    <section data-slot="photo-band" data-blank={image ? undefined : ""} data-bleed="" className={cn("ez:grid ez:bg-surface-alt ez:text-fg ez:lg:grid-cols-2", bleed)}>
      <Photo src={image} alt="" sizes="(max-width: 1024px) 100vw, 50vw" tone={1} className="ez:aspect-[4/5] ez:rounded-none ez:lg:aspect-auto ez:lg:h-225" />
      <div className="ez:flex ez:flex-col ez:items-start ez:justify-center ez:gap-6 ez:px-page ez:py-16 ez:lg:gap-8 ez:lg:px-30 ez:lg:py-20">
        {image && name ? (
          <p data-el="body" data-script={scriptOf(name)} className="ez:m-0 ez:font-display ez:text-site-name ez:wrap-break-word ez:lg:text-site-page">{name}</p>
        ) : (
          <span className="ez:w-full ez:max-w-100 ez:text-site-name">
            <Bar size="long" strong block />
          </span>
        )}
        {intro ? (
          <p data-el="body" data-script={scriptOf(intro)} data-slot="studio-intro" className="ez:m-0 ez:max-w-130 ez:text-site-body ez:leading-relaxed ez:whitespace-pre-line">
            {intro}
          </p>
        ) : (
          <span className="ez:w-full ez:max-w-100 ez:text-site-body">
            <Lines />
          </span>
        )}
        {image && (
          <MoreLink href={CLASSES_HREF}>{CLASS_TITLE.view}</MoreLink>
        )}
      </div>
    </section>
  );
}

export function Schedule({ data }: SectionProps<"class_schedule">) {
  const sessions = (data.sessions ?? []).slice(0, 6);
  return (
    <section data-slot="class-schedule" id="schedule" data-blank={sessions.length ? undefined : ""} className="ez:grid ez:text-fg">
      <Head title={CLASS_TITLE.schedule} />
      <div className={body}>
        <Rows sessions={sessions} />
      </div>
      {sessions.length > 0 && (
        <div className="ez:mt-12 ez:flex ez:justify-center ez:lg:mt-16">
          <NextLink href={SCHEDULE_HREF} className={cn(link, focusRing)}>
            {CLASS_TITLE.scheduleAll}
          </NextLink>
        </div>
      )}
    </section>
  );
}

export function Story({ data, context }: SectionProps<"testimonial">) {
  const first = data.items?.[0];
  const quote = data.quote?.trim();
  const review = quote
    ? { body: quote, name: data.name ?? null, rating: null, product: null }
    : first
      ? { body: first.body, name: first.name, rating: first.rating, product: first.product ?? null }
      : null;
  const course = review?.product ? context.products.find((p) => p.id === review.product)?.name : undefined;
  const who = [review?.name, course].filter(Boolean).join(" · ");
  return (
    <section data-slot="testimonial" id="reviews" data-blank={review ? undefined : ""} data-bleed="" className={cn("ez:bg-surface-alt ez:px-page ez:py-16 ez:text-center ez:text-fg ez:lg:py-24", bleed)}>
      <h2 data-el="title" className="ez:sr-only">{CLASS_TITLE.reviews}</h2>
      {review ? (
        <figure className="ez:m-0 ez:mx-auto ez:grid ez:max-w-215 ez:justify-items-center ez:gap-6 ez:lg:gap-8">
          {review.rating != null && <StarRow rating={review.rating} className="ez:gap-x-1.5 ez:text-muted" />}
          <blockquote data-script={scriptOf(review.body)} className="ez:m-0 ez:line-clamp-5 ez:font-display ez:text-site-heading ez:text-balance ez:lg:text-site-name">{review.body}</blockquote>
          {who && <figcaption data-script={scriptOf(who)} className="ez:text-site-body ez:text-muted">{who}</figcaption>}
        </figure>
      ) : (
        <div aria-hidden="true" className="ez:mx-auto ez:grid ez:max-w-150 ez:justify-items-center ez:gap-6 ez:lg:gap-8">
          <BlankStars />
          <Lines strong className="ez:justify-items-center ez:text-site-figure-lg" />
          <span className="ez:text-site-body">
            <Bar size="short" />
          </span>
        </div>
      )}
    </section>
  );
}

export function Location({ data, context }: SectionProps<"location">) {
  const address = data.address?.trim() || null;
  const rows: [string, ReactNode][] = address
    ? [
        [CLASS_TITLE.address, address],
        ...(data.hours ? [[CLASS_TITLE.hours, data.hours] as [string, ReactNode]] : []),
        ...(data.phone
          ? [
              [
                CLASS_TITLE.phone,
                <a key="tel" href={`tel:${data.phone}`} className={cn("ez:text-fg ez:no-underline ez:underline-offset-4 ez:hover:underline", focusRing)}>
                  {data.phone}
                </a>,
              ] as [string, ReactNode],
            ]
          : []),
      ]
    : [
        [CLASS_TITLE.address, <Bar key="a" size="long" />],
        [CLASS_TITLE.hours, <Bar key="h" />],
        [CLASS_TITLE.phone, <Bar key="p" />],
      ];
  return (
    <section data-slot="location" id="location" data-blank={address ? undefined : ""} className="ez:grid ez:items-start ez:gap-x-gutter ez:gap-y-10 ez:text-fg ez:lg:grid-cols-2">
      <StoreMap address={address} lat={data.lat} lng={data.lng} name={context.storeName} logo={address ? context.logo : null} href={address ? data.href : null} className="ez:lg:aspect-auto ez:lg:h-130" />
      <div className="ez:grid ez:content-start ez:gap-10 ez:lg:gap-12 ez:lg:pt-6 ez:lg:pl-18">
        <Head title={CLASS_TITLE.location} align="start" />
        <dl className="ez:m-0 ez:grid ez:grid-cols-[auto_minmax(0,1fr)] ez:gap-x-10 ez:gap-y-5">
          {rows.map(([label, value]) => (
            <div key={label} className="ez:contents">
              <dt className="ez:text-site-body ez:text-muted">{label}</dt>
              <dd className="ez:m-0 ez:text-site-body ez:leading-relaxed">{value}</dd>
            </div>
          ))}
        </dl>
        {address && <ContactLinks items={contactItems({ phone: data.phone, map: data.href, mapLabel: CLASS_TITLE.map })} className="ez:my-0" />}
      </div>
    </section>
  );
}

function FooterNav({ title, items }: { title: string; items: FooterLink[] }) {
  return (
    <nav aria-label={title} className="ez:grid ez:content-start ez:gap-4 ez:lg:gap-5">
      <span data-script={scriptOf(title)} className="ez:text-site-note ez:text-muted ez:max-md:hidden">{title}</span>
      <ul className="ez:m-0 ez:grid ez:list-none ez:gap-1 ez:p-0">
        {items.map((l) => (
          <li key={l.href} className="ez:text-site-body ez:leading-loose">
            <NextLink href={l.href} className={cn("ez:text-fg ez:no-underline ez:underline-offset-4 ez:hover:underline", l.strong && "ez:font-medium", focusRing)}>
              {l.label}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer({ storeName, phone, hours, legal, classes, guide, account, terms }: ClassFooterProps) {
  return (
    <footer data-slot="site-footer" data-variant="editorial" className={cn(line, "ez:border-t ez:text-fg")}>
      <div className="ez:mx-auto ez:max-w-wrap ez:px-page ez:pt-16 ez:pb-10 ez:lg:pt-24 ez:lg:pb-12">
        <p data-el="body" data-script={scriptOf(storeName)} className="ez:m-0 ez:mb-4 ez:font-display ez:md:mb-12 ez:text-site-name ez:wrap-break-word ez:md:text-site-display ez:lg:mb-20 ez:lg:text-site-hero">{storeName}</p>
        <div className="ez:grid ez:grid-cols-2 ez:gap-x-gutter ez:max-md:gap-y-0 ez:md:gap-y-10 ez:md:pb-12 ez:md:grid-cols-[7fr_5fr_5fr_5fr] ez:lg:pb-16">
          <div className="ez:col-span-2 ez:grid ez:content-start ez:gap-4 ez:max-md:pb-4 ez:md:col-span-1 ez:lg:gap-5">
            <span className="ez:text-site-note ez:text-muted">{CLASS_TITLE.center}</span>
            {(phone || hours) && (
              <div className="ez:grid ez:gap-site-text">
                {phone && (
                  <a href={`tel:${phone}`} className={cn("ez:font-display ez:text-site-counter ez:text-fg ez:no-underline ez:lg:text-site-name", focusRing)}>
                    {phone}
                  </a>
                )}
                {hours && <span data-script={scriptOf(hours)} className="ez:text-site-body ez:text-muted">{hours}</span>}
              </div>
            )}
          </div>
          <FootFold title={CLASS_TITLE.classes}>
            <FooterNav title={CLASS_TITLE.classes} items={classes} />
          </FootFold>
          <FootFold title="이용 안내">
            <FooterNav title="이용 안내" items={guide} />
          </FootFold>
          <FootFold title="마이페이지">
            <FooterNav title="마이페이지" items={account} />
          </FootFold>
        </div>
        <div className={cn(line, "ez:grid ez:gap-4 ez:border-t ez:pt-3 ez:md:gap-6 ez:md:pt-8 ez:md:grid-cols-[minmax(0,1fr)_auto]")}>
          <div className="ez:grid ez:gap-4">
            {terms.length > 0 && (
              <nav aria-label="약관" className="ez:flex ez:flex-wrap ez:gap-x-4 ez:gap-y-1 ez:text-site-body ez:md:gap-x-6 ez:md:gap-y-2">
                {terms.map((l) => (
                  <NextLink key={l.href} href={l.href} {...linkTarget(l)} className={cn("ez:text-fg ez:no-underline ez:underline-offset-4 ez:hover:underline", l.strong && "ez:font-medium", focusRing)}>
                    {l.label}
                  </NextLink>
                ))}
              </nav>
            )}
            <p data-el="body" data-script={scriptOf(legal)} className="ez:m-0 ez:max-w-225 ez:text-site-note ez:leading-relaxed ez:text-muted">{legal}</p>
          </div>
          <span className="ez:text-site-note ez:text-muted">© {storeName}</span>
        </div>
      </div>
    </footer>
  );
}

function Crumbs({ items }: { items: ClassListProps["crumbs"] }) {
  return (
    <nav aria-label="현재 위치" className="ez:flex ez:flex-wrap ez:items-center ez:justify-center ez:gap-x-2.5 ez:text-site-note ez:text-muted">
      {items.map((c, i) => (
        <span key={c.href} className="ez:flex ez:items-center ez:gap-x-2.5">
          {i > 0 && <span aria-hidden="true">/</span>}
          {i === items.length - 1 ? (
            <span aria-current="page">{c.label}</span>
          ) : (
            <NextLink href={c.href} className={cn("ez:text-muted ez:no-underline ez:hover:text-fg", focusRing)}>
              {c.label}
            </NextLink>
          )}
        </span>
      ))}
    </nav>
  );
}

export function List({ view, title, count, crumbs, tabs, sorts, classes, sessions, links, search, emptyHref }: ClassListProps) {
  const schedule = view === "schedule";
  const empty = schedule ? !sessions.length : !classes.length;
  const tags = tagged(classes);
  return (
    <div data-slot="class-catalog" data-view={view} className="ez:grid ez:grid-cols-1 ez:text-fg">
      <div className="ez:grid ez:justify-items-center ez:text-center">
        <div className="ez:max-md:hidden">
          <Crumbs items={crumbs} />
        </div>
        <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:font-display ez:text-site-page-sm ez:md:mt-3 ez:lg:text-site-display-md">{title}</h1>
        {search && <div className="ez:mt-site-title ez:w-full ez:max-w-130 ez:text-left">{search}</div>}
      </div>
      <div data-slot="catalog-bar" className={cn(line, "ez:mt-4 ez:flex ez:flex-wrap ez:items-center ez:justify-between ez:gap-x-10 ez:border-b ez:text-site-body ez:md:mt-6 ez:md:border-t")}>
        {tabs.length > 1 ? (
          <nav aria-label={CLASS_TITLE.kinds} className={cn(line, "ez:flex ez:min-w-0 ez:gap-x-7 ez:overflow-x-auto ez:whitespace-nowrap ez:max-md:w-full ez:max-md:justify-center ez:max-md:border-b")}>
            {tabs.map((t) => (
              <NextLink
                key={t.href}
                href={t.href}
                aria-current={t.on ? "page" : undefined}
                className={cn("ez:inline-flex ez:min-h-11 ez:items-center ez:gap-x-1.5 ez:no-underline ez:hover:text-fg ez:md:min-h-13", t.on ? "ez:font-medium ez:text-fg" : "ez:text-muted", focusRing)}
              >
                {t.label}
                {t.count != null && <span className="ez:text-site-small ez:font-normal ez:text-muted">{t.count}</span>}
              </NextLink>
            ))}
          </nav>
        ) : schedule ? (
          <span className="ez:inline-flex ez:min-h-11 ez:items-center ez:text-muted ez:md:min-h-13">
            {CLASS_TITLE.scheduleShort}&nbsp;<b className="ez:font-medium ez:text-fg">{sessions.length}</b>개
          </span>
        ) : count != null ? (
          <span className="ez:inline-flex ez:min-h-11 ez:items-center ez:text-muted ez:md:min-h-13">
            {CLASS_TITLE.classes}&nbsp;<b className="ez:font-medium ez:text-fg">{count}</b>개
          </span>
        ) : (
          <span />
        )}
        {!schedule && sorts.length > 0 && (
          <nav aria-label="정렬" className="ez:flex ez:min-w-0 ez:gap-x-6 ez:overflow-x-auto ez:whitespace-nowrap ez:max-md:w-full ez:max-md:justify-center ez:max-md:text-site-small ez:md:gap-x-7">
            {sorts.map((s) => (
              <NextLink
                key={s.href}
                href={s.href}
                aria-current={s.on ? "true" : undefined}
                className={cn("ez:inline-flex ez:min-h-11 ez:items-center ez:no-underline ez:hover:text-fg ez:md:min-h-13", s.on ? "ez:font-medium ez:text-fg" : "ez:text-muted", focusRing)}
              >
                {s.label}
              </NextLink>
            ))}
          </nav>
        )}
      </div>
      <div className="ez:mt-6 ez:md:mt-8">
        {empty ? (
          <EmptyState title={schedule ? "예정된 일정 없음" : "클래스 없음"} action={emptyHref ? { label: CLASS_TITLE.all, href: emptyHref } : undefined} />
        ) : schedule ? (
          <Rows sessions={sessions} />
        ) : (
          <div className="ez:grid ez:grid-cols-2 ez:gap-x-gutter ez:gap-y-row ez:lg:grid-cols-3">
            {classes.map((c, i) => (
              <Card key={c.id} c={c} preload={i < 3} tags={tags} />
            ))}
          </div>
        )}
      </div>
      <div className="ez:mt-12 ez:flex ez:justify-center ez:lg:mt-16">
        <NextLink href={schedule ? links.classes : links.schedule} className={cn(link, focusRing)}>
          {schedule ? CLASS_TITLE.all : CLASS_TITLE.scheduleAll}
        </NextLink>
      </div>
    </div>
  );
}
