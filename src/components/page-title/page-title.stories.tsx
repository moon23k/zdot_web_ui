import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PageTitle } from "./page-title";

const meta = {
  title: "Components/PageTitle",
  component: PageTitle,
  args: { children: "주문 내역" },
} satisfies Meta<typeof PageTitle>;
export default meta;

export const Playground: StoryObj<typeof meta> = {};
