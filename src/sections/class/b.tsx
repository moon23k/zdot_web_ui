import NextLink from "next/link";
import type { ReactNode } from "react";
import { FooterFrame } from "../../blocks/footer-frame";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { ContactLinks } from "../../components/contact-links";
import { EmptyState } from "../../components/empty-state";
import { Icon } from "../../components/icon";
import { IconButtonLink } from "../../components/icon-button";
import { MoreLink } from "../../components/more-link";
import { Photo } from "../../components/photo";
import { SectionTitle } from "../../components/section-title";
import { StarRow } from "../../components/star-row";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing, swipe } from "../../utils/styles";
import { Bar, BlankPrice, BlankStars, Lines } from "../kit";
import { contactItems } from "../landing/shared";
import { StoreMap } from "../../blocks/store-map";
import { fillCols, linkTarget } from "../shop/shared";
import type { FooterLink } from "../shop/types";
import type { ClassCard } from "../template/data";
import { DayStrip, SessionGroups } from "./b-days";
import { ClassNavLinks } from "./nav";
import { CLASS_TITLE, CLASSES_HREF, mapHref, SCHEDULE_HREF } from "./shared";
import type { ClassFooterProps, ClassHeaderProps, ClassListProps } from "./types";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";
import { ReviewMeta, ReviewPhotos } from "../../blocks/review-card";

const wrap = "ez:mx-auto ez:w-full ez:max-w-wrap ez:box-border ez:px-page";

const line = "ez:border-0 ez:border-solid ez:border-site-line";

const navLink = cn("ez:flex ez:h-full ez:items-center ez:text-site-body ez:text-muted ez:no-underline ez:hover:text-fg", focusRing);

const navOn = "ez:font-medium ez:text-fg";

const price = "ez:text-site-figure ez:font-normal ez:text-fg";

const classRow = "ez:grid ez:grid-cols-2 ez:gap-x-4 ez:gap-y-10 ez:md:gap-x-5";

const cols3 = "ez:grid ez:grid-cols-2 ez:gap-x-4 ez:gap-y-10 ez:md:grid-cols-3 ez:md:gap-x-5";

export function Header({ name, logoUrl, nav, links }: ClassHeaderProps) {
  return (
    <header data-slot="site-header" data-variant="catalog" className="ez:bg-surface ez:text-fg">
      <FoldRow fit={name} className={cn(wrap, "ez:group ez:grid ez:h-16 ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-4 ez:lg:h-21 ez:lg:grid-cols-[1fr_minmax(0,30rem)_1fr] ez:lg:gap-10 ez:lg:data-fold:h-auto ez:lg:data-fold:grid-cols-[minmax(0,1fr)_auto] ez:lg:data-fold:gap-y-4 ez:lg:data-fold:py-4")}>
        <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:text-site-heading ez:text-fg ez:no-underline", focusRing)}>
          <SiteLogo name={name} src={logoUrl} />
        </NextLink>
        <form
          role="search"
          action={links.search}
          className="ez:flex ez:h-11 ez:items-center ez:gap-x-2.5 ez:rounded-md ez:border ez:border-solid ez:border-site-field ez:bg-surface ez:px-4 ez:text-muted ez:focus-within:outline-2 ez:focus-within:outline-offset-2 ez:focus-within:outline-primary ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:col-span-full"
        >
          <Icon name="search" />
          <input
            type="search"
            name="q"
            aria-label={CLASS_TITLE.search}
            placeholder={CLASS_TITLE.search}
            className="ez:h-full ez:min-w-0 ez:flex-1 ez:border-0 ez:bg-transparent ez:p-0 ez:font-body ez:text-site-body ez:text-fg ez:outline-none ez:placeholder:text-muted"
          />
        </form>
        <div className="ez:flex ez:items-center ez:justify-end ez:gap-1">
          <IconButtonLink href={links.search} aria-label={CLASS_TITLE.search} className="ez:lg:hidden">
            <Icon name="search" size="lg" />
          </IconButtonLink>
          <IconButtonLink href={links.orders.href} aria-label={links.orders.label}>
            <Icon name="calendar" size="lg" />
          </IconButtonLink>
          <IconButtonLink href={links.account.href} aria-label={links.account.label}>
            <Icon name="user" size="lg" />
          </IconButtonLink>
        </div>
      </FoldRow>
      <div className={cn(line, "ez:border-y ez:max-lg:hidden")}>
        <FoldRow fit={[...nav.kinds, ...nav.anchors].map((n) => n.label).join("|")} className={cn(wrap, "ez:group")}>
          <nav aria-label="주요 메뉴" className="ez:flex ez:h-13 ez:items-center ez:gap-x-9 ez:overflow-hidden ez:whitespace-nowrap ez:group-data-fold:h-auto ez:group-data-fold:py-4">
            <span className={cn(line, "ez:flex ez:h-5 ez:shrink-0 ez:items-center ez:border-r ez:pr-6")}>
              <IconButtonLink href={nav.classes.href} aria-label={CLASS_TITLE.all} className="ez:-ml-3">
                <Icon name="menu" />
              </IconButtonLink>
            </span>
            <span className="ez:flex ez:h-full ez:min-w-0 ez:items-center ez:gap-8 ez:group-data-fold:flex-wrap ez:group-data-fold:gap-y-4">
              <ClassNavLinks items={[...nav.kinds, ...nav.anchors]} className={navLink} currentClassName={navOn} />
            </span>
          </nav>
        </FoldRow>
      </div>
    </header>
  );
}

function FooterColumn({ title, items, terms, className }: { title: string; items: FooterLink[]; terms?: boolean; className?: string }) {
  return (
    <nav aria-label={title} className={cn("ez:flex ez:flex-col", className)}>
      {!terms && <span data-script={scriptOf(title)} className="ez:mb-4 ez:text-site-note ez:font-normal ez:text-fg ez:max-md:hidden">{title}</span>}
      {items.map((l) => (
        <NextLink
          key={l.href}
          href={l.href}
          {...linkTarget(l)}
          className={cn("ez:self-start ez:text-site-note ez:leading-loose ez:no-underline ez:hover:text-fg", l.strong ? "ez:font-medium ez:text-fg" : "ez:text-muted", focusRing)}
        >
          {l.label}
        </NextLink>
      ))}
    </nav>
  );
}

export function Footer({ storeName, phone, hours, legal, classes, guide, account, terms }: ClassFooterProps) {
  return (
    <FooterFrame
      name={storeName}
      legal={legal}
      variant="catalog"
      lead={
        <>
          {(phone || hours) && <span className="ez:sr-only">{CLASS_TITLE.center}</span>}
          {phone && (
            <a href={`tel:${phone}`} className={cn("ez:mb-2 ez:self-start ez:text-site-rank ez:font-normal ez:text-fg ez:no-underline", focusRing)}>
              {phone}
            </a>
          )}
          {hours && <span data-script={scriptOf(hours)} className="ez:text-site-note ez:text-muted">{hours}</span>}
        </>
      }
    >
      <FootFold title={CLASS_TITLE.classes}>
        <FooterColumn title={CLASS_TITLE.classes} items={classes} />
      </FootFold>
      <FootFold title="마이페이지">
        <FooterColumn title="마이페이지" items={account} />
      </FootFold>
      <FootFold title="이용 안내">
        <FooterColumn title="이용 안내" items={guide} />
      </FootFold>
      {terms.length > 0 && <FooterColumn terms title="약관" items={terms} className={cn(line, "ez:max-md:col-span-full ez:max-md:flex-row ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1 ez:max-md:border-t ez:max-md:py-3")} />}
    </FooterFrame>
  );
}

function Head({ title, href, label, more }: { title: string; href?: string; label?: string; more?: string }) {
  return (
    <div className="ez:mb-6 ez:flex ez:items-end ez:justify-between ez:gap-3">
      <SectionTitle size="heading" className="ez:font-body ez:text-fg">{title}</SectionTitle>
      {href && (
        <MoreLink href={href} className="ez:-my-2 ez:self-center">
          {label}
        </MoreLink>
      )}
      {more && (
        <MoreLink head href={more} className="ez:-my-2 ez:self-center">
          {CLASS_TITLE.more}
        </MoreLink>
      )}
    </div>
  );
}

export function Hero({ data }: SectionProps<"hero">) {
  const title = data.title?.trim() || null;
  const blank = !title && !data.image;
  return (
    <section data-slot="hero" data-variant="full" data-blank={blank ? "" : undefined} className="ez:grid ez:grid-cols-1 ez:text-fg ez:lg:h-120">
      <div className={cn("ez:grid ez:overflow-hidden ez:rounded-md ez:lg:h-full", title && "ez:bg-surface-alt ez:md:min-h-80 ez:md:grid-cols-[2fr_3fr]")}>
        <div className={cn("ez:relative ez:aspect-4/3 ez:md:aspect-video ez:lg:aspect-auto ez:lg:h-full", title && "ez:md:order-2 ez:md:aspect-auto")}>
          <Photo
            src={data.image}
            alt={title ?? ""}
            preload
            tone={0}
            sizes="(max-width: 1024px) 100vw, 860px"
            className={cn("ez:absolute ez:inset-0 ez:aspect-auto ez:h-full", title ? "ez:rounded-none" : "ez:rounded-md")}
          />
          {blank && (
            <div aria-hidden="true" className="ez:absolute ez:bottom-6 ez:left-5 ez:grid ez:w-2/5 ez:max-w-56 ez:gap-2 ez:text-site-heading ez:md:bottom-14 ez:md:left-10 ez:md:text-site-name">
              <Bar size="full" block />
              <Bar size="mid" block />
            </div>
          )}
        </div>
        {title && (
          <div className="ez:grid ez:content-end ez:gap-2 ez:p-6 ez:md:px-10 ez:md:pt-10 ez:md:pb-12">
            <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:font-body ez:text-site-heading ez:whitespace-pre-line ez:text-fg ez:md:text-site-name">{title}</h1>
            {data.sub && (
              <p data-el="body" data-script={scriptOf(data.sub)} data-slot="hero-sub" className="ez:m-0 ez:text-site-lead ez:text-muted">
                {data.sub}
              </p>
            )}
            <MoreLink href={data.href ?? CLASSES_HREF} className="ez:mt-3 ez:justify-self-start">
              {CLASS_TITLE.all}
            </MoreLink>
          </div>
        )}
      </div>
    </section>
  );
}

function BlankRow() {
  return (
    <div className={cn(line, "ez:grid ez:grid-cols-[minmax(0,1fr)] ez:items-center ez:gap-x-4 ez:border-b ez:py-4 ez:lg:grid-cols-[5.5rem_minmax(0,1fr)_7.5rem] ez:lg:gap-x-5")}>
      <span className="ez:text-site-item ez:max-lg:hidden">
        <Bar size="short" />
      </span>
      <span className="ez:grid ez:gap-site-text">
        <span className="ez:text-site-body">
          <Bar />
        </span>
        <span className="ez:text-site-small">
          <Bar size="short" />
        </span>
      </span>
      <span className="ez:text-right ez:max-lg:hidden">
        <BlankPrice className="ez:text-site-figure" />
      </span>
    </div>
  );
}

export function Schedule({ data }: SectionProps<"class_schedule">) {
  const sessions = data.sessions ?? [];
  if (!sessions.length) {
    return (
      <section data-slot="class-schedule" id="schedule" data-variant="catalog" data-blank="" className="ez:text-fg">
        <Head title={CLASS_TITLE.scheduleShort} />
        <div className={cn(line, "ez:border-t")}>
          {[0, 1, 2].map((i) => (
            <BlankRow key={i} />
          ))}
        </div>
      </section>
    );
  }
  return (
    <section data-slot="class-schedule" id="schedule" data-variant="catalog" className="ez:text-fg">
      <Head title={CLASS_TITLE.scheduleShort} href={SCHEDULE_HREF} label={CLASS_TITLE.scheduleAll} />
      <DayStrip sessions={sessions} />
    </section>
  );
}

function ClassItem({ item, tone, preload }: { item: ClassCard; tone: number; preload?: boolean }) {
  const next = item.next?.replace(/^다음 수업\s*/, "") || null;
  return (
    <NextLink
      href={item.href ?? `/products/${item.id}`}
      data-slot="class-card"
      data-sample={item.sample || undefined}
      className={cn("ez:group ez:grid ez:min-w-0 ez:content-start ez:gap-3 ez:text-fg ez:no-underline", focusRing)}
    >
      <Photo src={item.image} alt={item.name} tone={tone} preload={preload} sizes="(max-width: 768px) 50vw, 320px" className="ez:aspect-square ez:rounded-sm" />
      <span className="ez:grid ez:min-w-0 ez:content-start ez:gap-site-text">
        {item.kind && <span data-script={scriptOf(item.kind)} className="ez:truncate ez:text-site-small ez:text-muted">{item.kind}</span>}
        {item.sample ? (
          <span className="ez:flex ez:items-baseline ez:gap-2">
            <span data-script={scriptOf(item.name)} className="ez:min-w-0 ez:flex-1 ez:name-2 ez:text-site-body ez:underline-offset-4 ez:group-hover:underline">{item.name}</span>
            <span className="ez:shrink-0 ez:text-site-small ez:text-muted">예시</span>
          </span>
        ) : (
          <span data-script={scriptOf(item.name)} className="ez:name-2 ez:text-site-body ez:underline-offset-4 ez:group-hover:underline">{item.name}</span>
        )}
        {item.length && <span data-script={scriptOf(item.length)} className="ez:truncate ez:text-site-small ez:text-muted">{item.length}</span>}
        {item.price && <span className={price}><Won value={item.price} /></span>}
        {next && (
          <span className={cn(line, "ez:mt-2 ez:flex ez:min-w-0 ez:flex-wrap ez:gap-x-1.5 ez:border-t ez:pt-2 ez:text-site-small")}>
            <span className="ez:shrink-0 ez:text-muted">{CLASS_TITLE.next}</span>
            <span className="ez:min-w-0 ez:break-keep ez:text-fg">{next}</span>
          </span>
        )}
      </span>
    </NextLink>
  );
}

function BlankClass({ tone }: { tone: number }) {
  return (
    <div className="ez:grid ez:min-w-0 ez:content-start ez:gap-3">
      <Photo src={null} alt="" tone={tone} className="ez:aspect-square ez:rounded-sm" />
      <span className="ez:grid ez:gap-site-text">
        <span className="ez:text-site-small">
          <Bar size="short" />
        </span>
        <span className="ez:text-site-body">
          <Bar />
        </span>
        <BlankPrice className="ez:text-site-figure" />
      </span>
    </div>
  );
}

export function Classes({ data }: SectionProps<"class_list">) {
  const items = (data.classes ?? []).slice(0, 4);
  return (
    <section data-slot="class-list" id="classes" data-variant="catalog" data-blank={items.length ? undefined : ""} className="ez:text-fg">
      <Head title={CLASS_TITLE.classes} more={items.length ? CLASSES_HREF : undefined} />
      <div className={cn(classRow, fillCols(items.length || 4), items.length > 1 && cn(swipe, "ez:max-md:*:w-50"))}>{items.length ? items.map((c, i) => <ClassItem key={c.id} item={c} tone={i} />) : [0, 1, 2, 3].map((i) => <BlankClass key={i} tone={i} />)}</div>
    </section>
  );
}

type ReviewItem = NonNullable<SectionProps<"reviews">["data"]["items"]>[number];

type ReviewClass = SectionProps<"reviews">["context"]["products"][number];

function ReviewCard({ item, cls }: { item: ReviewItem; cls?: ReviewClass }) {
  return (
    <article className="ez:flex ez:min-w-0 ez:gap-4 ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:p-5">
      <div className="ez:grid ez:min-w-0 ez:content-start ez:gap-site-text">
        <StarRow rating={item.rating} className="ez:text-muted" />
        <p data-el="body" data-script={scriptOf(item.body)} className="ez:m-0 ez:line-clamp-4 ez:text-site-body ez:text-fg">{item.body}</p>
        <ReviewPhotos photos={item.photos} max={3} className="ez:mt-2" />
        <ReviewMeta product={cls} name={item.name} date={item.date} className="ez:mt-2" />
      </div>
    </article>
  );
}

function BlankReview() {
  return (
    <div className="ez:flex ez:min-w-0 ez:gap-4 ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:p-5">
      <div className="ez:grid ez:min-w-0 ez:flex-1 ez:content-start ez:gap-2">
        <BlankStars />
        <Lines />
        <span className="ez:text-site-small">
          <Bar size="short" />
        </span>
      </div>
    </div>
  );
}

export function Reviews({ data, context }: SectionProps<"reviews">) {
  const items = (data.items ?? []).slice(0, 3);
  return (
    <section
      data-slot="reviews"
      id="reviews"
      data-variant="catalog"
      data-blank={items.length ? undefined : ""}
      data-bleed=""
      className="ez:mx-[calc(50%-50vw)] ez:bg-surface-alt ez:py-16 ez:text-fg"
    >
      <div className={wrap}>
        <Head title={CLASS_TITLE.reviews} />
        <div className={cn("ez:grid ez:gap-4 ez:lg:gap-5", fillCols(items.length || 3), items.length > 1 && cn(swipe, "ez:max-md:*:w-75"))}>
          {items.length
            ? items.map((r, i) => <ReviewCard key={`${r.name}-${r.date ?? ""}-${i}`} item={r} cls={r.product ? context.products.find((p) => p.id === r.product) : undefined} />)
            : [0, 1, 2].map((i) => <BlankReview key={i} />)}
        </div>
      </div>
    </section>
  );
}

export function Faq({ context }: SectionProps<"faq">) {
  const faqs = context.faqs.slice(0, 4);
  if (!faqs.length) {
    return (
      <section data-slot="faq" id="faq" data-variant="catalog" data-blank="" className="ez:text-fg">
        <Head title={CLASS_TITLE.faq} />
        <div className={cn(line, "ez:border-t")}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={cn(line, "ez:flex ez:min-h-15 ez:items-center ez:border-b")}>
              <Bar size="long" />
            </div>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section data-slot="faq" id="faq" data-variant="catalog" className="ez:text-fg">
      <Head title={CLASS_TITLE.faq} href="/policy/returns" label={CLASS_TITLE.cancel} />
      <div className={cn(line, "ez:border-t")}>
        {faqs.map((f) => (
          <details key={f.id} className={cn(line, "ez:group ez:border-b")}>
            <summary
              className={cn(
                "ez:flex ez:min-h-15 ez:cursor-pointer ez:list-none ez:items-center ez:justify-between ez:gap-4 ez:py-3 ez:text-site-lead ez:text-fg ez:[&::-webkit-details-marker]:hidden",
                focusRing,
              )}
            >
              {f.question}
              <Icon name="plus" size="sm" className="ez:text-muted ez:transition-transform ez:group-open:rotate-45" />
            </summary>
            <p data-el="body" data-script={scriptOf(f.answer)} className="ez:m-0 ez:pb-5 ez:whitespace-pre-line ez:text-site-body ez:text-muted">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={cn("ez:grid", label !== CLASS_TITLE.address && "ez:max-md:grid-cols-[4.5rem_minmax(0,1fr)] ez:max-md:items-baseline ez:max-md:gap-x-3 ez:md:gap-1")}>
      <dt className={label === CLASS_TITLE.address ? "ez:sr-only" : "ez:text-site-note ez:text-muted"}>{label}</dt>
      <dd data-script={scriptOf(children)} className="ez:m-0 ez:text-site-body ez:break-keep ez:text-fg">{children}</dd>
    </div>
  );
}

export function Location({ data, context }: SectionProps<"location">) {
  const address = data.address?.trim() || null;
  const href = address ? (data.href ?? mapHref(address)) : null;
  return (
    <section data-slot="location" id="location" data-variant="catalog" data-blank={address ? undefined : ""} className="ez:text-fg">
      <div className="ez:grid ez:overflow-hidden ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:lg:min-h-42 ez:lg:grid-cols-[26.25rem_minmax(0,1fr)]">
        <StoreMap address={address} lat={data.lat} lng={data.lng} name={context.storeName} logo={address ? context.logo : null} href={href} className="ez:lg:aspect-auto ez:lg:h-full" />
        <div className="ez:grid ez:items-center ez:gap-x-8 ez:gap-y-5 ez:p-6 ez:lg:grid-cols-[9.375rem_minmax(0,1fr)] ez:lg:content-center ez:lg:px-10">
          <SectionTitle size="heading" className="ez:font-body ez:text-fg">{CLASS_TITLE.location}</SectionTitle>
          <dl className="ez:m-0 ez:grid ez:gap-4 ez:md:flex ez:md:flex-wrap ez:md:gap-x-12">
            <Fact label={CLASS_TITLE.address}>{address ?? <Bar size="long" />}</Fact>
            {address && data.hours && <Fact label={CLASS_TITLE.hours}>{data.hours}</Fact>}
            {address && data.phone && (
              <Fact label={CLASS_TITLE.phone}>
                <a href={`tel:${data.phone}`} className={cn("ez:whitespace-nowrap ez:text-fg ez:no-underline ez:hover:underline", focusRing)}>
                  {data.phone}
                </a>
              </Fact>
            )}
          </dl>
          {href && <ContactLinks items={contactItems({ phone: data.phone, map: href, mapLabel: CLASS_TITLE.map })} className="ez:my-0 ez:lg:col-start-2" />}
        </div>
      </div>
    </section>
  );
}

export function List({ view, title, count, tabs, sorts, classes, sessions, links, search, emptyHref }: ClassListProps) {
  const schedule = view === "schedule";
  const empty = schedule ? !sessions.length : !classes.length;
  return (
    <div data-slot="class-catalog" data-variant="catalog" className="ez:grid ez:grid-cols-1 ez:text-fg">
      <div className={cn(line, "ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-2.5 ez:gap-y-1 ez:border-b ez:pb-6")}>
        <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:font-body ez:text-site-heading ez:text-fg ez:md:text-site-title">{title}</h1>
        {schedule && count != null && <span className="ez:text-site-body ez:text-muted">{count}</span>}
      </div>
      {search && <div className="ez:pt-6">{search}</div>}
      <div className="ez:grid ez:grid-cols-1 ez:gap-x-10 ez:lg:grid-cols-[13.75rem_minmax(0,1fr)]">
        <div className="ez:min-w-0 ez:lg:self-start">
          <h2 className="ez:sr-only">{CLASS_TITLE.kinds}</h2>
          <nav aria-label="카테고리" className={cn(line, "ez:border-b ez:py-3 ez:lg:pt-6 ez:lg:pb-5")}>
            <ul className="ez:m-0 ez:flex ez:list-none ez:gap-6 ez:overflow-x-auto ez:p-0 ez:lg:grid ez:lg:gap-0 ez:lg:overflow-visible">
              {tabs.map((t) => (
                <li key={t.href} className="ez:shrink-0">
                  <NextLink
                    href={t.href}
                    aria-current={t.on ? "page" : undefined}
                    className={cn("ez:flex ez:min-h-11 ez:items-center ez:gap-2 ez:whitespace-nowrap ez:text-site-body ez:no-underline ez:lg:min-h-8", t.on ? "ez:text-fg" : "ez:text-muted ez:hover:text-fg", focusRing)}
                  >
                    <Icon name="check" size="sm" className={cn("ez:text-primary", !t.on && "ez:invisible ez:max-lg:hidden")} />
                    <span className="ez:lg:flex-1">{t.label}</span>
                    {t.count != null && <span className="ez:text-site-small ez:text-muted">{t.count}</span>}
                  </NextLink>
                </li>
              ))}
            </ul>
          </nav>
          {!schedule && sessions.length > 0 && (
            <div className="ez:pt-6 ez:max-lg:hidden">
              <MoreLink href={links.schedule}>{CLASS_TITLE.scheduleAll}</MoreLink>
            </div>
          )}
        </div>
        <div className="ez:min-w-0">
          <div className="ez:mb-2 ez:flex ez:min-h-16 ez:flex-wrap ez:items-center ez:justify-between ez:gap-x-6">
            {schedule ? (
              <MoreLink href={links.classes}>{CLASS_TITLE.all}</MoreLink>
            ) : (
              <nav aria-label="정렬" className="ez:flex ez:flex-wrap ez:items-center ez:gap-x-6">
                {sorts.map((s) => (
                  <NextLink
                    key={s.href}
                    href={s.href}
                    aria-current={s.on ? "true" : undefined}
                    className={cn("ez:inline-flex ez:min-h-11 ez:items-center ez:text-site-body ez:no-underline", s.on ? "ez:font-medium ez:text-fg" : "ez:text-muted ez:hover:text-fg", focusRing)}
                  >
                    {s.label}
                  </NextLink>
                ))}
              </nav>
            )}
          </div>
          {empty ? (
            <EmptyState title={schedule ? "예정된 일정 없음" : "클래스 없음"} action={emptyHref ? { label: CLASS_TITLE.all, href: emptyHref } : undefined} />
          ) : schedule ? (
            <SessionGroups sessions={sessions} />
          ) : (
            <div className={cols3}>
              {classes.map((c, i) => (
                <ClassItem key={c.id} item={c} tone={i} preload={i < 3} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
