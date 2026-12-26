import { MenuLinks, type MenuLinksProps } from "../../blocks/menu-links";

const KEYS = ["category", "view"];

export function ClassNavLinks(props: MenuLinksProps) {
  return <MenuLinks {...props} queryKeys={KEYS} />;
}
