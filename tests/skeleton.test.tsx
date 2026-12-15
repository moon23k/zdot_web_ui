import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Skeleton, SkeletonDetail, SkeletonList } from "../src";

describe("Skeleton", () => {
  it("draws text lines with a shorter last line and no words", () => {
    const { container } = render(<Skeleton shape="text" lines={3} />);
    const root = container.querySelector('[data-slot="skeleton"]') as HTMLElement;
    expect(root.getAttribute("aria-hidden")).toBe("true");
    const bars = root.querySelectorAll(":scope > span > span");
    expect(bars).toHaveLength(3);
    expect(bars[2].className).toContain("ez:w-[61%]");
    expect(bars[0].className).toContain("ez:w-full");
    expect(container.textContent).toBe("");
  });

  it("sizes media to the photo ratio and stops the pulse for reduced motion", () => {
    const { container } = render(<Skeleton shape="media" />);
    const cls = container.querySelector('[data-shape="media"]')!.className;
    expect(cls).toContain("ez:aspect-photo");
    expect(cls).toContain("ez:motion-reduce:animate-none");
  });

  it("composes a list of rows and a detail with a photo slot, both busy and wordless", () => {
    const list = render(<SkeletonList rows={3} media />).container;
    const rows = list.querySelector('[data-slot="skeleton-list"]') as HTMLElement;
    expect(rows.getAttribute("aria-busy")).toBe("true");
    expect(rows.children).toHaveLength(3);
    expect(list.textContent).toBe("");
    const detail = render(<SkeletonDetail />).container;
    expect(detail.querySelector('[data-slot="skeleton-detail"] [data-shape="media"]')).not.toBeNull();
    expect(detail.textContent).toBe("");
  });
});
