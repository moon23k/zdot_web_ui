import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Column, Section } from "../../__stories__/helpers";
import { Notice } from "./notice";

const meta = {
  title: "Components/Notice",
  component: Notice,
  args: { tone: "state", children: "교환 요청 완료" },
} satisfies Meta<typeof Notice>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <Section title="tone">
      <Column>
        <Notice tone="state">교환 요청 완료</Notice>
        <Notice tone="error">주문을 찾을 수 없어요</Notice>
        <Notice tone="money">취소 수수료 3,000원</Notice>
        <Notice tone="irreversible">취소한 주문은 되돌릴 수 없어요.</Notice>
        <Notice tone="legal">19세 미만 구매 불가</Notice>
      </Column>
    </Section>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
