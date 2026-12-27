import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { bareBrand, brandHero, brandPage } from "../src/__stories__/fixtures/brand";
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
      expect.arrayContaining(["brand-hero", "brand-story", "brand-signature", "brand-scenes", "brand-visit", "brand-bar"]),
    );
    const signature = container.querySelector('[data-slot="brand-signature"]') as HTMLElement;
    expect(within(signature).getByRole("link", { name: /로마 라테/ })).toHaveAttribute("href", "/products/prd_1");
    expect(signature).toHaveTextContent("5,500원");
    const visit = container.querySelector('[data-slot="brand-visit"]') as HTMLElement;
    expect(visit).toHaveTextContent("서울 성동구 연무장길 12, 2층");
    expect(visit.querySelector('[data-slot="brand-open"]')).toHaveTextContent(BRAND_LABEL.open);
    expect(container.querySelector('[data-slot="brand-scenes"]')).toHaveAttribute("aria-label", BRAND_LABEL.scenes);
  });

  it("drops empty sections and keeps the store button", () => {
    const { container } = render(<BrandLanding brand={bareBrand} />);
    expect(slots(container).filter((s) => !["brand-hero", "brand-bar", "brand-shop", "brand-share"].includes(s))).toEqual([]);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("온기상점");
    expect(container.querySelector('[data-slot="brand-contacts"]')).toBeNull();
    expect(container.querySelector('[data-slot="brand-cover"]')).toBeNull();
    for (const link of screen.getAllByRole("link", { name: BRAND_LABEL.shop })) expect(link).toHaveAttribute("href", "/shop");
  });

  it("hides the hour dot when closed and follows shopHref", () => {
    const { container } = render(<BrandLanding brand={{ ...brand, visit: { ...brand.visit!, open_now: false } }} shopHref="/products" />);
    expect(container.querySelector('[data-slot="brand-open"]')).toBeNull();
    expect(screen.getAllByRole("link", { name: BRAND_LABEL.shop })[0]).toHaveAttribute("href", "/products");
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

describe("BrandHero", () => {
  it("draws the big card with the photo line, counter and tap targets", async () => {
    const { container } = render(<BrandLanding brand={{ ...brand, hero: brandHero() }} />);
    const hero = container.querySelector('[data-slot="brand-hero"]') as HTMLElement;
    expect(hero).toHaveAttribute("data-hero-tap", "background");
    expect(hero.style.background).toContain("linear-gradient");
    expect(hero).not.toHaveTextContent("01 / 03");
    expect(hero).toHaveTextContent("매일 새벽 4시 첫 굽기");
    expect(hero.querySelector('[data-hero-tap="line"]')).toHaveAttribute("data-index", "0");
    expect(hero.querySelectorAll('[data-hero-tap="photo"]').length).toBeGreaterThanOrEqual(3);
    expect(container.querySelector('[data-slot="brand-contacts"]')).not.toBeNull();
    await expectNoA11yViolations(document.body);
  });

  it("uses the side fade for one photo and the tagline when the line is empty", () => {
    const one = { ...brandHero(), photos: [{ asset_id: "ast_9", url: "https://picsum.photos/seed/one/800/1000" }], background: { kind: "solid" as const, color: "#1d120c" } };
    const { container } = render(<BrandLanding brand={{ ...brand, hero: one }} />);
    const hero = container.querySelector('[data-slot="brand-hero"]') as HTMLElement;
    expect(hero.style.background).toBe("rgb(29, 18, 12)");
    expect(hero).not.toHaveTextContent("01 /");
    expect(hero).toHaveTextContent("매일 아침 굽는 빵,");
  });

  it("keeps the old cover when the hero has no photos", () => {
    const { container } = render(<BrandLanding brand={{ ...brand, hero: { ...brandHero(), photos: [] } }} />);
    expect(container.querySelector('[data-slot="brand-cover"]')).not.toBeNull();
    expect(container.querySelector("[data-hero-tap]")).toBeNull();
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
          <SiteFooter storeName="로렘 입숨" business={null} hosting="몰닷" policies={[]} main="stay" skin={template.skin} sections={kinds} home={home} />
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
