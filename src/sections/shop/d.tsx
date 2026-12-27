import NextLink from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "../../components/button";
import { ProductGrid } from "../../blocks/product-grid";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { Icon } from "../../components/icon";
import { IconButtonLink } from "../../components/icon-button";
import { MoreLink } from "../../components/more-link";
import { Photo } from "../../components/photo";
import { SectionTitle } from "../../components/section-title";
import { STAR_PATH } from "../../components/star-row";
import type { SectionProps } from "../../renderer/registry";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { won } from "../../utils/format";
import { focusRing, swipe } from "../../utils/styles";
import { Bar, BlankPrice, BlankStars, Lines } from "../kit";
import { ShopNavLinks } from "./nav";
import { BEST_HREF, categoryHref, fillCols, FRESH_HREF, lastOdd, linkTarget, productView, SHOP_TITLE, shownCount, SLIDE, ListPrice } from "./shared";
import { SHELF_DEFAULTS, SHELF_RATIO, shelfCols, shelfOf, shelfSizes, shelfView, type Shelf } from "./shelf";
import type { CatalogPromo, FooterLink, ShopFooterProps, ShopHeaderProps, ShopListProps } from "./types";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";
import { ReviewMeta, ReviewPhotos } from "../../blocks/review-card";

const CARD_SIZES = "(max-width: 1024px) 50vw, 330px";

const wrap = "ez:mx-auto ez:w-full ez:max-w-wrap ez:box-border ez:px-page";

const sectionTitle = "ez:m-0 ez:text-site-section ez:text-fg ez:lg:text-site-display-md";

const headerButton = "ez:fx-press ez:min-h-11 ez:shrink-0 ez:px-5 ez:text-site-body ez:max-lg:hidden";

const hair = "ez:border-0 ez:border-solid ez:border-hairline";

function Head({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <div className="ez:mb-site-title ez:flex ez:flex-wrap ez:items-end ez:justify-between ez:gap-x-6 ez:gap-y-3">
      <SectionTitle className="ez:text-fg">{title}</SectionTitle>
      {aside}
    </div>
  );
}

function More({ href }: { href: string }) {
  return (
    <MoreLink head soft href={href} className="ez:-my-2">
      {SHOP_TITLE.more}
    </MoreLink>
  );
}

export function Header({ name, logoUrl, cartCount, nav, links }: ShopHeaderProps) {
  const cart = cartCount ? `장바구니 ${cartCount}` : "장바구니";
  return (
    <header data-slot="site-header" data-variant="aurora" className="ez:relative ez:z-10 ez:bg-transparent ez:pt-3 ez:lg:pt-6">
      <div className={wrap}>
        <FoldRow fit={`${name}|${[nav.fresh, nav.best, ...nav.categories].map((n) => n.label).join("|")}`} className="ez:group ez:fx-glass ez:grid ez:h-14 ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-x-6 ez:rounded-full ez:pr-2 ez:pl-5 ez:lg:h-17 ez:lg:grid-cols-[auto_minmax(0,1fr)_auto] ez:lg:data-fold:grid-cols-[minmax(0,1fr)_auto] ez:lg:data-fold:h-auto ez:lg:data-fold:py-2 ez:lg:gap-x-9 ez:lg:pr-3 ez:lg:pl-8">
          <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:max-w-full ez:justify-self-start ez:text-site-item ez:font-normal ez:text-fg ez:no-underline", focusRing)}>
            <SiteLogo name={name} src={logoUrl} />
          </NextLink>
          <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:justify-end ez:gap-x-9 ez:overflow-hidden ez:whitespace-nowrap ez:max-lg:hidden ez:group-data-fold:justify-center ez:group-data-fold:order-last ez:group-data-fold:col-span-full ez:group-data-fold:flex-wrap ez:group-data-fold:gap-y-2 ez:group-data-fold:pb-2">
            <ShopNavLinks
              items={[nav.fresh, nav.best, ...nav.categories]}
              className={cn("ez:text-site-body ez:text-muted ez:no-underline ez:hover:text-fg", focusRing)}
              currentClassName="ez:font-medium ez:text-fg"
            />
          </nav>
          <div className="ez:flex ez:items-center ez:justify-self-end ez:gap-x-0.5 ez:lg:gap-x-1">
            <IconButtonLink tone="fg" href={links.search} aria-label="검색" className="ez:relative">
              <Icon name="search" />
            </IconButtonLink>
            <IconButtonLink tone="fg" href={links.account.href} aria-label={links.account.label} className="ez:relative">
              <Icon name="user" />
            </IconButtonLink>
            <IconButtonLink tone="fg" href={links.likes} aria-label="찜" className="ez:relative">
              <Icon name="heart" />
            </IconButtonLink>
            <IconButtonLink tone="fg" href={links.cart} aria-label={cart} className="ez:relative">
              <Icon name="bag" />
              {cartCount ? <span aria-hidden="true" className="ez:absolute ez:top-2 ez:right-1.5 ez:size-1.75 ez:rounded-full ez:bg-primary" /> : null}
            </IconButtonLink>
            <ButtonLink href={nav.all.href} className={cn(headerButton, "ez:lg:ml-4")}>
              {nav.all.label}
            </ButtonLink>
          </div>
        </FoldRow>
      </div>
    </header>
  );
}

function FooterColumn({ title, items, terms }: { title: string; items: FooterLink[]; terms?: boolean }) {
  return (
    <nav aria-label={title} className={cn("ez:grid ez:content-start ez:gap-3", terms && "ez:max-md:col-span-full ez:max-md:flex ez:max-md:flex-row ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1 ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:py-3")}>
      {!terms && <span data-script={scriptOf(title)} className="ez:max-md:hidden ez:text-site-note ez:text-fg">{title}</span>}
      <ul className={cn("ez:m-0 ez:grid ez:list-none ez:gap-2 ez:p-0 ez:text-site-note", terms && "ez:max-md:flex ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1")}>
        {items.map((l) => (
          <li key={l.href}>
            <NextLink href={l.href} {...linkTarget(l)} className={cn("ez:no-underline ez:hover:text-fg", l.strong ? "ez:font-medium ez:text-fg" : "ez:text-muted", focusRing)}>
              {l.label}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer({ storeName, phone, hours, legal, shop, guide, account, terms }: ShopFooterProps) {
  return (
    <footer data-slot="site-footer" data-variant="aurora" className="ez:text-fg">
      <div className={cn(wrap, "ez:pt-16 ez:pb-12 ez:lg:pt-20 ez:lg:pb-16")}>
        <div className="ez:grid ez:grid-cols-2 ez:gap-x-6 ez:md:grid-cols-4 ez:md:gap-y-10 ez:lg:grid-cols-[6fr_3fr_3fr_3fr_3fr]">
          <div className="ez:col-span-2 ez:grid ez:content-start ez:gap-3 ez:max-md:pb-4 ez:md:col-span-4 ez:lg:col-span-1">
            <p data-el="body" data-script={scriptOf(storeName)} className="ez:m-0 ez:text-site-item ez:font-normal ez:text-fg">{storeName}</p>
            {(phone || hours) && (
              <div className="ez:grid ez:gap-site-text ez:text-site-note ez:text-muted">
                <span>고객센터</span>
                {phone && (
                  <a href={`tel:${phone}`} className={cn("ez:justify-self-start ez:text-fg ez:no-underline ez:hover:underline", focusRing)}>
                    {phone}
                  </a>
                )}
                {hours && <span>{hours}</span>}
              </div>
            )}
          </div>
          <FootFold title="쇼핑">
            <FooterColumn title="쇼핑" items={shop} />
          </FootFold>
          <FootFold title="이용 안내">
            <FooterColumn title="이용 안내" items={guide} />
          </FootFold>
          <FootFold title="마이페이지">
            <FooterColumn title="마이페이지" items={account} />
          </FootFold>
          {terms.length > 0 && <FooterColumn terms title="약관" items={terms} />}
        </div>
        <p data-el="body" className="ez:m-0 ez:mt-3 ez:text-site-small ez:leading-relaxed ez:text-muted ez:md:mt-12 ez:lg:mt-16">{legal}</p>
      </div>
    </footer>
  );
}

function Card({ product, shelf, sizes = CARD_SIZES, eager }: { product: ProductSummary; shelf: Shelf; sizes?: string; eager?: boolean }) {
  const v = shelfView(productView(product), shelf);
  const label = v.soldOut ? "품절" : v.sample ? "예시" : null;
  return (
    <NextLink
      href={v.href}
      data-slot="product-card"
      data-sold-out={v.soldOut ? "" : undefined}
      data-sample={v.sample ? "" : undefined}
      className={cn("ez:group ez:grid ez:min-w-0 ez:grid-cols-1 ez:content-start ez:text-fg ez:no-underline", focusRing)}
    >
      <span className="ez:fx-round-lg ez:block ez:overflow-hidden">
        <Photo src={v.cover} alt={v.name} preload={eager} sizes={sizes} className={cn(SHELF_RATIO[shelf.ratio], "ez:rounded-none")} />
      </span>
      <span className="ez:grid ez:grid-cols-1 ez:gap-y-site-text ez:px-1.5 ez:pt-4">
        <span data-script={scriptOf(v.name)} className="ez:name-2 ez:text-site-item ez:font-normal ez:text-fg ez:underline-offset-4 ez:group-hover:underline">{v.name}</span>
        <ListPrice list={v.list} />
        <span className="ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-1.5 ez:text-site-item ez:font-normal ez:text-fg">
          <span className="ez:flex ez:items-baseline ez:gap-x-1 ez:whitespace-nowrap">
            {v.rate > 0 && <span className="ez:font-normal ez:text-primary">{v.rate}%</span>}
            <Won value={v.price} />
          </span>
          {label && <span className="ez:ml-auto ez:text-site-small ez:text-muted">{label}</span>}
        </span>
      </span>
    </NextLink>
  );
}

function BlankCard({ tone, ratio }: { tone: number; ratio: Shelf["ratio"] }) {
  return (
    <div className="ez:grid ez:min-w-0 ez:content-start">
      <span className="ez:fx-round-lg ez:block ez:overflow-hidden">
        <Photo src={null} alt="" tone={tone} className={cn(SHELF_RATIO[ratio], "ez:rounded-none")} />
      </span>
      <span className="ez:grid ez:grid-cols-1 ez:gap-y-site-text ez:px-1.5 ez:pt-4 ez:text-site-item">
        <Bar />
        <BlankPrice className="ez:text-muted" />
      </span>
    </div>
  );
}

const gridGap = "ez:grid ez:gap-x-3 ez:gap-y-8 ez:md:gap-x-6 ez:md:gap-y-10";

function Row({ slot, title, aside, items, shelf, count, slide }: { slot: string; title: string; aside?: ReactNode; items: ProductSummary[]; shelf: Shelf; count: number; slide?: boolean }) {
  const sizes = shelfSizes(shelf, "aurora", CARD_SIZES);
  const two = shelf.cols_mobile === 2;
  const strip = slide && two && items.length > 2;
  return (
    <section data-slot={slot} data-variant="aurora" data-blank={items.length ? undefined : ""} className="ez:text-fg">
      <Head title={title} aside={items.length ? aside : undefined} />
      <div className={cn(gridGap, shelfCols(shelf, undefined, items.length), strip && SLIDE.row)}>
        {items.length
          ? items.map((p, i) => (
              <div key={p.id} className={cn("ez:grid ez:min-w-0", two && lastOdd(i, items.length, 4), strip && SLIDE.item)}>
                <Card product={p} shelf={shelf} sizes={sizes} />
              </div>
            ))
          : Array.from({ length: count }, (_, i) => <BlankCard key={i} tone={i} ratio={shelf.ratio} />)}
      </div>
    </section>
  );
}

const tabLink = cn("ez:inline-flex ez:min-h-10 ez:shrink-0 ez:items-center ez:no-underline ez:hover:text-fg", focusRing);

export function Best({ data, context, grid }: SectionProps<"best_grid">) {
  const count = grid?.pc ?? 4;
  const items = (data.items ?? []).slice(0, count);
  const kinds = context.categories.filter((c) => c.product_count !== 0).slice(0, 4);
  const aside = kinds.length ? (
    <nav aria-label={SHOP_TITLE.categories} className="ez:flex ez:max-w-full ez:gap-x-6 ez:overflow-x-auto ez:text-site-body ez:whitespace-nowrap ez:md:gap-x-7">
      <NextLink href={BEST_HREF} className={cn(tabLink, "ez:font-medium ez:text-fg")}>
        전체
      </NextLink>
      {kinds.map((c) => (
        <NextLink data-script={scriptOf(c.name)} key={c.id} href={categoryHref(c.id)} className={cn(tabLink, "ez:text-muted")}>
          {c.name}
        </NextLink>
      ))}
    </nav>
  ) : (
    <More href={BEST_HREF} />
  );
  return <Row slot="best-grid" title={SHOP_TITLE.best} aside={aside} items={items} shelf={shelfOf("aurora", context.shelf)} count={count} />;
}

export function NewArrivals({ data, context, grid }: SectionProps<"product_grid">) {
  const pc = grid?.pc ?? 4;
  return <Row slide slot="product-grid" title={SHOP_TITLE.fresh} aside={<More href={FRESH_HREF} />} items={context.products.slice(0, shownCount(data.count, pc))} shelf={shelfOf("aurora", context.shelf)} count={pc} />;
}

export function Band({ data }: SectionProps<"photo_band">) {
  const image = data.image ?? data.images?.[0] ?? null;
  const body = data.body?.trim() || null;
  const side = !image || Boolean(body);
  return (
    <section data-slot="photo-band" data-variant="aurora" data-blank={image ? undefined : ""} className={cn("ez:grid ez:grid-cols-1 ez:text-fg", side && "ez:items-center ez:gap-8 ez:lg:grid-cols-[7fr_5fr] ez:lg:gap-6")}>
      <div className="ez:fx-round-xl ez:overflow-hidden">
        <Photo src={image} alt="" sizes="(max-width: 1024px) 100vw, 780px" tone={1} className="ez:aspect-[4/3] ez:rounded-none ez:lg:aspect-auto ez:lg:h-140" />
      </div>
      {side && (
        <div className="ez:grid ez:justify-items-start ez:lg:pl-12">
          {image ? (
            <p data-el="body" data-script={scriptOf(body)} className="ez:m-0 ez:max-w-100 ez:text-site-body ez:leading-relaxed ez:whitespace-pre-line ez:text-muted">{body}</p>
          ) : (
            <span className="ez:w-3/5 ez:text-site-section ez:lg:text-site-display-md">
              <Bar size="full" block />
            </span>
          )}
        </div>
      )}
    </section>
  );
}

type ReviewItem = NonNullable<SectionProps<"reviews">["data"]["items"]>[number];

const reviewCard = "ez:flex ez:min-h-60 ez:min-w-0 ez:flex-col ez:fx-round-lg ez:bg-surface-alt ez:px-6 ez:py-6 ez:md:min-h-68 ez:md:px-8 ez:md:py-8";

function ReviewCard({ item, product }: { item: ReviewItem; product?: ProductSummary }) {
  return (
    <article className={reviewCard}>
      <span role="img" aria-label={`별점 ${item.rating}점`} className="ez:inline-flex ez:items-center ez:gap-x-1.5 ez:text-site-note ez:text-muted">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="ez:size-3.5 ez:text-star">
          <path fill="currentColor" d={STAR_PATH} />
        </svg>
        {item.rating.toFixed(1)}
      </span>
      <p data-el="body" data-script={scriptOf(item.body)} className="ez:m-0 ez:mt-4 ez:line-clamp-4 ez:text-site-item ez:leading-relaxed ez:text-pretty ez:text-fg">{item.body}</p>
      <ReviewPhotos photos={item.photos} max={3} className="ez:mt-4" />
      <ReviewMeta product={product} name={item.name} date={item.date} subClassName="ez:text-muted" className="ez:mt-auto ez:pt-5" />
    </article>
  );
}

function BlankReview() {
  return (
    <div className={reviewCard}>
      <BlankStars />
      <Lines className="ez:mt-5 ez:text-site-item" />
      <span className="ez:mt-auto ez:pt-5 ez:text-site-small">
        <Bar size="short" />
      </span>
    </div>
  );
}

export function Reviews({ data, context }: SectionProps<"reviews">) {
  const items = (data.items ?? []).filter((r, i, all) => !r.product || all.findIndex((x) => x.product === r.product) === i).slice(0, 3);
  const summary =
    items.length && data.average != null && data.count ? (
      <span className="ez:text-site-body ez:text-muted">
        {data.average.toFixed(1)}&nbsp;· <span className="ez:sr-only">{SHOP_TITLE.reviews} </span>
        {data.count}
      </span>
    ) : undefined;
  return (
    <section data-slot="reviews" data-variant="aurora" data-blank={items.length ? undefined : ""} className="ez:text-fg">
      <Head title={SHOP_TITLE.reviews} aside={summary} />
      <div className={cn("ez:grid ez:grid-cols-1 ez:gap-3 ez:md:gap-6", fillCols(items.length || 3), items.length > 1 && cn(swipe, "ez:max-md:*:w-75"))}>
        {items.length
          ? items.map((r, i) => <ReviewCard key={`${r.name}-${r.date ?? ""}-${i}`} item={r} product={r.product ? context.products.find((p) => p.id === r.product) : undefined} />)
          : [0, 1, 2].map((i) => <BlankReview key={i} />)}
      </div>
    </section>
  );
}

type GuideCell = { label: string; value: string | null; note?: string | null; href?: string | null };

const guideCell = cn(
  hair,
  "ez:grid ez:min-w-0 ez:content-start ez:gap-2 ez:py-5 ez:text-fg ez:no-underline ez:max-sm:border-t ez:max-sm:first:border-t-0 ez:lg:border-l ez:lg:px-12 ez:lg:py-0 ez:lg:first:border-l-0",
);

function GuideBody({ cell }: { cell: GuideCell }) {
  return (
    <>
      <span className="ez:text-site-note ez:text-muted">{cell.label}</span>
      {cell.value ? (
        <span className="ez:text-site-heading"><Won value={cell.value} /></span>
      ) : (
        <span className="ez:text-site-heading">
          <Bar />
        </span>
      )}
      {cell.note && <span data-script={scriptOf(cell.note)} className="ez:text-site-note ez:text-muted">{cell.note}</span>}
    </>
  );
}

export function Guide({ data, context }: SectionProps<"shop_guide">) {
  const ship = context.shipping;
  const cells: GuideCell[] = [
    { label: "배송비", value: ship ? (ship.base_fee ? won(ship.base_fee) : "무료") : null, note: ship?.free_threshold ? `${won(ship.free_threshold)} 이상 무료` : null },
    { label: "교환 배송비", value: ship ? won(ship.exchange_fee) : null },
    { label: "반품 배송비", value: ship ? won(ship.return_fee) : null, href: ship ? (data.returns ?? null) : null },
  ];
  const empty = !ship;
  return (
    <section
      data-slot="shop-guide"
      data-variant="aurora"
      data-blank={empty ? "" : undefined}
      className="ez:grid ez:grid-cols-1 ez:gap-x-6 ez:fx-round-xl ez:bg-surface-alt ez:px-6 ez:py-3 ez:text-fg ez:sm:grid-cols-3 ez:sm:py-6 ez:lg:gap-x-0 ez:lg:px-0 ez:lg:py-12"
    >
      {cells.map((cell) =>
        cell.href && cell.value ? (
          <NextLink key={cell.label} href={cell.href} className={cn(guideCell, "ez:hover:underline ez:underline-offset-4", focusRing)}>
            <GuideBody cell={cell} />
          </NextLink>
        ) : (
          <div key={cell.label} className={guideCell}>
            <GuideBody cell={cell} />
          </div>
        ),
      )}
    </section>
  );
}

function Promo({ promo, single }: { promo: CatalogPromo; single: boolean }) {
  return (
    <NextLink href={promo.href} className={cn("ez:group ez:relative ez:block ez:self-start ez:text-fg ez:no-underline", single ? "ez:col-span-1 ez:lg:col-span-2" : "ez:col-span-2", focusRing)}>
      <span className="ez:fx-round-xl ez:relative ez:block ez:overflow-hidden" style={{ aspectRatio: 2.08 }}>
        <Photo src={promo.image} alt="" sizes="(max-width: 1024px) 100vw, 680px" tone={2} className="ez:absolute ez:inset-0 ez:aspect-auto ez:h-full ez:rounded-none" />
      </span>
      <span className="ez:fx-glass ez:mt-3 ez:grid ez:gap-4 ez:fx-round-md ez:p-6 ez:sm:absolute ez:sm:right-5 ez:sm:bottom-5 ez:sm:left-5 ez:sm:mt-0 ez:sm:max-w-90">
        <span data-script={scriptOf(promo.title)} className="ez:text-site-heading ez:text-balance">{promo.title}</span>
        <span className="ez:inline-flex ez:items-center ez:gap-2 ez:text-site-body ez:underline-offset-4 ez:group-hover:underline">
          {SHOP_TITLE.more}
          <Icon name="right" size="sm" />
        </span>
      </span>
    </NextLink>
  );
}

function SortMenu({ sorts }: { sorts: ShopListProps["sorts"] }) {
  const current = sorts.find((s) => s.on) ?? sorts[0];
  if (!current) return null;
  return (
    <nav aria-label="정렬" className="ez:shrink-0">
      <details className="ez:group ez:relative">
        <summary className={cn("ez:flex ez:min-h-10 ez:cursor-pointer ez:list-none ez:items-center ez:gap-x-1.5 ez:text-site-body ez:text-fg ez:[&::-webkit-details-marker]:hidden", focusRing)}>
          {current.label}
          <Icon name="down" size="sm" className="ez:text-muted ez:transition-transform ez:group-open:rotate-180" />
        </summary>
        <ul className="ez:fx-lift ez:absolute ez:right-0 ez:z-10 ez:m-0 ez:mt-1 ez:grid ez:min-w-40 ez:list-none ez:rounded-lg ez:bg-surface-alt ez:p-2">
          {sorts.map((s) => (
            <li key={s.href}>
              <NextLink
                href={s.href}
                aria-current={s.on ? "true" : undefined}
                className={cn("ez:flex ez:min-h-10 ez:items-center ez:rounded-md ez:px-3 ez:text-site-body ez:no-underline ez:hover:bg-surface", s.on ? "ez:font-medium ez:text-fg" : "ez:text-muted", focusRing)}
              >
                {s.label}
              </NextLink>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

export function List({ title, count, tabs, sorts, products, more, search, promo, emptyHref, shelf = SHELF_DEFAULTS.aurora }: ShopListProps) {
  const sizes = shelfSizes(shelf, "aurora", CARD_SIZES);
  const cards: ReactNode[] = products.map((p, i) => <Card key={p.id} product={p} eager={i < 4} shelf={shelf} sizes={sizes} />);
  if (promo && cards.length) cards.splice(Math.min(4, cards.length), 0, <Promo key="promo" promo={promo} single={shelf.cols_mobile === 1} />);
  return (
    <div data-slot="catalog-view" data-variant="aurora" className="ez:grid ez:grid-cols-1 ez:pt-6 ez:text-fg ez:lg:pt-10">
      <div className="ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-3 ez:gap-y-1">
        <h1 data-el="title" data-script={scriptOf(title)} className={sectionTitle}>{title}</h1>
        {count ? <span className="ez:text-site-item ez:font-normal ez:text-muted">{count}</span> : null}
      </div>
      {search && <div className="ez:mt-6">{search}</div>}
      <div className="ez:mt-8 ez:flex ez:items-center ez:justify-between ez:gap-6 ez:lg:mt-10">
        <nav aria-label="카테고리" className="ez:-mx-page ez:flex ez:min-w-0 ez:gap-x-6 ez:overflow-x-auto ez:px-page ez:whitespace-nowrap ez:md:mx-0 ez:md:gap-x-7 ez:md:px-0">
          {tabs.map((t) => (
            <NextLink
              key={t.href}
              href={t.href}
              aria-current={t.on ? "page" : undefined}
              className={cn("ez:inline-flex ez:shrink-0 ez:items-baseline ez:gap-x-1.5 ez:py-2 ez:text-site-body ez:no-underline ez:hover:text-fg", t.on ? "ez:fx-tab ez:font-medium ez:text-fg" : "ez:text-muted", focusRing)}
            >
              {t.label}
              {t.count != null && <span className="ez:text-site-small ez:font-normal ez:text-muted">{t.count}</span>}
            </NextLink>
          ))}
        </nav>
        <SortMenu sorts={sorts} />
      </div>
      <div className="ez:mt-8 ez:lg:mt-10">
        {products.length ? <div className={cn(gridGap, "ez:grid-flow-row-dense", shelfCols(shelf))}>{cards}</div> : <ProductGrid products={[]} emptyHref={emptyHref} />}
      </div>
      {more && (
        <div className="ez:mt-12 ez:flex ez:justify-center">
          <ButtonLink variant="glass" href={more} className="ez:shrink-0">
            더 보기
            <Icon name="down" size="sm" />
          </ButtonLink>
        </div>
      )}
    </div>
  );
}
