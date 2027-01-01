import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TopStrip } from "../../index";

const meta = {
  title: "Blocks/TopStrip",
  component: TopStrip,
  parameters: { layout: "fullscreen" },
  args: { text: "5만 원 이상 무료 배송", href: "/notices" },
} satisfies Meta<typeof TopStrip>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const Inset: Story = { args: { layout: "inset" } };

export const Start: Story = { args: { layout: "start" } };

export const NoLink: Story = { args: { href: null } };

export const LongText: Story = { args: { text: "설 연휴 전 발송은 2월 5일 주문까지, 제주와 도서 산간 지역은 2월 3일 주문까지" } };
