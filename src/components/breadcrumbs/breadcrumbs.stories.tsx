import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Section } from "../../__stories__/helpers";
import { Breadcrumbs } from "./breadcrumbs";

const meta = {
  title: "Components/Breadcrumbs",
  component: Breadcrumbs,
  args: {
    items: [
      { label: "홈", href: "/" },
      { label: "과일청", href: "/products?category=c1" },
      { label: "자몽청", href: "/products?category=c11" },
      { label: "자몽청 500ml", href: "/products/1" },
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
