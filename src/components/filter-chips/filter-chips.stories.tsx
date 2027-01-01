import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Section } from "../../__stories__/helpers";
import { FilterChips } from "./filter-chips";

const off = [
  { label: "할인 중", href: "/products?sale=1" },
  { label: "품절 제외", href: "/products?in_stock=1" },
];
const on = [{ label: "할인 중", href: "/products", on: true }, off[1]];

const meta = {
  title: "Components/FilterChips",
  component: FilterChips,
  args: { items: on, resetHref: "/products" },
} satisfies Meta<typeof FilterChips>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <>
      <Section title="off">
        <FilterChips label="꺼짐" items={off} resetHref="/products" />
      </Section>
      <Section title="on">
        <FilterChips label="켜짐" items={on} resetHref="/products" />
      </Section>
      <Section title="pill · stage">
        <FilterChips label="둥근 모양" items={on} resetHref="/products" fill="stage" pill />
      </Section>
      <Section title="wrap">
        <div style={{ width: 220 }}>
          <FilterChips label="왼쪽 단" items={on} resetHref="/products" wrap />
        </div>
      </Section>
    </>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
