import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StageList } from "../../index";

const meta: Meta<typeof StageList> = {
  title: "Blocks/StageList",
  component: StageList,
  parameters: { layout: "padded" },
};
export default meta;

const stages = [
  { label: "1월 9일 23:59까지", value: "전액 환불" },
  { label: "1월 12일 23:59까지", value: "90% 환불" },
  { label: "이후 이용 시작 전까지", value: "20% 환불" },
];

export const Default: StoryObj = {
  render: () => (
    <StageList stages={stages} current={0}>
      환불 금액 150,000원 · 취소 수수료 0원
    </StageList>
  ),
};

export const NoCurrent: StoryObj = { render: () => <StageList stages={stages} /> };
