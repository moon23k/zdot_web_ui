import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { brandHero } from "../../__stories__/fixtures/brand";
import { BrandHero } from "../../index";

const meta: Meta<typeof BrandHero> = {
  title: "Blocks/BrandHero",
  component: BrandHero,
  parameters: { layout: "fullscreen" },
};
export default meta;

export const Default: StoryObj = {
  render: () => (
    <BrandHero
      hero={brandHero()}
      name="새벽 베이커리"
      tagline="매일 새벽 4시 첫 굽기"
    />
  ),
};
