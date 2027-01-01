import NextLink from "next/link";
import type { ReactNode } from "react";
import { CatalogBar } from "../../blocks/catalog-view";
import { LinkTabs } from "../../blocks/link-tabs";
import { CardBadge, type BadgeTones } from "../../blocks/product-card";
import { SearchOverlay } from "../../blocks/search-panel";
import { Icon } from "../../components/icon";
import { IconButtonLink } from "../../components/icon-button";
import { FilterChips, type FilterChipsProps } from "../../components/filter-chips";
import { Won } from "../../components/price";
import type { SectionProps } from "../../renderer/registry";
import type { ShopSkin } from "../../templates/types";
import type { ProductBadge, ProductSummary } from "../../types";
import { cn } from "../../utils/cn";
import { won } from "../../utils/format";
import { focusRing } from "../../utils/styles";
import { scriptOf } from "../../utils/writing";
import { Bar } from "../kit";
import { PRODUCTS_HREF } from "./shared";
import type { ShopListProps, ShopSearch } from "./types";

const POPULAR = 4;

type Look = { pill?: boolean; inset?: string; field?: "pill"; tones?: Partial<BadgeTones>; tabs?: "line"; fill?: FilterChipsProps["fill"]; pillChip?: boolean; sort?: "links"; guideLabel?: string };

const LOOK: Record<ShopSkin, Look> = {
  editorial: { sort: "links" },
  catalog: { sort: "links" },
  showroom: {},
  aurora: { pill: true, inset: "ez:m-1", field: "pill", tabs: "line", pillChip: true, tones: { sale: "tint" }, fill: "stage" },
  night: { tones: { sold_out: "raised" }, fill: "select", guideLabel: "ez:text-site-off" },
  stage: { pill: true, tones: { sold_out: "muted", new: "tint", best: "line" }, fill: "stage", sort: "links" },
};

export function ShopBadge({ skin, badge }: { skin: ShopSkin; badge: ProductBadge | null }) {
  return <CardBadge badge={badge} tones={LOOK[skin].tones} pill={LOOK[skin].pill} className={LOOK[skin].inset} />;
}

export function ShopSearchButton({ skin, search, href, popular }: { skin: ShopSkin; search?: ShopSearch | null; href: string; popular: (product: ProductSummary) => ReactNode }) {
  if (!search) {
    return (
      <IconButtonLink tone="fg" href={href} aria-label="검색">
        <Icon name="search" />
      </IconButtonLink>
    );
  }
  const items = search.popular.slice(0, POPULAR);
  return <SearchOverlay action={PRODUCTS_HREF} categories={search.categories} find={search.find} field={LOOK[skin].field} popular={items.length ? items.map(popular) : null} />;
}

export function ShopConditions({ skin, conditions, wrap, className }: { skin: ShopSkin; conditions: ShopListProps["conditions"]; wrap?: boolean; className?: string }) {
  if (!conditions) return null;
  return <FilterChips items={conditions.items} resetHref={conditions.resetHref} label={wrap ? "조건 전체" : undefined} fill={LOOK[skin].fill} pill={LOOK[skin].pillChip} wrap={wrap} className={className} />;
}

export function ShopBar({ skin, count, sorts, conditions, aside, className }: { skin: ShopSkin; aside?: boolean; className?: string } & Pick<ShopListProps, "count" | "sorts" | "conditions">) {
  return (
    <CatalogBar count={count} sorts={sorts} sort={LOOK[skin].sort} start={aside} className={className}>
      <ShopConditions skin={skin} conditions={conditions} className={aside ? "ez:lg:hidden" : undefined} />
    </CatalogBar>
  );
}

export function ShopControls({ skin, tabs, count, sorts, conditions, className }: { skin: ShopSkin; className?: string } & Pick<ShopListProps, "tabs" | "count" | "sorts" | "conditions">) {
  return (
    <div className={cn("ez:min-w-0", !conditions && "ez:md:flex ez:md:items-center ez:md:justify-between ez:md:gap-x-8", className)}>
      <LinkTabs label="카테고리" items={tabs} look={LOOK[skin].tabs} />
      <ShopBar skin={skin} count={conditions ? count : null} sorts={sorts} conditions={conditions} className={cn("ez:mt-3", !conditions && "ez:md:mt-0 ez:md:shrink-0")} />
    </div>
  );
}

type GuideCell = { label: string; value: string | null; note?: string | null; href?: string | null };

function GuideBody({ cell, label = "ez:text-muted" }: { cell: GuideCell; label?: string }) {
  return (
    <>
      <span className={label}>{cell.label}</span>
      <span className="ez:text-site-heading">{cell.value ? <Won value={cell.value} /> : <Bar />}</span>
      {cell.note && <span data-script={scriptOf(cell.note)} className="ez:text-muted">{cell.note}</span>}
    </>
  );
}

export function ShopGuide({ skin, data, context, className, cellClassName }: { skin: ShopSkin; className: string; cellClassName: string } & Pick<SectionProps<"shop_guide">, "data" | "context">) {
  const ship = context.shipping;
  const cells: GuideCell[] = [
    { label: "배송비", value: ship ? (ship.base_fee ? won(ship.base_fee) : "무료") : null, note: ship?.free_threshold ? `${won(ship.free_threshold)} 이상 무료` : null },
    { label: "교환 배송비", value: ship ? won(ship.exchange_fee) : null },
    { label: "반품 배송비", value: ship ? won(ship.return_fee) : null, href: ship ? (data.returns ?? null) : null },
  ];
  const box = cn("ez:grid ez:min-w-0 ez:content-start ez:gap-2 ez:text-fg ez:no-underline", cellClassName);
  return (
    <section data-slot="shop-guide" data-variant={skin} data-blank={ship ? undefined : ""} className={cn("ez:grid ez:grid-cols-1 ez:bg-surface-alt ez:text-fg ez:sm:grid-cols-3", className)}>
      {cells.map((cell) =>
        cell.href ? (
          <NextLink key={cell.label} href={cell.href} className={cn(box, "ez:hover:underline ez:underline-offset-4", focusRing)}>
            <GuideBody cell={cell} label={LOOK[skin].guideLabel} />
          </NextLink>
        ) : (
          <div key={cell.label} className={box}>
            <GuideBody cell={cell} label={LOOK[skin].guideLabel} />
          </div>
        ),
      )}
    </section>
  );
}
