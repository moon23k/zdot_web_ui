import NextLink from "next/link";
import type { ReactNode } from "react";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { Button, ButtonLink } from "../../components/button";
import { ContactLinks } from "../../components/contact-links";
import { Icon } from "../../components/icon";
import { IconButtonLink } from "../../components/icon-button";
import { MoreLink } from "../../components/more-link";
import { Photo } from "../../components/photo";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing, swipe } from "../../utils/styles";
import { contactItems } from "../landing/shared";
import { Bar, BlankButton, BlankPrice, BlankStars, Lines } from "../kit";
import { WideFrame, wideBar } from "../kit/wide";
import type { FooterLink } from "../shop/types";
import type { Room } from "../template/data";
import { DateInput, DateText, GuestSelect, NightsText, SelectedDot, StayForm } from "./booking";
import { StoreMap } from "../../blocks/store-map";
import { StayNavLinks } from "./nav";
import { addOnView, roomNotes, ROOMS_HREF, roomView, sameExtra, STAY_TITLE, stayDates } from "./shared";
import type { StayFooterProps, StayHeaderProps, StayListProps, StaySearch } from "./types";
import { Won } from "../../components/price";
import { SectionTitle } from "../../components/section-title";
import { scriptOf } from "../../utils/writing";
import { linkTarget } from "../shop/shared";
import { ReviewMeta, ReviewPhotos } from "../../blocks/review-card";

const wrap = "ez:mx-auto ez:w-full ez:max-w-wrap ez:box-border ez:px-page";

const hair = "ez:border-0 ez:border-solid ez:border-hairline";

function Head({ title, aside, href }: { title: string; aside?: ReactNode; href?: string }) {
  return (
    <div className="ez:flex ez:flex-wrap ez:items-end ez:justify-between ez:gap-x-6 ez:gap-y-3">
      <SectionTitle className="ez:text-fg">{title}</SectionTitle>
      {aside}
      {href && (
        <MoreLink head soft href={href} className="ez:-my-2">
          {STAY_TITLE.more}
        </MoreLink>
      )}
    </div>
  );
}

export function Header({ name, logoUrl, nav, links }: StayHeaderProps) {
  return (
    <header data-slot="site-header" data-variant="aurora" className="ez:relative ez:z-10 ez:bg-transparent ez:text-fg">
      <div className={cn(wrap, "ez:pt-4 ez:lg:pt-6")}>
        <FoldRow fit={`${name}|${nav.map((n) => n.label).join("|")}`} className="ez:group ez:fx-glass ez:grid ez:h-14 ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-4 ez:rounded-full ez:pr-2 ez:pl-5 ez:lg:h-17 ez:lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] ez:lg:data-fold:grid-cols-[minmax(0,1fr)_auto] ez:lg:data-fold:h-auto ez:lg:data-fold:gap-y-0 ez:lg:data-fold:py-2 ez:lg:pr-3 ez:lg:pl-8">
          <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:max-w-full ez:justify-self-start ez:text-site-item ez:font-normal ez:text-fg ez:no-underline", focusRing)}>
            <SiteLogo name={name} src={logoUrl} />
          </NextLink>
          <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:justify-center ez:gap-x-9 ez:overflow-hidden ez:whitespace-nowrap ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:col-span-full ez:group-data-fold:flex-wrap ez:group-data-fold:gap-y-2 ez:group-data-fold:pb-2">
            <StayNavLinks items={nav} className={cn("ez:text-site-body ez:text-muted ez:no-underline ez:hover:text-fg", focusRing)} currentClassName="ez:font-medium ez:text-fg" />
          </nav>
          <div className="ez:flex ez:items-center ez:justify-self-end ez:gap-2 ez:lg:gap-3">
            <IconButtonLink
              href={links.account.href}
              aria-label={links.account.label}
              className="ez:text-site-body"
            >
              <Icon name="user" />
            </IconButtonLink>
            <ButtonLink data-twin="bar" href={links.book.href} className="ez:min-h-10 ez:px-5 ez:text-site-body ez:lg:min-h-11">
              {links.book.label}
            </ButtonLink>
          </div>
        </FoldRow>
      </div>
    </header>
  );
}

function FooterColumn({ title, items, bare, className }: { title: string; items: FooterLink[]; bare?: boolean; className?: string }) {
  return (
    <nav aria-label={title} className={cn("ez:grid ez:content-start ez:gap-2", className)}>
      {!bare && <span data-script={scriptOf(title)} className="ez:mb-2 ez:text-site-note ez:text-muted ez:max-md:hidden">{title}</span>}
      {items.map((l) => (
        <NextLink
          key={l.href}
          href={l.href}
          {...linkTarget(l)}
          className={cn("ez:justify-self-start ez:text-site-note ez:no-underline ez:hover:text-fg", l.strong ? "ez:font-medium ez:text-fg" : "ez:text-muted", focusRing)}
        >
          {l.label}
        </NextLink>
      ))}
    </nav>
  );
}

export function Footer({ storeName, phone, hours, legal, stay, guide, account, terms }: StayFooterProps) {
  return (
    <footer data-slot="site-footer" data-variant="aurora" className="ez:mt-16 ez:text-fg">
      <div className={cn(wrap, "ez:pt-10 ez:pb-12")}>
        <div className="ez:grid ez:grid-cols-2 ez:gap-x-8 ez:md:grid-cols-4 ez:md:gap-y-10 ez:lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <div className="ez:col-span-2 ez:grid ez:content-start ez:gap-4 ez:max-md:pb-4 ez:md:col-span-4 ez:lg:col-span-1">
            <span data-script={scriptOf(storeName)} className="ez:text-site-item ez:font-normal ez:text-fg">{storeName}</span>
            {(phone || hours) && (
              <div className="ez:grid ez:gap-1">
                <span className="ez:text-site-note ez:text-muted">{STAY_TITLE.center}</span>
                {phone && (
                  <a href={`tel:${phone}`} className={cn("ez:justify-self-start ez:text-site-heading ez:text-fg ez:no-underline", focusRing)}>
                    {phone}
                  </a>
                )}
                {hours && <span data-script={scriptOf(hours)} className="ez:text-site-note ez:text-muted">{hours}</span>}
              </div>
            )}
          </div>
          <FootFold title={STAY_TITLE.bookingGuide}>
              <FooterColumn title={STAY_TITLE.bookingGuide} items={stay} />
            </FootFold>
          <FootFold title={STAY_TITLE.account}>
              <FooterColumn title={STAY_TITLE.account} items={account} />
            </FootFold>
          <FootFold title={STAY_TITLE.support}>
              <FooterColumn title={STAY_TITLE.support} items={guide} />
            </FootFold>
          {terms.length > 0 && <FooterColumn bare title={STAY_TITLE.terms} items={terms} className="ez:max-md:col-span-full ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:py-3 ez:max-md:flex ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1" />}
        </div>
        <div className={cn(hair, "ez:mt-6 ez:border-t ez:md:mt-12 ez:pt-6 ez:text-site-small ez:text-muted")}>
          <p data-el="body" className="ez:m-0">{legal}</p>
        </div>
      </div>
    </footer>
  );
}

const barLayout =
  "ez:grid-cols-2 ez:items-center ez:gap-y-1 ez:p-2 ez:sm:h-21 ez:sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.25fr)_auto] ez:sm:gap-y-0 ez:sm:p-0 ez:sm:pr-3";

const barGrid = cn("ez:fx-glass ez:fx-round-md ez:grid", barLayout);

const heroBar = cn(wideBar, barLayout, "ez:md:w-5/6 ez:lg:w-2/3");

const barCell =
  "ez:relative ez:grid ez:min-w-0 ez:gap-site-text ez:rounded-md ez:px-4 ez:py-2 ez:sm:rounded-none ez:sm:border-0 ez:sm:border-r ez:sm:border-solid ez:sm:border-hairline ez:sm:px-5 ez:sm:py-0 ez:lg:px-6";

const barLabel = "ez:text-site-small ez:text-muted";

const barValue = "ez:flex ez:min-w-0 ez:items-baseline ez:gap-2 ez:text-site-item ez:font-normal ez:whitespace-nowrap ez:text-fg";

const barGo = "ez:fx-press ez:col-span-2 ez:min-h-12 ez:rounded-lg ez:px-6 ez:text-site-body ez:sm:col-span-1 ez:sm:ml-3 ez:sm:min-h-15";

const pick = "ez:cursor-pointer ez:appearance-none ez:border-0 ez:bg-transparent ez:px-0.5 ez:font-body ez:text-site-item ez:font-normal ez:text-fg";

function BarForm({ max, initial, action, shell = barGrid }: { max: number; initial?: StaySearch | null; action?: string | null; shell?: string }) {
  return (
    <StayForm max={max} initial={initial} action={action ?? undefined} className={shell}>
      <div className={cn(barCell, "ez:focus-within:bg-glass")}>
        <span className={barLabel}>{STAY_TITLE.dateIn}</span>
        <span className={barValue}>
          <DateText which="check_in" emptyClassName="ez:text-muted" />
        </span>
        <SelectedDot className="ez:absolute ez:top-2 ez:right-3 ez:sm:top-0 ez:sm:right-4" />
        <DateInput which="check_in" />
      </div>
      <div className={cn(barCell, "ez:focus-within:bg-glass")}>
        <span className={barLabel}>{STAY_TITLE.dateOut}</span>
        <span className={barValue}>
          <DateText which="check_out" emptyClassName="ez:text-muted" />
          <NightsText className="ez:text-site-small ez:text-muted" />
        </span>
        <DateInput which="check_out" />
      </div>
      <div className={cn(barCell, "ez:col-span-2 ez:sm:col-span-1")}>
        <span className={barLabel}>{STAY_TITLE.guests}</span>
        <span className={barValue}>
          <span className="ez:inline-flex ez:items-baseline">
            {STAY_TITLE.adults}
            <GuestSelect who="adults" className={cn(pick, "ez:ml-1", focusRing)} />
          </span>
          <span aria-hidden="true" className="ez:text-site-off">
            ·
          </span>
          <span className="ez:inline-flex ez:items-baseline">
            {STAY_TITLE.children}
            <GuestSelect who="children" className={cn(pick, "ez:ml-1", focusRing)} />
          </span>
        </span>
      </div>
      <Button type="submit" className={barGo}>
        {STAY_TITLE.find}
      </Button>
    </StayForm>
  );
}

function BlankBar({ shell = barGrid }: { shell?: string }) {
  return (
    <div className={shell}>
      {[STAY_TITLE.dateIn, STAY_TITLE.dateOut, STAY_TITLE.guests].map((label, i) => (
        <div key={label} className={cn(barCell, i === 2 && "ez:col-span-2 ez:sm:col-span-1")}>
          <span className={barLabel}>{label}</span>
          <span className="ez:text-site-item">
            <Bar size="short" />
          </span>
        </div>
      ))}
      <BlankButton variant="outline" className={cn(barGo, "ez:border-transparent ez:bg-glass ez:text-muted ez:shadow-none")}>
        {STAY_TITLE.find}
      </BlankButton>
    </div>
  );
}

export function Hero({ data, variant }: SectionProps<"hero">) {
  const title = data.title?.trim() || null;
  const image = data.image ?? data.images?.[0] ?? null;
  const banner = data.href && data.href !== ROOMS_HREF ? data.href : null;
  const max = data.booking?.max ?? null;
  return (
    <WideFrame variant={variant ?? "aurora"} title={title} image={image} href={banner} label={STAY_TITLE.rooms} blank={!image}>
      {max ? <BarForm max={max} action={data.booking?.href} shell={heroBar} /> : <BlankBar shell={heroBar} />}
    </WideFrame>
  );
}

export function Booking() {
  return null;
}

function priceParts(from: string): [string | null, string] {
  return from.startsWith("1박 ") ? ["1박", from.slice(3)] : [null, from];
}

function RoomCard({ room, tone }: { room: Room; tone: number }) {
  const v = roomView(room);
  const out = Boolean(v.today);
  const [unit, amount] = priceParts(v.from);
  const tag = [...(v.sample ? [STAY_TITLE.sample] : []), ...roomNotes(v)].join("\u00a0· ") || null;
  return (
    <NextLink
      href={v.href}
      data-slot="room-card"
      data-state={v.quote?.state}
      data-sample={v.sample || undefined}
      className={cn("ez:group ez:grid ez:min-w-0 ez:grid-cols-1 ez:content-start ez:text-fg ez:no-underline", focusRing)}
    >
      <span className="ez:fx-round-lg ez:block ez:overflow-hidden">
        <Photo src={v.image} alt={v.name} tone={tone} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 432px" className={cn("ez:aspect-3/2 ez:rounded-none ez:md:aspect-4/3", out && "ez:opacity-45")} />
      </span>
      <span className="ez:grid ez:grid-cols-[minmax(0,1fr)_auto] ez:items-baseline ez:gap-x-3 ez:gap-y-site-text ez:px-1.5 ez:pt-4">
        <span data-script={scriptOf(v.name)} className={cn("ez:truncate ez:text-site-item ez:font-normal ez:underline-offset-4 ez:group-hover:underline", out ? "ez:text-muted" : "ez:text-fg")}>{v.name}</span>
        <span className={cn("ez:inline-flex ez:items-baseline ez:gap-x-1.5 ez:text-site-item ez:font-normal", out ? "ez:text-muted" : "ez:text-fg")}>
          {unit && <span className="ez:text-site-small ez:text-muted">{unit}</span>}
          {amount}
        </span>
        <span className="ez:truncate ez:text-site-small ez:text-muted">{v.guests}</span>
        {tag && <span className="ez:justify-self-end ez:text-site-small ez:text-muted">{tag}</span>}
      </span>
    </NextLink>
  );
}

function BlankRoom({ tone }: { tone: number }) {
  return (
    <div className="ez:grid ez:min-w-0 ez:content-start">
      <span className="ez:fx-round-lg ez:block ez:overflow-hidden">
        <Photo src={null} alt="" tone={tone} className="ez:aspect-4/3 ez:rounded-none" />
      </span>
      <span className="ez:grid ez:grid-cols-[minmax(0,1fr)_auto] ez:items-baseline ez:gap-x-3 ez:gap-y-site-text ez:px-1.5 ez:pt-4 ez:text-site-item">
        <Bar />
        <BlankPrice className="ez:text-site-item ez:text-muted" />
        <span className="ez:text-site-small">
          <Bar size="short" />
        </span>
      </span>
    </div>
  );
}

function roomCols(n: number): string {
  if (n === 4) return "ez:sm:grid-cols-2 ez:lg:grid-cols-4";
  if (n <= 2) return "ez:sm:grid-cols-2";
  return "ez:sm:grid-cols-2 ez:lg:grid-cols-3";
}

export function Rooms({ data }: SectionProps<"room_list">) {
  const rooms = (data.rooms ?? []).slice(0, 6);
  return (
    <section data-slot="room-list" id="rooms" data-variant="aurora" data-blank={rooms.length ? undefined : ""} className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={STAY_TITLE.rooms} href={rooms.length ? ROOMS_HREF : undefined} />
      <div className={cn("ez:grid ez:grid-cols-1 ez:gap-x-6 ez:gap-y-10", roomCols(rooms.length || 3), rooms.length > 1 && cn(swipe, "ez:max-md:*:w-75"))}>
        {rooms.length ? rooms.map((r, i) => <RoomCard key={r.id} room={r} tone={i} />) : [0, 1, 2].map((i) => <BlankRoom key={i} tone={i} />)}
      </div>
    </section>
  );
}

export function Amenities({ data }: SectionProps<"amenities">) {
  const items = (data.items ?? []).slice(0, 20);
  const shown: (string | null)[] = items.length ? items.map((it) => it.name) : [null, null, null, null, null, null, null, null];
  return (
    <section data-slot="amenities" id="amenities" data-variant="aurora" data-blank={items.length ? undefined : ""} className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={STAY_TITLE.amenities} />
      <ul className="ez:m-0 ez:grid ez:list-none ez:grid-cols-2 ez:gap-x-6 ez:p-0 ez:md:grid-cols-3 ez:lg:grid-cols-4">
        {shown.map((name, i) => (
          <li key={name ? `${name}-${i}` : i} className={cn(hair, "ez:flex ez:min-w-0 ez:items-center ez:gap-3 ez:border-t ez:text-site-item ez:text-fg ez:max-md:min-h-11 ez:md:py-4")}>
            <Icon name="check" size="sm" className="ez:text-site-off" />
            {name ? <span className="ez:min-w-0 ez:break-keep">{name}</span> : <Bar />}
          </li>
        ))}
      </ul>
    </section>
  );
}

type ReviewItem = NonNullable<SectionProps<"reviews">["data"]["items"]>[number];

const reviewCard = "ez:fx-round-lg ez:flex ez:min-h-60 ez:min-w-0 ez:flex-col ez:bg-surface-alt ez:px-8 ez:py-8 ez:md:min-h-68";

function ReviewCard({ item, room }: { item: ReviewItem; room?: SectionProps<"reviews">["context"]["products"][number] }) {
  return (
    <article className={reviewCard}>
      <span role="img" aria-label={`별점 ${item.rating}점`} className="ez:inline-flex ez:items-center ez:gap-x-1.5 ez:text-site-note ez:text-muted">
        <Icon name="star" size="sm" className="ez:fill-current ez:text-star" />
        {item.rating.toFixed(1)}
      </span>
      <p data-el="body" data-script={scriptOf(item.body)} className="ez:m-0 ez:mt-4 ez:line-clamp-4 ez:text-site-item ez:leading-relaxed ez:whitespace-pre-line ez:text-fg">{item.body}</p>
      <ReviewPhotos photos={item.photos} max={3} className="ez:mt-4" />
      <ReviewMeta product={room} name={item.name} date={item.date} subClassName="ez:text-muted" className="ez:mt-auto ez:pt-6" />
    </article>
  );
}

function BlankReview() {
  return (
    <div className={reviewCard}>
      <BlankStars />
      <Lines className="ez:mt-5 ez:text-site-item" />
      <span className="ez:mt-auto ez:pt-6 ez:text-site-small">
        <Bar size="short" />
      </span>
    </div>
  );
}

export function Reviews({ data, context }: SectionProps<"reviews">) {
  const items = (data.items ?? []).slice(0, 3);
  const count = data.count ?? items.length;
  const aside =
    items.length && data.average != null ? <span className="ez:pb-1 ez:text-site-body ez:text-muted">{`${data.average.toFixed(1)} · ${count}`}</span> : null;
  return (
    <section data-slot="reviews" id="reviews" data-variant="aurora" data-blank={items.length ? undefined : ""} className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={STAY_TITLE.reviews} aside={aside} />
      <div className={cn("ez:grid ez:grid-cols-1 ez:gap-4 ez:md:grid-cols-3 ez:md:gap-6", items.length > 1 && cn(swipe, "ez:max-md:*:w-75"))}>
        {items.length
          ? items.map((r, i) => <ReviewCard key={`${r.name}-${r.date ?? ""}-${i}`} item={r} room={r.product ? context.products.find((p) => p.id === r.product) : undefined} />)
          : [0, 1, 2].map((i) => <BlankReview key={i} />)}
      </div>
    </section>
  );
}

const mapTile = "ez:fx-round-md ez:border ez:border-solid ez:border-glass-edge ez:bg-glass ez:lg:aspect-auto ez:lg:min-h-95";

export function Location({ data, context }: SectionProps<"location">) {
  const address = data.address?.trim() || null;
  const phone = address ? data.phone?.trim() || null : null;
  return (
    <section data-slot="location" id="location" data-variant="aurora" data-blank={address ? undefined : ""} className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={STAY_TITLE.location} />
      <div className="ez:fx-aurora-wash ez:fx-round-xl ez:grid ez:gap-4 ez:p-3 ez:md:p-10 ez:lg:grid-cols-[5fr_7fr]">
        <div className="ez:flex ez:min-w-0 ez:flex-col ez:md:fx-glass ez:md:fx-round-md ez:md:px-8 ez:md:pt-4 ez:md:pb-8">
          <p data-el="body" data-script={scriptOf(address)} className={cn(hair, "ez:m-0 ez:border-b ez:py-4 ez:text-site-body ez:break-keep ez:text-fg")}>{address ?? <Bar size="long" />}</p>
          {address && <ContactLinks look="glass" items={contactItems({ phone, map: data.href, mapLabel: STAY_TITLE.map })} className="ez:md:mt-auto ez:md:pt-8" />}
        </div>
        <StoreMap address={address} lat={data.lat} lng={data.lng} name={context.storeName} logo={address ? context.logo : null} href={address ? data.href : null} className={mapTile} />
      </div>
    </section>
  );
}

function RoomRow({ room, search, tone }: { room: Room; search: StaySearch; tone: number }) {
  const v = roomView(room);
  const q = v.quote;
  const full = q?.state === "full";
  const [unit, amount] = priceParts(v.from);
  const note = roomNotes(v).join("\u00a0· ");
  return (
    <article
      data-slot="room-card"
      data-state={q?.state}
      data-sample={v.sample || undefined}
      className="ez:fx-round-lg ez:grid ez:gap-5 ez:bg-surface-alt ez:p-3 ez:md:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] ez:md:gap-x-8 ez:md:p-4 ez:lg:grid-cols-[22rem_minmax(0,1fr)_17rem] ez:lg:gap-x-10"
    >
      <NextLink href={v.href} tabIndex={-1} aria-hidden="true" className="ez:block ez:self-start">
        <Photo src={v.image} alt="" tone={tone} preload={tone < 2} sizes="(max-width: 768px) 100vw, 352px" className={cn("ez:aspect-4/3", full && "ez:opacity-45")} />
      </NextLink>
      <div className="ez:flex ez:min-w-0 ez:flex-col ez:items-start ez:gap-1 ez:px-2 ez:md:px-0 ez:md:py-2">
        {(v.guests || v.sample) && (
          <p data-el="body" className="ez:m-0 ez:flex ez:gap-2 ez:text-site-small ez:text-muted">
            {v.guests && <span>{v.guests}</span>}
            {v.sample && <span>{STAY_TITLE.sample}</span>}
          </p>
        )}
        <SectionTitle className={cn("ez:mb-2", full ? "ez:text-muted" : "ez:text-fg")}>{v.name}</SectionTitle>
        <MoreLink href={v.href} className="ez:mt-4 ez:self-start ez:md:mt-auto ez:md:pt-4">
          {STAY_TITLE.view}
        </MoreLink>
      </div>
      <div className={cn(hair, "ez:flex ez:min-w-0 ez:flex-col ez:border-t ez:px-2 ez:pt-5 ez:pb-2 ez:md:col-span-2 ez:md:px-0 ez:lg:col-span-1 ez:lg:border-t-0 ez:lg:border-l ez:lg:py-2 ez:lg:pr-2 ez:lg:pl-8")}>
        <div className="ez:grid ez:justify-items-end ez:text-right">
          {q && search.check_in && <p data-el="body" className="ez:m-0 ez:text-site-small ez:text-muted">{[stayDates(search.check_in, search.check_out), q.nights].filter(Boolean).join("\u00a0· ")}</p>}
          <p data-el="body" className="ez:m-0 ez:flex ez:items-baseline ez:gap-x-1.5">
            {!q && unit && <span className="ez:text-site-small ez:text-muted">{unit}</span>}
            <span className={cn("ez:text-site-heading", full ? "ez:text-muted" : "ez:text-fg")}><Won value={q ? q.price : amount} /></span>
          </p>
          {note && <p data-el="body" data-script={scriptOf(note)} className="ez:m-0 ez:text-site-small ez:text-muted">{note}</p>}
        </div>
        {v.book && (
          <ButtonLink href={v.book} block className="ez:fx-press ez:mt-6 ez:min-h-12 ez:rounded-lg ez:text-site-body ez:lg:mt-auto">
            {STAY_TITLE.book}
          </ButtonLink>
        )}
      </div>
    </article>
  );
}

const rateHead = "ez:h-12 ez:w-auto ez:px-6 ez:text-site-note ez:font-normal ez:whitespace-nowrap ez:text-muted";

const rateCell = "ez:h-13 ez:w-auto ez:px-6 ez:text-right ez:font-normal ez:whitespace-nowrap ez:text-fg";

function RateTable({ rooms, peak }: { rooms: Room[]; peak: boolean }) {
  const views = rooms.map(roomView);
  const extra = sameExtra(rooms);
  const first = rooms[0];
  const heads = [STAY_TITLE.weekday, STAY_TITLE.weekend, ...(peak ? [STAY_TITLE.peak, STAY_TITLE.peakWeekend] : []), ...(extra ? [] : [STAY_TITLE.extra])];
  return (
    <section id="rates" data-slot="stay-rates" className="ez:mt-24 ez:grid ez:scroll-mt-6 ez:gap-site-title">
      <SectionTitle className="ez:text-fg">{STAY_TITLE.rates}</SectionTitle>
      <div className="ez:fx-round-lg ez:overflow-hidden ez:bg-surface-alt">
        <div className="ez:overflow-x-auto">
          <table className="ez:w-full ez:border-collapse ez:text-site-body">
            <thead>
              <tr className={cn(hair, "ez:border-b")}>
                <th scope="col" className={cn(rateHead, "ez:text-left")}>
                  {STAY_TITLE.rooms}
                </th>
                {heads.map((h) => (
                  <th key={h} scope="col" className={cn(rateHead, "ez:text-right")}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {views.map((r) => (
                <tr key={r.id} className={cn(hair, "ez:border-b ez:last:border-b-0")}>
                  <th scope="row" className="ez:h-13 ez:w-auto ez:px-6 ez:text-left ez:font-normal ez:whitespace-nowrap ez:text-fg">
                    {r.name}
                  </th>
                  <td className={rateCell}>{r.rates?.weekday ?? "–"}</td>
                  <td className={rateCell}>{r.rates?.weekend ?? "–"}</td>
                  {peak && <td className={rateCell}>{r.rates?.peak ?? "–"}</td>}
                  {peak && <td className={rateCell}>{r.rates?.peakWeekend ?? "–"}</td>}
                  {!extra && <td className={rateCell}>{r.extra ?? "–"}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {extra && first && (
          <p data-el="body" className={cn(hair, "ez:m-0 ez:flex ez:flex-wrap ez:items-center ez:gap-x-8 ez:gap-y-1 ez:border-t ez:px-6 ez:py-4 ez:text-site-body ez:text-muted")}>
            <span className="ez:mr-auto ez:text-site-note">{STAY_TITLE.extra}</span>
            <span>
              {STAY_TITLE.adults} <span className="ez:ml-1.5 ez:text-fg"><Won amount={first.extra_adult_fee ?? 0} /></span>
            </span>
            <span>
              {STAY_TITLE.children} <span className="ez:ml-1.5 ez:text-fg"><Won amount={first.extra_child_fee ?? 0} /></span>
            </span>
          </p>
        )}
      </div>
    </section>
  );
}

function AddOnList({ items, photo }: { items: StayListProps["addOns"]; photo?: string | null }) {
  const views = items.map(addOnView);
  return (
    <section data-slot="stay-add-ons" className={cn("ez:mt-24 ez:grid ez:items-center ez:gap-6", photo && "ez:lg:grid-cols-[5fr_7fr]")}>
      <div className="ez:grid ez:min-w-0 ez:gap-site-title">
        <SectionTitle className="ez:text-fg">{STAY_TITLE.addOns}</SectionTitle>
        <ul className="ez:m-0 ez:list-none ez:p-0">
          {views.map((a, i) => (
            <li key={`${a.name}-${i}`} className={cn(hair, "ez:grid ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-4 ez:border-t ez:py-4")}>
              <span className="ez:grid ez:min-w-0 ez:gap-site-text">
                <span data-script={scriptOf(a.name)} className="ez:text-site-item ez:font-normal ez:text-fg">{a.name}</span>
                <span className="ez:text-site-small ez:text-muted">{[a.unit, a.pay].filter(Boolean).join("\u00a0· ")}</span>
              </span>
              <span className="ez:text-site-item ez:text-fg"><Won value={a.price} /></span>
            </li>
          ))}
        </ul>
      </div>
      {photo && (
        <div className="ez:fx-round-xl ez:overflow-hidden">
          <Photo src={photo} alt="" tone={2} sizes="(max-width: 1024px) 100vw, 780px" className="ez:aspect-4/3 ez:rounded-none ez:lg:aspect-auto ez:lg:h-120" />
        </div>
      )}
    </section>
  );
}

export function List({ title, count, search, rooms, peak, addOns, photo }: StayListProps) {
  return (
    <div data-slot="stay-rooms" data-variant="aurora" className="ez:grid ez:grid-cols-1 ez:pt-6 ez:text-fg">
      <div className="ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-3 ez:gap-y-1">
        <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:text-site-section ez:text-fg ez:md:text-site-page">{title}</h1>
        {count ? <span className="ez:text-site-item ez:font-normal ez:text-muted">{count}</span> : null}
      </div>
      <div data-slot="stay-search" className="ez:pt-8">
        <BarForm max={search.max} initial={search} action={ROOMS_HREF} />
      </div>
      <div className="ez:mt-8 ez:grid ez:gap-4">
        {rooms.map((r, i) => (
          <RoomRow key={r.id} room={r} search={search} tone={i} />
        ))}
      </div>
      <RateTable rooms={rooms} peak={peak} />
      {addOns.length > 0 && <AddOnList items={addOns} photo={photo} />}
    </div>
  );
}
