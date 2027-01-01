import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { addresses, cartLines } from "../src/__stories__/fixtures/commerce";
import { AddressBook, AddressForm, CartLine, CartView, OrderNumber } from "../src";
import "./a11y";

const noop = async () => {};

describe("AddressForm contact", () => {
  it("draws the recipient and phone fields by default", () => {
    const { container } = render(<AddressForm mock />);
    expect(container.querySelector('input[name="recipient"]')).not.toBeNull();
    expect(container.querySelector('input[name="phone"]')).not.toBeNull();
  });

  it("leaves the recipient and phone fields out when contact is off", () => {
    const { container } = render(<AddressForm mock contact={false} />);
    expect(container.querySelector('input[name="recipient"]')).toBeNull();
    expect(container.querySelector('input[name="phone"]')).toBeNull();
    expect(container.querySelector('input[name="postal_code"]')).not.toBeNull();
    expect(container.querySelector('input[name="address_detail"]')).not.toBeNull();
  });
});

describe("CartLine", () => {
  it("stacks name, option, amount, then quantity inside the photo column", () => {
    const { container } = render(
      <ul>
        <CartLine line={cartLines[0]} onQuantity={() => {}} onRemove={() => {}} />
      </ul>,
    );
    const info = container.querySelector('[data-slot="cart-line"] > div')!;
    const text = info.textContent ?? "";
    const at = (s: string) => text.indexOf(s);
    expect(at("린넨 셔츠")).toBeLessThan(at("M"));
    expect(at("M")).toBeLessThan(at("52,000원"));
    const amount = screen.getByText((_, el) => el?.tagName === "STRONG" && el.textContent?.endsWith("52,000원") === true);
    expect(amount).toHaveClass("ez:text-site-body", "ez:font-medium");
    expect(amount.nextElementSibling?.querySelector('[data-slot="quantity"]')).not.toBeNull();
    const stepper = screen.getByRole("button", { name: "린넨 셔츠 수량 늘리기" }).closest('[data-slot="quantity"]')!;
    expect(stepper).toHaveClass("ez:rounded-button");
    expect(stepper.className).not.toContain("rounded-full");
  });
});

describe("CartView", () => {
  it("keeps the order button on the primary look and squares the boxes with the button radius", () => {
    render(<CartView lines={cartLines} updateAction={noop} removeAction={noop} />);
    expect(screen.getByRole("link", { name: "주문하기" }).className).not.toContain("bg-surface");
    for (const box of screen.getAllByRole("checkbox")) {
      expect(box.className).toContain("ez:rounded-[min(var(--ezd-button-radius),6px)]");
      expect(box.className).not.toContain("rounded-[6px]");
    }
  });

  it("draws the disabled order button without a surface fill", async () => {
    render(<CartView lines={cartLines} updateAction={noop} removeAction={noop} />);
    await userEvent.click(screen.getByRole("checkbox", { name: "전체 선택" }));
    const off = screen.getByRole("button", { name: "주문하기" });
    expect(off).toBeDisabled();
    expect(off.className).not.toContain("ez:bg-surface");
  });
});

describe("CartView changes", () => {
  const amountOf = (name: string) => screen.getByRole("textbox", { name: `${name} 수량` });
  const gate = () => {
    let open: (value: { error?: string }) => void = () => {};
    const wait = new Promise<{ error?: string }>((done) => (open = done));
    return { wait, open: (value: { error?: string }) => open(value) };
  };

  it("adds up quick taps at once and saves only the last quantity", async () => {
    const { wait, open } = gate();
    const update = vi.fn<(data: FormData) => Promise<{ error?: string }>>(() => wait);
    render(<CartView lines={[{ ...cartLines[0], quantity: 1 }]} updateAction={update} removeAction={noop} />);
    const plus = screen.getByRole("button", { name: "린넨 셔츠 수량 늘리기" });
    await userEvent.click(plus);
    await userEvent.click(plus);
    await userEvent.click(plus);
    expect(amountOf("린넨 셔츠")).toHaveValue("4");
    expect(screen.getByRole("button", { name: /주문하기/ })).toBeDisabled();
    await waitFor(() => expect(update).toHaveBeenCalledTimes(1));
    expect(update.mock.calls[0][0].get("quantity")).toBe("4");
    open({ error: "재고가 부족해요" });
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("재고가 부족해요"));
    expect(amountOf("린넨 셔츠")).toHaveValue("1");
    expect(screen.getByRole("link", { name: "주문하기" })).toBeInTheDocument();
  });

  it("stops at the stock and lets an over-stock line come back down", async () => {
    const update = vi.fn<(data: FormData) => Promise<void>>(async () => {});
    const line = { ...cartLines[0], quantity: 5, stock_left: 5 };
    const { rerender } = render(<CartView lines={[line]} updateAction={update} removeAction={noop} />);
    expect(screen.getByRole("button", { name: "린넨 셔츠 수량 늘리기" })).toBeDisabled();
    expect(screen.getByText("재고 5개")).toBeInTheDocument();
    rerender(<CartView lines={[{ ...line, stock_left: 2, enough_stock: false }]} updateAction={update} removeAction={noop} />);
    await userEvent.click(screen.getByRole("button", { name: "린넨 셔츠 수량 줄이기" }));
    await waitFor(() => expect(update).toHaveBeenCalledTimes(1));
    expect(update.mock.calls[0][0].get("quantity")).toBe("2");
  });

  it("takes a removed line out at once and puts it back when the save fails", async () => {
    const { wait, open } = gate();
    render(<CartView lines={cartLines} updateAction={noop} removeAction={() => wait} />);
    await userEvent.click(screen.getByRole("button", { name: "린넨 셔츠 삭제" }));
    expect(screen.queryByText("린넨 셔츠")).toBeNull();
    open({ error: "삭제하지 못했어요" });
    await waitFor(() => expect(screen.getByText("린넨 셔츠")).toBeInTheDocument());
    expect(screen.getByRole("alert")).toHaveTextContent("삭제하지 못했어요");
  });
});

describe("AddressBook", () => {
  it("moves the default mark at once and puts it back when the save fails", async () => {
    let open = () => {};
    const wait = new Promise<void>((_, fail) => (open = () => fail(new Error("offline"))));
    render(<AddressBook addresses={addresses} removeAction={noop} defaultAction={() => wait} />);
    const before = screen.getAllByRole("button", { name: "기본으로 설정" }).length;
    const row = screen.getAllByRole("button", { name: "기본으로 설정" })[0].closest("li")!;
    await userEvent.click(within(row).getByRole("button", { name: "기본으로 설정" }));
    expect(within(row).queryByRole("button", { name: "기본으로 설정" })).toBeNull();
    open();
    await waitFor(() => expect(within(row).getByRole("alert")).toHaveTextContent("저장하지 못했어요"));
    expect(screen.getAllByRole("button", { name: "기본으로 설정" })).toHaveLength(before);
  });
});

describe("AddressBook add", () => {
  it("opens the form in a sheet and closes it after a save", async () => {
    const add = vi.fn(async () => ({ ok: true }));
    render(<AddressBook addresses={addresses} removeAction={noop} addAction={add} mock />);
    expect(screen.queryByRole("textbox", { name: "받는 분" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "새 배송지" }));
    const sheet = within(screen.getByRole("dialog", { name: "새 배송지" }));
    await userEvent.type(sheet.getByRole("textbox", { name: "받는 분" }), "김온기");
    await userEvent.type(sheet.getByRole("textbox", { name: "휴대폰 번호" }), "010-1234-5678");
    await userEvent.click(sheet.getByRole("button", { name: "주소 검색" }));
    await userEvent.click(sheet.getByRole("button", { name: "배송지 저장" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(add).toHaveBeenCalledOnce();
  });
});

describe("OrderNumber", () => {
  const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");
  afterEach(() => {
    if (original) Object.defineProperty(navigator, "clipboard", original);
    else Reflect.deleteProperty(navigator, "clipboard");
  });
  const clipboard = (writeText: (text: string) => Promise<void>) =>
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });

  it("shows the label and number and copies the number", async () => {
    const writeText = vi.fn(async () => {});
    clipboard(writeText);
    const { container } = render(<OrderNumber number="20261125-00015" />);
    expect(screen.getByText("주문번호")).toHaveClass("ez:text-site-small", "ez:text-muted");
    expect(container.querySelector("dd")).toHaveClass("ez:text-site-heading");
    expect(container.querySelector("dd")).not.toHaveClass("ez:tabular-nums");
    expect(screen.getByRole("status")).toHaveTextContent("");
    screen.getByRole("button", { name: "주문번호 복사" }).click();
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("복사됨"));
    expect(writeText).toHaveBeenCalledWith("20261125-00015");
  });

  it("does not claim a copy when the clipboard refuses", async () => {
    const writeText = vi.fn(async () => {
      throw new Error("denied");
    });
    clipboard(writeText);
    render(<OrderNumber number="20261125-00015" />);
    screen.getByRole("button", { name: "주문번호 복사" }).click();
    await waitFor(() => expect(writeText).toHaveBeenCalled());
    expect(screen.getByRole("status")).toHaveTextContent("");
  });
});
