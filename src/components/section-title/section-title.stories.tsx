import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Section } from "../../__stories__/helpers";
import { SectionTitle } from "./section-title";

const meta = {
  title: "Components/SectionTitle",
  component: SectionTitle,
  args: { children: "새로 들어온 상품" },
} satisfies Meta<typeof SectionTitle>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <>
      <Section title="section">
        <SectionTitle>새로 들어온 상품</SectionTitle>
      </Section>
      <Section title="heading">
        <SectionTitle size="heading">배송 안내</SectionTitle>
      </Section>
      <Section title="display">
        <SectionTitle size="display">이번 주 수업</SectionTitle>
      </Section>
    </>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
