import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  AddressText,
  Breadcrumbs,
  Button,
  Crumbs,
  FieldGroup,
  FormStack,
  IconButton,
  IconButtonLink,
  PageTitle,
  SectionTitle,
  SummaryRows,
} from "../src";
import { fieldset } from "../src/blocks/parts/choice";
import { form } from "../src/blocks/parts/form";

describe("titles", () => {
  it("renders the page title as h1 and the section title as h2", () => {
    render(
      <>
        <PageTitle id="page">주문 내역</PageTitle>
        <SectionTitle>New arrivals</SectionTitle>
      </>,
    );
    const page = screen.getByRole("heading", { level: 1, name: "주문 내역" });
    expect(page).toHaveClass("ez:m-0", "ez:text-site-page-sm");
    expect(page).toHaveAttribute("id", "page");
    expect(page).not.toHaveAttribute("data-script");
    const section = screen.getByRole("heading", { level: 2, name: "New arrivals" });
    expect(section).toHaveClass("ez:m-0", "ez:text-site-heading", "ez:lg:text-site-page-sm");
    expect(section).toHaveAttribute("data-script", "latin");
  });

  it("keeps both steps of the growing section title", () => {
    render(<SectionTitle size="display">이번 주 수업</SectionTitle>);
    expect(screen.getByRole("heading")).toHaveClass("ez:text-site-heading", "ez:lg:text-site-display-md");
  });
});

describe("icon button", () => {
  it("is a plain button by default and a link when it has an address", () => {
    render(
      <>
        <IconButton aria-label="검색" />
        <IconButtonLink tone="fg" href="/orders" aria-label="주문 내역" />
      </>,
    );
    const button = screen.getByRole("button", { name: "검색" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("ez:size-11", "ez:text-muted", "ez:hover:text-fg");
    const link = screen.getByRole("link", { name: "주문 내역" });
    expect(link).toHaveClass("ez:size-11", "ez:text-fg");
    expect(link).not.toHaveClass("ez:text-muted");
  });
});

describe("glass button", () => {
  it("uses the glass face with one border colour and one text size", () => {
    render(<Button variant="glass">더 보기</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("ez:fx-glass", "ez:border-glass-edge", "ez:min-h-12", "ez:lg:min-h-13", "ez:text-site-body", "ez:text-fg");
    expect(button).not.toHaveClass("ez:border-transparent");
    expect(button).not.toHaveClass("ez:text-site-lead");
  });

  it("leaves the default button untouched", () => {
    render(<Button>저장</Button>);
    expect(screen.getByRole("button")).toHaveClass("ez:bg-primary", "ez:text-site-lead", "ez:gap-x-2.5");
  });
});

describe("published form parts", () => {
  it("shares one class source with the blocks", () => {
    render(
      <FormStack aria-label="신청">
        <FieldGroup label="사유">
          <input aria-label="변심" />
        </FieldGroup>
      </FormStack>,
    );
    expect(screen.getByRole("form", { name: "신청" })).toHaveClass(...form.split(" "));
    expect(screen.getByRole("group", { name: "사유" })).toHaveClass(...fieldset.split(" "));
  });

  it("publishes the amount rows and the address text", () => {
    render(
      <>
        <SummaryRows rows={[{ label: "배송비", value: "무료" }]} />
        <AddressText recipient="김하늘" address="서울 중구 세종대로 110" />
      </>,
    );
    expect(screen.getByRole("term")).toHaveTextContent("배송비");
    expect(screen.getByText("김하늘")).toBeInTheDocument();
  });
});

it("Crumbs is the breadcrumbs component", () => {
  expect(Crumbs).toBe(Breadcrumbs);
});
