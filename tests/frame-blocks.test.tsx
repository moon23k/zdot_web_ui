import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FooterFrame, HeaderFrame, MenuLinks, PhotoCard, PhotoCardBlank } from "../src/index";
import { Footer as ClassFooter } from "../src/sections/class/b";
import { Header as ClassHeader } from "../src/sections/class/c";
import { Pic } from "../src/sections/kit";
import { List as QuoteList } from "../src/sections/quote/c";
import { Header as ShopHeader } from "../src/sections/shop/c";
import { Footer as StayFooter } from "../src/sections/stay/b";
import { Header as StayHeader } from "../src/sections/stay/c";

const at = vi.hoisted(() => ({ path: "/", query: "" }));

vi.mock("next/navigation", async (load) => ({
  ...(await load<typeof import("next/navigation")>()),
  usePathname: () => at.path,
  useSearchParams: () => new URLSearchParams(at.query),
}));

afterEach(() => {
  at.path = "/";
  at.query = "";
});

const link = (label: string, href: string) => ({ label, href });

function first(node: ReactNode): HTMLElement {
  return render(node).container.firstElementChild as HTMLElement;
}

function shell(root: HTMLElement, holes: string[]): string {
  for (const hole of holes) root.querySelector(hole)!.innerHTML = "";
  return root.outerHTML;
}

describe("MenuLinks", () => {
  const items = [link("전체", "/products"), link("인기", "/products?sort=popular"), link("소개", "/#about")];
  const current = (root: HTMLElement) => [...root.querySelectorAll('[aria-current="page"]')].map((a) => a.textContent);

  it("주소가 같은 항목만 현재 표시", () => {
    at.path = "/products";
    expect(current(render(<MenuLinks items={items} />).container)).toEqual(["전체"]);
  });

  it("queryKeys 를 주면 조건까지 비교", () => {
    at.path = "/products";
    at.query = "sort=popular";
    expect(current(render(<MenuLinks items={items} queryKeys={["sort"]} />).container)).toEqual(["인기"]);
  });

  it("화면 안 위치 링크는 현재 표시 없음", () => {
    expect(current(render(<MenuLinks items={items} queryKeys={["sort"]} />).container)).toEqual([]);
  });
});

describe("HeaderFrame", () => {
  const holes = ["nav", "nav + div"];
  const mine = (name: string) => shell(first(<HeaderFrame name={name} variant="showroom" nav={null} navClassName="ez:gap-x-6.5" />), holes);

  it("shop · stay · class c 머리 틀과 같은 마크업", () => {
    const account = link("로그인", "/login");
    const shop = first(<ShopHeader name="로마" categories={[]} nav={{ all: link("전체", "/products"), fresh: link("신상품", "/products?sort=recent"), best: link("베스트", "/products?sort=popular"), categories: [] }} links={{ search: "/search", account, likes: "/likes", cart: "/cart" }} />);
    const stay = first(<StayHeader name="로마" nav={[link("객실", "/rooms")]} links={{ account, book: link("예약", "/rooms") }} />);
    const lesson = first(<ClassHeader name="로마" nav={{ classes: link("클래스", "/classes"), kinds: [], anchors: [] }} links={{ search: "/search", orders: link("예약", "/orders"), account }} />);
    for (const root of [shop, stay, lesson]) expect(shell(root, holes)).toBe(mine("로마"));
  });

  it("shop · stay c 머리 아이콘 누르는 영역 44px", () => {
    const account = link("로그인", "/login");
    const shop = first(<ShopHeader name="로마" cartCount={2} categories={[]} nav={{ all: link("전체", "/products"), fresh: link("신상품", "/products?sort=recent"), best: link("베스트", "/products?sort=popular"), categories: [] }} links={{ search: "/search", account, likes: "/likes", cart: "/cart" }} />);
    const stay = first(<StayHeader name="로마" nav={[]} links={{ account, book: link("예약", "/rooms") }} />);
    const icons = [shop, stay].map((root) => [...root.querySelectorAll('[data-slot="icon-button"]')]);
    expect(icons.map((list) => list.length)).toEqual([4, 1]);
    for (const icon of icons.flat()) expect(icon).toHaveClass("ez:size-11");
    expect(shop.querySelector('a[aria-label="장바구니 2"]')).toHaveClass("ez:w-auto", "ez:min-w-11");
  });

  it("바탕 · 선 · 높이 선택", () => {
    const root = first(<HeaderFrame name="로마" nav={null} ground="surface" line height="lg" />);
    expect(root).toHaveClass("ez:bg-surface", "ez:border-b", "ez:border-site-line");
    expect(root.firstElementChild).toHaveClass("ez:lg:min-h-24");
    expect(root.firstElementChild).not.toHaveClass("ez:lg:min-h-19");
  });
});

describe("FooterFrame", () => {
  const strip = (root: HTMLElement) => {
    const grid = root.firstElementChild!;
    grid.firstElementChild!.innerHTML = "";
    while (grid.children.length > 1) grid.lastElementChild!.remove();
    return root.outerHTML;
  };

  it("stay · class b 바닥 틀과 같은 마크업", () => {
    const common = { storeName: "로마", phone: "02-123-4567", hours: "10:00 - 18:00", legal: "주식회사 로마", guide: [link("안내", "/guide")], account: [link("내역", "/orders")], terms: [link("약관", "/terms")] };
    const mine = strip(first(<FooterFrame name="로마" legal="주식회사 로마" variant="catalog" />));
    expect(strip(first(<StayFooter {...common} stay={[link("객실", "/rooms")]} />))).toBe(mine);
    expect(strip(first(<ClassFooter {...common} classes={[link("클래스", "/classes")]} />))).toBe(mine);
  });

  it("법정 고지가 없으면 줄 생략", () => {
    expect(first(<FooterFrame name="로마" />).querySelectorAll("p")).toHaveLength(2);
  });
});

describe("PhotoCard", () => {
  const cases = [
    { id: "a", title: "연남동 주택", meta: "서울 마포구", scope: "설계 · 시공" },
    { id: "b", title: "Loft", meta: null, scope: null },
  ];

  it("quote c 목록 카드와 같은 마크업", () => {
    const { container } = render(<QuoteList title="포트폴리오" count={2} crumbs={[]} tabs={[]} cases={cases as never} rating={null} request={{} as never} />);
    const tiles = [...container.querySelectorAll('a[data-slot="case-item"]')];
    expect(tiles).toHaveLength(2);
    tiles.forEach((tile, i) => {
      const line = tile.querySelectorAll(":scope > span")[1]?.textContent;
      const c = cases[i];
      const mine = first(<PhotoCard slot="case-item" title={c.title} href={tile.getAttribute("href")!} photo={<Pic src={null} alt="" ratio={4 / 3} />} meta={c.meta && line} metaLines={2} row={c.scope ? { label: "범위", value: c.scope } : null} />);
      const label = mine.querySelector(":scope > span:last-child > span");
      if (c.scope && label) label.textContent = tile.querySelector(":scope > span:last-child > span")!.textContent;
      expect(mine.outerHTML).toBe(tile.outerHTML);
    });
  });

  it("주소가 없으면 링크 없이 그림", () => {
    const root = first(<PhotoCard title="연남동 주택" photo={null} hover="underline" />);
    expect(root.tagName).toBe("DIV");
    expect(root.innerHTML).not.toContain("group-hover");
  });

  it("안쪽 여백 · 가리킴 선택", () => {
    const root = first(<PhotoCard title="연남동 주택" href="/cases/a" photo={null} hover="muted" inset />);
    expect(root).toHaveClass("ez:group");
    expect(root.querySelector("span")).toHaveClass("ez:px-1.5", "ez:group-hover:text-muted");
  });

  it("빈 상태는 읽지 않는 막대만", () => {
    const root = first(<PhotoCardBlank photo={null} />);
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root.querySelectorAll('[data-slot="blank-bar"]')).toHaveLength(2);
  });
});
