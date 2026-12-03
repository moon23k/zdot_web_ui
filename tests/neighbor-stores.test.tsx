import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { resolveTemplate, SiteRenderer } from "../src/index";

const context = { products: [], categories: [], faqs: [], shipping: null };
const items = [{ name: "온기베이커리", dong: "망원동", perk: "1,000원 할인", url: "https://ongi.example.com" }];

function drawn(data: Record<string, unknown>, arranged = false) {
  const sections = [{ kind: "neighbor_stores", data }];
  const { container } = render(<SiteRenderer page={{ sections, arranged }} context={context} template={resolveTemplate("shop", "c")} />);
  return container.querySelector('[data-section="neighbor_stores"]') as HTMLElement;
}

describe("neighbor stores", () => {
  it("lists linked stores with perk and link", () => {
    const el = drawn({ items });
    expect(el.querySelector('a[href="https://ongi.example.com"]')).toHaveTextContent("온기베이커리");
    expect(el).toHaveTextContent("1,000원 할인");
  });

  it("keeps the blank frame for a joined store without links", () => {
    expect(drawn({ items: [] }).querySelector('[data-blank][data-slot="neighbor-stores"]')).not.toBeNull();
  });

  it("draws nothing for a store outside the program", () => {
    expect(drawn({ items: null }).childElementCount).toBe(0);
    expect(drawn({ items: null }, true).childElementCount).toBe(0);
  });
});
