import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Column, Section } from "../../__stories__/helpers";
import { CatalogTabs, LoadMore, MoreLink, SortMenu } from "./catalog-nav";

const tabs = [
  { label: "전체", href: "/products", on: true },
  { label: "그릇", href: "/products?category=k1", count: 12 },
  { label: "컵", href: "/products?category=k2", count: 8 },
  { label: "수저", href: "/products?category=k3", count: 4 },
];

const sorts = [
  { label: "신상품순", href: "/products", on: true },
  { label: "인기순", href: "/products?sort=popular" },
  { label: "낮은 가격순", href: "/products?sort=price_asc" },
];

const meta = {
  title: "Blocks/CatalogNav",
  component: CatalogTabs,
  args: { items: tabs },
} satisfies Meta<typeof CatalogTabs>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <Column>
      <Section title="row">
        <CatalogTabs items={tabs} />
      </Section>
      <Section title="center · lead">
        <CatalogTabs items={tabs} label="카테고리 가운데" align="center" size="lead" />
      </Section>
      <Section title="side">
        <CatalogTabs items={tabs} label="카테고리 옆" layout="side" />
      </Section>
      <Section title="sort">
        <SortMenu items={sorts} />
      </Section>
      <Section title="more">
        <MoreLink href="/products" />
        <LoadMore href="/products?cursor=2" shown={8} total={24} />
      </Section>
    </Column>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
