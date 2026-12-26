import { MenuLinks, type MenuLinksProps } from "../../blocks/menu-links";

const KEYS = ["category", "sort"];

export function ShopNavLinks(props: MenuLinksProps) {
  return <MenuLinks {...props} queryKeys={KEYS} />;
}
