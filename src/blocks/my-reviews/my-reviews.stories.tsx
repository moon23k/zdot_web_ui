import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { storyPhotos } from "../../__stories__/fixtures/brand";
import { useState } from "react";
import { AccountShell, MyReviews, type MyReview, type MyReviewsTab, type ReviewWriteRow } from "../../index";

const meta: Meta<typeof MyReviews> = {
  title: "Blocks/MyReviews",
  component: MyReviews,
  parameters: { layout: "fullscreen" },
};
export default meta;

const done = async () => ({ ok: true as const });

const writable: ReviewWriteRow[] = [
  { order_item_id: "i1", product_name: "린넨 셔츠", option_label: "M", image_url: storyPhotos.bread, write_until: "2027-03-29T00:00:00Z" },
  { order_item_id: "i2", product_name: "머그컵", option_label: "화이트", image_url: storyPhotos.drip, write_until: "2027-03-30T00:00:00Z" },
];

const reviews: MyReview[] = [
  { id: "r1", rating: 5, body: "포장이 꼼꼼하고 빵이 아직 따뜻했어요.", product_name: "버터 크루아상", image_url: storyPhotos.pancake, created_at: "2026-12-27T03:00:00Z", status: "visible" },
  {
    id: "r2",
    rating: 4,
    body: "원두 향이 진하고 산미가 적어서 매일 아침 마시기 좋아요. 분쇄도도 요청한 대로 맞춰 주셨고 배송도 하루 만에 왔어요. 다음에는 더 큰 용량으로 주문하려고 합니다.",
    product_name: "드립백 세트",
    image_url: storyPhotos.drip,
    created_at: "2026-12-20T03:00:00Z",
    status: "visible",
    reply: "분쇄도 요청 확인하고 보내 드렸어요. 다음 주문도 같은 굵기로 준비할게요.",
    replied_at: "2026-12-21T03:00:00Z",
  },
  { id: "r3", rating: 2, body: "배송이 늦었어요.", product_name: "식빵", image_url: storyPhotos.bread, created_at: "2026-12-14T03:00:00Z", status: "hidden", hidden_reason: "연락처 포함" },
  { id: "r4", rating: 3, body: "생각보다 달았어요.", product_name: "자몽청", image_url: storyPhotos.pancake, created_at: "2026-12-09T03:00:00Z", status: "hidden", hidden_reason: "비방 표현", appeal_note: "비방이 아니에요." },
];

function Example({ tab, writes: firstWrites = writable, mine: firstMine = reviews, pending = false }: { tab: MyReviewsTab; writes?: ReviewWriteRow[]; mine?: MyReview[]; pending?: boolean }) {
  const [writes, setWrites] = useState(firstWrites);
  const [mine, setMine] = useState(firstMine);
  const create = async (_: unknown, data: FormData) => {
    const id = String(data.get("order_item_id"));
    const row = writes.find((w) => w.order_item_id === id);
    setWrites((rows) => rows.filter((w) => w.order_item_id !== id));
    setMine((rows) => [{ id, rating: Number(data.get("rating")), body: String(data.get("body")), product_name: row?.product_name, image_url: row?.image_url, created_at: "2027-01-01T03:00:00Z", status: "visible" }, ...rows]);
    return { ok: true as const };
  };
  return (
    <AccountShell current="/me/reviews" main="shop" name="김온기" summary={[{ label: "적립금", value: "0원" }]}>
      <MyReviews
        tab={tab}
        href="/me/reviews"
        word="리뷰"
        writable={pending ? undefined : writes}
        reviews={pending ? undefined : mine}
        createAction={create}
        appealAction={done}
      />
    </AccountShell>
  );
}

export const Write: StoryObj = { render: () => <Example tab="write" /> };

export const Written: StoryObj = { render: () => <Example tab="written" /> };

export const WriteEmpty: StoryObj = { render: () => <Example tab="write" writes={[]} mine={[]} /> };

export const WrittenEmpty: StoryObj = { render: () => <Example tab="written" mine={[]} /> };

export const Pending: StoryObj = { render: () => <Example tab="write" pending /> };
