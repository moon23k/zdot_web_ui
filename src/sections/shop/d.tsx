import NextLink from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "../../components/button";
import { CARD_LINK, CardText } from "../../blocks/product-card";
import { ProductGrid } from "../../blocks/product-grid";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { FootEnd } from "../../blocks/site-footer/foot-end";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { PathSwitch } from "../../blocks/site-header/path-switch";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { CountBadge } from "../../components/count-badge";
import { Icon } from "../../components/icon";
import { IconButtonLink } from "../../components/icon-button";
import { MoreLink } from "../../components/more-link";
import { Photo } from "../../components/photo";
import { SectionTitle } from "../../components/section-title";
import { STAR_PATH } from "../../components/star-row";
import type { SectionProps } from "../../renderer/registry";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { focusRing, swipe } from "../../utils/styles";
import { Bar, BlankStars, Lines } from "../kit";
import { ShopNavLinks } from "./nav";
import { ShopBadge, ShopControls, ShopGuide, ShopSearchButton } from "./pieces";
import { BEST_HREF, categoryHref, fillCols, lastOdd, linkTarget, PRODUCTS_HREF, productView, shelfHead, SHOP_TITLE, shownCount, SLIDE } from "./shared";
import { SHELF_DEFAULTS, SHELF_RATIO, shelfCols, shelfOf, shelfSizes, shelfView, type Shelf } from "./shelf";
import type { CatalogPromo, FooterLink, ShopFooterProps, ShopHeaderProps, ShopListProps } from "./types";
import { scriptOf } from "../../utils/writing";
import { ReviewMeta, ReviewPhotos } from "../../blocks/review-card";

const CARD_SIZES = "(max-width: 1024px) 50vw, 330px";

const wrap = "ez:mx-auto ez:w-full ez:max-w-wrap ez:box-border ez:px-page";

const headerButton = "ez:min-h-11 ez:shrink-0 ez:px-5 ez:text-site-body ez:max-lg:hidden ez:lg:ml-4";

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

export function Header({ name, logoUrl, cartCount, nav, links, menu, search }: ShopHeaderProps) {
  const cart = cartCount ? `장바구니 ${cartCount}` : "장바구니";
  return (
    <header data-slot="site-header" data-variant="aurora" className="ez:relative ez:z-10 ez:bg-transparent ez:pt-3 ez:lg:pt-6">
      <div className={wrap}>
        <FoldRow fit={`${name}|${[nav.fresh, nav.best, ...nav.categories].map((n) => n.label).join("|")}`} className="ez:group ez:fx-glass ez:grid ez:h-14 ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-x-6 ez:rounded-full ez:pr-2 ez:pl-5 ez:lg:h-17 ez:lg:grid-cols-[auto_minmax(0,1fr)_auto] ez:lg:data-fold:grid-cols-[minmax(0,1fr)_auto] ez:lg:data-fold:h-auto ez:lg:data-fold:py-2 ez:lg:gap-x-9 ez:lg:pr-3 ez:lg:pl-8">
          <div className="ez:flex ez:min-w-0 ez:max-w-full ez:items-center ez:gap-x-1 ez:justify-self-start">
            {menu}
            <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:text-site-item ez:font-normal ez:text-fg ez:no-underline", focusRing)}>
              <SiteLogo name={name} src={logoUrl} />
            </NextLink>
          </div>
          <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:justify-end ez:gap-x-9 ez:overflow-hidden ez:whitespace-nowrap ez:max-lg:hidden ez:group-data-fold:justify-center ez:group-data-fold:order-last ez:group-data-fold:col-span-full ez:group-data-fold:flex-wrap ez:group-data-fold:gap-y-2 ez:group-data-fold:pb-2">
            <ShopNavLinks
              items={[nav.fresh, nav.best, ...nav.categories]}
              className={cn("ez:text-site-body ez:text-muted ez:no-underline ez:hover:text-fg", focusRing)}
              currentClassName="ez:font-medium ez:text-fg"
              panel="lift"
            />
          </nav>
          <div className="ez:flex ez:items-center ez:justify-self-end ez:gap-x-0.5 ez:lg:gap-x-1">
            <ShopSearchButton skin="aurora" search={search} href={links.search} popular={(p) => <Card key={p.id} product={p} shelf={SHELF_DEFAULTS.aurora} />} />
            <IconButtonLink tone="fg" href={links.account.href} aria-label={links.account.label} className="ez:relative">
              <Icon name="user" />
            </IconButtonLink>
            <IconButtonLink tone="fg" href={links.likes} aria-label="찜" className="ez:max-lg:hidden">
              <Icon name="heart" />
            </IconButtonLink>
            <IconButtonLink tone="fg" href={links.cart} aria-label={cart} className="ez:w-auto ez:min-w-11">
              <Icon name="bag" />
              <CountBadge count={cartCount} />
            </IconButtonLink>
            <PathSwitch
              below
              prefix={PRODUCTS_HREF}
              match={
                <ButtonLink variant="ghost" href={nav.all.href} className={headerButton}>
                  {nav.all.label}
                </ButtonLink>
              }
              rest={
                <ButtonLink href={nav.all.href} className={cn("ez:fx-press", headerButton)}>
                  {nav.all.label}
                </ButtonLink>
              }
            />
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

export function Footer({ storeName, phone, hours, legal, shop, guide, account, terms, instagram }: ShopFooterProps) {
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
        <FootEnd instagram={instagram} className="ez:mt-3 ez:text-site-small ez:leading-relaxed ez:text-muted ez:md:mt-12 ez:lg:mt-16">{legal}</FootEnd>
      </div>
    </footer>
  );
}

function Card({ product, shelf, sizes = CARD_SIZES, eager }: { product: ProductSummary; shelf: Shelf; sizes?: string; eager?: boolean }) {
  const v = shelfView(productView(product), shelf);
  return (
    <NextLink
      href={v.href}
      data-slot="product-card"
      data-sold-out={v.soldOut ? "" : undefined}
      data-sample={v.sample ? "" : undefined}
      className={CARD_LINK}
    >
      <span className="ez:fx-round-lg ez:block ez:overflow-hidden">
        <Photo src={v.cover} alt={v.name} preload={eager} sizes={sizes} dim={v.badge === "sold_out"} topStart={<ShopBadge skin="aurora" badge={v.badge} />} className={cn(SHELF_RATIO[shelf.ratio], "ez:rounded-none")} />
      </span>
      <CardText view={v} />
    </NextLink>
  );
}

function BlankCard({ tone, ratio }: { tone: number; ratio: Shelf["ratio"] }) {
  return (
    <div className="ez:grid ez:min-w-0 ez:content-start">
      <span className="ez:fx-round-lg ez:block ez:overflow-hidden">
        <Photo src={null} alt="" tone={tone} className={cn(SHELF_RATIO[ratio], "ez:rounded-none")} />
      </span>
      <CardText view={null} />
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
  const head = shelfHead(data);
  return <Row slide={head.slide} slot="product-grid" title={head.title} aside={head.href ? <More href={head.href} /> : undefined} items={context.products.slice(0, shownCount(data.count, pc))} shelf={shelfOf("aurora", context.shelf)} count={pc} />;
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

export function Guide({ data, context }: SectionProps<"shop_guide">) {
  return (
    <ShopGuide
      skin="aurora"
      data={data}
      context={context}
      className="ez:gap-x-6 ez:fx-round-xl ez:px-6 ez:py-3 ez:sm:py-6 ez:lg:gap-x-0 ez:lg:px-0 ez:lg:py-12"
      cellClassName={cn(hair, "ez:py-5 ez:text-site-note ez:max-sm:border-t ez:max-sm:first:border-t-0 ez:lg:border-l ez:lg:px-12 ez:lg:py-0 ez:lg:first:border-l-0")}
    />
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
          <Icon name="right" size="sm" />
        </span>
      </span>
    </NextLink>
  );
}

export function List({ title, count, tabs, sorts, conditions, products, more, search, promo, emptyHref, shelf = SHELF_DEFAULTS.aurora }: ShopListProps) {
  const sizes = shelfSizes(shelf, "aurora", CARD_SIZES);
  const cards: ReactNode[] = products.map((p, i) => <Card key={p.id} product={p} eager={i < 4} shelf={shelf} sizes={sizes} />);
  if (promo && cards.length) cards.splice(Math.min(4, cards.length), 0, <Promo key="promo" promo={promo} single={shelf.cols_mobile === 1} />);
  return (
    <div data-slot="catalog-view" data-variant="aurora" className="ez:grid ez:grid-cols-1 ez:pt-6 ez:text-fg ez:lg:pt-10">
      <div className="ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-3 ez:gap-y-1">
        <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:text-site-page-sm ez:font-normal ez:text-fg">{title}</h1>
        {count && !conditions ? <span className="ez:text-site-item ez:font-normal ez:text-muted">{count}</span> : null}
      </div>
      {search && <div className="ez:mt-6">{search}</div>}
      <ShopControls skin="aurora" tabs={tabs} count={count} sorts={sorts} conditions={conditions} className="ez:mt-8 ez:lg:mt-10" />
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
