import NextLink from "next/link";
import { Icon } from "../../components/icon";
import { Photo } from "../../components/photo";
import type { SectionProps } from "../../renderer/registry";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";
import { WideFrame, WideSearch } from "../kit/wide";
import { categoryHref, PRODUCTS_HREF, SHOP_TITLE } from "./shared";
import type { ShelfSort } from "./shelf";

export const SORT_LABELS: [ShelfSort, string][] = [
  ["recent", "신상품순"],
  ["popular", "인기순"],
  ["price_asc", "낮은 가격순"],
  ["price_desc", "높은 가격순"],
];

export function WideHero({ data, context, variant }: SectionProps<"hero">) {
  const title = data.title?.trim() || null;
  const image = data.image ?? data.images?.[0] ?? null;
  const banner = data.href && data.href !== PRODUCTS_HREF ? data.href : null;
  const sort = context.shelf?.sort ?? "recent";
  return (
    <WideFrame variant={variant} title={title} image={image} href={banner} label={SHOP_TITLE.all} blank={!image}>
      <WideSearch action={PRODUCTS_HREF} placeholder="상품명" sorts={SORT_LABELS} sort={sort} />
    </WideFrame>
  );
}

type GuideItem = { id: string; name: string; image: string | null; count: number | null };

const ROWS: Record<number, number[]> = { 2: [2], 3: [3], 4: [4], 5: [3, 2], 6: [3, 3], 7: [4, 3], 8: [4, 4] };

const SPAN: Record<number, string> = {
  2: "ez:lg:col-span-6 ez:lg:aspect-[2/1]",
  3: "ez:lg:col-span-4 ez:lg:aspect-[4/3]",
  4: "ez:lg:col-span-3 ez:lg:aspect-square",
};

function spans(count: number): number[] {
  return (ROWS[count] ?? [count]).flatMap((n) => Array.from({ length: n }, () => n));
}

const fillet = "ez:pointer-events-none ez:absolute ez:size-4 ez:bg-[radial-gradient(circle_at_100%_0,transparent_15.5px,var(--color-surface)_16px)]";

function Tile({ item, tone, cols, wide }: { item: GuideItem; tone: number; cols: number; wide: boolean }) {
  return (
    <NextLink
      href={categoryHref(item.id)}
      data-slot="guide-tile"
      className={cn("ez:group ez:relative ez:block ez:min-w-0 ez:fx-round-lg ez:overflow-hidden ez:text-fg ez:no-underline", wide ? "ez:col-span-2 ez:aspect-[2/1]" : "ez:aspect-square", SPAN[cols], focusRing)}
    >
      <Photo src={item.image} alt="" tone={tone} sizes="(max-width: 1024px) 50vw, 330px" className="ez:absolute ez:inset-0 ez:aspect-auto ez:h-full ez:rounded-none ez:transition-transform ez:duration-500 ez:group-hover:scale-105" />
      <span className="ez:absolute ez:bottom-0 ez:left-0 ez:flex ez:max-w-[calc(100%-2rem)] ez:items-center ez:gap-3 ez:rounded-tr-2xl ez:bg-surface ez:py-3 ez:pr-4 ez:pl-3 ez:md:pr-5 ez:md:pl-4">
        <span aria-hidden="true" className={cn(fillet, "ez:bottom-full ez:left-0")} />
        <span aria-hidden="true" className={cn(fillet, "ez:bottom-0 ez:left-full")} />
        <span data-script={scriptOf(item.name)} className="ez:min-w-0 ez:truncate ez:text-site-body ez:underline-offset-4 ez:group-hover:underline ez:md:text-site-item">{item.name}</span>
        {item.count != null && <span className="ez:shrink-0 ez:text-site-note ez:text-muted">{item.count}</span>}
        <Icon name="right" className="ez:size-4 ez:shrink-0 ez:transition-transform ez:group-hover:translate-x-1 ez:group-hover:text-primary" />
      </span>
    </NextLink>
  );
}

export function guideItems(categories: SectionProps["context"]["categories"]): GuideItem[] {
  return categories
    .filter((c) => c.product_count !== 0)
    .slice(0, 8)
    .map((c) => ({ id: c.id, name: c.name, image: c.cover_url ?? null, count: c.product_count ?? null }));
}

export function CategoryGuide({ context, variant }: SectionProps<"category_tiles">) {
  const items = guideItems(context.categories);
  if (items.length < 2) return null;
  const cols = spans(items.length);
  return (
    <section data-slot="category-guide" data-variant={variant} className="ez:text-fg">
      <h2 className="ez:sr-only">{SHOP_TITLE.categories}</h2>
      <div className="ez:grid ez:grid-cols-2 ez:gap-3 ez:md:gap-4 ez:lg:grid-cols-12">
        {items.map((item, i) => (
          <Tile key={item.id} item={item} tone={i} cols={cols[i]} wide={items.length % 2 === 1 && i === 0} />
        ))}
      </div>
    </section>
  );
}
