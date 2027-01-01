import NextLink from "next/link";
import type { ReactNode } from "react";
import { CARD_LINK, CardText, ProductPrice } from "../../blocks/product-card";
import { ProductGrid } from "../../blocks/product-grid";
import { HeaderFrame } from "../../blocks/header-frame";
import { FootEnd } from "../../blocks/site-footer/foot-end";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { CountBadge } from "../../components/count-badge";
import { Icon } from "../../components/icon";
import { IconButtonLink } from "../../components/icon-button";
import { MoreLink } from "../../components/more-link";
import { Photo } from "../../components/photo";
import { SectionTitle } from "../../components/section-title";
import type { SectionProps } from "../../renderer/registry";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { discountRate, won } from "../../utils/format";
import { focusRing } from "../../utils/styles";
import { Bar, BlankPrice } from "../kit";
import { guideRows } from "./defaults";
import { ShopNavLinks } from "./nav";
import { ShopBadge, ShopControls, ShopSearchButton } from "./pieces";
import { BEST_HREF, categoryHref, fillCols, lastOdd, linkTarget, PRODUCTS_HREF, productView, shelfHead, CategoryCaption, ROW_ITEM, SHOP_TITLE, shownCount, SLIDE } from "./shared";
import { SHELF_DEFAULTS, SHELF_RATIO, shelfCols, shelfOf, shelfSizes, shelfView, type Shelf } from "./shelf";
import type { CatalogPromo, FooterLink, ShopFooterProps, ShopHeaderProps, ShopListProps } from "./types";
import { Won } from "../../components/price";
import { scriptOf } from "../../utils/writing";

const CARD_SIZES = "(max-width: 1024px) 50vw, 320px";

function Head({ title, href }: { title: string; href?: string | null }) {
  return (
    <div className="ez:flex ez:items-center ez:justify-between ez:gap-3">
      <SectionTitle className="ez:text-fg">{title}</SectionTitle>
      {href && (
        <MoreLink head soft href={href} className="ez:-my-2">
          {SHOP_TITLE.more}
        </MoreLink>
      )}
    </div>
  );
}

function Card({ product, eager, shelf, sizes = CARD_SIZES }: { product: ProductSummary; eager?: boolean; shelf: Shelf; sizes?: string }) {
  const v = shelfView(productView(product), shelf);
  return (
    <NextLink
      href={v.href}
      data-slot="product-card"
      data-sold-out={v.soldOut ? "" : undefined}
      data-sample={v.sample ? "" : undefined}
      className={CARD_LINK}
    >
      <div className="ez:rounded-md ez:bg-surface-alt ez:p-3 ez:md:p-4.5">
        <Photo src={v.cover} alt={v.name} preload={eager} sizes={sizes} dim={v.badge === "sold_out"} topStart={<ShopBadge skin="showroom" badge={v.badge} />} className={cn(SHELF_RATIO[shelf.ratio], "ez:rounded-sm ez:bg-surface")} />
      </div>
      <CardText view={v} />
    </NextLink>
  );
}

function BlankCard({ ratio }: { ratio: Shelf["ratio"] }) {
  return (
    <div className="ez:flex ez:min-w-0 ez:flex-col">
      <div className="ez:rounded-md ez:bg-surface-alt ez:p-3 ez:md:p-4.5">
        <Photo src={null} alt="" className={cn(SHELF_RATIO[ratio], "ez:rounded-sm ez:bg-surface")} />
      </div>
      <CardText view={null} />
    </div>
  );
}

const gridFour = "ez:grid ez:grid-cols-2 ez:gap-x-3 ez:gap-y-8 ez:md:gap-x-4 ez:md:gap-y-10 ez:lg:grid-cols-4";

const shelfRow = "ez:-mx-1.5 ez:flex ez:flex-wrap ez:gap-y-8 ez:md:-mx-2 ez:md:gap-y-10";

const shelfItem = cn(ROW_ITEM[4], "ez:px-1.5 ez:md:px-2");

function Row({ slot, title, href, items, shelf, slide }: { slot: string; title: string; href?: string | null; items: ProductSummary[]; shelf: Shelf; slide?: boolean }) {
  if (!items.length) {
    return (
      <section data-slot={slot} data-blank="" className="ez:grid ez:gap-site-title ez:text-fg">
        <Head title={title} />
        <div className={gridFour}>
          {[0, 1, 2, 3].map((i) => (
            <BlankCard key={i} ratio={shelf.ratio} />
          ))}
        </div>
      </section>
    );
  }
  const strip = slide && items.length > 2;
  return (
    <section data-slot={slot} className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={title} href={href} />
      <div className={cn(shelfRow, strip && SLIDE.row)}>
        {items.map((p, i) => (
          <div key={p.id} className={cn(shelfItem, lastOdd(i, items.length, 4), strip && SLIDE.item)}>
            <Card product={p} shelf={shelf} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Header({ name, logoUrl, cartCount, nav, links, menu, search }: ShopHeaderProps) {
  return (
    <HeaderFrame
      name={name}
      logoUrl={logoUrl}
      menu={menu}
      variant="showroom"
      fit={`${name}|${[nav.all, nav.fresh, nav.best, ...nav.categories].map((n) => n.label).join("|")}`}
      navClassName="ez:gap-x-6.5"
      nav={<ShopNavLinks items={[nav.all, nav.fresh, nav.best, ...nav.categories]} className={cn("ez:text-site-lead ez:text-muted ez:no-underline ez:hover:text-fg", focusRing)} currentClassName="ez:font-medium ez:text-fg" />}
      actions={
        <>
          <ShopSearchButton skin="showroom" search={search} href={links.search} popular={(p) => <Card key={p.id} product={p} shelf={SHELF_DEFAULTS.showroom} />} />
          <IconButtonLink href={links.account.href} aria-label={links.account.label} tone="fg">
            <Icon name="user" />
          </IconButtonLink>
          <IconButtonLink href={links.likes} aria-label="찜" tone="fg" className="ez:max-lg:hidden">
            <Icon name="heart" />
          </IconButtonLink>
          <IconButtonLink href={links.cart} aria-label={cartCount ? `장바구니 ${cartCount}` : "장바구니"} tone="fg" className="ez:w-auto ez:min-w-11">
            <Icon name="bag" />
            <CountBadge count={cartCount} />
          </IconButtonLink>
        </>
      }
    />
  );
}

function FooterColumn({ title, items, terms }: { title: string; items: FooterLink[]; terms?: boolean }) {
  return (
    <nav aria-label={title} className={cn("ez:grid ez:content-start ez:gap-4", terms && "ez:max-md:col-span-full ez:max-md:flex ez:max-md:flex-row ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1 ez:max-md:border-0 ez:max-md:border-t ez:max-md:border-solid ez:max-md:border-site-line ez:max-md:py-3")}>
      {!terms && <span data-script={scriptOf(title)} className="ez:max-md:hidden ez:text-site-small ez:font-normal ez:text-muted">{title}</span>}
      <ul className={cn("ez:m-0 ez:grid ez:list-none ez:gap-3 ez:p-0 ez:text-site-lead", terms && "ez:max-md:flex ez:max-md:flex-wrap ez:max-md:gap-x-4 ez:max-md:gap-y-1")}>
        {items.map((l) => (
          <li key={l.href}>
            <NextLink href={l.href} {...linkTarget(l)} className={cn("ez:text-fg ez:no-underline ez:hover:underline ez:underline-offset-4", l.strong && "ez:font-medium", focusRing)}>
              {l.label}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer({ phone, hours, legal, shop, guide, account, terms, instagram }: ShopFooterProps) {
  return (
    <footer data-slot="site-footer" data-variant="showroom">
      <div className="ez:rounded-t-lg ez:bg-surface-alt ez:text-fg">
        <div className="ez:mx-auto ez:max-w-wrap ez:px-page ez:pt-12 ez:pb-10 ez:md:pt-16 ez:md:pb-12">
          <div className="ez:grid ez:grid-cols-2 ez:gap-x-8 ez:md:grid-cols-3 ez:md:gap-y-10 ez:lg:grid-cols-[4fr_3fr_3fr_3fr_3fr]">
            <div className={cn("ez:col-span-2 ez:grid ez:content-start ez:md:col-span-3 ez:lg:col-span-1", (phone || hours) && "ez:max-md:pb-4")}>
              {(phone || hours) && (
                <div role="group" aria-label="고객센터" className="ez:grid ez:gap-site-text">
                  {phone && (
                    <a href={`tel:${phone}`} className={cn("ez:justify-self-start ez:text-site-heading ez:text-fg ez:no-underline ez:lg:text-site-section", focusRing)}>
                      {phone}
                    </a>
                  )}
                  {hours && <span data-script={scriptOf(hours)} className="ez:text-site-lead ez:text-muted">{hours}</span>}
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
          <FootEnd instagram={instagram} className="ez:mt-3 ez:text-site-small ez:leading-relaxed ez:text-muted ez:md:mt-16">{legal}</FootEnd>
        </div>
      </div>
    </footer>
  );
}

type HeroProduct = NonNullable<SectionProps<"hero">["data"]["products"]>[number];

const heroProductPhoto = "ez:aspect-square ez:[--nest-in:var(--ezd-radius-sm)] ez:[--nest-out:var(--ezd-radius-lg)] ez:[--nest-gap:1rem] ez:md:[--nest-gap:1.25rem] ez:rounded-nest-in ez:bg-surface";

function HeroProductTile({ product }: { product: HeroProduct }) {
  const sale = product.sale_price ?? product.list_price;
  const rate = !product.sold_out && product.list_price != null && product.sale_price != null ? discountRate(product.list_price, product.sale_price) : 0;
  return (
    <NextLink
      href={product.href ?? `/products/${product.id}`}
      className={cn("ez:group ez:grid ez:grid-cols-[3fr_2fr] ez:items-start ez:gap-5 ez:rounded-lg ez:bg-surface-alt ez:p-4 ez:text-fg ez:no-underline ez:md:gap-6 ez:md:p-5", focusRing)}
    >
      <Photo src={product.cover_url} alt={product.name} sizes="(max-width: 1024px) 60vw, 280px" dim={product.sold_out} topStart={<ShopBadge skin="showroom" badge={product.sold_out ? "sold_out" : null} />} className={heroProductPhoto} />
      <span className="ez:grid ez:min-w-0 ez:content-start ez:gap-1 ez:pt-1">
        <span data-script={scriptOf(product.name)} className="ez:name-2 ez:text-site-item ez:font-normal ez:group-hover:underline ez:underline-offset-4">{product.name}</span>
        {sale != null && <ProductPrice view={{ price: won(sale), rate }} className="ez:text-site-item" />}
      </span>
    </NextLink>
  );
}

function BlankHeroProduct() {
  return (
    <div className="ez:grid ez:grid-cols-[3fr_2fr] ez:items-start ez:gap-5 ez:rounded-lg ez:bg-surface-alt ez:p-4 ez:md:gap-6 ez:md:p-5">
      <Photo src={null} alt="" className={heroProductPhoto} />
      <span className="ez:grid ez:content-start ez:gap-2 ez:pt-1 ez:text-site-item">
        <Bar />
        <BlankPrice className="ez:font-normal ez:text-muted" />
      </span>
    </div>
  );
}

export function Hero({ data }: SectionProps<"hero">) {
  const title = data.title?.trim() || null;
  const sub = title ? data.sub?.trim() || null : null;
  const image = data.image ?? data.images?.[0] ?? null;
  const blank = !title && !image;
  const products = blank ? [] : (data.products ?? []);
  const pick = products.find((p) => p.cover_url) ?? products[0] ?? null;
  const side = blank || pick !== null;
  const banner = title && data.href && data.href !== PRODUCTS_HREF ? data.href : null;
  const photo = <Photo src={image} alt={title ?? ""} preload sizes="(max-width: 1024px) 100vw, 800px" tone={0} className="ez:aspect-[4/3] ez:h-full ez:rounded-lg ez:lg:aspect-auto" />;
  return (
    <section
      data-slot="hero"
      data-variant="showroom"
      data-blank={blank ? "" : undefined}
      className="ez:grid ez:grid-cols-1 ez:gap-3 ez:text-fg ez:md:grid-cols-2 ez:md:gap-4 ez:lg:min-h-148 ez:lg:grid-cols-[13fr_8fr] ez:lg:grid-rows-[67fr_77fr]"
    >
      <div className="ez:min-h-0 ez:md:col-span-2 ez:lg:col-span-1 ez:lg:row-span-2">
        {banner ? (
          <NextLink href={banner} className={cn("ez:block ez:h-full", focusRing)}>
            {photo}
          </NextLink>
        ) : (
          photo
        )}
      </div>
      <div data-el="box" className={cn("ez:flex ez:min-h-0 ez:min-w-0 ez:flex-col ez:gap-6 ez:rounded-lg ez:bg-surface-alt ez:p-7 ez:md:px-10 ez:md:pt-8 ez:md:pb-8", !side && "ez:md:col-span-2 ez:lg:col-span-1 ez:lg:row-span-2")}>
        <div className="ez:grid ez:gap-3">
          {title ? (
            <div className="ez:grid ez:gap-site-text">
              <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:text-site-item ez:font-normal ez:text-balance ez:text-fg">{title}</h1>
              {sub && (
                <p data-el="body" data-slot="hero-sub" className="ez:m-0 ez:text-site-lead ez:text-muted">
                  {sub}
                </p>
              )}
            </div>
          ) : (
            <span className="ez:text-site-item">
              <Bar size="long" />
            </span>
          )}
        </div>
        <div className="ez:mt-auto">
          {blank ? (
            <span className="ez:text-site-lead">
              <Bar size="short" />
            </span>
          ) : (
            <MoreLink soft href={PRODUCTS_HREF} className="ez:-mb-2">
              {SHOP_TITLE.all}
            </MoreLink>
          )}
        </div>
      </div>
      {blank ? <BlankHeroProduct /> : pick && <HeroProductTile product={pick} />}
    </section>
  );
}

type CategoryTile = { title: string; image?: string | null; href: string; count?: number | null };

const gridThree = "ez:grid ez:grid-cols-2 ez:gap-x-3 ez:gap-y-6 ez:md:gap-4";

const tileRatio = "ez:aspect-[416/360]";

export function Categories({ data, context }: SectionProps<"category_tiles">) {
  const source: CategoryTile[] = data.items?.length
    ? data.items.map((t) => ({ title: t.title, image: t.image, href: t.href ?? PRODUCTS_HREF }))
    : context.categories.filter((c) => c.product_count !== 0).map((c) => ({ title: c.name, image: c.cover_url, href: categoryHref(c.id), count: c.product_count }));
  const items = source.slice(0, 3);
  if (!items.length) {
    return (
      <section data-slot="category-tiles" data-blank="" className="ez:grid ez:gap-site-title ez:text-fg">
        <Head title={SHOP_TITLE.categories} />
        <div className={cn(gridThree, fillCols(3))}>
          {[0, 1, 2].map((i) => (
            <div key={i} className={lastOdd(i, 3, 3)}>
              <Photo src={null} alt="" tone={i} className={tileRatio} />
            </div>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section data-slot="category-tiles" className="ez:grid ez:gap-site-title ez:text-fg">
      <Head title={SHOP_TITLE.categories} href={PRODUCTS_HREF} />
      <div className={cn(gridThree, fillCols(items.length))}>
        {items.map((t, i) => (
          <div key={`${t.href}-${i}`} className={cn("ez:min-w-0", lastOdd(i, items.length, 3))}>
            <NextLink href={t.href} className={cn("ez:group ez:block ez:text-fg ez:no-underline", focusRing)}>
              <Photo src={t.image} alt="" tone={i} className={tileRatio} bottomBar={<CategoryCaption title={t.title} count={t.count} />} />
            </NextLink>
          </div>
        ))}
      </div>
    </section>
  );
}

export function NewArrivals({ data, context, grid }: SectionProps<"product_grid">) {
  const head = shelfHead(data);
  return <Row slot="product-grid" title={head.title} href={head.href} items={context.products.slice(0, shownCount(data.count, grid?.pc ?? 4))} shelf={shelfOf("showroom", context.shelf)} />;
}

export function Best({ data, context, grid }: SectionProps<"best_grid">) {
  return <Row slide slot="best-grid" title={SHOP_TITLE.best} href={BEST_HREF} items={(data.items ?? []).slice(0, grid?.pc ?? 4)} shelf={shelfOf("showroom", context.shelf)} />;
}

const curationRow = "ez:grid ez:grid-cols-[auto_minmax(0,1fr)_auto] ez:items-center ez:gap-4 ez:py-3 ez:md:gap-5";

const curationLine = "ez:border-0 ez:border-solid ez:border-site-line ez:not-first:border-t";

export function Curation({ data }: SectionProps<"curation">) {
  const items = (data.items ?? []).slice(0, 3);
  const empty = !items.length;
  return (
    <section data-slot="curation" data-blank={empty ? "" : undefined} className="ez:grid ez:grid-cols-1 ez:gap-3 ez:text-fg ez:md:grid-cols-2 ez:md:gap-4">
      <Photo src={empty ? null : data.image} alt="" sizes="(max-width: 768px) 100vw, 640px" tone={1} className="ez:aspect-[4/3] ez:h-full ez:rounded-lg ez:md:aspect-auto ez:md:min-h-120" />
      <div data-el="box" className="ez:flex ez:min-w-0 ez:flex-col ez:rounded-lg ez:bg-surface-alt ez:p-5 ez:md:p-9">
        <div className="ez:flex ez:items-center ez:justify-between ez:gap-3">
          <SectionTitle className="ez:text-fg">{SHOP_TITLE.curation}</SectionTitle>
          {!empty && (
            <MoreLink head href={PRODUCTS_HREF} className="ez:-my-2 ez:md:hidden">
              {SHOP_TITLE.more}
            </MoreLink>
          )}
        </div>
        <ul className="ez:m-0 ez:mt-4 ez:grid ez:list-none ez:p-0 ez:md:mt-6">
          {empty
            ? [0, 1, 2].map((i) => (
                <li key={i} className={cn(curationRow, curationLine)}>
                  <Photo src={null} alt="" tone={i} className="ez:size-16 ez:rounded-sm ez:md:size-21" />
                  <span className="ez:text-site-lead">
                    <Bar />
                  </span>
                  <BlankPrice className="ez:text-site-lead ez:font-normal ez:text-muted" />
                </li>
              ))
            : items.map((t, i) => (
                <li key={`${t.title}-${i}`} className={curationLine}>
                  <NextLink href={t.href ?? PRODUCTS_HREF} className={cn(curationRow, "ez:group ez:text-fg ez:no-underline", focusRing)}>
                    <Photo src={t.image} alt={t.title} sizes="84px" tone={i} className="ez:size-16 ez:rounded-sm ez:md:size-21" />
                    <span data-script={scriptOf(t.title)} className="ez:line-clamp-2 ez:text-site-lead ez:font-normal ez:group-hover:underline ez:underline-offset-4">{t.title}</span>
                    {t.price ? <span className="ez:text-site-lead"><Won value={t.price} /></span> : <span />}
                  </NextLink>
                </li>
              ))}
        </ul>
        <div className="ez:mt-auto ez:pt-8 ez:max-md:hidden">
          {empty ? (
            <span className="ez:text-site-lead">
              <Bar size="short" />
            </span>
          ) : (
            <MoreLink head soft href={PRODUCTS_HREF} className="ez:-mb-2">
              {SHOP_TITLE.more}
            </MoreLink>
          )}
        </div>
      </div>
    </section>
  );
}

type GuideCell = { label: string; value: string | null; href?: string | null };

const guideCell = "ez:flex ez:min-w-0 ez:items-start ez:pt-5 ez:text-fg ez:no-underline";

function GuideBody({ cell }: { cell: GuideCell }) {
  return (
    <span className="ez:grid ez:min-w-0 ez:gap-site-text">
      <span className="ez:text-site-small ez:text-muted">{cell.label}</span>
      {cell.value ? (
        <span className="ez:text-site-lead"><Won value={cell.value} /></span>
      ) : (
        <span className="ez:text-site-lead">
          <Bar />
        </span>
      )}
    </span>
  );
}

export function Guide({ data, context }: SectionProps<"shop_guide">) {
  const rows = guideRows(data, context.shipping);
  const empty = !context.shipping;
  const cells: GuideCell[] = [
    { label: "배송비", value: rows.delivery?.value ?? null },
    { label: "교환 배송비", value: rows.exchange?.value ?? null },
    { label: "반품 배송비", value: rows.returns?.value ?? null, href: rows.returns?.href },
  ];
  return (
    <section data-slot="shop-guide" data-blank={empty ? "" : undefined} className="ez:grid ez:grid-cols-1 ez:gap-x-3 ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:text-fg ez:md:grid-cols-3 ez:md:gap-x-4">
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
    <NextLink href={promo.href} className={cn("ez:group ez:block", single ? "ez:col-span-1 ez:lg:col-span-2" : "ez:col-span-2", "ez:self-start ez:text-fg ez:no-underline", focusRing)}>
      <span className="ez:relative ez:block">
        <span className="ez:relative ez:block" style={{ aspectRatio: 2.08 }}>
          <Photo src={promo.image} alt="" sizes="(max-width: 1024px) 100vw, 860px" tone={2} className="ez:absolute ez:inset-0 ez:aspect-auto ez:h-full ez:rounded-md" />
        </span>
        <span className="ez:mt-3 ez:grid ez:gap-5 ez:rounded-md ez:bg-surface-alt ez:p-6 ez:sm:absolute ez:sm:right-6 ez:sm:bottom-6 ez:sm:left-6 ez:sm:mt-0 ez:sm:max-w-90 ez:sm:bg-surface ez:md:p-7">
          <span data-script={scriptOf(promo.title)} className="ez:text-site-page-sm ez:text-balance">{promo.title}</span>
          <span className="ez:inline-flex ez:items-center ez:gap-2 ez:text-site-lead ez:font-normal ez:group-hover:underline ez:underline-offset-4">
            <Icon name="right" size="sm" />
          </span>
        </span>
      </span>
    </NextLink>
  );
}

export function List({ title, count, tabs, sorts, conditions, products, more, search, promo, emptyHref, shelf = SHELF_DEFAULTS.showroom }: ShopListProps) {
  const sizes = shelfSizes(shelf, "showroom", CARD_SIZES);
  const cards: ReactNode[] = products.map((p, i) => <Card key={p.id} product={p} eager={i < 3} shelf={shelf} sizes={sizes} />);
  if (promo && cards.length) cards.splice(Math.min(3, cards.length), 0, <Promo key="promo" promo={promo} single={shelf.cols_mobile === 1} />);
  return (
    <div data-slot="catalog-view" className="ez:grid ez:grid-cols-1 ez:text-fg">
      <div className="ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-3 ez:gap-y-1">
        <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:text-site-page-sm ez:font-normal ez:text-fg">{title}</h1>
        {count && !conditions ? <span className="ez:text-site-item ez:font-normal ez:text-muted">{count}</span> : null}
      </div>
      {search && <div className="ez:mt-6">{search}</div>}
      <ShopControls skin="showroom" tabs={tabs} count={count} sorts={sorts} conditions={conditions} className="ez:mt-8" />
      <div className="ez:mt-8">
        {products.length ? (
          <div className={cn("ez:grid ez:grid-flow-row-dense ez:gap-x-3 ez:gap-y-8 ez:md:gap-x-4 ez:md:gap-y-10", shelfCols(shelf))}>{cards}</div>
        ) : (
          <ProductGrid products={[]} emptyHref={emptyHref} />
        )}
      </div>
      {more && (
        <div className="ez:mt-12 ez:flex ez:justify-center">
          <NextLink
            href={more}
            className={cn("ez:inline-flex ez:h-11.5 ez:items-center ez:gap-2 ez:rounded-sm ez:bg-surface-alt ez:px-6 ez:text-site-lead ez:font-medium ez:text-fg ez:no-underline", focusRing)}
          >
            더 보기
            <Icon name="down" size="sm" />
          </NextLink>
        </div>
      )}
    </div>
  );
}
