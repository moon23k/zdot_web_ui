import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MobileNav } from "./mobile-nav";

const items = [
  { label: "신상품", href: "/products" },
  { label: "베스트", href: "/products?sort=popular" },
  { label: "그릇", href: "/products?category=k1" },
  { label: "컵", href: "/products?category=k2" },
  { label: "수저", href: "/products?category=k3" },
];

const meta = {
  title: "Blocks/MobileNav",
  component: MobileNav,
  args: { items },
} satisfies Meta<typeof MobileNav>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {};

export const Playground: StoryObj<typeof meta> = {};
