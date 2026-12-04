import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CouponTicket } from "../../index";
import type { CouponTicketData } from "../../index";

const meta: Meta<typeof CouponTicket> = {
  title: "Blocks/CouponTicket",
  component: CouponTicket,
  parameters: { layout: "padded" },
};
export default meta;

const order: CouponTicketData = { name: "가입 축하 쿠폰", kind: "order", discount_type: "amount", value: 3000, min_order: 20000, expires_at: "2026-12-31T14:59:59Z" };

const rate: CouponTicketData = { name: "첫 구매 쿠폰", kind: "order", discount_type: "percent", value: 10, max_discount: 5000, min_order: 0, first_order_only: true, expires_at: "2026-12-31T14:59:59Z" };

const shipping: CouponTicketData = { name: "배송비 쿠폰", kind: "shipping", discount_type: "amount", value: 0, expires_at: "2026-12-31T14:59:59Z" };

const product: CouponTicketData = { name: "린넨 셔츠 쿠폰", kind: "order", discount_type: "amount", value: 5000, product_ids: ["prd_1"], expires_at: "2026-12-31T14:59:59Z" };

const products: CouponTicketData = { ...product, name: "여름 셔츠 쿠폰", product_ids: ["prd_1", "prd_2", "prd_3"] };

function ListExample() {
  return (
    <div className="ez:grid ez:max-w-180 ez:gap-3">
      <CouponTicket coupon={product} images={["/sample/p1.jpg"]} />
      <CouponTicket coupon={products} images={["/sample/p1.jpg", "/sample/p2.jpg"]} />
      <CouponTicket coupon={order} />
      <CouponTicket coupon={rate} />
      <CouponTicket coupon={shipping} />
    </div>
  );
}

function NoPhotoExample() {
  return <CouponTicket coupon={product} />;
}

export const List: StoryObj = { render: () => <ListExample /> };

export const NoPhoto: StoryObj = { render: () => <NoPhotoExample /> };
