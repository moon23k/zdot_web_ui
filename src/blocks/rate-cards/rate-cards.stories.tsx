import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RateCards } from "../../index";

const meta: Meta<typeof RateCards> = {
  title: "Blocks/RateCards",
  component: RateCards,
  parameters: { layout: "padded" },
};
export default meta;

const rates = [
  { label: "주중", value: "120,000원" },
  { label: "주말", value: "150,000원" },
  { label: "성수기 주중", value: "180,000원" },
  { label: "성수기 주말", value: "220,000원" },
];

export const Default: StoryObj = {
  render: () => (
    <section className="ez:max-w-90">
      <h2 className="ez:sr-only">요금 안내</h2>
      <RateCards
        items={[
          { id: "1", name: "숲 전망 객실", rates, note: "추가 인원 성인 20,000원 · 아동 10,000원" },
          { id: "2", name: "마당 객실", rates: rates.slice(0, 2) },
        ]}
      />
    </section>
  ),
};
