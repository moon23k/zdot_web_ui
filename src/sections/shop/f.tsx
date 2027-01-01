import NextLink from "next/link";
import type { ReactNode } from "react";
import { CARD_LINK, CardText } from "../../blocks/product-card";
import { ProductGrid } from "../../blocks/product-grid";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { FootEnd } from "../../blocks/site-footer/foot-end";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { ButtonLink } from "../../components/button";
import { CountBadge } from "../../components/count-badge";
import { Icon } from "../../components/icon";
import { IconButtonLink } from "../../components/icon-button";
import { MoreLink } from "../../components/more-link";
import { Photo, PhotoBadge } from "../../components/photo";
import { SectionTitle } from "../../components/section-title";
import { StarRow } from "../../components/star-row";
import type { SectionProps } from "../../renderer/registry";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { won } from "../../utils/format";
import { focusRing, swipe } from "../../utils/styles";
import { Bar, BlankStars, Lines } from "../kit";
import { ShopNavLinks } from "./nav";
import { ShopBadge, ShopControls, ShopSearchButton } from "./pieces";
import { BEST_HREF, categoryHref, fillCols, lastOdd, linkTarget, productView, ROW_ITEM, shelfHead, SHOP_TITLE, shownCount, SLIDE } from "./shared";
import { SHELF_DEFAULTS, SHELF_RATIO, shelfCols, shelfOf, shelfSizes, shelfView, type Shelf } from "./shelf";
import type { FooterLink, ShopFooterProps, ShopHeaderProps, ShopListProps } from "./types";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";
import { ReviewMeta, ReviewPhotos } from "../../blocks/review-card";

const CARD_SIZES = "(max-width: 1024px) 50vw, 320px";

const ALL = "전체";

const stagePanel = "ez:fx-stage ez:relative ez:isolate ez:block ez:overflow-hidden ez:fx-round-lg ez:bg-linear-to-b ez:from-stage ez:to-stage-2";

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

function Card({ product, rank, shelf, preload, sizes = CARD_SIZES }: { product: ProductSummary; rank?: number; shelf: Shelf; preload?: boolean; sizes?: string }) {
  const v = shelfView(productView(product), shelf);
  return (
    <NextLink
      href={v.href}
      data-slot="product-card"
      data-sold-out={v.soldOut || undefined}
      data-sample={v.sample || undefined}
      className={CARD_LINK}
    >
      <span className="ez:relative ez:block">
        <span data-cutout={v.cutout ? "" : undefined} className={cn(stagePanel, "ez:p-5 ez:md:p-10")}>
          <Photo
            src={v.cutout ?? v.cover}
            alt={v.name}
            preload={preload}
            sizes={sizes}
            dim={v.badge === "sold_out"}
            topStart={
              (rank != null || v.badge) && (
                <span className="ez:flex ez:gap-1">
                  {rank != null && <PhotoBadge pill>{rank}</PhotoBadge>}
                  <ShopBadge skin="stage" badge={v.badge} />
                </span>
              )
            }
            className={cn(SHELF_RATIO[shelf.ratio], "ez:rounded-none ez:bg-transparent")}
          />
        </span>
        <span aria-hidden="true" className="ez:absolute ez:right-3 ez:bottom-3 ez:grid ez:size-11 ez:place-items-center ez:rounded-full ez:bg-surface ez:text-fg ez:md:right-4 ez:md:bottom-4">
          <Icon name="bag" size="sm" />
        </span>
      </span>
      <CardText view={v} className="ez:px-1" />
    </NextLink>
  );
}

function BlankCard({ ratio }: { ratio: Shelf["ratio"] }) {
  return (
    <div className="ez:grid ez:min-w-0 ez:content-start">
      <span className={cn(stagePanel, "ez:p-5 ez:md:p-10")}>
        <Photo src={null} alt="" className={cn(SHELF_RATIO[ratio], "ez:rounded-none ez:bg-transparent")} />
      </span>
      <CardText view={null} className="ez:px-1" />
    </div>
  );
}

const shelfRow = "ez:-mx-1.5 ez:flex ez:flex-wrap ez:gap-y-10 ez:md:-mx-3";

const shelfItem = cn(ROW_ITEM[4], "ez:px-1.5 ez:md:px-3");

function Row({ slot, title, aside, items, shelf, ranked, slide }: { slot: string; title: string; aside?: ReactNode; items: ProductSummary[]; shelf: Shelf; ranked?: boolean; slide?: boolean }) {
  if (!items.length) {
    return (
      <section data-slot={slot} data-variant="stage" data-blank="" className="ez:text-fg">
        <Head title={title} />
        <div className={shelfRow}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={shelfItem}>
              <BlankCard ratio={shelf.ratio} />
            </div>
          ))}
        </div>
      </section>
    );
  }
  const strip = slide && items.length > 2;
  return (
    <section data-slot={slot} data-variant="stage" className="ez:text-fg">
      <Head title={title} aside={aside} />
      <div className={cn(shelfRow, strip && SLIDE.row)}>
        {items.map((p, i) => (
          <div key={p.id} className={cn(shelfItem, lastOdd(i, items.length, 4), strip && SLIDE.item)}>
            <Card product={p} rank={ranked ? i + 1 : undefined} shelf={shelf} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Header({ name, logoUrl, cartCount, nav, links, menu, search }: ShopHeaderProps) {
  return (
    <header data-slot="site-header" data-variant="stage" className="ez:bg-surface ez:text-fg">
      <FoldRow fit={`${name}|${[nav.fresh, nav.best, ...nav.categories].map((n) => n.label).join("|")}`} className="ez:group ez:mx-auto ez:grid ez:min-h-16 ez:max-w-wrap ez:grid-cols-[minmax(0,1fr)_auto] ez:items-center ez:gap-6 ez:px-page ez:lg:min-h-20 ez:lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] ez:lg:data-fold:grid-cols-[minmax(0,1fr)_auto] ez:lg:data-fold:gap-y-0 ez:lg:data-fold:py-2">
        <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:gap-8 ez:overflow-hidden ez:whitespace-nowrap ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:col-span-full ez:group-data-fold:flex-wrap">
          <ShopNavLinks
            items={[nav.fresh, nav.best, ...nav.categories]}
            className={cn("ez:py-2 ez:text-site-body ez:text-muted ez:no-underline ez:hover:text-fg", focusRing)}
            currentClassName="ez:font-medium ez:text-fg"
            panel="raised"
          />
        </nav>
        <div className="ez:flex ez:min-w-0 ez:max-w-full ez:items-center ez:gap-x-1 ez:lg:justify-self-center ez:lg:group-data-fold:justify-self-start">
          {menu}
          <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:max-w-full ez:text-site-heading ez:leading-none ez:text-fg ez:no-underline", focusRing)}>
            <SiteLogo name={name} src={logoUrl} />
          </NextLink>
        </div>
        <div className="ez:flex ez:items-center ez:justify-end ez:gap-1">
          <ShopSearchButton skin="stage" search={search} href={links.search} popular={(p) => <Card key={p.id} product={p} shelf={SHELF_DEFAULTS.stage} />} />
          <IconButtonLink href={links.account.href} aria-label={links.account.label} tone="fg">
            <Icon name="user" />
          </IconButtonLink>
          <IconButtonLink href={links.cart} aria-label={cartCount ? `장바구니 ${cartCount}` : "장바구니"} tone="fg" className="ez:w-auto ez:min-w-11">
            <Icon name="bag" />
            <CountBadge count={cartCount} />
          </IconButtonLink>
        </div>
      </FoldRow>
    </header>
  );
}

function FooterColumn({ title, items, terms }: { title: string; items: FooterLink[]; terms?: boolean }) {
  return (
    <nav aria-label={title} className={cn("ez:grid ez:content-start ez:gap-3", terms && "ez:max-md:col-span-full ez:max-md:flex ez:max-md:flex-row ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1 ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:py-3")}>
      {!terms && <span data-script={scriptOf(title)} className="ez:max-md:hidden ez:text-site-note ez:text-muted">{title}</span>}
      <ul className={cn("ez:m-0 ez:grid ez:list-none ez:gap-1 ez:p-0 ez:text-site-note ez:leading-relaxed", terms && "ez:max-md:flex ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1")}>
        {items.map((l) => (
          <li key={l.href}>
            <NextLink href={l.href} {...linkTarget(l)} className={cn("ez:no-underline ez:underline-offset-4 ez:hover:text-fg ez:hover:underline", l.strong ? "ez:font-medium ez:text-fg" : "ez:text-muted", focusRing)}>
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
    <footer data-slot="site-footer" data-variant="stage" className="ez:text-fg">
      <div className="ez:mx-auto ez:max-w-wrap ez:px-page ez:pt-12 ez:pb-12 ez:lg:pt-16 ez:lg:pb-16">
        <div className="ez:grid ez:grid-cols-2 ez:gap-x-6 ez:md:grid-cols-4 ez:md:gap-y-10 ez:lg:grid-cols-12">
          <div className="ez:col-span-2 ez:grid ez:content-start ez:gap-4 ez:max-md:pb-4 ez:md:col-span-4 ez:lg:col-span-4">
            <p data-el="body" data-script={scriptOf(storeName)} className="ez:m-0 ez:text-site-item ez:font-normal ez:text-fg">{storeName}</p>
            {(phone || hours) && (
              <div className="ez:grid ez:gap-1">
                <span className="ez:text-site-note ez:text-muted">고객센터</span>
                {phone && (
                  <a href={`tel:${phone}`} className={cn("ez:justify-self-start ez:text-site-heading ez:text-fg ez:no-underline", focusRing)}>
                    {phone}
                  </a>
                )}
                {hours && <span data-script={scriptOf(hours)} className="ez:text-site-note ez:text-muted">{hours}</span>}
              </div>
            )}
          </div>
          <div className="ez:max-md:col-span-full ez:lg:col-span-2">
            <FootFold title="쇼핑">
              <FooterColumn title="쇼핑" items={shop} />
            </FootFold>
          </div>
          <div className="ez:max-md:col-span-full ez:lg:col-span-2">
            <FootFold title="이용 안내">
              <FooterColumn title="이용 안내" items={guide} />
            </FootFold>
          </div>
          <div className="ez:max-md:col-span-full ez:lg:col-span-2">
            <FootFold title="마이페이지">
              <FooterColumn title="마이페이지" items={account} />
            </FootFold>
          </div>
          {terms.length > 0 && (
            <div className="ez:max-md:col-span-full ez:lg:col-span-2">
              <FooterColumn terms title="약관" items={terms} />
            </div>
          )}
        </div>
        <FootEnd instagram={instagram} className="ez:mt-3 ez:text-site-note ez:leading-relaxed ez:text-muted ez:md:mt-12 ez:lg:mt-16">{legal}</FootEnd>
      </div>
    </footer>
  );
}

function BestTabs({ categories }: { categories: SectionProps["context"]["categories"] }) {
  const items = categories.filter((c) => c.product_count !== 0).slice(0, 4);
  if (!items.length) return <More href={BEST_HREF} />;
  const tab = cn("ez:inline-flex ez:min-h-10 ez:shrink-0 ez:items-center ez:text-site-lead ez:no-underline ez:hover:text-fg", focusRing);
  return (
    <nav aria-label={SHOP_TITLE.categories} className="ez:-mx-page ez:flex ez:max-w-full ez:gap-x-7 ez:overflow-x-auto ez:px-page ez:whitespace-nowrap ez:md:mx-0 ez:md:px-0">
      <NextLink href={BEST_HREF} className={cn(tab, "ez:font-medium ez:text-fg")}>
        {ALL}
      </NextLink>
      {items.map((c) => (
        <NextLink data-script={scriptOf(c.name)} key={c.id} href={`${categoryHref(c.id)}&sort=popular`} className={cn(tab, "ez:text-muted")}>
          {c.name}
        </NextLink>
      ))}
    </nav>
  );
}

export function Best({ data, context, grid }: SectionProps<"best_grid">) {
  return (
    <Row
      slot="best-grid"
      title={SHOP_TITLE.best}
      aside={<BestTabs categories={context.categories} />}
      items={(data.items ?? []).slice(0, grid?.pc ?? 4)}
      shelf={shelfOf("stage", context.shelf)}
      ranked
    />
  );
}

export function NewArrivals({ data, context, grid }: SectionProps<"product_grid">) {
  const head = shelfHead(data);
  return (
    <Row
      slot="product-grid"
      slide={head.slide}
      title={head.title}
      aside={head.href ? <More href={head.href} /> : undefined}
      items={context.products.slice(0, shownCount(data.count, grid?.pc ?? 4))}
      shelf={shelfOf("stage", context.shelf)}
    />
  );
}

export function Band({ data }: SectionProps<"photo_band">) {
  const image = data.image ?? data.images?.[0] ?? null;
  const body = data.body?.trim() || null;
  const solo = Boolean(image && !body);
  return (
    <section data-slot="photo-band" data-variant="stage" data-blank={image ? undefined : ""} className={cn("ez:grid ez:text-fg", !solo && "ez:gap-8 ez:lg:grid-cols-12 ez:lg:items-center ez:lg:gap-6")}>
      <div className={cn("ez:fx-round-xl ez:relative ez:aspect-[4/3] ez:overflow-hidden ez:lg:aspect-auto ez:lg:h-150", !solo && "ez:lg:col-span-7")}>
        <Photo src={image} alt="" sizes="(max-width: 1024px) 100vw, 780px" tone={1} className="ez:absolute ez:inset-0 ez:aspect-auto ez:h-full ez:rounded-none" />
      </div>
      {image ? (
        body && (
          <div className="ez:grid ez:justify-items-start ez:lg:col-span-5 ez:lg:pl-12">
            <p data-el="body" data-script={scriptOf(body)} className="ez:m-0 ez:max-w-100 ez:text-site-body ez:leading-relaxed ez:whitespace-pre-line ez:text-muted">{body}</p>
          </div>
        )
      ) : (
        <div className="ez:grid ez:w-full ez:max-w-100 ez:gap-5 ez:lg:col-span-5 ez:lg:pl-12">
          <span className="ez:w-3/5 ez:text-site-section ez:lg:text-site-display-md">
            <Bar size="full" strong block />
          </span>
          <span className="ez:text-site-body">
            <Lines />
          </span>
        </div>
      )}
    </section>
  );
}

type ReviewItem = NonNullable<SectionProps<"reviews">["data"]["items"]>[number];

const reviewCell = "ez:grid ez:min-w-0 ez:content-start ez:gap-5 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:pt-6";

function ReviewCard({ item, product }: { item: ReviewItem; product?: ProductSummary }) {
  return (
    <article className={reviewCell}>
      <StarRow rating={item.rating} className="ez:text-muted" />
      <p data-el="body" data-script={scriptOf(item.body)} className="ez:m-0 ez:line-clamp-4 ez:text-site-item ez:leading-relaxed ez:text-pretty ez:text-fg">{item.body}</p>
      <ReviewPhotos photos={item.photos} max={3} />
      <ReviewMeta product={product} name={item.name} date={item.date} subClassName="ez:text-muted" />
    </article>
  );
}

function BlankReview() {
  return (
    <div className={reviewCell}>
      <BlankStars />
      <span className="ez:text-site-item">
        <Lines />
      </span>
      <span className="ez:text-site-small">
        <Bar size="short" />
      </span>
    </div>
  );
}

export function Reviews({ data, context }: SectionProps<"reviews">) {
  const items = (data.items ?? []).filter((r, i, all) => !r.product || all.findIndex((x) => x.product === r.product) === i).slice(0, 3);
  const summary =
    items.length && data.average != null && data.count ? (
      <span className="ez:text-site-lead ez:text-muted">
        {data.average.toFixed(1)}&nbsp;· <span className="ez:sr-only">{SHOP_TITLE.reviews} </span>
        {data.count}
      </span>
    ) : undefined;
  return (
    <section data-slot="reviews" data-variant="stage" data-blank={items.length ? undefined : ""} className="ez:text-fg">
      <Head title={SHOP_TITLE.reviews} aside={summary} />
      <div className={cn("ez:grid ez:gap-x-6 ez:gap-y-10", fillCols(items.length || 3), items.length > 1 && cn(swipe, "ez:max-md:*:w-75"))}>
        {items.length
          ? items.map((r, i) => <ReviewCard key={`${r.name}-${r.date ?? ""}-${i}`} item={r} product={r.product ? context.products.find((p) => p.id === r.product) : undefined} />)
          : [0, 1, 2].map((i) => <BlankReview key={i} />)}
      </div>
    </section>
  );
}

type GuideCell = { label: string; value: string | null; note: string | null; href?: string | null };

function GuideBody({ cell }: { cell: GuideCell }) {
  return (
    <>
      <span className="ez:text-site-small ez:text-muted">{cell.label}</span>
      {cell.value ? (
        <span className="ez:mt-2 ez:text-site-heading"><Won value={cell.value} /></span>
      ) : (
        <span className="ez:mt-2 ez:text-site-heading">
          <Bar />
        </span>
      )}
      {cell.note && <span data-script={scriptOf(cell.note)} className="ez:mt-1 ez:text-site-small ez:text-muted">{cell.note}</span>}
    </>
  );
}

export function Guide({ data, context }: SectionProps<"shop_guide">) {
  const s = context.shipping;
  const empty = !s;
  const cells: GuideCell[] = [
    { label: "배송비", value: s ? (s.base_fee ? won(s.base_fee) : "무료") : null, note: s?.free_threshold ? `${won(s.free_threshold)} 이상 무료` : null },
    { label: "반품 배송비", value: s ? won(s.return_fee) : null, note: s ? `교환 배송비 ${won(s.exchange_fee)}` : null, href: s ? (data.returns ?? null) : null },
  ];
  const cell = (i: number) =>
    cn("ez:flex ez:min-w-0 ez:flex-col ez:items-start ez:px-8 ez:py-6 ez:text-fg ez:no-underline ez:md:px-12 ez:md:py-0", i > 0 && "ez:border-0 ez:border-solid ez:border-hairline ez:max-md:border-t ez:md:border-l");
  return (
    <section data-slot="shop-guide" data-variant="stage" data-blank={empty ? "" : undefined} className="ez:fx-stage ez:fx-round-xl ez:grid ez:grid-cols-1 ez:py-2 ez:text-fg ez:md:grid-cols-2 ez:md:py-12">
      {cells.map((c, i) =>
        c.href && c.value ? (
          <NextLink key={c.label} href={c.href} className={cn(cell(i), "ez:hover:underline ez:underline-offset-4", focusRing)}>
            <GuideBody cell={c} />
          </NextLink>
        ) : (
          <div key={c.label} className={cell(i)}>
            <GuideBody cell={c} />
          </div>
        ),
      )}
    </section>
  );
}

export function List({ title, count, tabs, sorts, conditions, products, more, search, emptyHref, shelf = SHELF_DEFAULTS.stage }: ShopListProps) {
  const sizes = shelfSizes(shelf, "stage", CARD_SIZES);
  return (
    <div data-slot="catalog-view" data-variant="stage" className="ez:grid ez:grid-cols-1 ez:text-fg">
      <div className="ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-3 ez:gap-y-1">
        <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:text-site-page-sm ez:font-normal ez:text-fg">{title}</h1>
        {count && !conditions ? <span className="ez:text-site-item ez:font-normal ez:text-muted">{count}</span> : null}
      </div>
      {search && <div className="ez:mt-6">{search}</div>}
      <ShopControls skin="stage" tabs={tabs} count={count} sorts={sorts} conditions={conditions} className="ez:mt-8" />
      <div className="ez:mt-6 ez:lg:mt-8">
        {products.length ? (
          <div className={cn("ez:grid ez:gap-x-3 ez:gap-y-10 ez:md:gap-x-6", shelfCols(shelf))}>
            {products.map((p, i) => (
              <Card key={p.id} product={p} preload={i < 4} shelf={shelf} sizes={sizes} />
            ))}
          </div>
        ) : (
          <ProductGrid products={[]} emptyHref={emptyHref} />
        )}
      </div>
      {products.length > 0 && more && (
        <div className="ez:mt-16 ez:flex ez:justify-center">
          <ButtonLink href={more} variant="secondary">
            더 보기
          </ButtonLink>
        </div>
      )}
    </div>
  );
}
