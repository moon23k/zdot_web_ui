import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LinkTabs } from "../../index";

const meta = {
  title: "Blocks/LinkTabs",
  component: LinkTabs,
  parameters: { layout: "padded" },
  args: {
    label: "카테고리",
    items: [
      { label: "전체", href: "/products?category=c1", on: true },
      { label: "자몽청", href: "/products?category=c11" },
      { label: "유자청", href: "/products?category=c12" },
      { label: "레몬청", href: "/products?category=c13" },
    ],
  },
} satisfies Meta<typeof LinkTabs>;
export default meta;

export const Weight: StoryObj<typeof meta> = {};

export const Line: StoryObj<typeof meta> = { args: { look: "line" } };

export const Stack: StoryObj<typeof meta> = { args: { stack: true } };

const counted = [
  { label: "전체", href: "/products", on: true },
  { label: "과일청", href: "/products?category=c1", count: 3 },
  { label: "디저트", href: "/products?category=c2", count: 5 },
  { label: "차 · 커피", href: "/products?category=c3", count: 2 },
];

export const Count: StoryObj<typeof meta> = { args: { items: counted } };

export const StackCount: StoryObj<typeof meta> = { args: { items: counted, stack: true, className: "ez:lg:w-55" } };

export const Sort: StoryObj<typeof meta> = {
  args: {
    label: "정렬",
    current: "true",
    items: [
      { label: "신상품순", href: "/products", on: true },
      { label: "인기순", href: "/products?sort=popular" },
      { label: "낮은 가격순", href: "/products?sort=price_asc" },
      { label: "높은 가격순", href: "/products?sort=price_desc" },
    ],
  },
};
