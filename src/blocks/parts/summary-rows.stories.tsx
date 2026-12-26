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
