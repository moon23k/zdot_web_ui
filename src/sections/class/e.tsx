import NextLink from "next/link";
import type { ReactNode } from "react";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { ButtonLink } from "../../components/button";
import { ContactLinks } from "../../components/contact-links";
import { EmptyState } from "../../components/empty-state";
import { Icon } from "../../components/icon";
import { MoreLink } from "../../components/more-link";
import { Photo } from "../../components/photo";
import { STAR_PATH } from "../../components/star-row";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing, swipe } from "../../utils/styles";
import { Bar, BlankPrice, BlankStars, Lines } from "../kit";
import { contactItems } from "../landing/shared";
import { fillCols, linkTarget } from "../shop/shared";
import type { FooterLink } from "../shop/types";
import { StoreMap } from "../../blocks/store-map";
import type { ClassCard, Session } from "../template/data";
import { DayStrip, SessionGroups } from "./e-days";
import { ClassNavLinks } from "./nav";
import { bookable, CLASS_TITLE, CLASSES_HREF, mapHref, SCHEDULE_HREF, sessionView } from "./shared";
import type { ClassFooterProps, ClassHeaderProps, ClassListProps } from "./types";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";
import { ReviewMeta, ReviewPhotos } from "../../blocks/review-card";

const bleed = "ez:mx-[calc(50%-50vw)]";

const wrap = "ez:mx-auto ez:w-full ez:max-w-wrap ez:box-border ez:px-page";

const frame = "ez:overflow-hidden ez:rounded-lg ez:border ez:border-solid";

const panel = "ez:fx-round-md ez:overflow-hidden ez:border ez:border-solid";

const title = "ez:m-0 ez:text-site-section ez:text-fg ez:lg:text-site-page";

const more = cn("ez:inline-flex ez:shrink-0 ez:items-center ez:gap-x-1.5 ez:text-site-small ez:text-site-off ez:no-underline ez:hover:text-fg", focusRing);

const topLink = cn("ez:relative ez:inline-flex ez:size-11 ez:items-center ez:justify-center ez:text-site-body ez:text-muted ez:no-underline ez:hover:text-fg", focusRing);

const price = "ez:text-site-body ez:whitespace-nowrap ez:text-fg";

function Head({ text, aside }: { text: string; aside?: ReactNode }) {
  return (
    <div className="ez:mb-site-title ez:flex ez:flex-wrap ez:items-baseline ez:justify-between ez:gap-x-8 ez:gap-y-3">
      <h2 data-el="title" data-script={scriptOf(text)} className={title}>{text}</h2>
      {aside}
    </div>
  );
}

function More({ href, label }: { href: string; label: string }) {
  return (
    <NextLink href={href} className={more}>
      {label}
      <Icon name="right" size="sm" />
    </NextLink>
  );
}

export function Header({ name, logoUrl, nav, links }: ClassHeaderProps) {
  return (
    <header data-slot="site-header" data-variant="float" className="ez:bg-surface ez:text-fg">
      <FoldRow fit={`${name}|${[nav.classes, ...nav.anchors].map((n) => n.label).join("|")}`} className={cn(wrap, "ez:group ez:flex ez:h-16 ez:items-center ez:gap-6 ez:lg:h-22 ez:lg:gap-0 ez:lg:data-fold:h-auto ez:lg:data-fold:flex-wrap ez:lg:data-fold:py-2")}>
        <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:text-site-heading ez:text-fg ez:no-underline ez:lg:min-w-51 ez:lg:shrink-0", focusRing)}>
          <SiteLogo name={name} src={logoUrl} />
        </NextLink>
        <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:gap-x-9 ez:overflow-hidden ez:whitespace-nowrap ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:w-full ez:group-data-fold:flex-wrap ez:group-data-fold:py-2">
          <ClassNavLinks
            items={[nav.classes, ...nav.kinds, ...nav.anchors]}
            className={cn("ez:text-site-body ez:text-muted ez:no-underline ez:hover:text-fg", focusRing)}
            currentClassName="ez:text-fg"
          />
        </nav>
        <div className="ez:ml-auto ez:flex ez:shrink-0 ez:items-center ez:gap-1 ez:lg:pl-6">
          <NextLink href={links.search} aria-label={CLASS_TITLE.search} className={topLink}>
            <Icon name="search" />
          </NextLink>
          <NextLink href={links.orders.href} aria-label={links.orders.label} className={topLink}>
            <Icon name="calendar" />
          </NextLink>
          <NextLink href={links.account.href} aria-label={links.account.label} className={topLink}>
            <Icon name="user" />
          </NextLink>
          <ButtonLink href={SCHEDULE_HREF} size="sm" className="ez:ml-3 ez:max-lg:hidden">
            {CLASS_TITLE.book}
          </ButtonLink>
        </div>
      </FoldRow>
    </header>
  );
}

function FooterColumn({ heading, items, terms, className }: { heading: string; items: FooterLink[]; terms?: boolean; className?: string }) {
  return (
    <nav aria-label={heading} className={cn("ez:grid ez:content-start ez:gap-4 ez:lg:col-span-2", className)}>
      <span data-script={scriptOf(heading)} className="ez:text-site-small ez:text-muted ez:max-md:hidden">{heading}</span>
      <ul className={cn("ez:m-0 ez:grid ez:list-none ez:gap-2 ez:p-0 ez:text-site-small", terms && "ez:max-md:flex ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1")}>
        {items.map((l) => (
          <li key={l.href}>
            <NextLink href={l.href} {...linkTarget(l)} className={cn("ez:no-underline ez:hover:text-fg", l.strong ? "ez:text-muted" : "ez:text-site-off", focusRing)}>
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
    <footer data-slot="site-footer" data-variant="night" className="ez:pt-10 ez:text-fg ez:lg:pt-12">
      <div className={wrap}>
        <div className="ez:grid ez:grid-cols-2 ez:gap-x-6 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:pt-12 ez:md:grid-cols-4 ez:md:gap-y-10 ez:md:pb-10 ez:lg:grid-cols-12 ez:lg:pt-16">
          <div className="ez:col-span-2 ez:grid ez:content-start ez:gap-5 ez:max-md:pb-4 ez:md:col-span-4 ez:lg:col-span-4">
            <p data-el="body" data-script={scriptOf(storeName)} className="ez:m-0 ez:text-site-item ez:font-normal ez:text-fg">{storeName}</p>
            {(phone || hours) && (
              <div className="ez:grid ez:gap-1">
                <span className="ez:text-site-small ez:text-muted">{CLASS_TITLE.center}</span>
                {phone && (
                  <a href={`tel:${phone}`} className={cn("ez:justify-self-start ez:text-site-heading ez:text-fg ez:no-underline", focusRing)}>
                    {phone}
                  </a>
                )}
                {hours && <span data-script={scriptOf(hours)} className="ez:text-site-small ez:text-site-off">{hours}</span>}
              </div>
            )}
          </div>
          <FootFold title={CLASS_TITLE.classes}>
            <FooterColumn heading={CLASS_TITLE.classes} items={classes} />
          </FootFold>
          <FootFold title="마이페이지">
            <FooterColumn heading="마이페이지" items={account} />
          </FootFold>
          <FootFold title="이용 안내">
            <FooterColumn heading="이용 안내" items={guide} />
          </FootFold>
          {terms.length > 0 && <FooterColumn terms heading="약관" items={terms} className="ez:max-md:col-span-full ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:py-3" />}
        </div>
        <div className="ez:flex ez:flex-col ez:gap-3 ez:border-0 ez:border-t ez:border-solid ez:border-hairline ez:pt-6 ez:pb-12 ez:text-site-small ez:leading-relaxed ez:text-site-off ez:md:flex-row ez:md:justify-between ez:md:gap-10">
          <p data-el="body" className="ez:m-0">{legal}</p>
          <p data-el="body" className="ez:m-0 ez:shrink-0">© {storeName}</p>
        </div>
      </div>
    </footer>
  );
}

const floatBox = "ez:fx-glass ez:mt-3 ez:block ez:rounded-lg ez:px-5.5 ez:pt-5 ez:pb-3 ez:text-fg ez:no-underline ez:md:absolute ez:md:bottom-7 ez:md:left-7 ez:md:mt-0 ez:md:w-75";

const floatRow = "ez:flex ez:items-baseline ez:justify-between ez:gap-6 ez:border-0 ez:border-t ez:border-solid ez:border-hairline ez:py-2 ez:text-site-body";

function HeroFloat({ session }: { session: Session }) {
  const v = sessionView(session);
  const rows: [string, string][] = [
    ["날짜", [v.date, v.day].filter(Boolean).join(" ")],
    ["시간", v.time],
  ];
  if (session.seats_left != null) rows.push(["남은 자리", String(session.seats_left)]);
  return (
    <NextLink href={v.href} className={cn(floatBox, "ez:group", focusRing)}>
      <span className="ez:block ez:text-site-small ez:text-site-off">{CLASS_TITLE.next}</span>
      <span data-script={scriptOf(v.name)} className="ez:mt-1 ez:block ez:truncate ez:text-site-heading ez:underline-offset-4 ez:group-hover:underline">{v.name}</span>
      <span className="ez:mt-3 ez:grid">
        {rows.map(([label, value]) => (
          <span key={label} className={floatRow}>
            <span className="ez:text-site-off">{label}</span>
            <span>{value}</span>
          </span>
        ))}
      </span>
    </NextLink>
  );
}

function BlankFloat() {
  return (
    <div className={floatBox}>
      <span className="ez:block ez:text-site-small ez:text-site-off">{CLASS_TITLE.next}</span>
      <span className="ez:mt-1 ez:block ez:text-site-heading">
        <Bar />
      </span>
      <span className="ez:mt-3 ez:grid">
        {[0, 1].map((i) => (
          <span key={i} className={floatRow}>
            <Bar size="short" />
            <Bar size="short" />
          </span>
        ))}
      </span>
    </div>
  );
}

export function Hero({ data, context }: SectionProps<"hero">) {
  const heading = data.title?.trim() || null;
  const sub = heading ? data.sub?.trim() || null : null;
  const image = data.image ?? data.images?.[0] ?? null;
  const name = context.storeName?.trim() || null;
  const blank = !heading && !image;
  const near = blank ? null : (bookable(data.sessions)[0] ?? null);
  return (
    <section
      data-slot="hero"
      data-variant="full"
      data-blank={blank ? "" : undefined}
      data-bleed=""
      data-flush=""
      className={cn("ez:relative ez:overflow-clip ez:pt-16 ez:text-fg ez:lg:pt-20", bleed)}
    >
      <div aria-hidden="true" className="ez:fx-sky ez:absolute ez:inset-x-0 ez:top-0 ez:h-168 ez:lg:h-225" />
      <div className="ez:relative">
        <div aria-hidden="true" className="ez:fx-halo ez:z-1" />
        <div aria-hidden="true" className="ez:fx-orb ez:z-1" />
        <div className={cn(wrap, "ez:relative ez:z-2 ez:flex ez:min-h-152 ez:flex-col ez:items-center ez:pt-12 ez:text-center ez:lg:h-203 ez:lg:pt-20")}>
          {name ? (
            <p data-el="body" data-script={scriptOf(name)} className="ez:fx-fade ez:fx-title-xl ez:m-0 ez:max-w-full ez:break-keep">{name}</p>
          ) : (
            <span className="ez:fx-title-xl">
              <Bar size="long" strong />
            </span>
          )}
          {heading ? (
            <h1 data-el="title" data-script={scriptOf(heading)} className="ez:m-0 ez:mt-6 ez:max-w-140 ez:text-site-item ez:font-normal ez:text-balance ez:whitespace-pre-line ez:text-muted">{heading}</h1>
          ) : (
            <span className="ez:mt-6 ez:text-site-item">
              <Bar size="long" />
            </span>
          )}
          {sub && (
            <p data-el="body" data-slot="hero-sub" className="ez:m-0 ez:mt-2 ez:max-w-140 ez:text-site-body ez:text-site-off">
              {sub}
            </p>
          )}
          {!blank && (
            <div className="ez:mt-8 ez:flex ez:flex-wrap ez:justify-center ez:gap-3">
              <ButtonLink href={data.href ?? CLASSES_HREF}>
                {CLASS_TITLE.all}
              </ButtonLink>
              <ButtonLink href={SCHEDULE_HREF} variant="outline" className="ez:border-site-line ez:font-normal">
                {CLASS_TITLE.scheduleShort}
              </ButtonLink>
            </div>
          )}
        </div>
        <div className={cn(wrap, "ez:relative ez:z-2")}>
          <div className="ez:relative">
            <div className={cn(panel, "ez:h-100 ez:border-site-line ez:md:h-140 ez:lg:h-175")}>
              <Photo src={image} alt={heading ?? ""} preload sizes="(max-width: 1440px) 100vw, 1344px" tone={0} className="ez:aspect-auto ez:h-full ez:rounded-none" />
            </div>
            {blank ? <BlankFloat /> : near && <HeroFloat session={near} />}
          </div>
        </div>
      </div>
    </section>
  );
}

function BlankRow() {
  return (
    <div className="ez:grid ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-x-4 ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:py-4 ez:lg:min-h-24 ez:lg:grid-cols-[6.875rem_minmax(0,1fr)_8.75rem] ez:lg:py-0">
      <span className="ez:text-site-item ez:max-lg:hidden">
        <Bar size="short" />
      </span>
      <span className="ez:text-site-heading">
        <Bar />
      </span>
      <BlankPrice className="ez:justify-end ez:text-site-body ez:text-muted" />
    </div>
  );
}

export function Schedule({ data }: SectionProps<"class_schedule">) {
  const sessions = data.sessions ?? [];
  if (!sessions.length) {
    return (
      <section data-slot="class-schedule" id="schedule" data-variant="night" data-blank="" className="ez:scroll-mt-24 ez:text-fg">
        <Head text={CLASS_TITLE.schedule} />
        <div className="ez:grid ez:grid-cols-7 ez:border-0 ez:border-y ez:border-solid ez:border-site-line">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={cn("ez:flex ez:h-18 ez:flex-col ez:items-center ez:justify-center ez:gap-site-text ez:lg:h-23 ez:lg:items-start ez:lg:pl-5", i > 0 && "ez:border-0 ez:border-l ez:border-solid ez:border-hairline")}>
              <Bar size="short" className="ez:max-w-6" />
              <span className="ez:text-site-heading">
                <Bar size="short" className="ez:max-w-8" />
              </span>
            </div>
          ))}
        </div>
        {[0, 1, 2].map((i) => (
          <BlankRow key={i} />
        ))}
      </section>
    );
  }
  return (
    <section data-slot="class-schedule" id="schedule" data-variant="night" className="ez:scroll-mt-24 ez:text-fg">
      <DayStrip sessions={sessions} heading={<h2 data-el="title" className={title}>{CLASS_TITLE.schedule}</h2>} more={<More href={SCHEDULE_HREF} label={CLASS_TITLE.scheduleAll} />} />
    </section>
  );
}

function spec(c: ClassCard): string {
  return [c.length && `${CLASS_TITLE.length} ${c.length}`, c.capacity != null && `${CLASS_TITLE.capacity} ${c.capacity}명`].filter(Boolean).join(" · ");
}

const NEXT_PREFIX = new RegExp("^다음 수업\\s*");

function ClassItem({ item, tone, preload }: { item: ClassCard; tone: number; preload?: boolean }) {
  const detail = [item.kind, spec(item)].filter(Boolean).join(" · ");
  const next = item.next?.replace(NEXT_PREFIX, "") || null;
  return (
    <NextLink
      href={item.href ?? `/products/${item.id}`}
      data-slot="class-card"
      data-sample={item.sample || undefined}
      className={cn("ez:group ez:flex ez:min-w-0 ez:flex-col ez:text-fg ez:no-underline", focusRing)}
    >
      <span className={cn(frame, "ez:block ez:border-hairline ez:bg-surface-alt")}>
        <Photo src={item.image} alt={item.name} tone={tone} preload={preload} sizes="(max-width: 768px) 100vw, 430px" className="ez:aspect-[4/3] ez:rounded-none" />
      </span>
      <span className="ez:grid ez:grid-cols-1 ez:gap-y-1 ez:px-0.5 ez:pt-4">
        <span data-script={scriptOf(item.name)} className="ez:name-2 ez:text-site-item ez:underline-offset-4 ez:group-hover:underline">{item.name}</span>
        {item.price && <span className={price}><Won value={item.price} /></span>}
        {(detail || item.sample) && (
          <span className="ez:flex ez:items-baseline ez:justify-between ez:gap-3 ez:text-site-small ez:text-site-off">
            <span className="ez:truncate">{detail}</span>
            {item.sample && <span className="ez:shrink-0">예시</span>}
          </span>
        )}
        {next && (
          <span className="ez:mt-2 ez:flex ez:min-w-0 ez:gap-2 ez:border-0 ez:border-t ez:border-solid ez:border-hairline ez:pt-2 ez:text-site-small">
            <span className="ez:shrink-0 ez:text-site-off">{CLASS_TITLE.next}</span>
            <span className="ez:min-w-0 ez:break-keep ez:text-muted">{next}</span>
          </span>
        )}
      </span>
    </NextLink>
  );
}

function BlankClass({ tone }: { tone: number }) {
  return (
    <div className="ez:flex ez:min-w-0 ez:flex-col">
      <span className={cn(frame, "ez:block ez:border-hairline ez:bg-surface-alt")}>
        <Photo src={null} alt="" tone={tone} className="ez:aspect-[4/3] ez:rounded-none" />
      </span>
      <span className="ez:grid ez:grid-cols-1 ez:gap-y-1 ez:px-0.5 ez:pt-4">
        <span className="ez:text-site-item">
          <Bar />
        </span>
        <BlankPrice className="ez:text-site-body ez:text-muted" />
        <span className="ez:text-site-small">
          <Bar size="short" />
        </span>
      </span>
    </div>
  );
}

const classGrid = "ez:grid ez:grid-cols-1 ez:gap-x-6 ez:gap-y-12 ez:sm:grid-cols-2";

export function Classes({ data }: SectionProps<"class_list">) {
  const items = (data.classes ?? []).slice(0, 3);
  return (
    <section data-slot="class-list" id="classes" data-variant="night" data-blank={items.length ? undefined : ""} className="ez:scroll-mt-24 ez:text-fg">
      <Head text={CLASS_TITLE.classes} aside={items.length ? <MoreLink head href={CLASSES_HREF} className="ez:-my-2 ez:self-center">{CLASS_TITLE.more}</MoreLink> : undefined} />
      <div className={cn(classGrid, fillCols(items.length || 3), items.length > 1 && cn(swipe, "ez:max-md:*:w-60"))}>
        {items.length ? items.map((c, i) => <ClassItem key={c.id} item={c} tone={i} />) : [0, 1, 2].map((i) => <BlankClass key={i} tone={i} />)}
      </div>
    </section>
  );
}

type ReviewItem = NonNullable<SectionProps<"reviews">["data"]["items"]>[number];

const reviewCol = "ez:grid ez:min-w-0 ez:content-start ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:pt-6";

function Review({ item, cls }: { item: ReviewItem; cls?: SectionProps<"reviews">["context"]["products"][number] }) {
  return (
    <article className={reviewCol}>
      <span className="ez:inline-flex ez:items-center ez:gap-x-1.5 ez:text-site-small ez:text-muted">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="ez:size-3.5 ez:fill-star">
          <path d={STAR_PATH} />
        </svg>
        <span className="ez:sr-only">별점 </span>
        {item.rating.toFixed(1)}
      </span>
      <p data-el="body" data-script={scriptOf(item.body)} className="ez:m-0 ez:mt-4 ez:line-clamp-4 ez:min-h-[4lh] ez:text-site-item ez:leading-relaxed ez:text-pretty ez:text-fg">{item.body}</p>
      <ReviewPhotos photos={item.photos} max={3} className="ez:mt-4" />
      <ReviewMeta product={cls} name={item.name} date={item.date} subClassName="ez:text-site-off" className="ez:mt-5" />
    </article>
  );
}

function BlankReview() {
  return (
    <div className={reviewCol}>
      <BlankStars />
      <span className="ez:mt-4 ez:text-site-item">
        <Lines />
      </span>
      <span className="ez:mt-5 ez:text-site-small">
        <Bar size="short" />
      </span>
    </div>
  );
}

export function Reviews({ data, context }: SectionProps<"reviews">) {
  const items = (data.items ?? []).slice(0, 3);
  const parts = items.length ? [data.average != null ? data.average.toFixed(1) : null, data.count != null ? `${CLASS_TITLE.reviews} ${data.count}` : null].filter(Boolean) : [];
  return (
    <section data-slot="reviews" id="reviews" data-variant="night" data-blank={items.length ? undefined : ""} className="ez:scroll-mt-24 ez:text-fg">
      <Head text={CLASS_TITLE.reviews} aside={parts.length ? <span data-script={scriptOf(parts.join(" · "))} className="ez:text-site-small ez:text-site-off">{parts.join(" · ")}</span> : undefined} />
      <div className={cn("ez:grid ez:gap-x-6 ez:gap-y-10 ez:md:grid-cols-3", items.length > 1 && cn(swipe, "ez:max-md:*:w-75"))}>
        {items.length
          ? items.map((r, i) => <Review key={`${r.name}-${r.date ?? ""}-${i}`} item={r} cls={r.product ? context.products.find((p) => p.id === r.product) : undefined} />)
          : [0, 1, 2].map((i) => <BlankReview key={i} />)}
      </div>
    </section>
  );
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="ez:flex ez:items-baseline ez:justify-between ez:gap-6 ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:py-4">
      <dt className="ez:shrink-0 ez:text-site-body ez:text-site-off">{label}</dt>
      <dd data-script={scriptOf(children)} className="ez:m-0 ez:min-w-0 ez:text-right ez:text-site-item ez:text-fg">{children}</dd>
    </div>
  );
}

export function Location({ data, context }: SectionProps<"location">) {
  const address = data.address?.trim() || null;
  const href = address ? (data.href ?? mapHref(address)) : null;
  const phone = address ? data.phone?.trim() || null : null;
  return (
    <section data-slot="location" id="location" data-variant="night" data-blank={address ? undefined : ""} className="ez:scroll-mt-24 ez:text-fg">
      <div className="ez:grid ez:gap-x-6 ez:gap-y-8 ez:lg:grid-cols-[5fr_7fr]">
        <div className="ez:flex ez:min-w-0 ez:flex-col">
          <Head text={CLASS_TITLE.location} />
          <dl className="ez:m-0 ez:border-0 ez:border-t ez:border-solid ez:border-site-line">
            <InfoRow label={CLASS_TITLE.address}>{address ?? <Bar size="long" />}</InfoRow>
            {address && data.hours && <InfoRow label={CLASS_TITLE.hours}>{data.hours}</InfoRow>}
            {phone && (
              <InfoRow label={CLASS_TITLE.phone}>
                <span>{phone}</span>
              </InfoRow>
            )}
          </dl>
          {href && <ContactLinks look="night" items={contactItems({ phone, map: href, mapLabel: CLASS_TITLE.map })} className="ez:lg:mt-auto ez:lg:pt-8" />}
        </div>
        <div className={cn(panel, "ez:border-site-line")}>
          <StoreMap address={address} lat={data.lat} lng={data.lng} name={context.storeName} logo={address ? context.logo : null} href={href} className="ez:h-full ez:bg-deep ez:lg:aspect-auto ez:lg:min-h-100" />
        </div>
      </div>
    </section>
  );
}

function Upcoming({ sessions, href }: { sessions: Session[]; href: string }) {
  return (
    <section className="ez:mt-20">
      <div className="ez:mb-5 ez:flex ez:flex-wrap ez:items-baseline ez:justify-between ez:gap-x-8 ez:gap-y-3">
        <h2 data-el="title" className="ez:m-0 ez:text-site-heading ez:text-fg">{CLASS_TITLE.schedule}</h2>
        <More href={href} label={CLASS_TITLE.scheduleAll} />
      </div>
      <div className="ez:border-0 ez:border-t ez:border-solid ez:border-site-line">
        <SessionGroups sessions={sessions.slice(0, 5)} />
      </div>
    </section>
  );
}

const listTab = cn("ez:inline-flex ez:shrink-0 ez:items-baseline ez:gap-x-1.5 ez:py-3 ez:text-site-lead ez:no-underline ez:hover:text-fg", focusRing);

export function List({ view, title: heading, count, crumbs, tabs, sorts, classes, sessions, links, search, emptyHref }: ClassListProps) {
  const schedule = view === "schedule";
  const empty = schedule ? !sessions.length : !classes.length;
  return (
    <div data-slot="class-catalog" data-variant="night" className="ez:grid ez:grid-cols-1 ez:text-fg">
      <nav aria-label="현재 위치" className="ez:flex ez:flex-wrap ez:items-center ez:gap-x-1.5 ez:gap-y-1 ez:text-site-small ez:text-site-off">
        {crumbs.map((c, i) => (
          <span key={c.href} className="ez:inline-flex ez:items-center ez:gap-x-1.5">
            {i > 0 && <Icon name="next" size="sm" />}
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className="ez:text-muted">
                {c.label}
              </span>
            ) : (
              <NextLink href={c.href} className={cn("ez:text-site-off ez:no-underline ez:hover:text-fg", focusRing)}>
                {c.label}
              </NextLink>
            )}
          </span>
        ))}
      </nav>
      <div className="ez:mt-4 ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-3 ez:gap-y-1">
        <h1 data-el="title" data-script={scriptOf(heading)} className="ez:m-0 ez:text-site-section ez:text-fg ez:md:text-site-page">{heading}</h1>
        {count != null && <span className="ez:text-site-body ez:text-site-off">{count}</span>}
      </div>
      {search && <div className="ez:mt-6">{search}</div>}
      <div className="ez:mt-8 ez:flex ez:flex-wrap ez:items-center ez:justify-between ez:gap-x-6 ez:border-0 ez:border-b ez:border-solid ez:border-site-line">
        <nav aria-label="카테고리" className="ez:-mx-page ez:flex ez:min-w-0 ez:gap-x-7 ez:overflow-x-auto ez:px-page ez:whitespace-nowrap ez:md:mx-0 ez:md:px-0">
          {tabs.map((t) => (
            <NextLink key={t.href} href={t.href} aria-current={t.on ? "page" : undefined} className={cn(listTab, t.on ? "ez:fx-tab ez:text-fg" : "ez:text-site-off")}>
              {t.label}
              {t.count != null && <span className="ez:text-site-small ez:text-site-off">{t.count}</span>}
            </NextLink>
          ))}
        </nav>
        {schedule ? (
          <More href={links.classes} label={CLASS_TITLE.all} />
        ) : (
          <nav aria-label="정렬" className="ez:flex ez:flex-wrap ez:items-center ez:gap-x-5">
            {sorts.map((s) => (
              <NextLink
                key={s.href}
                href={s.href}
                aria-current={s.on ? "true" : undefined}
                className={cn("ez:inline-flex ez:min-h-11 ez:items-center ez:text-site-body ez:no-underline ez:hover:text-fg", s.on ? "ez:text-fg" : "ez:text-site-off", focusRing)}
              >
                {s.label}
              </NextLink>
            ))}
          </nav>
        )}
      </div>
      <div className="ez:mt-10">
        {empty ? (
          <EmptyState title={schedule ? "예정된 일정 없음" : "클래스 없음"} action={emptyHref ? { label: CLASS_TITLE.all, href: emptyHref } : undefined} />
        ) : schedule ? (
          <SessionGroups sessions={sessions} />
        ) : (
          <div className={cn(classGrid, "ez:lg:grid-cols-3")}>
            {classes.map((c, i) => (
              <ClassItem key={c.id} item={c} tone={i} preload={i < 3} />
            ))}
          </div>
        )}
      </div>
      {!schedule && sessions.length > 0 && <Upcoming sessions={sessions} href={links.schedule} />}
    </div>
  );
}
