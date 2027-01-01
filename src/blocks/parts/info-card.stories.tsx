import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InfoCard, SummaryRows } from "../../index";

const meta: Meta<typeof InfoCard> = {
  title: "Blocks/InfoCard",
  component: InfoCard,
  parameters: { layout: "padded" },
};
export default meta;

export const Default: StoryObj = {
  render: () => (
    <InfoCard>
      <SummaryRows
        lead={{ label: "결제 금액", value: 84000 }}
        rows={[
          { label: "상품", value: "맞춤 액자 잔금" },
          { label: "결제 기한", value: "1월 5일 오후 6:00" },
        ]}
      />
    </InfoCard>
  ),
};
