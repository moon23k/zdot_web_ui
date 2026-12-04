import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CouponTicket, EstimateDoc, InquiryList, InquiryThread, OrderDoneItems } from "../src/index";

const base = { name: "쿠폰", discount_type: "amount" as const, value: 3000, expires_at: "2026-12-31T14:59:59Z" };

describe("coupon ticket", () => {
  it("shows product photos for a product coupon, two at most", () => {
    const { container } = render(<CouponTicket coupon={{ ...base, kind: "order", product_ids: ["a", "b", "c"] }} images={["/a.jpg", "/b.jpg", "/c.jpg"]} />);
    expect(container.querySelector('[data-kind="product"]')).not.toBeNull();
    expect(container.querySelectorAll('[data-slot="photo"]')).toHaveLength(2);
    expect(container).toHaveTextContent("3,000원 할인");
  });

  it("puts the amount first for store-wide and shipping coupons", () => {
    const order = render(<CouponTicket coupon={{ ...base, kind: "order", min_order: 20000 }} />).container;
    expect(order.querySelector('[data-slot="photo"]')).toBeNull();
    expect(order).toHaveTextContent("3,000원");
    expect(order).toHaveTextContent("20,000원 이상");
    const ship = render(<CouponTicket coupon={{ ...base, kind: "shipping" }} />).container;
    expect(ship).toHaveTextContent("배송비 무료");
  });
});

describe("estimate doc", () => {
  it("heads the document with logo, store, version and number", () => {
    const { container, getByRole } = render(<EstimateDoc store="온기" logo="/logo.png" version={2} number="Q-1" items={[{ name: "도배", amount: 1000 }]} total={1000} />);
    expect(getByRole("heading", { name: "견적서" })).toBeInTheDocument();
    expect(container.querySelector('[data-slot="estimate-logo"] img')).not.toBeNull();
    expect(container).toHaveTextContent("2차");
    expect(container).toHaveTextContent("요청서 번호 Q-1");
  });
});

describe("order done items", () => {
  it("shows the first product and the rest count", () => {
    const { container } = render(<OrderDoneItems total={5000} items={[{ product_name: "잼", image_url: "/j.jpg", quantity: 1 }, { product_name: "청", quantity: 1 }]} />);
    expect(container).toHaveTextContent("잼");
    expect(container).toHaveTextContent("외 1건");
  });

  it("draws nothing without items", () => {
    expect(render(<OrderDoneItems total={0} items={[]} />).container.childElementCount).toBe(0);
  });
});

describe("inquiry parts", () => {
  it("shows the store logo only on store replies", () => {
    const messages = [
      { author: "customer" as const, body: "질문", created_at: "2026-12-01T00:00:00Z" },
      { author: "partner" as const, body: "답변", created_at: "2026-12-01T01:00:00Z" },
    ];
    const { container } = render(<InquiryThread store="온기" logo="/logo.png" messages={messages} />);
    expect(container.querySelectorAll('[data-slot="inquiry-logo"]')).toHaveLength(1);
  });

  it("shows a product thumbnail only when the row has one", () => {
    const rows = [
      { id: "1", status: "open" as const, needs_partner: false, preview: "a", image_url: "/p.jpg", last_message_at: "2026-12-01T00:00:00Z" },
      { id: "2", status: "open" as const, needs_partner: false, preview: "b", last_message_at: "2026-12-01T00:00:00Z" },
    ];
    expect(render(<InquiryList inquiries={rows} />).container.querySelectorAll('[data-slot="photo"]')).toHaveLength(1);
  });
});
