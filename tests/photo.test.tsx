import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteLogo } from "../src/blocks/site-header/site-logo";
import { Photo, PhotoAction, PhotoBadge, PhotoCaption, PhotoCount, PhotoPlay, PhotoSource, PhotoThumb } from "../src/components/photo";

const tile = (container: HTMLElement) => container.querySelector('[data-slot="photo"]') as HTMLElement;

describe("Photo", () => {
  it("shows a coloured tile and icon when there is no photo", () => {
    const { container } = render(<Photo src={null} alt="상품" tone={1} />);
    expect(tile(container).className).toContain("ez:bg-tile-2");
    expect(container.querySelector("svg")).toBeInTheDocument();
    expect(container.querySelector("img")).not.toBeInTheDocument();
  });

  it("gives neighbours different tiles", () => {
    const { container } = render(
      <>
        {[0, 1, 2, 3, 4].map((tone) => (
          <Photo key={tone} src={null} alt="상품" tone={tone} />
        ))}
      </>,
    );
    const classes = [...container.querySelectorAll('[data-slot="photo"]')].map((p) => p.className.match(/ez:bg-tile-\d/)?.[0]);
    expect(new Set(classes).size).toBe(5);
  });

  it("keeps one tile for the same name without a tone", () => {
    const first = render(<Photo src={null} alt="머그컵" />);
    const second = render(<Photo src={null} alt="머그컵" />);
    expect(tile(first.container).className).toBe(tile(second.container).className);
  });

  it("uses the dark tile under text", () => {
    const { container } = render(<Photo src={null} alt="" tone={0} strong />);
    expect(tile(container).className).toContain("ez:bg-tile-strong-1");
  });

  it("falls back to the tile when the image fails", () => {
    const { container } = render(<Photo src="/broken.png" alt="상품" tone={2} />);
    fireEvent.error(screen.getByRole("img", { name: "상품" }));
    expect(container.querySelector("img")).not.toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});

describe("Photo places", () => {
  it("adds nothing when no place is passed", () => {
    const { container } = render(<Photo src="/a.png" alt="상품" />);
    expect(container.querySelector('[data-slot="photo-places"]')).toBeNull();
    expect(tile(container).children).toHaveLength(1);
  });

  it("renders all six places inside the photo", () => {
    const { container } = render(<Photo src="/a.png" alt="상품" topStart="가" topEnd="나" bottomStart="다" bottomEnd="라" center="마" bottomBar="바" />);
    expect(container.querySelector('[data-slot="photo-places"]')?.textContent).toBe("가나마다라바");
    expect(tile(container)).toContainElement(screen.getByText("가"));
  });

  it("stacks the bottom corners above the bottom bar", () => {
    render(<Photo src="/a.png" alt="상품" bottomEnd={<b>끝</b>} bottomBar={<i>띠</i>} />);
    const bar = screen.getByText("띠");
    expect(bar.previousElementSibling).toContainElement(screen.getByText("끝"));
  });

  it("keeps places over the tile when there is no photo", () => {
    render(<Photo src={null} alt="상품" topStart={<PhotoBadge>품절</PhotoBadge>} />);
    expect(screen.getByText("품절")).toBeInTheDocument();
  });
});

describe("Photo pieces", () => {
  it("shows a status and a count in the same look", () => {
    const { container } = render(
      <>
        <PhotoBadge>대표</PhotoBadge>
        <PhotoCount at={1} total={5} />
        <PhotoCount more={4} />
      </>,
    );
    expect(screen.getByText("대표")).toBeInTheDocument();
    expect(screen.getByText("1/5")).toBeInTheDocument();
    expect(screen.getByText("+4")).toBeInTheDocument();
    const looks = [...container.querySelectorAll("[data-slot]")].map((el) => el.className);
    expect(new Set(looks).size).toBe(1);
  });

  it("shows the play mark with and without a duration", () => {
    const { container, rerender } = render(<PhotoPlay duration="0:12" />);
    expect(screen.getByRole("img", { name: "재생" })).toBeInTheDocument();
    expect(screen.getByText("0:12")).toBeInTheDocument();
    rerender(<PhotoPlay />);
    expect(container.querySelector('[data-slot="photo-badge"]')).toBeNull();
  });

  it("shows the source name beside its avatar", () => {
    const { container } = render(<PhotoSource name="온기상점" image="/a.png" />);
    expect(screen.getByText("온기상점")).toBeInTheDocument();
    expect(container.querySelector("img")).toBeInTheDocument();
  });

  it("runs the action from a named button", () => {
    const run = vi.fn();
    render(<PhotoAction aria-label="사진 삭제" onClick={run} />);
    const button = screen.getByRole("button", { name: "사진 삭제" });
    fireEvent.click(button);
    expect(run).toHaveBeenCalledOnce();
    expect(button).toHaveAttribute("type", "button");
    expect(button.className).toContain("ez:focus-visible:outline-2");
  });

  it("holds the caption to two lines", () => {
    render(<PhotoCaption>머그컵</PhotoCaption>);
    expect(screen.getByText("머그컵").className).toContain("ez:line-clamp-2");
  });

  it("shows the attached thumbnail", () => {
    render(<PhotoThumb src="/a.png" alt="구매 상품" />);
    expect(screen.getByRole("img", { name: "구매 상품" })).toBeInTheDocument();
  });
});

describe("SiteLogo", () => {
  it("shows the store name without a logo", () => {
    render(<SiteLogo name="온기상점" />);
    expect(screen.getByText("온기상점")).toBeInTheDocument();
  });

  it("falls back to the store name when the logo fails", () => {
    render(<SiteLogo name="온기상점" src="/broken.png" />);
    fireEvent.error(screen.getByRole("img", { name: "온기상점" }));
    expect(screen.getByText("온기상점")).toBeInTheDocument();
  });
});
