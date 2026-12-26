import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Breadcrumbs, Checkbox, Divider, Field, Input, Link, Notice, Select, TextArea } from "../src";
import { Notice as BlockNotice } from "../src/blocks/parts/notice";

describe("Field", () => {
  it("ties the error to the control and marks it invalid", () => {
    render(
      <Field label="이메일" hint="로그인에 쓰는 주소" error="이메일 형식이 아니에요">
        <Input />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "이메일" });
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("이메일 형식이 아니에요");
    expect(screen.getByRole("alert")).toHaveAttribute("id", input.getAttribute("aria-describedby"));
  });

  it("ties the hint to the control without marking it invalid", () => {
    render(
      <Field label="요청 사항" hint="500자까지">
        <TextArea />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "요청 사항" });
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(input).toHaveAccessibleDescription("500자까지");
  });

  it("leaves the control alone when there is no note", () => {
    render(
      <Field label="받는 분">
        <Input />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "받는 분" });
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(input).not.toHaveAttribute("aria-describedby");
  });

  it("keeps what the control already declares", () => {
    render(
      <>
        <p id="own">직접 단 설명</p>
        <Field label="은행" error="은행을 골라 주세요">
          <Select aria-describedby="own" aria-invalid={false}>
            <option>국민</option>
          </Select>
        </Field>
      </>,
    );
    const select = screen.getByRole("combobox", { name: "은행" });
    expect(select).toHaveAttribute("aria-invalid", "false");
    expect(select).toHaveAccessibleDescription("직접 단 설명 은행을 골라 주세요");
  });
});

describe("contrast tokens", () => {
  it("draws placeholder text and the checkbox outline with the muted token", () => {
    render(
      <>
        <Input aria-label="이름" />
        <Checkbox label="동의" />
      </>,
    );
    expect(screen.getByRole("textbox")).toHaveClass("ez:placeholder:text-muted");
    expect(screen.getByRole("checkbox")).toHaveClass("ez:border-muted");
  });
});

describe("Link", () => {
  it("keeps the inline look by default and offers a quiet look", () => {
    render(
      <>
        <Link href="/a">기본</Link>
        <Link href="/b" variant="quiet">
          조용한 링크
        </Link>
      </>,
    );
    expect(screen.getByRole("link", { name: "기본" }).className).toBe("ez:underline-offset-4 ez:hover:underline");
    expect(screen.getByRole("link", { name: "조용한 링크" }).className).toBe(
      "ez:text-muted ez:no-underline ez:hover:text-fg ez:outline-none ez:focus-visible:outline-2 ez:focus-visible:outline-offset-2 ez:focus-visible:outline-primary",
    );
  });
});

describe("Breadcrumbs", () => {
  it("lists the trail and marks the last item as the current page", () => {
    render(<Breadcrumbs items={[{ label: "홈", href: "/" }, { label: "전체 상품", href: "/products" }, { label: "그릇", href: "/products?category=1" }]} />);
    const nav = screen.getByRole("navigation", { name: "현재 위치" });
    expect(within(nav).getAllByRole("listitem")).toHaveLength(3);
    expect(within(nav).getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["/", "/products"]);
    expect(within(nav).getByText("그릇")).toHaveAttribute("aria-current", "page");
  });
});

it("Divider is a separator", () => {
  render(<Divider />);
  expect(screen.getByRole("separator")).toHaveClass("ez:border-t", "ez:border-site-line");
});

describe("Notice", () => {
  it("interrupts for errors and announces the rest politely", () => {
    render(
      <>
        <Notice tone="error">실패</Notice>
        <Notice>완료</Notice>
        <Notice tone="info">안내</Notice>
      </>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("실패");
    expect(screen.getAllByRole("status").map((n) => n.textContent)).toEqual(["완료", "안내"]);
  });

  it("keeps the old import path on the same component", () => {
    expect(BlockNotice).toBe(Notice);
  });
});
