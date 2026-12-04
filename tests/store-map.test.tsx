import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { distanceText, NeighborCard, resolveTemplate, ReviewPhotos, SiteRenderer, StoreMap, storeMapHref } from "../src/index";

const context = { products: [], categories: [], faqs: [], shipping: null, storeName: "서교 베이커리", logo: "https://example.com/logo.png" };

function section(kind: string, data: Record<string, unknown>, main: "stay" | "class" | "shop" = "stay", variant = "a") {
  const { container } = render(<SiteRenderer page={{ sections: [{ kind, data }] }} context={context} template={resolveTemplate(main, variant)} />);
  return container.querySelector(`[data-section="${kind}"]`) as HTMLElement;
}

describe("store map", () => {
  it("links coordinates to the map pin and the address to a search", () => {
    expect(storeMapHref({ address: "서울 마포구 와우산로 21", lat: 37.55, lng: 126.92, name: "로마" })).toBe("https://map.kakao.com/link/map/%EB%A1%9C%EB%A7%88,37.55,126.92");
    expect(storeMapHref({ address: "서울 마포구 와우산로 21" })).toContain("map.naver.com/p/search/");
    expect(storeMapHref({})).toBeNull();
  });

  it("draws a neutral frame with the store logo pin, no map picture", () => {
    const { container } = render(<StoreMap address="서울 마포구 와우산로 21" lat={37.55} lng={126.92} logo="https://example.com/logo.png" />);
    const frame = container.querySelector('[data-slot="store-map"]') as HTMLElement;
    expect(frame.tagName).toBe("A");
    expect(frame.dataset.lat).toBe("37.55");
    expect(frame.querySelector('[data-el="pin"] img')).not.toBeNull();
    expect(frame.style.backgroundImage).toBe("");
    expect(frame).toHaveTextContent("지도 보기");
  });

  it.each(["a", "b", "c", "d", "e"])("stay %s location uses the store logo pin", (variant) => {
    const el = section("location", { address: "서울 마포구 와우산로 21", href: "https://map.kakao.com/link/search/x" }, "stay", variant);
    expect(el.querySelector('[data-slot="store-map"] [data-el="pin"]')).not.toBeNull();
    expect(el.querySelector('[data-slot="stay-map"]')).toBeNull();
  });

  it.each(["a", "b", "c", "d", "e"])("class %s location uses the store logo pin", (variant) => {
    const el = section("location", { address: "서울 마포구 와우산로 21" }, "class", variant);
    expect(el.querySelector('[data-slot="store-map"] [data-el="pin"]')).not.toBeNull();
  });
});

describe("neighbor card", () => {
  it("shows cover, logo tile, trade · dong · distance and who gets the perk", () => {
    const { container } = render(
      <NeighborCard store={{ name: "와우 커피", dong: "서교동", perk: "아메리카노 증정", url: "https://wawoo.example.com", trade: "카페", distance_m: 90, logo_url: "https://example.com/l.png", cover_url: "https://example.com/c.jpg" }} from="서교 베이커리" />,
    );
    const card = container.querySelector('[data-slot="neighbor-card"]') as HTMLElement;
    expect(card.getAttribute("href")).toBe("https://wawoo.example.com");
    expect(card).toHaveTextContent("카페 · 서교동 · 90m");
    expect(card).toHaveTextContent("서교 베이커리 손님");
    expect(card.querySelectorAll("img")).toHaveLength(2);
  });

  it("falls back from cover to logo to an empty frame without inventing text", () => {
    const logoOnly = render(<NeighborCard store={{ name: "A", dong: null, perk: "10% 할인", url: "https://a.example.com", logo_url: "https://example.com/l.png" }} />).container;
    expect(logoOnly.querySelectorAll("img")).toHaveLength(1);
    const bare = render(<NeighborCard store={{ name: "B", dong: null, perk: "10% 할인", url: "https://b.example.com" }} />).container;
    expect(bare.querySelector('[data-el="cover"][data-empty]')).not.toBeNull();
    expect(bare.querySelectorAll("img")).toHaveLength(0);
  });

  it("formats distance", () => {
    expect(distanceText(166)).toBe("166m");
    expect(distanceText(1380)).toBe("1.4km");
    expect(distanceText(null)).toBeNull();
  });
});

describe("review photos", () => {
  it("draws nothing without photos and caps the row", () => {
    expect(render(<ReviewPhotos photos={[]} />).container.innerHTML).toBe("");
    const row = render(<ReviewPhotos photos={["1", "2", "3", "4", "5"].map((n) => `https://example.com/${n}.jpg`)} />).container;
    expect(row.querySelectorAll("li")).toHaveLength(4);
  });

  it("puts the product photo on template review cards", () => {
    const products = [{ id: "p1", name: "버터 크루아상", cover_url: "https://example.com/p1.jpg", list_price: 4500, sale_price: 4500 }];
    const { container } = render(
      <SiteRenderer
        page={{ sections: [{ kind: "reviews", data: { items: [{ rating: 5, body: "좋아요", name: "김*진", product: "p1", photos: ["https://example.com/r.jpg"] }] } }] }}
        context={{ ...context, products } as never}
        template={resolveTemplate("shop", "b")}
      />,
    );
    const meta = container.querySelector('[data-slot="review-meta"]') as HTMLElement;
    expect(meta).toHaveTextContent("버터 크루아상");
    expect(container.querySelector('[data-slot="review-photos"]')).not.toBeNull();
  });
});
