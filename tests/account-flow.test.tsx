import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChoiceList, InquiryList, InquiryThread, OrderDetail, OrderList, type OrderRow, type OrderView } from "../src";

const row = (status: OrderRow["status"], number: string): OrderRow => ({
  number,
  status,
  total: 35000,
  created_at: "2026-11-24T01:00:00Z",
  first_item: "빙렬 유약 볼",
  quantity: 1,
  fulfillment: "ship",
});

describe("A1 order list", () => {
  const orders = [row("paid", "1"), row("canceled", "2"), row("completed", "3")];

  it("shows one state line per card instead of the step bar", () => {
    const { container } = render(<OrderList orders={orders} />);
    expect(screen.queryByRole("list", { name: "배송 단계" })).toBeNull();
    const states = [...container.querySelectorAll('[data-slot="order-state"]')];
    expect(states.map((s) => s.textContent)).toEqual(["결제 완료", "주문 취소", "구매 확정"]);
    expect(states[0].className).toContain("ez:text-fg");
    expect(states[0].querySelector("span")?.className).toContain("ez:bg-primary");
    expect(states[1].className).toContain("ez:text-muted");
    expect(states[2].querySelector("span")?.className).toContain("ez:bg-site-off");
  });

  it("keeps the review link secondary", () => {
    render(<OrderList orders={orders} />);
    const link = screen.getByRole("link", { name: "후기 쓰기" });
    expect(link.className).toContain("ez:border-site-edge");
    expect(link.className).not.toContain("ez:bg-primary");
  });

  it("centres the empty state with its action and no blank rows", () => {
    const { container } = render(<OrderList orders={[]} />);
    expect(container.querySelector('[data-slot="empty-state"]')?.getAttribute("data-align")).toBe("center");
    expect(container.querySelector('[data-slot="empty-state"] a')).toHaveAttribute("href", "/products");
    expect(container.querySelector('[data-slot="blank-bar"]')).toBeNull();
  });
});

const order: OrderView = {
  number: "20261124-00016",
  status: "delivered",
  created_at: "2026-11-24T01:00:00Z",
  items_total: 32000,
  product_discount: 0,
  coupon_discount: 0,
  delivery_fee: 3000,
  region_fee: 0,
  shipping_discount: 0,
  point_used: 0,
  total: 35000,
  ship_recipient: "김민지",
  ship_phone: "01020000001",
  ship_postal_code: "06236",
  ship_address: "서울 강남구 테헤란로 152",
  ship_address_detail: null,
  fulfillment: "ship",
  items: [],
  shipments: [{ carrier: "CJ대한통운", carrier_name: "CJ대한통운", tracking_no: "640012345678" }],
};

describe("A2 order detail", () => {
  it("lists shipping facts as label and value rows", () => {
    const { container } = render(<OrderDetail order={order} />);
    const rows = [...container.querySelectorAll('[data-slot="ship-rows"] > div')];
    expect(rows.map((r) => r.querySelector("dt")?.textContent)).toEqual(["받는 분", "휴대폰 번호", "주소", "운송장"]);
    expect(rows.map((r) => r.querySelector("dd > span")?.textContent)).toEqual(["김민지", "01020000001", "(06236) 서울 강남구 테헤란로 152 ", "CJ대한통운 640012345678"]);
    expect(within(rows[3] as HTMLElement).getByRole("link", { name: "배송 조회" })).toBeTruthy();
  });

  it("drops rows without values", () => {
    const { container } = render(<OrderDetail order={{ ...order, ship_phone: null, shipments: [] }} />);
    const labels = [...container.querySelectorAll('[data-slot="ship-rows"] dt')].map((d) => d.textContent);
    expect(labels).toEqual(["받는 분", "주소"]);
  });

  it("keeps the step progress on the detail", () => {
    render(<OrderDetail order={order} />);
    expect(screen.getByRole("list", { name: "배송 단계" })).toBeTruthy();
  });
});

describe("Q1 quote form parts", () => {
  it("lists options as side-by-side cards with the chosen one tinted", () => {
    render(<ChoiceList name="budget" label="예산" options={["상담 후 결정", "50만 원 이하"]} />);
    const group = screen.getByRole("radiogroup", { name: "예산" });
    const radios = [...group.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
    expect(radios.map((r) => r.value)).toEqual(["상담 후 결정", "50만 원 이하"]);
    expect(group.className).toContain("ez:grid-cols-2");
    const card = group.querySelector("label")!.className;
    expect(card).toContain("ez:rounded-chip");
    expect(card).toContain("ez:has-checked:border-primary");
    expect(card).toContain("ez:has-checked:bg-primary-tint");
  });
});

describe("Q2 message column", () => {
  it("puts the label in its own column and the reply under the thread", () => {
    const { container } = render(
      <InquiryThread store="한컷 스튜디오" messages={[]} label="메시지" footer={<form className="ez-form" />} />,
    );
    const thread = container.querySelector('[data-slot="inquiry-thread"]')!;
    expect(thread.className).toContain("ez:md:grid-cols-[32%_minmax(0,1fr)]");
    expect(within(thread as HTMLElement).getByText("메시지")).toBeTruthy();
    expect(thread.querySelector('[data-slot="inquiry-reply"] form')).toBeTruthy();
  });

  it("keeps the plain thread without a label", () => {
    const { container } = render(<InquiryThread store="s" messages={[]} footer={<form />} />);
    expect(container.querySelector('[data-slot="inquiry-thread"]')?.className).toContain("ez:max-w-180");
    expect(container.querySelector('[data-slot="inquiry-reply"]')).toBeNull();
  });
});

describe("A3 inquiry empty state", () => {
  it("centres the line and shows the given action", () => {
    const { container } = render(<InquiryList inquiries={[]} action={{ label: "문의하기", href: "/inquiries/new" }} />);
    const empty = container.querySelector('[data-slot="empty-state"]')!;
    expect(empty.getAttribute("data-align")).toBe("center");
    expect(empty.getAttribute("data-size")).toBe("body");
    expect(empty.className).not.toContain("ez:pt-10");
    expect(empty.querySelector("a")).toHaveAttribute("href", "/inquiries/new");
  });
});
