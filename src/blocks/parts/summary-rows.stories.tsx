import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SummaryRows } from "../../index";

const meta = {
  title: "Blocks/SummaryRows",
  component: SummaryRows,
  parameters: { layout: "padded" },
  args: {
    rows: [
      { label: "상품 금액", value: 42000 },
      { label: "할인", value: 3000, minus: true },
      { label: "배송비", value: "무료" },
    ],
    total: { label: "결제 금액", value: 39000 },
  },
} satisfies Meta<typeof SummaryRows>;
export default meta;

export const Playground: StoryObj<typeof meta> = {};

export const Lead: StoryObj<typeof meta> = {
  args: {
    lead: { label: "결제 금액", value: 84000 },
    rows: [
      { label: "상품", value: "맞춤 액자 잔금" },
      { label: "결제 기한", value: "1월 5일 오후 6:00" },
    ],
    total: undefined,
  },
};
