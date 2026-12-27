import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { resolveTemplate, sectionFontHref, sectionStyleAttrs, SiteRenderer } from "../src/index";

const context = { products: [], categories: [], faqs: [], shipping: null };

describe("sectionStyleAttrs", () => {
  it("is empty without a style", () => {
    expect(sectionStyleAttrs(null)).toEqual({});
    expect(sectionStyleAttrs({})).toEqual({});
    expect(sectionStyleAttrs({ title: { size: 0 }, box: { padding: 0, shadow: 0 } })).toEqual({});
  });

  it("maps every part to vars and flags", () => {
    const attrs = sectionStyleAttrs({
      title: { font: "serif", color: "#AA3300", size: 2, align: "center" },
      body: { size: -1 },
      box: { bg: "none", border: "line", border_color: "#112233", radius: 12, padding: 2, shadow: 1 },
      photo: { ratio: "4:5", shape: "arch" },
    });
    expect(attrs["data-sec"]?.split(" ")).toEqual([
      "title-font",
      "title-color",
      "title-size",
      "title-align",
      "body-size",
      "box-bg",
      "box-border",
      "box-radius",
      "box-pad",
      "box-shadow",
      "photo-ratio",
      "photo-shape",
    ]);
    expect(attrs.style).toMatchObject({
      "--sec-title-font": '"Noto Serif KR", serif',
      "--sec-title-color": "#AA3300",
      "--sec-title-scale": "1.2656",
      "--sec-title-align": "center",
      "--sec-body-scale": "0.8889",
      "--sec-box-bg": "transparent",
      "--sec-box-border": "1px solid #112233",
      "--sec-box-radius": "12px",
      "--sec-box-pad": "24px",
      "--sec-photo-ratio": "4 / 5",
      "--sec-photo-radius": "9999px 9999px 0px 0px",
    });
  });

  it("treats original ratio and circle shape", () => {
    expect(sectionStyleAttrs({ photo: { ratio: "original" } })["data-sec"]).toBe("photo-original");
    expect(sectionStyleAttrs({ photo: { shape: "circle" } }).style).toEqual({ "--sec-photo-ratio": "1 / 1", "--sec-photo-radius": "50%" });
  });

  it("tints the box colour, sets photo brightness and hides parts", () => {
    const attrs = sectionStyleAttrs({ box: { bg: "#112233", bg_alpha: 40 }, photo: { brightness: -1 }, hide: ["photo", "title"] });
    expect(attrs.style).toEqual({ "--sec-box-bg": "rgba(17, 34, 51, 0.4)", "--sec-photo-bright": "0.85" });
    expect(attrs["data-sec"]?.split(" ")).toEqual(["box-bg", "photo-bright", "hide-title", "hide-photo"]);
    expect(sectionStyleAttrs({ box: { bg: "#112233", bg_alpha: 100 } }).style).toEqual({ "--sec-box-bg": "#112233" });
    expect(sectionStyleAttrs({ box: { bg: "none", bg_alpha: 10 } }).style).toEqual({ "--sec-box-bg": "transparent" });
    expect(sectionStyleAttrs({ photo: { brightness: 0 }, hide: [] })).toEqual({});
  });

  it("loads only the fonts in use", () => {
    expect(sectionFontHref([null, { title: { font: "gothic" } }])).toBeNull();
    const href = sectionFontHref([{ title: { font: "hand" } }, { body: { font: "serif" } }]);
    expect(href).toContain("family=Gaegu");
    expect(href).toContain("family=Noto%20Serif%20KR");
  });
});

describe("SiteRenderer section marks", () => {
  const template = resolveTemplate("shop", "a");

  it("wraps each section with its kind and index and no style when unset", () => {
    const sections = template.home.map((slot) => ({ kind: slot.kind, data: {} }));
    const { container } = render(<SiteRenderer page={{ sections, arranged: true }} context={context} template={template} />);
    const marks = [...container.querySelectorAll<HTMLElement>('[data-slot="site-renderer"] > [data-section]')];
    expect(marks.length).toBeGreaterThan(0);
    marks.forEach((el, i) => {
      expect(el.dataset.index).toBe(String(i));
      expect(el.className).toBe("ez:contents");
      expect(el.hasAttribute("data-sec")).toBe(false);
      expect(el.getAttribute("style")).toBeNull();
    });
    expect(container.querySelector("link")).toBeNull();
  });

  it("puts vars on the styled section", () => {
    const sections = template.home.map((slot, i) => ({ kind: slot.kind, data: {}, style: i === 1 ? { title: { color: "#112233", font: "round" as const } } : null }));
    const { container } = render(<SiteRenderer page={{ sections, arranged: true }} context={context} template={template} />);
    const styled = container.querySelector<HTMLElement>('[data-index="1"]');
    expect(styled?.dataset.sec).toBe("title-font title-color");
    expect(styled?.style.getPropertyValue("--sec-title-color")).toBe("#112233");
    expect(document.querySelector('link[rel="stylesheet"]')?.getAttribute("href")).toContain("Sunflower");
  });

  it("styles the hero like any section", () => {
    const sections = template.home.map((slot) => ({ kind: slot.kind, data: {}, style: slot.kind === "hero" ? { title: { color: "#112233" }, hide: ["body" as const] } : null }));
    const { container } = render(<SiteRenderer page={{ sections, arranged: true }} context={context} template={template} />);
    const hero = container.querySelector<HTMLElement>('[data-section="hero"]');
    expect(hero?.dataset.index).toBe("0");
    expect(hero?.dataset.sec).toBe("title-color hide-body");
  });

  it("marks one card box in the showroom sections that have one", () => {
    for (const main of ["class", "shop", "stay"]) {
      const showroom = resolveTemplate(main, "c");
      const sections = showroom.home.map((slot) => ({ kind: slot.kind, data: {} }));
      const { container, unmount } = render(<SiteRenderer page={{ sections, arranged: true }} context={context} template={showroom} />);
      const hero = container.querySelector<HTMLElement>('[data-section="hero"]');
      expect(hero?.querySelectorAll('[data-el="box"]').length).toBe(main === "class" ? 0 : 1);
      for (const section of container.querySelectorAll<HTMLElement>("[data-section]")) {
        expect(section.querySelectorAll('[data-el="box"]').length).toBeLessThanOrEqual(1);
      }
      unmount();
    }
  });
});
