import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AddressText } from "../../index";

const meta = {
  title: "Blocks/AddressText",
  component: AddressText,
  parameters: { layout: "padded" },
  args: { recipient: "김하늘", phone: "010-0000-0000", postalCode: "04524", address: "서울 중구 세종대로 110", detail: "1층" },
} satisfies Meta<typeof AddressText>;
export default meta;

export const Playground: StoryObj<typeof meta> = {};
