import NextLink from "next/link";
import type { ReactNode } from "react";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { Button } from "../../components/button";
import { ContactLinks } from "../../components/contact-links";
import { Icon } from "../../components/icon";
import { MoreLink } from "../../components/more-link";
import { Photo } from "../../components/photo";
import { StarRow } from "../../components/star-row";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing, swipe, textLink } from "../../utils/styles";
import { contactItems } from "../landing/shared";
import { Bar, BlankButton, BlankPrice, BlankStars, Lines } from "../kit";
import type { FooterLink } from "../shop/types";
import { DateInput, DateText, GuestSelect, NightsText, SelectedDot, StayForm } from "./booking";
import { AmenityIcon } from "./icons";
import { StayNavLinks } from "./nav";
import { cancelLabel, roomNotes, ROOMS_HREF, roomView, STAY_TITLE, stayDates } from "./shared";
import type { RoomView, StayFooterProps, StayHeaderProps, StayListProps } from "./types";
import { StoreMap } from "../../blocks/store-map";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";
import { linkTarget } from "../shop/shared";
import { ReviewMeta, ReviewPhotos } from "../../blocks/review-card";

const bleed = "ez:mx-[calc(50%-50vw)]";

const line = "ez:border-0 ez:border-solid ez:border-site-line";

const link = cn(textLink, "ez:font-normal ez:text-site-body");

const strongLink = cn(textLink, "ez:text-site-body");

const subLink = cn(textLink, "ez:border-site-line ez:font-normal ez:text-site-body ez:text-muted");

const select = cn("ez:m-0 ez:cursor-pointer ez:appearance-none ez:border-0 ez:bg-transparent ez:p-0 ez:font-body", focusRing);

function Head({ title, href }: { title: string; href?: string }) {
  return (
    <div className="ez:relative ez:grid ez:justify-items-center ez:text-center">
      <h2 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:font-display ez:text-site-heading ez:lg:text-site-title">{title}</h2>
      {href && (
        <MoreLink head href={href} className="ez:absolute ez:top-1/2 ez:right-0 ez:-translate-y-1/2 ez:md:hidden">
          {STAY_TITLE.more}
        </MoreLink>
      )}
    </div>
  );
}

function Foot({ href }: { href: string }) {
  return (
    <div className="ez:mt-12 ez:flex ez:justify-center ez:max-md:hidden ez:lg:mt-16">
      <MoreLink href={href}>{STAY_TITLE.more}</MoreLink>
    </div>
  );
}

const body = "ez:mt-site-title";

export function Header({ name, logoUrl, nav, links, menu }: StayHeaderProps) {
  return (
    <header data-slot="site-header" data-variant="float" className="ez:bg-surface">
      <div className={cn(line, "ez:border-b")}>
        <FoldRow fit={`${name}|${nav.map((n) => n.label).join("|")}`} className="ez:group ez:mx-auto ez:grid ez:min-h-16 ez:max-w-wrap ez:grid-cols-[auto_minmax(0,1fr)_auto] ez:items-center ez:gap-x-3 ez:px-page ez:lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] ez:lg:gap-x-6 ez:lg:data-fold:grid-cols-[minmax(0,1fr)_auto] ez:lg:data-fold:gap-y-0 ez:lg:data-fold:py-2">
          {menu ?? <span className="ez:lg:hidden" />}
          <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:gap-8 ez:overflow-hidden ez:whitespace-nowrap ez:text-site-body ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:col-span-full ez:group-data-fold:flex-wrap">
            <StayNavLinks items={nav} className="ez:py-2 ez:text-fg ez:no-underline" currentClassName="ez:font-medium" />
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
          <div className="ez:flex ez:items-center ez:justify-end ez:gap-3 ez:whitespace-nowrap ez:lg:gap-5">
            <NextLink href={links.account.href} aria-label={links.account.label} className={cn("ez:inline-flex ez:size-11 ez:items-center ez:justify-center ez:text-fg ez:no-underline", focusRing)}>
              <Icon name="user" size="lg" />
            </NextLink>
            <NextLink data-twin="bar" href={links.book.href} className={cn(strongLink, focusRing)}>
              {links.book.label}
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
      {over && <span aria-hidden="true" className="ez:absolute ez:inset-x-0 ez:top-0 ez:h-32 ez:bg-linear-to-b ez:from-surface/85 ez:to-transparent ez:lg:h-40" />}
      {title && over && <span aria-hidden="true" className="ez:absolute ez:inset-x-0 ez:bottom-0 ez:h-3/5 ez:bg-linear-to-t ez:from-surface/90 ez:via-surface/60 ez:to-transparent" />}
      {title && (
        <div className="ez:absolute ez:inset-x-0 ez:bottom-12 ez:mx-auto ez:max-w-wrap ez:px-page ez:lg:bottom-28">
          <div className="ez:flex ez:flex-col ez:items-start ez:gap-5 ez:text-fg">
            <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:max-w-4xl ez:font-display ez:text-site-page-sm ez:text-balance ez:md:text-site-page ez:lg:text-site-display-lg">{title}</h1>
            {sub && (
              <p data-el="body" data-slot="hero-sub" className="ez:m-0 ez:max-w-xl ez:text-site-body">
                {sub}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

const strip = "ez:relative ez:z-1 ez:text-fg ez:lg:[[data-slot=hero][data-variant=full]+&]:-mt-[calc(var(--ezd-section-step)+48px)] ez:lg:[[data-section]:has(>[data-slot=hero][data-variant=full])+[data-section]>&]:-mt-[calc(var(--ezd-section-step)+48px)]";

const stripGrid = cn(line, "ez:grid ez:grid-cols-2 ez:border ez:bg-surface ez:md:min-h-24 ez:md:grid-cols-[1fr_1fr_1fr_auto]");

const CELLS = [
  "ez:border-r",
  "ez:md:border-r",
  "ez:col-span-2 ez:border-t ez:md:col-span-1 ez:md:border-t-0 ez:md:border-r",
];

function cell(i: number) {
  return cn(line, "ez:relative ez:flex ez:min-w-0 ez:flex-col ez:justify-center ez:gap-site-text ez:px-5 ez:py-4 ez:md:px-8 ez:md:py-0", CELLS[i]);
}

const cellLabel = "ez:text-site-small ez:text-muted";

const cellValue = "ez:flex ez:items-center ez:gap-x-2.5 ez:text-site-item ez:font-normal";

const go = "ez:col-span-2 ez:flex ez:h-auto ez:min-h-14 ez:items-center ez:justify-center ez:gap-x-3.5 ez:rounded-none ez:px-11 ez:font-body ez:text-site-body ez:md:col-span-1 ez:md:min-h-0";

export function Booking({ data }: SectionProps<"booking_strip">) {
  const labels = [STAY_TITLE.dateIn, STAY_TITLE.dateOut, STAY_TITLE.guests];
  if (!data?.max) {
    return (
      <section data-slot="booking-strip" data-blank="" className={strip}>
        <div className={stripGrid}>
          {labels.map((label, i) => (
            <div key={label} className={cell(i)}>
              <span className={cellLabel}>{label}</span>
              <span className={cellValue}>
                <Bar size="short" />
              </span>
            </div>
          ))}
          <BlankButton variant="outline" className={cn(go, "ez:border-0 ez:bg-surface-alt")}>
            {STAY_TITLE.find}
          </BlankButton>
        </div>
      </section>
    );
  }
  return (
    <section data-slot="booking-strip" className={strip}>
      <StayForm max={data.max} action={data.href ?? undefined} className={stripGrid}>
        <label className={cell(0)}>
          <span className={cellLabel}>{labels[0]}</span>
          <span className={cellValue}>
            <DateText which="check_in" emptyClassName="ez:text-muted" />
            <SelectedDot className="ez:ml-0.5" />
          </span>
          <DateInput which="check_in" />
        </label>
        <label className={cell(1)}>
          <span className={cellLabel}>{labels[1]}</span>
          <span className={cellValue}>
            <DateText which="check_out" emptyClassName="ez:text-muted" />
          </span>
          <DateInput which="check_out" />
        </label>
        <div className={cell(2)}>
          <span className={cellLabel}>{labels[2]}</span>
          <span className="ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-2.5">
            <span className="ez:inline-flex ez:items-baseline ez:gap-1 ez:text-site-item ez:font-normal">
              {STAY_TITLE.adults}
              <GuestSelect who="adults" className={cn(select, "ez:text-site-item ez:font-normal ez:text-fg")} />
            </span>
            <span aria-hidden="true" className="ez:text-muted">
              ·
            </span>
            <span className="ez:inline-flex ez:items-baseline ez:gap-1 ez:text-site-body ez:text-muted">
              {STAY_TITLE.children}
              <GuestSelect who="children" className={cn(select, "ez:text-site-body ez:text-muted")} />
            </span>
          </span>
        </div>
        <Button type="submit" className={go}>
          {STAY_TITLE.find}
          <Icon name="right" />
        </Button>
      </StayForm>
    </section>
  );
}

export function Story({ data }: SectionProps<"testimonial">) {
  const first = data.items?.[0];
  const quote = data.quote?.trim();
  const review = quote
    ? { body: quote, name: data.name ?? null, rating: null, date: null }
    : first
      ? { body: first.body, name: first.name, rating: first.rating, date: first.date ?? null }
      : null;
  return (
    <section data-slot="testimonial" data-blank={review ? undefined : ""} data-bleed="" className={cn("ez:grid ez:bg-surface-alt ez:text-fg ez:lg:grid-cols-2", bleed)}>
      <Photo src={data.image} alt="" sizes="(max-width: 1024px) 100vw, 50vw" tone={1} className="ez:aspect-[4/5] ez:rounded-none ez:lg:aspect-auto ez:lg:h-225" />
      <div className="ez:flex ez:flex-col ez:items-start ez:justify-center ez:gap-6 ez:px-page ez:py-12 ez:lg:gap-8 ez:lg:px-30 ez:lg:py-20">
        {review ? (
          <figure className="ez:m-0 ez:grid ez:max-w-130 ez:gap-6 ez:lg:gap-8">
            {review.rating != null && <StarRow rating={review.rating} className="ez:text-muted" />}
            <blockquote data-script={scriptOf(review.body)} className="ez:m-0 ez:line-clamp-6 ez:font-display ez:text-site-heading ez:lg:text-site-name">{review.body}</blockquote>
            {(review.name || review.date) && (
              <figcaption className="ez:flex ez:flex-wrap ez:gap-x-3 ez:text-site-body ez:text-muted">
                {review.name && <span>{review.name}</span>}
                {review.date && <span>{review.date}</span>}
              </figcaption>
            )}
          </figure>
        ) : (
          <div aria-hidden="true" className="ez:grid ez:w-full ez:max-w-100 ez:gap-6">
            <BlankStars />
            <Lines strong className="ez:text-site-name" />
            <span className="ez:text-site-body">
              <Bar size="short" />
            </span>
          </div>
        )}
        {review && (
          <MoreLink href={ROOMS_HREF}>{STAY_TITLE.view}</MoreLink>
        )}
      </div>
    </section>
  );
}

type Fact = { label: string; value: ReactNode };

function Facts({ rows }: { rows: Fact[] }) {
  return (
    <dl className={cn(line, "ez:m-0 ez:border-t")}>
      {rows.map((r) => (
        <div key={r.label} className={cn(line, "ez:grid ez:grid-cols-[1fr_3fr] ez:gap-4 ez:border-b ez:py-3 ez:text-site-body")}>
          <dt className="ez:text-muted">{r.label}</dt>
          <dd className="ez:m-0 ez:text-fg">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function rowGrid(flip: boolean) {
  return cn("ez:grid ez:items-center ez:gap-4 ez:md:gap-8 ez:lg:gap-0", flip ? "ez:lg:grid-cols-[2fr_3fr]" : "ez:lg:grid-cols-[3fr_2fr]");
}

function rowText(flip: boolean) {
  return cn("ez:min-w-0 ez:max-w-130", flip ? "ez:lg:pr-24" : "ez:lg:pl-24");
}

const rowName = "ez:m-0 ez:mb-6 ez:font-display ez:text-site-counter ez:md:text-site-name";

function Small({ items, className }: { items: (string | null | undefined)[]; className?: string }) {
  const shown = items.filter((t): t is string => Boolean(t));
  if (!shown.length) return null;
  return (
    <p data-el="body" className={cn("ez:m-0 ez:flex ez:flex-wrap ez:items-center ez:text-site-note ez:text-muted", className)}>
      {shown.map((t, i) => (
        <span key={`${t}-${i}`} className={cn(i > 0 && cn(line, "ez:ml-3 ez:border-l ez:pl-3"))}>
          {t}
        </span>
      ))}
    </p>
  );
}

function RoomRow({ v, index, list, dates }: { v: RoomView; index: number; list?: boolean; dates?: string | null }) {
  const flip = index % 2 === 1;
  const q = v.quote;
  const full = q?.state === "full";
  const Name = list ? "h2" : "h3";
  const state = full ? [] : roomNotes(v);
  return (
    <article data-slot="room-card" data-state={q?.state} data-sample={v.sample || undefined} className={rowGrid(flip)}>
      <NextLink href={v.href} className={cn("ez:block ez:min-w-0", flip && "ez:lg:order-2", focusRing)}>
        <Photo src={v.image} alt={v.name} tone={index} sizes="(max-width: 1024px) 100vw, 800px" className={cn("ez:aspect-[3/2]", full && "ez:opacity-45")} />
      </NextLink>
      <div className={rowText(flip)}>
        {v.sample && <span className="ez:mb-3 ez:block ez:text-site-small ez:text-muted">{STAY_TITLE.sample}</span>}
        <Name data-script={scriptOf(v.name)} className={cn(rowName, full ? "ez:text-muted" : "ez:text-fg")}>{v.name}</Name>
        {list ? (
          <>
            <Facts
              rows={[
                ...(v.guests ? [{ label: STAY_TITLE.guests, value: v.guests }] : []),
                ...(v.times ? [{ label: STAY_TITLE.times, value: v.times }] : []),
              ]}
            />
            <div className="ez:mt-8 ez:mb-site-text ez:flex ez:flex-col">
              {q && <span className="ez:text-site-note ez:text-muted">{[dates, q.nights].filter(Boolean).join("\u00a0· ")}</span>}
              <span className={cn("ez:text-site-heading", q ? "ez:font-medium" : "ez:font-normal", full ? "ez:text-muted" : "ez:text-fg")}><Won value={q ? q.price : v.from} /></span>
            </div>
            <div className="ez:mb-8 ez:min-h-5">
              {full ? <p data-el="body" data-script={scriptOf(q?.note)} className="ez:m-0 ez:text-site-note ez:font-normal ez:text-fg">{q?.note}</p> : <Small items={state} />}
            </div>
            <div className="ez:flex ez:flex-wrap ez:items-baseline ez:gap-8">
              {v.book && (
                <NextLink href={v.book} className={cn(strongLink, focusRing)}>
                  {STAY_TITLE.book}
                </NextLink>
              )}
              <NextLink href={v.href} className={cn(v.book ? subLink : link, focusRing)}>
                {STAY_TITLE.view}
              </NextLink>
            </div>
          </>
        ) : (
          <>
            <Facts rows={[...(v.guests ? [{ label: STAY_TITLE.guests, value: v.guests }] : []), { label: STAY_TITLE.price, value: v.from }]} />
            <Small items={state} className="ez:mt-3" />
            <MoreLink href={v.href} className="ez:mt-6 ez:max-md:hidden">
              {STAY_TITLE.view}
            </MoreLink>
          </>
        )}
      </div>
    </article>
  );
}

function BlankRow({ index }: { index: number }) {
  const flip = index % 2 === 1;
  return (
    <div className={rowGrid(flip)}>
      <div className={cn("ez:min-w-0", flip && "ez:lg:order-2")}>
        <Photo src={null} alt="" tone={index} className="ez:aspect-[3/2]" />
      </div>
      <div className={rowText(flip)}>
        <span className={cn(rowName, "ez:block")}>
          <Bar size="short" strong />
        </span>
        <Facts
          rows={[
            { label: STAY_TITLE.guests, value: <Bar /> },
            { label: STAY_TITLE.price, value: <BlankPrice className="ez:font-normal" /> },
          ]}
        />
      </div>
    </div>
  );
}

const rows = "ez:flex ez:flex-col ez:gap-row-lg";

export function Rooms({ data }: SectionProps<"room_list">) {
  const views = (data.rooms ?? []).slice(0, 2).map(roomView);
  return (
    <section data-slot="room-list" id="rooms" data-blank={views.length ? undefined : ""} className="ez:grid ez:text-fg">
      <Head title={STAY_TITLE.rooms} href={views.length ? ROOMS_HREF : undefined} />
      <div className={cn(body, rows, views.length > 1 && cn(swipe, "ez:max-md:flex-row ez:max-md:*:w-75 ez:max-md:*:content-start"))}>
        {views.length ? views.map((v, i) => <RoomRow key={v.id} v={v} index={i} />) : [0, 1].map((i) => <BlankRow key={i} index={i} />)}
      </div>
      {views.length > 0 && <Foot href={ROOMS_HREF} />}
    </section>
  );
}

const MOSAIC = ["ez:col-span-2 ez:aspect-[4/3] ez:md:row-span-2 ez:md:aspect-auto", "", "", "", ""];

const EVEN: Record<number, string> = {
  1: "ez:grid-cols-1",
  2: "ez:grid-cols-2",
  3: "ez:grid-cols-2 ez:md:grid-cols-3",
  4: "ez:grid-cols-2 ez:lg:grid-cols-4",
};

export function Gallery({ data }: SectionProps<"gallery">) {
  const images = (data.images ?? []).slice(0, 5);
  const mosaic = images.length === 0 || images.length === 5;
  const tiles = images.length ? images : [null, null, null, null, null];
  return (
    <section data-slot="gallery" id="gallery" data-blank={images.length ? undefined : ""} className="ez:grid ez:text-fg">
      <Head title={STAY_TITLE.gallery} />
      {mosaic ? (
        <div className={cn(body, "ez:grid ez:grid-cols-2 ez:gap-site-text ez:md:h-100 ez:md:gap-2 ez:md:grid-cols-4 ez:md:grid-rows-2 ez:lg:h-132")}>
          {tiles.map((src, i) => (
            <Photo
              key={src ?? i}
              src={src}
              alt={(src && data.alts?.[i]) || ""}
              tone={i}
              sizes={i === 0 ? "(max-width: 768px) 100vw, 660px" : "(max-width: 768px) 50vw, 330px"}
              className={cn("ez:aspect-square ez:md:aspect-auto ez:md:h-full", MOSAIC[i])}
            />
          ))}
        </div>
      ) : (
        <div className={cn(body, "ez:grid ez:gap-2", EVEN[images.length])}>
          {images.map((src, i) => (
            <Photo key={src} src={src} alt={(src && data.alts?.[i]) || ""} tone={i} sizes="(max-width: 768px) 50vw, 440px" className={cn("ez:aspect-[4/3]", images.length === 3 && i === 0 && "ez:col-span-2 ez:md:col-span-1")} />
          ))}
        </div>
      )}
    </section>
  );
}

const AMENITY_COLS: Record<number, string> = {
  1: "ez:grid-cols-1",
  2: "ez:grid-cols-2",
  3: "ez:grid-cols-2 ez:md:grid-cols-3",
  4: "ez:grid-cols-2 ez:md:grid-cols-4",
};

export function Amenities({ data }: SectionProps<"amenities">) {
  const items = data.items ?? [];
  const cols = AMENITY_COLS[items.length] ?? "ez:grid-cols-2 ez:md:grid-cols-3 ez:lg:grid-cols-5";
  return (
    <section data-slot="amenities" id="amenities" data-blank={items.length ? undefined : ""} className="ez:grid ez:text-fg">
      <Head title={STAY_TITLE.amenities} />
      <ul className={cn("ez:m-0", body, line, "ez:grid ez:list-none ez:border-t ez:p-0 ez:max-md:gap-x-4 ez:max-md:border-b ez:max-md:py-2", items.length ? cols : "ez:grid-cols-2 ez:md:grid-cols-5")}>
        {items.length
          ? items.map((it, i) => (
              <li key={`${it.name}-${i}`} className={cn(line, "ez:flex ez:flex-col ez:items-center ez:gap-3 ez:text-site-body ez:max-md:min-h-11 ez:max-md:flex-row ez:md:border-b ez:md:px-2 ez:md:pt-10 ez:md:pb-10 ez:md:text-center")}>
                <AmenityIcon name={it.name} size="lg" className="ez:text-muted" />
                <span className="ez:break-keep">{it.name}</span>
              </li>
            ))
          : [0, 1, 2, 3, 4].map((i) => (
              <li key={i} className={cn(line, "ez:flex ez:flex-col ez:items-center ez:border-b ez:pt-10 ez:pb-10 ez:text-site-body")}>
                <Bar size="short" />
              </li>
            ))}
      </ul>
    </section>
  );
}

const infoCol = cn(line, "ez:grid ez:content-start ez:gap-site-title ez:py-10 ez:md:px-8 ez:md:pt-12 ez:md:pb-12 ez:lg:px-12");

const infoHead = "ez:m-0 ez:text-site-body ez:font-normal ez:text-fg";

function Clock({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="ez:grid ez:gap-site-text">
      <span className="ez:text-site-note ez:text-muted">{label}</span>
      <span className="ez:font-body ez:text-site-figure-lg ez:lg:text-site-page">{value || <Bar size="short" />}</span>
    </div>
  );
}

type CancelLine = { group: string } | { label: ReactNode; value?: ReactNode };

export function Info({ data }: SectionProps<"house_rules">) {
  const rules = data.rules ?? [];
  const cancel: CancelLine[] = [...(data.cancel?.rows ?? []), ...(data.cancel?.groups ?? []).flatMap((g) => [{ group: g.title }, ...g.rows])];
  const blank = !data.check_in && !data.check_out && !rules.length && !cancel.length;
  return (
    <section data-slot="house-rules" id="rules" data-blank={blank ? "" : undefined} className="ez:grid ez:text-fg">
      <Head title={STAY_TITLE.info} />
      <div className={cn(body, line, "ez:grid ez:border-y ez:md:grid-cols-3")}>
        <div className={cn(infoCol, "ez:md:pl-0 ez:lg:pl-0")}>
          <h3 className={infoHead}>{STAY_TITLE.times}</h3>
          <div className="ez:flex ez:flex-wrap ez:gap-x-14 ez:gap-y-6">
            <Clock label={STAY_TITLE.checkIn} value={data.check_in} />
            <Clock label={STAY_TITLE.checkOut} value={data.check_out} />
          </div>
        </div>
        <div className={cn(infoCol, "ez:border-t ez:md:border-t-0 ez:md:border-l")}>
          <h3 className={infoHead}>{STAY_TITLE.rules}</h3>
          <ul className="ez:m-0 ez:grid ez:list-none ez:p-0">
            {rules.length ? (
              rules.map((r, i) => (
                <li data-script={scriptOf(r)} key={`${r}-${i}`} className={cn(line, "ez:border-b ez:py-3 ez:text-site-body ez:text-muted ez:first:pt-0 ez:last:border-b-0")}>
                  {r}
                </li>
              ))
            ) : (
              <li className="ez:text-site-body">
                <Bar />
              </li>
            )}
          </ul>
        </div>
        <div className={cn(infoCol, "ez:border-t ez:md:border-t-0 ez:md:border-l ez:md:pr-0 ez:lg:pr-0")}>
          <h3 className={infoHead}>{STAY_TITLE.cancel}</h3>
          {cancel.length ? (
            <table className="ez:w-full ez:border-collapse ez:text-site-body">
              <tbody>
                {cancel.map((r, i) =>
                  "group" in r ? (
                    <tr key={i} className={cn(line, "ez:border-b")}>
                      <th scope="colgroup" colSpan={2} className="ez:w-auto ez:border-0 ez:pt-5 ez:pb-2 ez:text-left ez:font-normal ez:text-fg">
                        {r.group}
                      </th>
                    </tr>
                  ) : (
                    <tr key={i} className={cn(line, "ez:border-b ez:last:border-b-0")}>
                      <th scope="row" className="ez:w-3/5 ez:border-0 ez:py-3 ez:pr-4 ez:text-left ez:font-normal ez:text-muted">
                        {cancelLabel(r.label)}
                      </th>
                      <td className="ez:num ez:border-0 ez:py-3 ez:text-right ez:text-fg">{r.value}</td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          ) : (
            <span className="ez:text-site-body">
              <Bar />
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

export function Wide({ data }: SectionProps<"photo_band">) {
  const image = data.image ?? data.images?.[0] ?? null;
  return (
    <section data-slot="photo-band" data-blank={image ? undefined : ""} data-bleed="" className={cn("ez:grid", bleed)}>
      <Photo src={image} alt="" sizes="100vw" tone={2} className="ez:aspect-auto ez:h-75 ez:rounded-none ez:md:h-105 ez:lg:h-135" />
    </section>
  );
}

export function Location({ data, context }: SectionProps<"location">) {
  const address = data.address?.trim() || null;
  return (
    <section data-slot="location" id="location" data-blank={address ? undefined : ""} className="ez:grid ez:text-fg">
      <Head title={STAY_TITLE.location} />
      <div className={cn(body, "ez:grid ez:items-start ez:gap-x-18 ez:gap-y-8 ez:lg:grid-cols-[2fr_1fr]")}>
        <StoreMap address={address} lat={data.lat} lng={data.lng} name={context.storeName} logo={address ? context.logo : null} href={address ? data.href : null} />
        <dl className={cn(line, "ez:m-0 ez:border-t")}>
          <div className={cn(line, "ez:grid ez:border-b ez:max-md:grid-cols-[4.5rem_minmax(0,1fr)] ez:max-md:items-baseline ez:max-md:gap-x-3 ez:max-md:py-3 ez:md:gap-site-text ez:md:py-5")}>
            <dt className="ez:text-site-note ez:text-muted">{STAY_TITLE.address}</dt>
            <dd data-script={scriptOf(address)} className="ez:m-0 ez:text-site-body ez:font-normal ez:md:text-site-item ez:md:leading-relaxed">{address ?? <Bar size="long" />}</dd>
          </div>
          <div className={cn(line, "ez:grid ez:border-b ez:max-md:grid-cols-[4.5rem_minmax(0,1fr)] ez:max-md:items-baseline ez:max-md:gap-x-3 ez:max-md:py-3 ez:md:gap-site-text ez:md:py-5")}>
            <dt className="ez:text-site-note ez:text-muted">{STAY_TITLE.phone}</dt>
            <dd className="ez:m-0 ez:text-site-body ez:font-normal ez:md:text-site-item">
              {data.phone ? (
                <a href={`tel:${data.phone}`} className={cn("ez:text-fg ez:no-underline ez:underline-offset-4 ez:hover:underline", focusRing)}>
                  {data.phone}
                </a>
              ) : (
                <Bar />
              )}
            </dd>
          </div>
        </dl>
      </div>
      {address && <ContactLinks items={contactItems({ phone: data.phone, map: data.href, mapLabel: STAY_TITLE.map })} />}
    </section>
  );
}

export function Reviews({ data, context }: SectionProps<"reviews">) {
  const items = (data.items ?? []).slice(0, 3);
  const room = (id?: string | null) => (id ? context.products.find((p) => p.id === id) : undefined);
  return (
    <section data-slot="reviews" id="reviews" data-blank={items.length ? undefined : ""} className="ez:grid ez:text-fg">
      <Head title={STAY_TITLE.reviews} />
      <div className="ez:mt-site-title ez:flex ez:flex-wrap ez:items-center ez:justify-center ez:gap-x-4.5 ez:gap-y-2">
        {items.length ? (
          <>
            {data.average != null && <span className="ez:font-body ez:text-site-figure-lg ez:lg:text-site-page">{data.average.toFixed(1)}</span>}
            {data.average != null && <StarRow rating={data.average} className="ez:text-muted" />}
            {data.count != null && <span className="ez:text-site-body ez:text-muted">{`${STAY_TITLE.reviews} ${data.count}`}</span>}
          </>
        ) : (
          <>
            <span className="ez:text-site-figure-lg">
              <Bar size="short" strong />
            </span>
            <BlankStars />
          </>
        )}
      </div>
      <div className={cn("ez:mt-10 ez:flex ez:flex-wrap ez:gap-y-row ez:md:-mx-gutter-half ez:md:justify-center ez:lg:mt-12", items.length > 1 && cn(swipe, "ez:max-md:flex-nowrap ez:max-md:*:w-75"))}>
        {items.length
          ? items.map((r, i) => {
              return (
                <div key={`${r.name}-${i}`} className="ez:w-full ez:md:w-1/3 ez:md:px-gutter-half">
                  <article className={cn(line, "ez:grid ez:content-start ez:gap-5 ez:border-t ez:pt-8")}>
                    <StarRow rating={r.rating} className="ez:text-muted" />
                    <p data-el="body" data-script={scriptOf(r.body)} className="ez:m-0 ez:line-clamp-4 ez:min-h-[4lh] ez:text-site-item ez:font-normal ez:leading-relaxed">{r.body}</p>
                    <ReviewPhotos photos={r.photos} max={3} />
                    <ReviewMeta product={room(r.product)} name={r.name} date={r.date} tone={i} className="ez:mt-1" />
                  </article>
                </div>
              );
            })
          : [0, 1, 2].map((i) => (
              <div key={i} className="ez:w-full ez:md:w-1/3 ez:md:px-gutter-half">
                <div aria-hidden="true" className={cn(line, "ez:grid ez:content-start ez:gap-5 ez:border-t ez:pt-8")}>
                  <BlankStars />
                  <Lines className="ez:text-site-item" />
                  <span className="ez:text-site-note">
                    <Bar size="short" />
                  </span>
                </div>
              </div>
            ))}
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

export function Footer({ storeName, phone, hours, legal, stay, guide, account, terms }: StayFooterProps) {
  return (
    <footer data-slot="site-footer" data-variant="editorial" className={cn(line, "ez:border-t ez:text-fg")}>
      <div className="ez:mx-auto ez:max-w-wrap ez:px-page ez:pt-16 ez:pb-10 ez:lg:pt-24 ez:lg:pb-12">
        <p data-el="body" data-script={scriptOf(storeName)} className="ez:m-0 ez:mb-4 ez:font-display ez:text-site-name ez:md:mb-12 ez:wrap-break-word ez:md:text-site-display ez:lg:mb-20 ez:lg:text-site-hero">{storeName}</p>
        <div className="ez:grid ez:grid-cols-2 ez:gap-x-gutter ez:max-md:gap-y-0 ez:md:gap-y-10 ez:md:pb-12 ez:md:grid-cols-[7fr_5fr_5fr_5fr] ez:lg:pb-16">
          <div className="ez:col-span-2 ez:grid ez:content-start ez:gap-4 ez:max-md:pb-4 ez:md:col-span-1 ez:lg:gap-5">
            <span className="ez:text-site-note ez:text-muted">{STAY_TITLE.center}</span>
            {(phone || hours) && (
              <div className="ez:grid ez:gap-site-text">
                {phone && (
                  <a href={`tel:${phone}`} className={cn("ez:font-body ez:text-site-counter ez:text-fg ez:no-underline ez:lg:text-site-name", focusRing)}>
                    {phone}
                  </a>
                )}
                {hours && <span data-script={scriptOf(hours)} className="ez:text-site-body ez:text-muted">{hours}</span>}
              </div>
            )}
          </div>
          <FootFold title={STAY_TITLE.rooms}>
            <FooterNav title={STAY_TITLE.rooms} items={stay} />
          </FootFold>
          <FootFold title={STAY_TITLE.guide}>
            <FooterNav title={STAY_TITLE.guide} items={guide} />
          </FootFold>
          <FootFold title={STAY_TITLE.booking}>
            <FooterNav title={STAY_TITLE.booking} items={account} />
          </FootFold>
        </div>
        <div className={cn(line, "ez:grid ez:gap-4 ez:border-t ez:pt-3 ez:md:gap-6 ez:md:pt-8 ez:md:grid-cols-[minmax(0,1fr)_auto]")}>
          <div className="ez:grid ez:gap-3">
            {terms.length > 0 && (
              <nav aria-label={STAY_TITLE.terms} className="ez:flex ez:flex-wrap ez:gap-x-4 ez:gap-y-1 ez:text-site-body ez:md:gap-x-6 ez:md:gap-y-2">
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

function Crumbs({ items }: { items: StayListProps["crumbs"] }) {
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

const sep = cn(line, "ez:border-l ez:pl-5");

function Condition({ search }: { search: StayListProps["search"] }) {
  return (
    <StayForm
      initial={search}
      max={search.max}
      className="ez:mt-4 ez:flex ez:flex-wrap ez:items-center ez:justify-center ez:gap-x-5 ez:gap-y-2 ez:text-site-body ez:text-fg ez:md:mt-6"
    >
      <span className="ez:inline-flex ez:items-center ez:gap-3">
        <Icon name="calendar" className="ez:text-muted" />
        <span className="ez:inline-flex ez:items-center ez:gap-2">
          <label className="ez:relative ez:inline-flex ez:min-h-11 ez:items-center">
            <DateText which="check_in" placeholder={STAY_TITLE.dateIn} emptyClassName="ez:text-muted" />
            <DateInput which="check_in" />
          </label>
          <span aria-hidden="true">–</span>
          <label className="ez:relative ez:inline-flex ez:min-h-11 ez:items-center">
            <DateText which="check_out" placeholder={STAY_TITLE.dateOut} emptyClassName="ez:text-muted" />
            <DateInput which="check_out" />
          </label>
          <SelectedDot className="ez:ml-1" />
        </span>
      </span>
      <NightsText className={sep} />
      <span className={cn(sep, "ez:inline-flex ez:items-center ez:gap-3")}>
        <span className="ez:inline-flex ez:items-center ez:gap-1">
          {STAY_TITLE.adults}
          <GuestSelect who="adults" className={cn(select, "ez:text-site-body ez:text-fg")} />
        </span>
        <span aria-hidden="true" className="ez:text-muted">
          ·
        </span>
        <span className="ez:inline-flex ez:items-center ez:gap-1">
          {STAY_TITLE.children}
          <GuestSelect who="children" className={cn(select, "ez:text-site-body ez:text-fg")} />
        </span>
      </span>
      <button type="submit" className={cn(textLink, "ez:m-0 ez:ml-3 ez:cursor-pointer ez:bg-transparent ez:px-0 ez:pt-0 ez:font-body ez:text-site-body", focusRing)}>
        {STAY_TITLE.change}
      </button>
    </StayForm>
  );
}

function Rates({ views, peak }: { views: RoomView[]; peak: boolean }) {
  const cols = [STAY_TITLE.weekday, STAY_TITLE.weekend, ...(peak ? [STAY_TITLE.peak, STAY_TITLE.peakWeekend] : [])];
  const th = "ez:w-auto ez:py-5 ez:pl-4 ez:text-right ez:font-normal";
  return (
    <section id="rates" className="ez:mt-section ez:grid">
      <Head title={STAY_TITLE.rates} />
      <div className={cn(body, "ez:overflow-x-auto")}>
        <table className={cn(line, "ez:w-full ez:min-w-160 ez:table-fixed ez:border-collapse ez:border-t ez:text-site-body")}>
          <thead>
            <tr className={cn(line, "ez:border-b ez:text-site-note ez:text-muted")}>
              <th scope="col" className={cn(th, "ez:w-1/5 ez:pl-0 ez:text-left")}>
                {STAY_TITLE.rooms}
              </th>
              {cols.map((c) => (
                <th key={c} scope="col" className={th}>
                  {c}
                </th>
              ))}
              <th scope="col" className={cn(th, "ez:w-1/4")}>
                {STAY_TITLE.extra}
              </th>
            </tr>
          </thead>
          <tbody>
            {views.map((r) => {
              const values = r.rates ? [r.rates.weekday, r.rates.weekend, ...(peak ? [r.rates.peak, r.rates.peakWeekend] : [])] : cols.map(() => null);
              return (
                <tr key={r.id} className={cn(line, "ez:border-b")}>
                  <th scope="row" className="ez:w-auto ez:py-5 ez:pr-4 ez:text-left ez:font-normal ez:text-fg">
                    {r.name}
                  </th>
                  {values.map((v, i) => (
                    <td key={i} className="ez:py-5 ez:pl-4 ez:text-right ez:text-fg">
                      {v ?? "–"}
                    </td>
                  ))}
                  <td className="ez:py-5 ez:pl-4 ez:text-right ez:text-muted">{r.extra ?? "–"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function List({ title, count, crumbs, search, rooms, peak }: StayListProps) {
  const views = rooms.map(roomView);
  const dates = stayDates(search.check_in, search.check_out);
  return (
    <div data-slot="stay-rooms" className="ez:grid ez:grid-cols-1 ez:text-fg">
      <div className="ez:grid ez:justify-items-center ez:text-center">
        <div className="ez:max-md:hidden">
          <Crumbs items={crumbs} />
        </div>
        <h1 data-el="title" className="ez:m-0 ez:font-display ez:text-site-page-sm ez:md:mt-3 ez:lg:text-site-display-md">
          {title}
          <span className="ez:ml-3 ez:align-super ez:font-body ez:text-site-body ez:font-normal ez:text-muted">{count}</span>
        </h1>
        <Condition search={search} />
      </div>
      <div className={cn(line, rows, "ez:mt-4 ez:border-t ez:pt-8 ez:md:mt-6 ez:lg:pt-12")}>
        {views.map((v, i) => (
          <RoomRow key={v.id} v={v} index={i} list dates={dates} />
        ))}
      </div>
      <Rates views={views} peak={peak} />
    </div>
  );
}
