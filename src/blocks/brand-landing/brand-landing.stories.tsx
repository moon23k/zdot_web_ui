import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { bareBrand, brandHero, brandPage } from "../../__stories__/fixtures/brand";
import { business } from "../../__stories__/fixtures/commerce";
import { BrandCard, BrandLanding } from "../../index";

const meta: Meta<typeof BrandLanding> = {
  title: "Blocks/BrandLanding",
  component: BrandLanding,
  parameters: { layout: "fullscreen" },
};
export default meta;

const full = { ...brandPage(), hero: brandHero() };

const policies = [
  { key: "terms", title: "이용약관" },
  { key: "privacy", title: "개인정보처리방침" },
];

const legal = { storeName: full.name, business, hosting: "자사닷", policies };

export const Default: StoryObj = { render: () => <BrandLanding brand={full} legal={legal} /> };

export const Located: StoryObj = {
  name: "방문 지도",
  render: () => <BrandLanding brand={{ ...full, visit: { ...full.visit, lat: 37.5445, lng: 127.0557 } }} legal={legal} />,
};

export const Bare: StoryObj = {
  name: "이름만",
  render: () => <BrandLanding brand={bareBrand} legal={{ storeName: bareBrand.name, business: null, hosting: "자사닷", policies }} />,
};

export const Card: StoryObj = {
  name: "공유 미리보기 이미지",
  render: () => <BrandCard name={full.name} tagline={full.tagline} logo={full.logo_url} design={full.design} />,
};
