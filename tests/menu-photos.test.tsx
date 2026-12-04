import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { resolveTemplate, sections as registry, SiteRenderer } from "../src/index";

const context = { products: [], categories: [], faqs: [], shipping: null };

const pictured = [
  { id: "m1", name: "아메리카노", price: "4,500원", image: "https://example.com/m1.jpg" },
  { id: "m2", name: "라테", price: "5,000원", image: "https://example.com/m2.jpg" },
];

const plain = [
  { id: "m3", name: "레몬에이드", price: "5,500원", image: null },
  { id: "m4", name: "스콘", price: "3,500원" },
];

const cases = [
  ["place", "a"],
  ["place", "c"],
  ["care", "a"],
  ["care", "c"],
  ["care", "d"],
  ["care", "e"],
  ["office", "d"],
  ["office", "e"],
] as const;

function menu(main: string, letter: string, items: Record<string, unknown>[]) {
  const sections = [{ kind: "menu", data: { groups: [{ id: "g1", name: "음료", items }] } }];
  const { container } = render(<SiteRenderer page={{ sections }} context={context} template={resolveTemplate(main, letter)} />);
  return container.querySelector('[data-section="menu"]') as HTMLElement;
}

describe.each(cases)("%s %s menu", (main, letter) => {
  it("shows pictured items as photo cards and keeps the rest in the list", () => {
    const el = menu(main, letter, [...pictured, ...plain]);
    const cards = el.querySelector('[data-slot="menu-photos"]') as HTMLElement;
    expect(cards.querySelectorAll("li")).toHaveLength(2);
    expect(cards.querySelector('[data-empty]')).toBeNull();
    expect(cards).toHaveTextContent("아메리카노");
    expect(cards).not.toHaveTextContent("레몬에이드");
    expect(el).toHaveTextContent("레몬에이드");
    expect(el).toHaveTextContent("스콘");
    expect(el.textContent?.match(/아메리카노/g)).toHaveLength(1);
  });

  it("keeps the list alone when no item has a photo", () => {
    const el = menu(main, letter, plain);
    expect(el.querySelector('[data-slot="menu-photos"]')).toBeNull();
    expect(el).toHaveTextContent("레몬에이드");
  });
});

describe("stay add-ons", () => {
  const items = [
    { name: "바비큐", price: 30000, unit: "stay", pay_at: "onsite", image: "https://example.com/bbq.jpg" },
    { name: "조식", price: 15000, unit: "night", pay_at: "online" },
  ];

  function rendered(letter: string): HTMLElement {
    if (letter === "default") {
      const AddOns = registry.add_ons;
      return render(<AddOns data={{ items: items as never }} context={context} />).container;
    }
    const sections = [{ kind: "add_ons", data: { items } }];
    const { container } = render(<SiteRenderer page={{ sections }} context={context} template={resolveTemplate("stay", letter)} />);
    return container.querySelector('[data-section="add_ons"]') as HTMLElement;
  }

  it.each(["default", "b", "c"])("stay %s draws a thumbnail only for add-ons with a photo", (letter) => {
    const el = rendered(letter);
    const rows = [...el.querySelectorAll("li")];
    const bbq = rows.find((r) => r.textContent?.includes("바비큐")) as HTMLElement;
    const breakfast = rows.find((r) => r.textContent?.includes("조식")) as HTMLElement;
    expect(bbq.querySelector('[data-slot="photo"]')).not.toBeNull();
    expect(breakfast.querySelector('[data-slot="photo"]')).toBeNull();
  });
});
