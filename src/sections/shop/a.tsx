import { FoldRow } from "../../blocks/site-header/fold-row";
import NextLink from "next/link";
import { ProductGrid } from "../../blocks/product-grid";
import { FootFold } from "../../blocks/site-footer/foot-fold";
import { SiteLogo } from "../../blocks/site-header/site-logo";
import { LinkTabs } from "../../blocks/link-tabs";
import { CARD_LINK, CardText } from "../../blocks/product-card";
import { SearchOverlay } from "../../blocks/search-panel";
import { FootEnd } from "../../blocks/site-footer/foot-end";
import { Icon } from "../../components/icon";
import { IconButton, IconButtonLink } from "../../components/icon-button";
import { Link } from "../../components/link";
import { MoreLink } from "../../components/more-link";
import { PageTitle } from "../../components/page-title";
import { Photo } from "../../components/photo";
import { SectionTitle } from "../../components/section-title";
import { StarRow } from "../../components/star-row";
import type { SectionProps } from "../../renderer/registry";
import type { ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { Bar, BlankStars, Lines } from "../kit";
import type { Tile } from "../template/data";
import { ShopNavLinks } from "./nav";
import { ShopBadge, ShopBar } from "./pieces";
import { BEST_HREF, categoryHref, lastOdd, linkTarget, PRODUCTS_HREF, productView, CategoryCaption, ROW_ITEM, shelfHead, SHOP_TITLE, shopMenu, shownCount, SLIDE, STRIP } from "./shared";
import { SHELF_DEFAULTS, SHELF_RATIO, shelfCols, shelfOf, shelfSizes, shelfView, type Shelf } from "./shelf";
import type { FooterLink, ShopFooterProps, ShopHeaderProps, ShopListProps } from "./types";
import { scriptOf } from "../../utils/writing";

const bleed = "ez:mx-[calc(50%-50vw)]";

function Head({ title, href }: { title: string; href?: string | null }) {
  return (
    <div className="ez:relative ez:grid ez:justify-items-center ez:text-center">
      <SectionTitle className="ez:font-display">{title}</SectionTitle>
      {href && (
        <MoreLink head href={href} className="ez:absolute ez:top-1/2 ez:right-0 ez:-translate-y-1/2 ez:md:hidden">
          {SHOP_TITLE.more}
        </MoreLink>
      )}
    </div>
  );
}

function Foot({ href }: { href: string }) {
  return (
    <div className="ez:mt-12 ez:flex ez:justify-center ez:max-md:hidden ez:lg:mt-16">
      <MoreLink head href={href}>{SHOP_TITLE.more}</MoreLink>
    </div>
  );
}

const CARD_SIZES = "(max-width: 1024px) 50vw, 330px";

const cardText = "ez:items-center ez:text-center";

function Card({ product, sizes = CARD_SIZES, preload, shelf }: { product: ProductSummary; sizes?: string; preload?: boolean; shelf: Shelf }) {
  const v = shelfView(productView(product), shelf);
  return (
    <NextLink href={v.href} data-slot="product-card" data-sold-out={v.soldOut || undefined} data-sample={v.sample || undefined} className={CARD_LINK}>
      <Photo src={v.cover} alt={v.name} sizes={sizes} preload={preload} dim={v.badge === "sold_out"} topStart={<ShopBadge skin="editorial" badge={v.badge} />} className={SHELF_RATIO[shelf.ratio]} />
      <CardText view={v} className={cardText} />
    </NextLink>
  );
}

function BlankCard({ tone, ratio }: { tone: number; ratio: Shelf["ratio"] }) {
  return (
    <div className="ez:grid ez:min-w-0 ez:content-start">
      <Photo src={null} alt="" tone={tone} className={SHELF_RATIO[ratio]} />
      <CardText view={null} className={cardText} />
    </div>
  );
}

const row = "ez:-mx-gutter-half ez:flex ez:flex-wrap ez:gap-y-row";

const rowItem = { 3: cn(ROW_ITEM[3], "ez:lg:w-1/3 ez:px-gutter-half"), 4: cn(ROW_ITEM[4], "ez:px-gutter-half") } as const;

function Row({
  slot,
  title,
  href,
  products,
  pc,
  sizes,
  shelf,
  slide,
}: {
  slot: string;
  title: string;
  href: string | null;
  products: ProductSummary[];
  pc: 3 | 4;
  sizes?: string;
  shelf: Shelf;
  slide?: boolean;
}) {
  const shown = products.slice(0, pc);
  const count = shown.length || pc;
  const strip = slide && shown.length > 2;
  return (
    <section data-slot={slot} data-blank={shown.length ? undefined : ""} className="ez:grid ez:text-fg">
      <Head title={title} href={shown.length ? href : undefined} />
      <div className={cn("ez:mt-site-title", row, strip && SLIDE.row)}>
        {shown.length
          ? shown.map((p, i) => (
              <div key={p.id} className={cn(rowItem[pc], lastOdd(i, count, pc), strip && SLIDE.item)}>
                <Card product={p} sizes={sizes} shelf={shelf} />
              </div>
            ))
          : Array.from({ length: pc }, (_, i) => (
              <div key={i} className={cn(rowItem[pc], lastOdd(i, count, pc))}>
                <BlankCard tone={i} ratio={shelf.ratio} />
              </div>
            ))}
      </div>
      {shown.length > 0 && href && <Foot href={href} />}
    </section>
  );
}

export function Header({ name, logoUrl, cartCount, nav, links, menu, search }: ShopHeaderProps) {
  const items = shopMenu(nav);
  return (
    <header data-slot="site-header" data-variant="float" className="ez:bg-surface">
      <div className="ez:border-0 ez:border-b ez:border-solid ez:border-site-line">
        <FoldRow fit={`${name}|${items.map((n) => n.label).join("|")}`} className="ez:group ez:mx-auto ez:grid ez:min-h-16 ez:max-w-wrap ez:grid-cols-[auto_minmax(0,1fr)_auto] ez:items-center ez:gap-x-3 ez:px-page ez:lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] ez:lg:gap-x-6 ez:lg:data-fold:grid-cols-[minmax(0,1fr)_auto] ez:lg:data-fold:gap-y-0 ez:lg:data-fold:py-2">
          {menu ?? <span className="ez:lg:hidden" />}
          <nav aria-label="주요 메뉴" className="ez:flex ez:min-w-0 ez:gap-8 ez:overflow-hidden ez:whitespace-nowrap ez:text-site-body ez:max-lg:hidden ez:group-data-fold:order-last ez:group-data-fold:col-span-full ez:group-data-fold:flex-wrap">
            <ShopNavLinks items={items} className="ez:py-2 ez:text-fg ez:no-underline" currentClassName="ez:font-medium ez:text-fg" />
          </nav>
          <NextLink
            data-script={scriptOf(name)}
            href="/"
            className={cn(
              "ez:min-w-0 ez:max-w-full ez:font-display ez:text-site-heading ez:leading-none ez:text-fg ez:no-underline ez:lg:justify-self-center ez:lg:text-center ez:lg:text-site-page-sm ez:lg:group-data-fold:justify-self-start ez:lg:group-data-fold:text-left",
              focusRing,
            )}
          >
            <SiteLogo name={name} src={logoUrl} />
          </NextLink>
          <div className="ez:flex ez:items-center ez:justify-end">
            {search ? (
              <SearchOverlay
                action={PRODUCTS_HREF}
                categories={search.categories}
                find={search.find}
                popular={search.popular.slice(0, 4).map((p) => <Card key={p.id} product={p} shelf={SHELF_DEFAULTS.editorial} />)}
                trigger={
                  <IconButton tone="fg" aria-label="검색">
                    <Icon name="search" size="lg" />
                  </IconButton>
                }
              />
            ) : (
              <IconButtonLink tone="fg" href={links.search} aria-label="검색">
                <Icon name="search" size="lg" />
              </IconButtonLink>
            )}
            <IconButtonLink tone="fg" href={links.account.href} aria-label={links.account.label} className="ez:relative">
              <Icon name="user" size="lg" />
            </IconButtonLink>
            <IconButtonLink tone="fg" href={links.likes} aria-label="찜" className="ez:relative ez:max-lg:hidden">
              <Icon name="heart" size="lg" />
            </IconButtonLink>
            <IconButtonLink tone="fg" href={links.cart} aria-label={cartCount ? `장바구니 ${cartCount}` : "장바구니"} className="ez:relative ez:w-auto ez:min-w-11 ez:gap-x-1.5">
              <span className="ez:relative ez:inline-flex">
                <Icon name="bag" size="lg" />
                {cartCount ? <span aria-hidden="true" className="ez:absolute ez:-top-0.5 ez:-right-0.5 ez:size-1.75 ez:rounded-full ez:bg-primary" /> : null}
              </span>
              {cartCount ? (
                <span aria-hidden="true" className="ez:text-site-body ez:text-muted">
                  {cartCount}
                </span>
              ) : null}
            </IconButtonLink>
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
        <div className="ez:absolute ez:inset-x-0 ez:bottom-12 ez:mx-auto ez:max-w-wrap ez:px-page ez:lg:bottom-37.5">
          <div className="ez:flex ez:flex-col ez:items-start ez:gap-5 ez:text-fg ez:lg:gap-6">
            <h1 data-el="title" data-script={scriptOf(title)} className="ez:m-0 ez:line-clamp-2 ez:max-w-4xl ez:font-display ez:text-site-page-sm ez:text-balance ez:md:text-site-page ez:lg:text-site-display-lg">{title}</h1>
            {sub && (
              <p data-el="body" data-slot="hero-sub" className="ez:m-0 ez:line-clamp-1 ez:max-w-xl ez:text-site-body">
                {sub}
              </p>
            )}
            <MoreLink head href={data.href ?? PRODUCTS_HREF} className="ez:justify-start">{SHOP_TITLE.more}</MoreLink>
          </div>
        </div>
      )}
    </section>
  );
}

export function NewArrivals({ data, context, grid }: SectionProps<"product_grid">) {
  const pc = grid?.pc === 3 ? 3 : 4;
  const head = shelfHead(data);
  return (
    <Row
      slot="product-grid"
      title={head.title}
      href={head.href}
      products={context.products.slice(0, shownCount(data.count, pc))}
      pc={pc}
      shelf={shelfOf("editorial", context.shelf)}
    />
  );
}

export function Best({ data, context, grid }: SectionProps<"best_grid">) {
  return (
    <Row
      slot="best-grid"
      slide
      title={SHOP_TITLE.best}
      href={BEST_HREF}
      products={data.items ?? []}
      pc={grid?.pc === 4 ? 4 : 3}
      sizes="(max-width: 1024px) 50vw, 440px"
      shelf={shelfOf("editorial", context.shelf)}
    />
  );
}

export function Story({ data, context }: SectionProps<"testimonial">) {
  const first = data.items?.[0];
  const quote = data.quote?.trim();
  const review = quote
    ? { body: quote, name: data.name ?? null, rating: null, date: null, product: null }
    : first
      ? { body: first.body, name: first.name, rating: first.rating, date: first.date ?? null, product: first.product ?? null }
      : null;
  const product = review?.product ? context.products.find((p) => p.id === review.product) : undefined;
  return (
    <section data-slot="testimonial" data-blank={review ? undefined : ""} data-bleed="" className={cn("ez:grid ez:bg-surface-alt ez:text-fg ez:lg:grid-cols-2", bleed)}>
      <Photo src={data.image} alt="" sizes="(max-width: 1024px) 100vw, 50vw" tone={1} className="ez:aspect-[4/5] ez:rounded-none ez:lg:aspect-auto ez:lg:h-225" />
      <div className="ez:flex ez:flex-col ez:items-start ez:justify-center ez:gap-site-title ez:px-page ez:py-12 ez:lg:px-30 ez:lg:py-20">
        <h2 data-el="title" className="ez:m-0 ez:font-body ez:text-site-small ez:font-normal ez:text-muted">{SHOP_TITLE.reviews}</h2>
        {review ? (
          <figure className="ez:m-0 ez:grid ez:max-w-100 ez:gap-6">
            {review.rating != null && <StarRow rating={review.rating} className="ez:text-fg" />}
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
        {product && (
          <Link variant="quiet" data-script={scriptOf(product.name)} href={`/products/${product.id}`} className="ez:mt-2 ez:text-site-body ez:text-fg">
            {product.name}
          </Link>
        )}
      </div>
    </section>
  );
}

export function Categories({ data, context }: SectionProps<"category_tiles">) {
  const items: (Tile & { count?: number | null })[] = (
    data.items?.length ? data.items : context.categories.map((c) => ({ title: c.name, image: c.cover_url, href: categoryHref(c.id), count: c.product_count }))
  ).slice(0, 3);
  const strip = (items.length || 3) % 2 === 1 && (items.length || 3) > 1;
  return (
    <section data-slot="category-tiles" data-blank={items.length ? undefined : ""} className="ez:grid ez:text-fg">
      <Head title={SHOP_TITLE.categories} />
      <div className={cn("ez:mt-site-title ez:gap-y-10", row, strip && STRIP.row)}>
        {items.length
          ? items.map((t, i) => (
              <div key={`${t.title}-${i}`} className={cn(rowItem[3], strip && STRIP.item)}>
                <NextLink href={t.href ?? PRODUCTS_HREF} className={cn("ez:group ez:grid ez:min-w-0 ez:grid-cols-1 ez:content-start ez:text-fg ez:no-underline", focusRing)}>
                  <Photo src={t.image} alt="" tone={i} sizes="(max-width: 768px) 50vw, 440px" className="ez:aspect-[3/4]" bottomBar={<CategoryCaption title={t.title} count={t.count} />} />
                </NextLink>
              </div>
            ))
          : [0, 1, 2].map((i) => (
              <div key={i} className={cn(rowItem[3], STRIP.item, "ez:grid ez:min-w-0 ez:content-start")}>
                <Photo src={null} alt="" tone={i} className="ez:aspect-[3/4]" />
              </div>
            ))}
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

export function Footer({ storeName, phone, hours, legal, shop, guide, account, terms, instagram }: ShopFooterProps) {
  return (
    <footer data-slot="site-footer" data-variant="editorial" className="ez:border-0 ez:border-t ez:border-solid ez:border-site-line ez:text-fg">
      <div className="ez:mx-auto ez:max-w-wrap ez:px-page ez:pt-16 ez:pb-10 ez:lg:pt-24 ez:lg:pb-12">
        <p data-el="body" data-script={scriptOf(storeName)} className="ez:m-0 ez:mb-12 ez:font-display ez:text-site-heading ez:wrap-break-word ez:lg:mb-20">{storeName}</p>
        <div className="ez:grid ez:grid-cols-2 ez:gap-x-gutter ez:max-md:border-0 ez:max-md:border-b ez:max-md:border-solid ez:max-md:border-site-line ez:md:gap-y-10 ez:md:pb-12 ez:md:grid-cols-[7fr_5fr_5fr_5fr] ez:lg:pb-16">
          <div className={cn("ez:col-span-2 ez:grid ez:content-start ez:md:col-span-1", (phone || hours) && "ez:max-md:pb-4")}>
            {(phone || hours) && (
              <div role="group" aria-label="고객센터" className="ez:grid ez:gap-site-text">
                {phone && (
                  <a href={`tel:${phone}`} className={cn("ez:font-display ez:text-site-counter ez:text-fg ez:no-underline ez:lg:text-site-name", focusRing)}>
                    {phone}
                  </a>
                )}
                {hours && <span data-script={scriptOf(hours)} className="ez:text-site-body ez:text-muted">{hours}</span>}
              </div>
            )}
          </div>
          <FootFold title="쇼핑">
            <FooterNav title="쇼핑" items={shop} />
          </FootFold>
          <FootFold title="이용 안내">
            <FooterNav title="이용 안내" items={guide} />
          </FootFold>
          <FootFold title="마이페이지">
            <FooterNav title="마이페이지" items={account} />
          </FootFold>
        </div>
        <div className="ez:grid ez:gap-3 ez:border-0 ez:border-solid ez:border-site-line ez:pt-3 ez:md:border-t ez:md:pt-6">
          {terms.length > 0 && (
            <nav aria-label="약관" className="ez:flex ez:flex-wrap ez:gap-x-4 ez:gap-y-1 ez:text-site-body ez:md:gap-x-6 ez:md:gap-y-2">
              {terms.map((l) => (
                <NextLink key={l.href} href={l.href} {...linkTarget(l)} className={cn("ez:text-fg ez:no-underline ez:underline-offset-4 ez:hover:underline", l.strong && "ez:font-medium", focusRing)}>
                  {l.label}
                </NextLink>
              ))}
            </nav>
          )}
          <FootEnd instagram={instagram} className="ez:text-site-note ez:leading-relaxed ez:text-muted">{legal}</FootEnd>
        </div>
      </div>
    </footer>
  );
}

export function List({ title, count, tabs, sorts, conditions, products, more, search, emptyHref, shelf = SHELF_DEFAULTS.editorial }: ShopListProps) {
  const sizes = shelfSizes(shelf, "editorial", CARD_SIZES);
  const tabbed = tabs.length > 1;
  return (
    <div data-slot="catalog-view" className="ez:grid ez:grid-cols-1 ez:text-fg">
      <div className="ez:grid ez:justify-items-center ez:text-center">
        <PageTitle className="ez:font-display">{title}</PageTitle>
        {search && <div className="ez:mt-site-title ez:w-full ez:max-w-130 ez:text-left">{search}</div>}
      </div>
      {(tabbed || !conditions) && (
        <div className="ez:mt-4 ez:border-0 ez:border-solid ez:border-site-line ez:md:flex ez:md:items-center ez:md:justify-between ez:md:gap-x-8 ez:md:border-y ez:md:py-1">
          {tabbed && (
            <div className="ez:min-w-0 ez:border-0 ez:border-b ez:border-solid ez:border-site-line ez:md:border-b-0">
              <LinkTabs label="카테고리" items={tabs} className="ez:max-md:justify-center-safe" />
            </div>
          )}
          {!conditions && <ShopBar skin="editorial" count={tabbed ? null : count} sorts={sorts} className={cn("ez:max-md:mt-3", !tabbed && "ez:md:w-full")} />}
        </div>
      )}
      {conditions && <ShopBar skin="editorial" count={count} sorts={sorts} conditions={conditions} className="ez:mt-3" />}
      <div className="ez:mt-4">
        {products.length ? (
          <div className={cn("ez:grid ez:gap-x-gutter ez:gap-y-row", shelfCols(shelf))}>
            {products.map((p, i) => (
              <Card key={p.id} product={p} preload={i < 3} sizes={sizes} shelf={shelf} />
            ))}
          </div>
        ) : (
          <ProductGrid products={[]} emptyHref={emptyHref} />
        )}
      </div>
      {more && (
        <div className="ez:mt-12 ez:flex ez:justify-center ez:lg:mt-16">
          <Link variant="quiet" href={more} className="ez:text-site-body ez:text-fg">
            더 보기
          </Link>
        </div>
      )}
    </div>
  );
}
