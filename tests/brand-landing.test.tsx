import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { bareBrand, brandPage } from "../src/__stories__/fixtures/brand";
import { BRAND_LABEL, BrandLanding, homeAnchors, homeHref, resolveTemplate, SHARE_LABEL, SiteFooter, SiteHeader, SiteRenderer } from "../src/index";
import { expectNoA11yViolations } from "./a11y";

const brand = brandPage();

function root(container: HTMLElement): HTMLElement {
  return container.querySelector('[data-slot="brand-landing"]') as HTMLElement;
}

function slots(container: HTMLElement): string[] {
  return [...root(container).querySelectorAll("[data-slot^='brand-']")].map((el) => el.getAttribute("data-slot") ?? "");
}

afterEach(() => {
  vi.restoreAllMocks();
  Reflect.deleteProperty(navigator, "share");
  Reflect.deleteProperty(navigator, "clipboard");
});

describe("BrandLanding", () => {
  it("draws the cover with logo, meta, tagline and contact circles", async () => {
    const { container } = render(<BrandLanding brand={brand} />);
    expect(screen.getByRole("heading", { level: 1 })).toContainElement(screen.getAllByRole("img", { name: "Loma" })[0]);
    expect(root(container)).toHaveTextContent("CAFE · BAKERY · 성수동");
    expect(root(container)).toHaveTextContent("매일 아침 굽는 빵,");
    const contacts = within(container.querySelector('[data-slot="brand-contacts"]') as HTMLElement);
    expect(contacts.getByRole("link", { name: "전화" })).toHaveAttribute("href", "tel:021234567");
    expect(contacts.getByRole("link", { name: "지도" }).getAttribute("href")).toContain("map.naver.com");
    expect(contacts.getByRole("link", { name: "인스타그램" })).toHaveAttribute("href", "https://www.instagram.com/loma.cafe");
    expect(contacts.queryByRole("link", { name: "카카오톡 채널" })).toBeNull();
    await expectNoA11yViolations(document.body);
  });

  it("keeps the brand fonts and colours scoped to the page", () => {
    const { container } = render(<BrandLanding brand={brand} />);
    const style = root(container).style;
    expect(style.getPropertyValue("--ezd-font-display")).toContain("Nanum Myeongjo");
    expect(style.getPropertyValue("--ezd-surface")).toBe("#eed6be");
    expect(style.getPropertyValue("--ezd-primary")).toBe("#3a1d10");
    expect(root(container).classList.contains("ez-root")).toBe(true);
    expect(document.querySelector('link[rel="preconnect"]')).not.toBeNull();
  });

  it("renders every section that has data, in order", () => {
    const { container } = render(<BrandLanding brand={brand} />);
    expect(slots(container)).toEqual(
      expect.arrayContaining(["brand-hero", "brand-story", "brand-signature", "brand-scenes", "brand-visit", "brand-courses", "brand-bar"]),
    );
    expect(slots(container)).not.toContain("brand-neighbors");
    const signature = container.querySelector('[data-slot="brand-signature"]') as HTMLElement;
    expect(within(signature).getByRole("link", { name: /로마 라테/ })).toHaveAttribute("href", "/products/prd_1");
    expect(signature).toHaveTextContent("5,500원");
    const visit = container.querySelector('[data-slot="brand-visit"]') as HTMLElement;
    expect(visit).toHaveTextContent("서울 성동구 연무장길 12, 2층");
    expect(visit.querySelector('[data-slot="brand-open"]')).toHaveTextContent(BRAND_LABEL.open);
    expect(container.querySelector('[data-slot="brand-courses"]')?.querySelectorAll("li")).toHaveLength(4);
    expect(container.querySelector('[data-slot="brand-scenes"]')).toHaveTextContent("LOMA IN EVERYDAY");
  });

  it("drops empty sections and keeps the store button", () => {
    const { container } = render(<BrandLanding brand={bareBrand} />);
    expect(slots(container).filter((s) => !["brand-hero", "brand-bar", "brand-shop", "brand-share"].includes(s))).toEqual([]);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("온기상점");
    expect(container.querySelector('[data-slot="brand-contacts"]')).toBeNull();
    expect(container.querySelector('[data-slot="brand-cover"]')).toBeNull();
    for (const link of screen.getAllByRole("link", { name: BRAND_LABEL.shop })) expect(link).toHaveAttribute("href", "/shop");
  });

  it("lists linked neighbour stores and hides the hour dot when closed", () => {
    const neighbors = { items: [{ name: "온기베이커리", dong: "성수동", perk: "1,000원 할인", url: "https://ongi.example.com" }] };
    const { container } = render(<BrandLanding brand={{ ...brand, neighbors, visit: { ...brand.visit!, open_now: false } }} shopHref="/products" />);
    const section = container.querySelector('[data-slot="brand-neighbors"]') as HTMLElement;
    expect(within(section).getByRole("link", { name: /온기베이커리/ })).toHaveAttribute("href", "https://ongi.example.com");
    expect(section).toHaveTextContent("1,000원 할인");
    expect(container.querySelector('[data-slot="brand-open"]')).toBeNull();
    expect(screen.getAllByRole("link", { name: BRAND_LABEL.shop })[0]).toHaveAttribute("href", "/products");
  });

  it("hides neighbours that have no linked stores", () => {
    const { container } = render(<BrandLanding brand={{ ...brand, neighbors: { items: [] } }} />);
    expect(container.querySelector('[data-slot="brand-neighbors"]')).toBeNull();
  });

  it("shares with the Web Share API", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { value: share, configurable: true });
    render(<BrandLanding brand={brand} />);
    await userEvent.click(screen.getAllByRole("button", { name: SHARE_LABEL.share })[0]);
    expect(share).toHaveBeenCalledWith({ title: "Loma", text: brand.tagline, url: brand.share.url });
  });

  it("copies the link when the Web Share API is missing", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    render(<BrandLanding brand={brand} />);
    await userEvent.click(screen.getAllByRole("button", { name: SHARE_LABEL.share })[1]);
    expect(writeText).toHaveBeenCalledWith(brand.share.url);
    expect((await screen.findAllByRole("status")).some((s) => s.textContent === SHARE_LABEL.copied)).toBe(true);
  });
});

describe("shop home anchors", () => {
  it("moves home anchors under the shop path only when asked", () => {
    expect(homeHref("/#rooms", "/shop")).toBe("/shop#rooms");
    expect(homeHref("/#rooms")).toBe("/#rooms");
    expect(homeHref("/products", "/shop")).toBe("/products");
    expect(homeHref("/", "/shop")).toBe("/");
    expect(homeAnchors({ nav: [{ label: "객실", href: "/#rooms" }], book: { href: "/#rooms" } }, "/shop")).toEqual({ nav: [{ label: "객실", href: "/shop#rooms" }], book: { href: "/shop#rooms" } });
  });

  it("keeps header and footer links unchanged without a shop path", () => {
    const template = resolveTemplate("stay", "a");
    const kinds = template.home.map((slot) => slot.kind);
    const draw = (home?: string) =>
      render(
        <>
          <SiteHeader name="로렘 입숨" variant={template.header} main="stay" sections={kinds} home={home} />
          <SiteFooter storeName="로렘 입숨" business={null} hosting="자사닷" policies={[]} main="stay" skin={template.skin} sections={kinds} home={home} />
        </>,
      ).container;
    const before = [...draw().querySelectorAll("a")].map((a) => a.getAttribute("href"));
    const after = [...draw("/shop").querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(before.some((h) => h?.startsWith("/#"))).toBe(true);
    expect(after.some((h) => h?.startsWith("/#"))).toBe(false);
    expect(after).toEqual(before.map((h) => (h?.startsWith("/#") ? `/shop${h.slice(1)}` : h)));
  });

  it("points hero jump links at the shop path", () => {
    const template = resolveTemplate("place", "d");
    const context = { products: [], categories: [], faqs: [], shipping: null };
    const sections = [{ kind: "hero", data: { title: "로렘" } }];
    const plain = render(<SiteRenderer page={{ sections }} context={context} template={template} />).container;
    const moved = render(<SiteRenderer page={{ sections }} context={{ ...context, home: "/shop" }} template={template} />).container;
    expect(plain.querySelector('a[href="/#menu"]')).not.toBeNull();
    expect(moved.querySelector('a[href="/shop#menu"]')).not.toBeNull();
  });
});
