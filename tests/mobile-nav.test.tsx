import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CatalogTabs, LoadMore, MoreLink, OptionPicker, resolveTemplate, SiteHeader, SortMenu } from "../src/index";

const DESIGNS = [
  ...["a", "b", "c", "d", "e", "f"].map((letter) => ["shop", letter] as const),
  ...["a", "b", "c", "d", "e"].map((letter) => ["class", letter] as const),
  ...["a", "b", "c", "d", "e"].map((letter) => ["stay", letter] as const),
  ...["a", "b", "c", "d", "e"].map((letter) => ["quote", letter] as const),
];

const SECTIONS: Record<string, string[]> = {
  shop: ["hero", "product_grid"],
  class: ["hero", "class_list", "class_schedule", "reviews", "location"],
  stay: ["hero", "room_list", "gallery", "house_rules", "location"],
  quote: ["hero", "case_grid", "package_cards", "process_steps", "reviews"],
};

describe("모바일 메뉴", () => {
  it("21개 디자인 머리 모두 1024px 아래에서 메뉴 줄을 둔다", () => {
    expect(DESIGNS).toHaveLength(21);
    for (const [main, letter] of DESIGNS) {
      const template = resolveTemplate(main, letter);
      const head = render(<SiteHeader name="로렘 입숨" main={main} variant={template.header} sections={SECTIONS[main]} categories={[{ id: "k1", name: "원데이" }]} phone="02-000-0000" />).container;
      const nav = head.querySelector('[data-slot="mobile-nav"]');
      expect(nav, `${main} ${letter}`).not.toBeNull();
      expect(nav!.className, `${main} ${letter}`).toContain("ez:lg:hidden");
      expect(nav!.querySelectorAll("a").length, `${main} ${letter}`).toBeGreaterThan(0);
      head.remove();
    }
  });

  it("기본 머리도 같은 메뉴 줄을 둔다", () => {
    const head = render(<SiteHeader name="로렘 입숨" categories={[{ id: "k1", name: "그릇" }]} />).container;
    const links = [...head.querySelectorAll('[data-slot="mobile-nav"] a')].map((a) => a.getAttribute("href"));
    expect(links).toEqual(["/products", "/products?category=k1"]);
  });
});

describe("목록 부품", () => {
  it("카테고리 탭은 고른 칸 하나에만 같은 표시", () => {
    const root = render(
      <CatalogTabs
        items={[
          { label: "전체", href: "/products", on: true },
          { label: "그릇", href: "/products?category=k1", count: 3 },
        ]}
      />,
    ).container;
    const on = root.querySelector('a[aria-current="page"]')!;
    expect(on).toHaveTextContent("전체");
    expect(on.className).toContain("ez:fx-tab");
    expect(root.querySelectorAll(".ez\\:fx-tab")).toHaveLength(1);
  });

  it("정렬은 고른 이름을 펼침 머리에 둔다", () => {
    const root = render(
      <SortMenu
        items={[
          { label: "신상품순", href: "/products" },
          { label: "인기순", href: "/products?sort=popular", on: true },
        ]}
      />,
    ).container;
    expect(root.querySelector('[data-slot="sort-menu"] summary')).toHaveTextContent("인기순");
    expect(root.querySelector('a[aria-current="true"]')).toHaveTextContent("인기순");
  });

  it("더 보기 · 전체 보기는 아이콘 없는 글자", () => {
    const root = render(
      <>
        <LoadMore href="/products?cursor=2" shown={8} total={20} />
        <MoreLink href="/products" />
      </>,
    ).container;
    expect(root.querySelector('[data-slot="load-more"] a')).toHaveTextContent("더 보기");
    expect(root.querySelector('[data-slot="load-more"]')).toHaveTextContent("8 / 20");
    expect(root.querySelector('[data-slot="more-link"]')).toHaveTextContent("전체 보기");
    expect(root.querySelector('[data-slot="more-link"] svg')).toBeNull();
  });

  it("옵션은 칩 하나 문법", () => {
    const root = render(
      <OptionPicker
        name="item"
        defaultValue="a"
        items={[
          { value: "a", label: "기본" },
          { value: "b", label: "큰 것", extra: "+3,000원", disabled: true },
        ]}
      />,
    ).container;
    const radios = root.querySelectorAll<HTMLInputElement>('input[type="radio"][name="item"]');
    expect(radios).toHaveLength(2);
    expect(radios[0].checked).toBe(true);
    expect(radios[1].disabled).toBe(true);
    expect(radios[0].closest("label")!.className).toContain("ez:has-checked:border-primary");
  });
});
