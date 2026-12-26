import type { ReactNode } from "react";
import type { ShopSkin } from "../../templates/types";
import type { ProductSummary } from "../../types";
import { SHOP_DESIGNS } from "../shop";
import type { CatalogPromo, CatalogTab } from "../shop/types";
import { shelfOf, type ShelfSetting } from "../shop/shelf";
import { ClassicCatalog, type CatalogLink } from "../../blocks/catalog-view/classic";

export function CatalogView({
  title,
  count,
  crumbs,
  chips,
  sorts,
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
  products: ProductSummary[];
  more?: string | null;
  search?: ReactNode;
  skin?: ShopSkin;
  promo?: CatalogPromo | null;
  shelf?: ShelfSetting | null;
}) {
  const List = skin ? SHOP_DESIGNS[skin]?.List : undefined;
  if (!List) return <ClassicCatalog title={title} count={count} crumbs={crumbs} chips={chips} sorts={sorts} products={products} more={more} search={search} />;
  const tabs = chips.filter((c, i) => i === 0 || c.on || c.count !== 0);
  const filtered = chips.some((c, i) => i > 0 && c.on);
  return (
    <List
      title={title}
      count={count}
      crumbs={crumbs}
      tabs={tabs}
      sorts={sorts}
      products={products}
      more={more}
      search={search}
      promo={promo ?? null}
      emptyHref={filtered ? "/products" : undefined}
      shelf={shelfOf(skin, shelf)}
    />
  );
}
