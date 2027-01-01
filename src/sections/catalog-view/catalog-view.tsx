import type { ReactNode } from "react";
import type { ShopSkin } from "../../templates/types";
import type { ProductSummary } from "../../types";
import { bySkin } from "../../templates/skin";
import { SHOP_DESIGNS } from "../shop";
import type { CatalogConditions, CatalogPromo, CatalogTab } from "../shop/types";
import { shelfOf, type ShelfSetting } from "../shop/shelf";
import type { CatalogLink } from "../../blocks/catalog-view";

export function CatalogView({
  title,
  count,
  crumbs,
  chips,
  sorts,
  conditions,
  products,
  more,
  search,
  skin,
  promo,
  shelf,
}: {
  title: string;
  count?: number | null;
  crumbs: CatalogLink[];
  chips: CatalogTab[];
  sorts: CatalogLink[];
  conditions?: CatalogConditions | null;
  products: ProductSummary[];
  more?: string | null;
  search?: ReactNode;
  skin: ShopSkin | undefined;
  promo?: CatalogPromo | null;
  shelf?: ShelfSetting | null;
}) {
  const List = (bySkin(SHOP_DESIGNS, skin) ?? SHOP_DESIGNS.editorial).List;
  const tabs = chips.filter((c, i) => i === 0 || c.on || c.count !== 0);
  const filtered = chips.some((c, i) => i > 0 && c.on) || conditions?.items.some((c) => c.on);
  return (
    <List
      title={title}
      count={count}
      crumbs={crumbs}
      tabs={tabs}
      sorts={sorts}
      conditions={conditions}
      products={products}
      more={more}
      search={search}
      promo={promo ?? null}
      emptyHref={filtered ? "/products" : undefined}
      shelf={shelfOf(skin, shelf)}
    />
  );
}
