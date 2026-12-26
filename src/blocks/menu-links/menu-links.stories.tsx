import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MenuLinks } from "../../index";

const meta: Meta<typeof MenuLinks> = {
  title: "Blocks/MenuLinks",
  component: MenuLinks,
  parameters: { layout: "padded" },
};
export default meta;

const items = [
  { label: "전체", href: "/products" },
  { label: "신상품", href: "/products?sort=recent" },
  { label: "베스트", href: "/products?sort=popular" },
];

function DefaultExample() {
  return (
    <nav aria-label="주요 메뉴" className="ez:flex ez:gap-x-6">
      <MenuLinks items={items} queryKeys={["category", "sort"]} className="ez:text-site-lead ez:text-muted ez:no-underline ez:hover:text-fg" currentClassName="ez:text-fg" />
    </nav>
  );
}

export const Default: StoryObj = { render: () => <DefaultExample /> };
