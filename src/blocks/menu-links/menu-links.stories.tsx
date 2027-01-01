import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HeaderPin, MenuLinks, type MenuLinksProps } from "../../index";

const meta: Meta<typeof MenuLinks> = {
  title: "Blocks/MenuLinks",
  component: MenuLinks,
  parameters: { layout: "fullscreen" },
};
export default meta;

const items = [
  { label: "전체", href: "/products" },
  { label: "신상품", href: "/products?sort=recent" },
  { label: "베스트", href: "/products?sort=popular" },
];

const tree = [
  {
    label: "과일청",
    href: "/products?category=c1",
    children: [
      { label: "자몽청", href: "/products?category=c11" },
      { label: "유자청", href: "/products?category=c12" },
      { label: "레몬청", href: "/products?category=c13" },
    ],
  },
  {
    label: "잼",
    href: "/products?category=c2",
    children: [
      { label: "딸기잼", href: "/products?category=c21" },
      { label: "무화과잼", href: "/products?category=c22" },
    ],
  },
  { label: "선물 세트", href: "/products?category=c3", children: [] },
];

function Example(props: Partial<MenuLinksProps>) {
  return (
    <HeaderPin>
      <nav aria-label="주요 메뉴" className="ez:flex ez:min-h-16 ez:items-center ez:gap-x-6 ez:px-page">
        <MenuLinks items={items} queryKeys={["category", "sort"]} className="ez:text-site-lead ez:text-muted ez:no-underline ez:hover:text-fg" currentClassName="ez:text-fg" {...props} />
      </nav>
    </HeaderPin>
  );
}

export const Default: StoryObj = { render: () => <Example /> };

export const Panel: StoryObj = { render: () => <Example items={tree} /> };

export const PanelRaised: StoryObj = { render: () => <Example items={tree} panel="raised" /> };

export const PanelLift: StoryObj = { render: () => <Example items={tree} panel="lift" /> };

export const PanelColumns: StoryObj = { render: () => <Example items={tree} columns /> };
