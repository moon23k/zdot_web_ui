import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EstimateDoc } from "../../index";

const meta: Meta<typeof EstimateDoc> = {
  title: "Blocks/EstimateDoc",
  component: EstimateDoc,
  parameters: { layout: "padded" },
};
export default meta;

const items = [
  { name: "거실 도배", amount: 1200000 },
  { name: "자재비", amount: 450000 },
];

function DefaultExample() {
  return (
    <EstimateDoc
      store="온기 인테리어"
      logo="/sample/p2.jpg"
      version={2}
      number="Q-20261204-0001"
      items={items}
      total={1650000}
      rows={[
        { label: "계약금(10%)", value: "165,000원" },
        { label: "잔금", value: "1,485,000원" },
        { label: "유효기간", value: "12월 18일까지" },
      ]}
    />
  );
}

function NoLogoExample() {
  return <EstimateDoc store="온기 인테리어" version={1} items={items} total={1650000} />;
}

export const Default: StoryObj = { render: () => <DefaultExample /> };

export const NoLogo: StoryObj = { render: () => <NoLogoExample /> };
