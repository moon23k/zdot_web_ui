import type { ShopSkin } from "../../templates/types";
import type { ProductSummary } from "../../types";
import { bySkin } from "../../templates/skin";
import { SHOP_DESIGNS } from "./index";
import type { ShelfSetting } from "./shelf";

const SHOWN = 4;

export function RelatedShelf({ products, skin, title = "관련 상품", shelf }: { products: ProductSummary[]; skin: ShopSkin | undefined; title?: string; shelf?: ShelfSetting | null }) {
  const Shelf = (bySkin(SHOP_DESIGNS, skin) ?? SHOP_DESIGNS.editorial).sections.product_grid;
  if (!Shelf || !products.length) return null;
  return (
    <Shelf
      data={{ count: SHOWN, title, closed: true }}
      context={{ products: products.slice(0, SHOWN), categories: [], faqs: [], shipping: null, shelf }}
      grid={{ m: 2, pc: SHOWN, ratio: 1 }}
    />
  );
}
