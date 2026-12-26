import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Section } from "../../__stories__/helpers";
import { Breadcrumbs } from "./breadcrumbs";

const meta = {
  title: "Components/Breadcrumbs",
  component: Breadcrumbs,
  args: {
    items: [
      { label: "홈", href: "/" },
      { label: "전체 상품", href: "/products" },
      { label: "그릇", href: "/products?category=bowl" },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: (args) => (
    <Section title="depth">
      <Breadcrumbs {...args} />
    </Section>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
