import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { storyPhotos } from "../../__stories__/fixtures/brand";
import type { SiteContext } from "../../index";
import { NeighborStores } from "./index";

const meta: Meta<typeof NeighborStores> = {
  title: "Sections/NeighborStores",
  component: NeighborStores,
  parameters: { layout: "padded" },
};
export default meta;

const context: SiteContext = { products: [], categories: [], faqs: [], shipping: null, storeName: "서교 베이커리" };

const items = [
  { name: "온기베이커리", dong: "망원동", perk: "1,000원 할인", url: "https://example.com/ongi", trade: "베이커리", distance_m: 120, logo_url: storyPhotos.logo, cover_url: storyPhotos.bread },
  { name: "소소꽃집", dong: "합정동", perk: "10% 할인", url: "https://example.com/soso", trade: "꽃", distance_m: 1380, logo_url: null, cover_url: storyPhotos.latte },
  { name: "골목커피", dong: null, perk: "아메리카노 증정", url: "https://example.com/golmok" },
];

export const Filled: StoryObj = { render: () => <NeighborStores data={{ items }} context={context} /> };

export const Empty: StoryObj = { render: () => <NeighborStores data={{ items: [] }} context={context} /> };

export const NotJoined: StoryObj = { render: () => <NeighborStores data={{ items: null }} context={context} /> };
