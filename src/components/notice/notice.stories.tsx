import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Column, Section } from "../../__stories__/helpers";
import { Notice } from "./notice";

const meta = {
  title: "Components/Notice",
  component: Notice,
  args: { children: "교환 요청 완료" },
} satisfies Meta<typeof Notice>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <Section title="tone">
      <Column>
        <Notice>교환 요청 완료</Notice>
        <Notice tone="error">주문을 찾을 수 없어요</Notice>
        <Notice tone="info">영업일 기준 2일 안에 처리돼요</Notice>
      </Column>
    </Section>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
