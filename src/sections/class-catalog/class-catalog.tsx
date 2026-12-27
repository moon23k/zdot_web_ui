import { CLASS_DESIGNS } from "../class";
import type { ClassListProps } from "../class/types";
import { bySkin } from "../../templates/skin";
import type { ShopSkin } from "../../templates/types";

export function ClassCatalog({ skin, tabs, ...props }: ClassListProps & { skin: ShopSkin | undefined }) {
  const List = (bySkin(CLASS_DESIGNS, skin) ?? CLASS_DESIGNS.editorial).List;
  const shown = tabs.filter((t, i) => i === 0 || t.on || t.count !== 0);
  return <List {...props} tabs={shown} />;
}
