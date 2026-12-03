import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { bareBrand, brandPage } from "../../__stories__/fixtures/brand";
import { BrandCard, BrandLanding } from "../../index";

const meta: Meta<typeof BrandLanding> = {
  title: "Blocks/BrandLanding",
  component: BrandLanding,
  parameters: { layout: "fullscreen" },
};
export default meta;

const full = brandPage();

export const Default: StoryObj = { render: () => <BrandLanding brand={full} /> };

export const Neighbors: StoryObj = {
  name: "동네 가게 · 코스 없음",
  render: () => (
    <BrandLanding
      brand={{
        ...full,
        courses: null,
        neighbors: {
          items: [
            { name: "온기베이커리", dong: "성수동", perk: "1,000원 할인", url: "https://ongi.example.com" },
            { name: "모노 플라워", dong: "성수동", perk: "엽서 증정", url: "https://mono.example.com" },
          ],
        },
      }}
    />
  ),
};

export const Bare: StoryObj = { name: "이름만", render: () => <BrandLanding brand={bareBrand} /> };

export const Card: StoryObj = {
  name: "공유 미리보기 이미지",
  render: () => <BrandCard name={full.name} tagline={full.tagline} logo={full.logo_url} design={full.design} />,
};
