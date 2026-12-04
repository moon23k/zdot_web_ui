import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { storyPhotos } from "../../__stories__/fixtures/brand";
import { BlankNeighborCard, NeighborCard, NeighborCards } from "./index";

const meta: Meta<typeof NeighborCard> = {
  title: "Blocks/NeighborCard",
  component: NeighborCard,
  parameters: { layout: "padded" },
};
export default meta;

const full = { name: "서교 한상", dong: "서교동", perk: "1,000원 할인", url: "https://example.com/hansang", trade: "한식", distance_m: 120, logo_url: storyPhotos.logo, cover_url: storyPhotos.pancake };
const logoOnly = { name: "와우 커피", dong: "서교동", perk: "아메리카노 증정", url: "https://example.com/wawoo", trade: "카페", distance_m: 90, logo_url: storyPhotos.logo };
const bare = { name: "연남 꽃집", dong: "연남동", perk: "10% 할인", url: "https://example.com/flower" };

export const Full: StoryObj = { name: "커버 · 로고", render: () => <NeighborCard store={full} from="서교 베이커리" className="ez:max-w-80" /> };

export const LogoOnly: StoryObj = { name: "로고만", render: () => <NeighborCard store={logoOnly} from="서교 베이커리" className="ez:max-w-80" /> };

export const Bare: StoryObj = { name: "사진 없음", render: () => <NeighborCard store={bare} className="ez:max-w-80" /> };

export const Blank: StoryObj = { name: "빈 틀", render: () => <BlankNeighborCard className="ez:max-w-80" /> };

export const List: StoryObj = { name: "목록", render: () => <NeighborCards items={[full, logoOnly, bare]} from="서교 베이커리" /> };
