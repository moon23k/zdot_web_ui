import NextLink from "next/link";
import type { ReactNode } from "react";
import { ProductGrid } from "../../blocks/product-grid";
import { FoldRow } from "../../blocks/site-header/fold-row";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { ButtonLink } from "../../components/button";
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
import { guideRows } from "./defaults";
import { BestShelf, type BestTab } from "./e-best";
import { ShopNavLinks } from "./nav";
import { BEST_HREF, fillCols, FRESH_HREF, lastOdd, linkTarget, ListPrice, productView, SHOP_TITLE, shownCount, SLIDE } from "./shared";
import { SHELF_DEFAULTS, SHELF_RATIO, shelfCols, shelfOf, shelfSizes, shelfView, type Shelf } from "./shelf";
import type { CatalogPromo, FooterLink, ShopFooterProps, ShopHeaderProps, ShopListProps } from "./types";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";
import { ReviewMeta, ReviewPhotos } from "../../blocks/review-card";

const wrap = "ez:mx-auto ez:w-full ez:max-w-wrap ez:box-border ez:px-page";

const CARD_SIZES = "(max-width: 1024px) 50vw, 330px";

const frame = "ez:overflow-hidden ez:rounded-lg ez:border ez:border-solid";

const panel = "ez:fx-round-md ez:overflow-hidden ez:border ez:border-solid";

const lineButton = "ez:border-site-line ez:font-normal";

const topLink = "ez:relative ez:text-site-body";

const rowGrid = "ez:grid ez:gap-x-4 ez:gap-y-10 ez:lg:gap-x-6 ez:lg:gap-y-12";

function Head({ text, aside }: { text: string; aside?: ReactNode }) {
  return (
    <div className="ez:mb-site-title ez:flex ez:flex-wrap ez:items-baseline ez:justify-between ez:gap-x-8 ez:gap-y-3">
      <SectionTitle className="ez:text-fg">{text}</SectionTitle>
      {aside}
    </div>
  );
}

function More({ href }: { href: string }) {
  return (
    <MoreLink head href={href} className="ez:-my-2">
      {SHOP_TITLE.more}
    </MoreLink>
  );
}

function Card({ product, shelf, eager, sizes = CARD_SIZES }: { product: ProductSummary; shelf: Shelf; eager?: boolean; sizes?: string }) {
  const v = shelfView(productView(product), shelf);
  const label = v.soldOut ? "품절" : v.sample ? "예시" : null;
  return (
    <NextLink
      href={v.href}
      data-slot="product-card"
      data-sold-out={v.soldOut ? "" : undefined}
      data-sample={v.sample ? "" : undefined}
      className={cn("ez:group ez:flex ez:min-w-0 ez:flex-col ez:text-fg ez:no-underline", focusRing)}
    >
      <span className={cn(frame, "ez:relative ez:block ez:border-hairline ez:bg-surface-alt")}>
        <Photo src={v.cover} alt={v.name} preload={eager} sizes={sizes} className={cn(SHELF_RATIO[shelf.ratio], "ez:rounded-none")} />
        {!v.soldOut && (
          <span aria-hidden="true" className="ez:fx-glass ez:absolute ez:right-3 ez:bottom-3 ez:grid ez:size-11 ez:place-items-center ez:rounded-md ez:text-fg">
            <Icon name="bag" size="sm" />
          </span>
        )}
      </span>
      <span className="ez:grid ez:grid-cols-1 ez:gap-y-1 ez:px-0.5 ez:pt-4">
        <span data-script={scriptOf(v.name)} className="ez:name-2 ez:text-site-item ez:text-fg ez:underline-offset-4 ez:group-hover:underline">{v.name}</span>
        <ListPrice list={v.list} />
        <span className="ez:flex ez:items-baseline ez:gap-x-1 ez:whitespace-nowrap ez:text-site-body ez:text-fg">
          {v.rate > 0 && <span className="ez:font-normal ez:text-primary">{v.rate}%</span>}
          <Won value={v.price} />
        </span>
        {label && <span className="ez:text-site-small ez:text-site-off">{label}</span>}
      </span>
    </NextLink>
  );
}

function BlankCard({ ratio }: { ratio: string }) {
  return (
    <div className="ez:flex ez:min-w-0 ez:flex-col">
      <span className={cn(frame, "ez:block ez:border-hairline ez:bg-surface-alt")}>
        <Photo src={null} alt="" className={cn(ratio, "ez:rounded-none")} />
      </span>
      <span className="ez:grid ez:grid-cols-1 ez:gap-y-1 ez:px-0.5 ez:pt-4 ez:text-site-item">
        <Bar />
        <BlankPrice className="ez:text-site-body ez:text-muted" />
      </span>
    </div>
  );
}

function Blanks({ shelf }: { shelf: Shelf }) {
  return (
    <div className={cn(rowGrid, shelfCols(shelf))}>
      {[0, 1, 2, 3].map((i) => (
        <BlankCard key={i} ratio={SHELF_RATIO[shelf.ratio]} />
      ))}
    </div>
  );
}

function Cards({ items, shelf, slide }: { items: ProductSummary[]; shelf: Shelf; slide?: boolean }) {
  const pair = shelf.cols_mobile === 2;
  const strip = slide && pair && items.length > 2;
  return (
    <div className={cn(rowGrid, shelfCols(shelf, undefined, items.length), strip && SLIDE.row)}>
      {items.map((p, i) => (
        <div key={p.id} className={cn("ez:min-w-0", pair && lastOdd(i, items.length, 4), strip && SLIDE.item)}>
          <Card product={p} shelf={shelf} />
        </div>
      ))}
    </div>
  );
}

export function Header({ name, logoUrl, cartCount, nav, links }: ShopHeaderProps) {
  return (
    <header data-slot="site-header" data-variant="float" className="ez:bg-surface ez:text-fg">
      <FoldRow fit={`${name}|${[nav.fresh, nav.best, ...nav.categories].map((n) => n.label).join("|")}`} className={cn(wrap, "ez:group ez:flex ez:h-16 ez:items-center ez:gap-6 ez:lg:h-22 ez:lg:gap-0 ez:lg:data-fold:h-auto ez:lg:data-fold:flex-wrap ez:lg:data-fold:py-2")}>
        <NextLink data-script={scriptOf(name)} href="/" className={cn("ez:min-w-0 ez:text-site-heading ez:text-fg ez:no-underline ez:lg:min-w-51 ez:lg:shrink-0", focusRing)}>
          <SiteLogo name={name} src={logoUrl} />
        </NextLink>
        <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:gap-x-9 ez:overflow-hidden ez:whitespace-nowrap ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:w-full ez:group-data-fold:flex-wrap ez:group-data-fold:py-2">
          <ShopNavLinks
            items={[nav.fresh, nav.best, ...nav.categories]}
            className={cn("ez:text-site-body ez:text-muted ez:no-underline ez:hover:text-fg", focusRing)}
            currentClassName="ez:text-fg"
          />
        </nav>
        <div className="ez:ml-auto ez:flex ez:shrink-0 ez:items-center ez:gap-1 ez:lg:pl-6">
          <IconButtonLink href={links.search} aria-label="검색" className={topLink}>
            <Icon name="search" />
          </IconButtonLink>
          <IconButtonLink href={links.account.href} aria-label={links.account.label} className={topLink}>
            <Icon name="user" />
          </IconButtonLink>
          <IconButtonLink href={links.likes} aria-label="찜" className={topLink}>
            <Icon name="heart" />
          </IconButtonLink>
          <IconButtonLink href={links.cart} aria-label={cartCount ? `장바구니 ${cartCount}` : "장바구니"} className={topLink}>
            <span className="ez:relative ez:inline-flex">
              <Icon name="bag" />
              {cartCount ? <span aria-hidden="true" className="ez:absolute ez:-top-0.5 ez:-right-1 ez:size-1.75 ez:rounded-full ez:bg-primary" /> : null}
            </span>
          </IconButtonLink>
          <ButtonLink href={nav.all.href} size="sm" className="ez:ml-3 ez:max-lg:hidden">
            {nav.all.label}
          </ButtonLink>
        </div>
      </FoldRow>
    </header>
  );
}

function FooterColumn({ heading, items, terms }: { heading: string; items: FooterLink[]; terms?: boolean }) {
  return (
    <nav aria-label={heading} className={cn("ez:grid ez:content-start ez:gap-4 ez:lg:col-span-2", terms && "ez:max-md:col-span-full ez:max-md:flex ez:max-md:flex-row ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1 ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:py-3")}>
      {!terms && <span data-script={scriptOf(heading)} className="ez:max-md:hidden ez:text-site-small ez:text-muted">{heading}</span>}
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

export function Footer({ storeName, phone, hours, legal, shop, guide, account, terms }: ShopFooterProps) {
  return (
    <footer data-slot="site-footer" data-variant="night" className="ez:pt-10 ez:text-fg ez:lg:pt-12">
      <div className={wrap}>
        <div className="ez:grid ez:grid-cols-2 ez:gap-x-6 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:pt-12 ez:md:gap-y-10 ez:md:pb-10 ez:md:grid-cols-4 ez:lg:grid-cols-12 ez:lg:pt-16">
          <div className="ez:col-span-2 ez:grid ez:content-start ez:gap-5 ez:max-md:pb-4 ez:md:col-span-4 ez:lg:col-span-4">
            <p data-el="body" data-script={scriptOf(storeName)} className="ez:m-0 ez:text-site-item ez:font-normal ez:text-fg">{storeName}</p>
            {(phone || hours) && (
              <div className="ez:grid ez:gap-1">
                <span className="ez:text-site-small ez:text-muted">고객센터</span>
                {phone && (
                  <a href={`tel:${phone}`} className={cn("ez:justify-self-start ez:text-site-heading ez:text-fg ez:no-underline", focusRing)}>
                    {phone}
                  </a>
                )}
                {hours && <span data-script={scriptOf(hours)} className="ez:text-site-small ez:text-site-off">{hours}</span>}
              </div>
            )}
          </div>
          <FootFold title="쇼핑">
            <FooterColumn heading="쇼핑" items={shop} />
          </FootFold>
          <FootFold title="이용 안내">
            <FooterColumn heading="이용 안내" items={guide} />
          </FootFold>
          <FootFold title="마이페이지">
            <FooterColumn heading="마이페이지" items={account} />
          </FootFold>
          {terms.length > 0 && <FooterColumn terms heading="약관" items={terms} />}
        </div>
        <p data-el="body" className="ez:m-0 ez:border-0 ez:border-t ez:border-solid ez:border-hairline ez:pt-6 ez:pb-12 ez:text-site-small ez:leading-relaxed ez:text-site-off">{legal}</p>
      </div>
    </footer>
  );
}

export function Best({ data, context, grid }: SectionProps<"best_grid">) {
  const shelf = shelfOf("night", context.shelf);
  const items = (data.items ?? []).slice(0, grid?.pc ?? 4);
  if (!items.length) {
    return (
      <section data-slot="best-grid" data-blank="" className="ez:text-fg">
        <Head text={SHOP_TITLE.best} />
        <Blanks shelf={shelf} />
      </section>
    );
  }
  const used = new Set(items.map((p) => p.category_id).filter(Boolean));
  const tabs: BestTab[] = context.categories.filter((c) => used.has(c.id)).map((c) => ({ id: c.id, label: c.name }));
  if (tabs.length < 2) {
    return (
      <section data-slot="best-grid" className="ez:text-fg">
        <Head text={SHOP_TITLE.best} aside={<More href={BEST_HREF} />} />
        <Cards items={items} shelf={shelf} />
      </section>
    );
  }
  return (
    <section data-slot="best-grid" className="ez:text-fg">
      <BestShelf
        title={<SectionTitle className="ez:text-fg">{SHOP_TITLE.best}</SectionTitle>}
        all="전체"
        tabs={tabs}
        cards={items.map((p) => ({ id: p.id, category: p.category_id ?? null, node: <Card product={p} shelf={shelf} /> }))}
        grid={cn(rowGrid, shelfCols(shelf))}
        pair={shelf.cols_mobile === 2}
      />
    </section>
  );
}

export function Band({ data }: SectionProps<"photo_band">) {
  const image = data.image ?? data.images?.[0] ?? null;
  const body = data.body?.trim() || null;
  const side = !image || Boolean(body);
  return (
    <section data-slot="photo-band" data-variant="night" data-blank={image ? undefined : ""} className={cn("ez:grid ez:text-fg", side && "ez:items-center ez:gap-8 ez:md:grid-cols-[7fr_5fr] ez:md:gap-6")}>
      <div className={cn(panel, "ez:border-hairline")}>
        <Photo src={image} alt="" sizes="(max-width: 768px) 100vw, 780px" tone={2} className="ez:aspect-[4/3] ez:rounded-none ez:md:aspect-auto ez:md:h-140" />
      </div>
      {side && (
        <div className="ez:flex ez:min-w-0 ez:flex-col ez:items-start ez:md:pl-12">
          {!image && (
            <span className="ez:mb-5 ez:w-full ez:max-w-80 ez:text-site-page">
              <Bar size="long" strong block />
            </span>
          )}
          {body ? (
            <p data-el="body" data-script={scriptOf(body)} className="ez:m-0 ez:max-w-100 ez:text-site-item ez:font-normal ez:leading-relaxed ez:whitespace-pre-line ez:text-muted">{body}</p>
          ) : (
            <span className="ez:w-full ez:max-w-100 ez:text-site-item">
              <Lines />
            </span>
          )}
        </div>
      )}
    </section>
  );
}

export function NewArrivals({ data, context, grid }: SectionProps<"product_grid">) {
  const shelf = shelfOf("night", context.shelf);
  const items = context.products.slice(0, shownCount(data.count, grid?.pc ?? 4));
  return (
    <section data-slot="product-grid" data-blank={items.length ? undefined : ""} className="ez:text-fg">
      <Head text={SHOP_TITLE.fresh} aside={items.length ? <More href={FRESH_HREF} /> : undefined} />
      {items.length ? <Cards slide items={items} shelf={shelf} /> : <Blanks shelf={shelf} />}
    </section>
  );
}

type ReviewItem = NonNullable<SectionProps<"reviews">["data"]["items"]>[number];

const reviewCol = "ez:relative ez:grid ez:min-w-0 ez:content-start ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:pt-6";

function Review({ item, product }: { item: ReviewItem; product?: SectionProps<"reviews">["context"]["products"][number] }) {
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
      <ReviewMeta product={product} name={item.name} date={item.date} subClassName="ez:text-site-off" className="ez:mt-5" />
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
  const items = (data.items ?? []).filter((r, i, all) => !r.product || all.findIndex((x) => x.product === r.product) === i).slice(0, 3);
  const summary = items.length && (data.average != null || data.count != null) ? (
    <span className="ez:text-site-small ez:text-site-off">
      {data.average != null && data.average.toFixed(1)}
      {data.average != null && data.count != null && "\u00a0· "}
      {data.count != null && <span className="ez:sr-only">{SHOP_TITLE.reviews} </span>}
      {data.count}
    </span>
  ) : undefined;
  return (
    <section data-slot="reviews" data-variant="night" data-blank={items.length ? undefined : ""} className="ez:text-fg">
      <Head text={SHOP_TITLE.reviews} aside={summary} />
      <div className={cn("ez:grid ez:gap-x-6 ez:gap-y-10", fillCols(items.length || 3), items.length > 1 && cn(swipe, "ez:max-md:*:w-75"))}>
        {items.length
          ? items.map((r, i) => <Review key={`${r.name}-${r.date ?? ""}-${i}`} item={r} product={r.product ? context.products.find((p) => p.id === r.product) : undefined} />)
          : [0, 1, 2].map((i) => <BlankReview key={i} />)}
      </div>
    </section>
  );
}

type GuideCell = { label: string; value: string | null; sub?: string | null; href?: string | null };

const GUIDE_EDGE = [
  "ez:pr-4 ez:lg:pr-7",
  "ez:border-l ez:pl-4 ez:lg:px-7",
  "ez:col-span-2 ez:border-t ez:lg:col-span-1 ez:lg:border-t-0 ez:lg:border-l ez:lg:pl-7",
];

function GuideBody({ cell }: { cell: GuideCell }) {
  return (
    <>
      <span className="ez:block ez:text-site-small ez:text-site-off">{cell.label}</span>
      {cell.value ? (
        <span className="ez:mt-3 ez:block ez:text-site-heading ez:text-fg"><Won value={cell.value} /></span>
      ) : (
        <span className="ez:mt-3 ez:block ez:text-site-heading">
          <Bar />
        </span>
      )}
      {cell.sub && <span data-script={scriptOf(cell.sub)} className="ez:mt-site-text ez:block ez:text-site-small ez:text-muted">{cell.sub}</span>}
    </>
  );
}

export function Guide({ data, context }: SectionProps<"shop_guide">) {
  const rows = guideRows(data, context.shipping);
  const ship = context.shipping;
  const empty = !ship;
  const cells: GuideCell[] = [
    { label: "배송비", value: ship ? (ship.base_fee ? won(ship.base_fee) : "무료") : null, sub: ship?.free_threshold ? `${won(ship.free_threshold)} 이상 무료` : null },
    { label: "교환 배송비", value: rows.exchange?.value ?? null },
    { label: "반품 배송비", value: rows.returns?.value ?? null, href: rows.returns?.href },
  ];
  return (
    <section data-slot="shop-guide" data-variant="night" data-blank={empty ? "" : undefined} className="ez:grid ez:grid-cols-2 ez:border-0 ez:border-y ez:border-solid ez:border-site-line ez:text-fg ez:lg:grid-cols-3">
      {cells.map((cell, i) => {
        const box = cn("ez:block ez:min-w-0 ez:border-0 ez:border-solid ez:border-site-line ez:py-6 ez:text-fg ez:no-underline ez:lg:py-8", GUIDE_EDGE[i]);
        if (!cell.href || !cell.value) {
          return (
            <div key={cell.label} className={box}>
              <GuideBody cell={cell} />
            </div>
          );
        }
        const live = cn(box, "ez:hover:bg-select", focusRing);
        return (
          <NextLink key={cell.label} href={cell.href} className={live}>
            <GuideBody cell={cell} />
          </NextLink>
        );
      })}
    </section>
  );
}

function Promo({ promo, single }: { promo: CatalogPromo; single: boolean }) {
  return (
    <NextLink href={promo.href} className={cn("ez:group ez:block ez:self-start ez:text-fg ez:no-underline", single ? "ez:col-span-1 ez:lg:col-span-2" : "ez:col-span-2", focusRing)}>
      <span className="ez:relative ez:block">
        <span className={cn(panel, "ez:relative ez:block ez:border-hairline")} style={{ aspectRatio: 2.08 }}>
          <Photo src={promo.image} alt="" sizes="(max-width: 1024px) 100vw, 860px" tone={2} className="ez:absolute ez:inset-0 ez:aspect-auto ez:h-full ez:rounded-none" />
        </span>
        <span className="ez:fx-glass ez:mt-3 ez:grid ez:gap-5 ez:rounded-lg ez:p-6 ez:sm:absolute ez:sm:bottom-6 ez:sm:left-6 ez:sm:mt-0 ez:sm:max-w-90 ez:md:p-7">
          <span data-script={scriptOf(promo.title)} className="ez:text-site-heading ez:text-balance">{promo.title}</span>
          <span className="ez:inline-flex ez:items-center ez:gap-x-1.5 ez:text-site-body ez:group-hover:underline ez:underline-offset-4">
            {SHOP_TITLE.more}
            <Icon name="right" size="sm" />
          </span>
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
          <Icon name="down" size="sm" className="ez:text-site-off ez:transition-transform ez:group-open:rotate-180" />
        </summary>
        <ul className="ez:absolute ez:right-0 ez:z-10 ez:m-0 ez:mt-1 ez:grid ez:min-w-40 ez:list-none ez:rounded-md ez:border ez:border-solid ez:border-site-line ez:bg-raised ez:p-1.5">
          {sorts.map((s) => (
            <li key={s.href}>
              <NextLink
                href={s.href}
                aria-current={s.on ? "true" : undefined}
                className={cn("ez:flex ez:min-h-10 ez:items-center ez:rounded-sm ez:px-3 ez:text-site-body ez:no-underline ez:hover:bg-select", s.on ? "ez:text-fg" : "ez:text-muted", focusRing)}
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

export function List({ title: heading, count, tabs, sorts, products, more: next, search, promo, emptyHref, shelf = SHELF_DEFAULTS.night }: ShopListProps) {
  const sizes = shelfSizes(shelf, "night", CARD_SIZES);
  const cards: ReactNode[] = products.map((p, i) => <Card key={p.id} product={p} eager={i < 4} shelf={shelf} sizes={sizes} />);
  if (promo && cards.length) cards.splice(Math.min(4, cards.length), 0, <Promo key="promo" promo={promo} single={shelf.cols_mobile === 1} />);
  return (
    <div data-slot="catalog-view" data-variant="night" className="ez:grid ez:grid-cols-1 ez:text-fg">
      <div className="ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-3 ez:gap-y-1">
        <h1 data-el="title" data-script={scriptOf(heading)} className="ez:m-0 ez:text-site-section ez:text-fg ez:md:text-site-page">{heading}</h1>
        {count ? <span className="ez:text-site-body ez:text-site-off">{count}</span> : null}
      </div>
      {search && <div className="ez:mt-6">{search}</div>}
      <div className="ez:mt-8 ez:flex ez:items-center ez:justify-between ez:gap-6 ez:border-0 ez:border-b ez:border-solid ez:border-site-line">
        <nav aria-label="카테고리" className="ez:-mx-page ez:flex ez:min-w-0 ez:gap-x-7 ez:overflow-x-auto ez:px-page ez:whitespace-nowrap ez:md:mx-0 ez:md:px-0">
          {tabs.map((t) => (
            <NextLink
              key={t.href}
              href={t.href}
              aria-current={t.on ? "page" : undefined}
              className={cn("ez:inline-flex ez:shrink-0 ez:items-baseline ez:gap-x-1.5 ez:py-3 ez:text-site-lead ez:no-underline ez:hover:text-fg", t.on ? "ez:fx-tab ez:text-fg" : "ez:text-site-off", focusRing)}
            >
              {t.label}
              {t.count != null && <span className="ez:text-site-small ez:text-site-off">{t.count}</span>}
            </NextLink>
          ))}
        </nav>
        <SortMenu sorts={sorts} />
      </div>
      <div className="ez:mt-8">
        {products.length ? (
          <div className={cn(rowGrid, "ez:grid-flow-row-dense", shelfCols(shelf))}>{cards}</div>
        ) : (
          <ProductGrid products={[]} emptyHref={emptyHref} />
        )}
      </div>
      {next && (
        <div className="ez:mt-12 ez:flex ez:justify-center">
          <ButtonLink variant="outline" href={next} className={lineButton}>
            더 보기
            <Icon name="down" size="sm" />
          </ButtonLink>
        </div>
      )}
    </div>
  );
}
