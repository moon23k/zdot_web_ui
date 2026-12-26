import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Column, Section } from "../../__stories__/helpers";
import { Divider } from "./divider";

const meta = {
  title: "Components/Divider",
  component: Divider,
} satisfies Meta<typeof Divider>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <Section title="horizontal">
      <Column>
        <span>상품 금액</span>
        <Divider />
        <span>결제 금액</span>
      </Column>
    </Section>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
