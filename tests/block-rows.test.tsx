import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { brandPage } from "../src/__stories__/fixtures/brand";
import { cartLines, orders } from "../src/__stories__/fixtures/commerce";
import products from "../src/__stories__/fixtures/products.json";
import { AddressBook, BrandLanding, CartLine, CheckoutLines, DepositInfo, OrderList, ProductCard, ProductGrid, ReviewList } from "../src";

const long = "A".repeat(120);
const noop = async () => {};

describe("ProductGrid columns", () => {
  const grid = (count: number, props = {}) => render(<ProductGrid products={products.slice(0, count)} {...props} />).container.querySelector('[data-slot="product-grid"]')!;

  it("draws no more columns than products", () => {
    expect(grid(2, { grid: { m: 3, pc: 4, ratio: 1 } })).toHaveClass("ez:grid-cols-2", "ez:md:grid-cols-2");
    expect(grid(4)).toHaveClass("ez:grid-cols-2", "ez:md:grid-cols-4");
  });

  it("keeps the set columns when fit is off", () => {
    expect(grid(2, { fit: false })).toHaveClass("ez:grid-cols-2", "ez:md:grid-cols-4");
  });
});

describe("ProductCard rows", () => {
  const base = { ...products[0], sold_out: false, sample: false, list_price: 10000, sale_price: 10000 };

  it.each([
    ["plain", base],
    ["list price", { ...base, sale_price: 8000 }],
    ["sold out", { ...base, sold_out: true }],
    ["sample", { ...base, sample: true }],
  ])("pins the price to the bottom: %s", (_, product) => {
    const { container } = render(<ProductCard product={product} />);
    const price = container.querySelector('[data-slot="product-price"]')!;
    expect(price).toHaveClass("ez:mt-auto");
    expect(price.parentElement).toHaveClass("ez:flex-1", "ez:flex-col");
  });
});

describe("long unbroken names", () => {
  it("clamps the checkout line and keeps the count and amount whole", () => {
    const { container, getByText } = render(<CheckoutLines lines={[{ id: "1", name: long, option: long.toLowerCase(), quantity: 2, amount: "58,000원" }]} />);
    expect(getByText(long)).toHaveClass("ez:line-clamp-2");
    expect(getByText(long).parentElement).toHaveClass("ez:min-w-0");
    expect(getByText(long.toLowerCase())).toHaveClass("ez:truncate");
    expect(getByText("· 2개")).toHaveClass("ez:shrink-0");
    expect(container.querySelector('[data-slot="won"]')!.parentElement).toHaveClass("ez:shrink-0");
  });

  it("shows only the count when the checkout line has no option", () => {
    const { getByText } = render(<CheckoutLines lines={[{ id: "1", name: "다완", quantity: 1, amount: "58,000원" }]} />);
    expect(getByText("다완").nextElementSibling?.textContent).toBe("1개");
  });

  it("clamps the cart line name and ends the amount at the right", () => {
    const { container, getByText } = render(<CartLine line={{ ...cartLines[0], name: long }} onQuantity={() => {}} onRemove={() => {}} />, { container: document.body.appendChild(document.createElement("ul")) });
    expect(getByText(long)).toHaveClass("ez:min-w-0", "ez:line-clamp-2");
    expect(container.querySelector("strong")).toHaveClass("ez:text-right");
  });

  it("reserves two lines for the brand signature name", () => {
    const brand = brandPage();
    const { getByText } = render(<BrandLanding brand={{ ...brand, signature: [{ ...brand.signature[0], name: long }] }} />);
    expect(getByText(long)).toHaveClass("ez:name-2");
    expect(getByText(long)).not.toHaveClass("ez:block");
  });
});

describe("amounts in rows", () => {
  it("ends every order amount at the right", () => {
    const { container } = render(<OrderList orders={orders} />);
    const amounts = [...container.querySelectorAll('article s, article [data-slot="won"]')].map((el) => (el.tagName === "S" ? el : el.parentElement!));
    expect(amounts).toHaveLength(orders.length);
    for (const amount of amounts) expect(amount).toHaveClass("ez:text-right");
  });

  it("leads the deposit with the amount and keeps the account in one group", () => {
    const { container, getByText } = render(<DepositInfo deposit={{ bank_code: "004", bank_name: "국민은행", account_number: "123-456-789012", holder: "로마", amount: 58000, due_at: "2026-12-28T01:00:00Z" }} />);
    expect(container.querySelector("dt")).toHaveTextContent("입금 금액");
    expect(container.querySelector("dd")).toHaveTextContent("58,000원");
    expect(getByText("123-456-789012")).toHaveClass("ez:num");
    expect(getByText("123-456-789012").parentElement).toHaveTextContent("국민은행");
    expect(getByText("예금주 로마")).toBeInTheDocument();
  });
});

describe("empty lists", () => {
  it("centres the orders, addresses and reviews line", () => {
    const align = (node: React.ReactElement) => render(node).container.querySelector('[data-slot="empty-state"]')?.getAttribute("data-align");
    expect(align(<OrderList orders={[]} />)).toBe("center");
    expect(align(<AddressBook addresses={[]} removeAction={noop} />)).toBe("center");
    expect(render(<ReviewList items={[]} />).getByText("리뷰 없음")).toHaveClass("ez:text-center");
  });
});
