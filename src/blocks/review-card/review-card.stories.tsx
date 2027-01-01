import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { storyPhotos } from "../../__stories__/fixtures/brand";
import { ReviewCard, ReviewMeta, ReviewPhotos } from "./index";

const meta: Meta<typeof ReviewCard> = {
  title: "Blocks/ReviewCard",
  component: ReviewCard,
  parameters: { layout: "padded" },
};
export default meta;

const review = { rating: 5, body: "포장이 꼼꼼하고 빵이 아직 따뜻했어요.", name: "김*진", date: "2026.11.30", photos: [storyPhotos.bread, storyPhotos.latte, storyPhotos.drip] };

const product = { name: "버터 크루아상", cover_url: storyPhotos.pancake };

export const Full: StoryObj = { name: "상품 · 손님 사진", render: () => <ReviewCard review={review} product={product} className="ez:max-w-90" /> };

export const TextOnly: StoryObj = { name: "글만", render: () => <ReviewCard review={{ ...review, photos: null }} className="ez:max-w-90" /> };

export const Blank: StoryObj = { name: "빈 틀", render: () => <ReviewCard review={null} className="ez:max-w-90" /> };

export const Byline: StoryObj = { name: "상품 줄", render: () => <ReviewMeta product={{ name: "버터 크루아상", cover_url: null }} name="김*진" date="2026.11.30" /> };

export const Photos: StoryObj = { name: "손님 사진 줄", render: () => <ReviewPhotos photos={[storyPhotos.bread, storyPhotos.latte, storyPhotos.drip, storyPhotos.pancake, storyPhotos.bread]} /> };
