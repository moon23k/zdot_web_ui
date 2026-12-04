import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { brandPage } from "../src/__stories__/fixtures/brand";
import { BrandLanding, SiteFooter, templates, type Business } from "../src/index";
import { bizCheckHref } from "../src/sections/shop/shared";

const nav = vi.hoisted(() => ({ path: "" }));

vi.mock("next/navigation", async (load) => ({ ...(await load<typeof import("next/navigation")>()), usePathname: () => nav.path }));

afterEach(() => {
  nav.path = "";
});

const brand = brandPage();
const policies = [
  { key: "returns", title: "교환 · 반품 안내" },
  { key: "terms", title: "이용약관" },
  { key: "privacy", title: "개인정보 처리방침" },
];
const business: Business = {
  name: "주식회사 로마",
  ceo_name: "김대표",
  address: "서울 성동구 연무장길 12",
  registration_no: "220-81-62517",
  mail_order_no: "2026-서울성동-0002",
  cs_phone: "02-123-4567",
  cs_email: "cs@loma.kr",
};
const FTC = "https://www.ftc.go.kr/bizCommPop.do?wrkr_no=2208162517";

function draw(over: Partial<Business> | null = {}) {
  const legal = { storeName: "Loma", business: over === null ? null : { ...business, ...over }, hosting: "자사닷", policies };
  const { container } = render(<BrandLanding brand={brand} legal={legal} />);
  return container.querySelector('[data-slot="brand-footer"]') as HTMLElement;
}

const items = (root: Element) => [...root.querySelectorAll('[data-slot="dot-item"]')].map((el) => el.textContent!.replace(/^ · /, ""));

describe("브랜드 페이지 바닥글", () => {
  it("접힌 상태: 링크 줄과 사업자 정보 단추, 내용은 DOM에 있고 숨김", () => {
    const foot = draw();
    const toggle = within(foot).getByRole("button", { name: /주식회사 로마 사업자 정보/ });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    const body = foot.querySelector(`#${CSS.escape(toggle.getAttribute("aria-controls")!)}`) as HTMLElement;
    expect(body).not.toBeNull();
    expect(body.hidden).toBe(true);
    expect(items(body)).toEqual(["대표자 김대표", "주소 서울 성동구 연무장길 12", "전화 02-123-4567", "이메일 cs@loma.kr", "사업자등록번호 220-81-62517", "통신판매업 신고번호 2026-서울성동-0002", "호스팅 제공 자사닷"]);
    expect(within(foot).getAllByRole("link").map((a) => a.textContent)).toEqual(["이용약관", "개인정보처리방침", "사업자정보 확인"]);
  });

  it("펼치면 aria-expanded true, 내용 보임, 다시 누르면 접힘", async () => {
    const foot = draw();
    const toggle = within(foot).getByRole("button", { name: /사업자 정보/ });
    const body = document.getElementById(toggle.getAttribute("aria-controls")!)!;
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(body.hidden).toBe(false);
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(body.hidden).toBe(true);
  });

  it("개인정보처리방침만 500, 이용약관 · 사업자정보 확인은 400", () => {
    const foot = draw();
    const link = (name: string) => within(foot).getByRole("link", { name });
    expect(link("개인정보처리방침").className).toContain("ez:font-medium");
    expect(link("이용약관").className).toContain("ez:font-normal");
    expect(link("사업자정보 확인").className).toContain("ez:font-normal");
    expect(link("이용약관")).toHaveAttribute("href", "/policy/terms");
    expect(link("개인정보처리방침")).toHaveAttribute("href", "/policy/privacy");
  });

  it("사업자정보 확인은 하이픈을 뺀 번호로 공정위 조회를 새 창에 연다", () => {
    const check = within(draw()).getByRole("link", { name: "사업자정보 확인" });
    expect(check).toHaveAttribute("href", FTC);
    expect(check).toHaveAttribute("target", "_blank");
    expect(check).toHaveAttribute("rel", "noopener noreferrer");
    expect(bizCheckHref("220-81-62517")).toBe(FTC);
    expect(bizCheckHref("2208162517")).toBe(FTC);
  });

  it("등록번호가 없으면 사업자정보 확인을 빼고 상호는 스토어 이름", () => {
    expect(within(draw({ registration_no: "" })).queryByRole("link", { name: "사업자정보 확인" })).toBeNull();
    const bare = draw(null);
    expect(within(bare).queryByRole("link", { name: "사업자정보 확인" })).toBeNull();
    expect(within(bare).getByRole("button", { name: /Loma 사업자 정보/ })).toBeInTheDocument();
    expect(items(bare.querySelector("[data-fold]")!)).toEqual(["호스팅 제공 자사닷"]);
    expect(bizCheckHref(null)).toBeNull();
    expect(bizCheckHref("")).toBeNull();
  });

  it("통신판매업 신고 면제는 면제로 적는다", () => {
    expect(items(draw({ mail_order_no: null, mail_order_exempt: true }).querySelector("[data-fold]")!)).toContain("통신판매업 신고 면제");
  });

  it("데스크톱에서는 단추 대신 글자, 내용은 늘 보임", () => {
    const foot = draw();
    const toggle = within(foot).getByRole("button", { name: /사업자 정보/ });
    expect(toggle.className).toContain("ez:lg:hidden");
    const plain = toggle.nextElementSibling as HTMLElement;
    expect(plain.textContent).toBe("주식회사 로마 사업자 정보");
    expect(plain.className).toContain("ez:hidden");
    expect(plain.className).toContain("ez:lg:inline");
    expect(foot.querySelector("[data-fold]")!.className).toContain("ez:lg:block");
    const css = readFileSync(resolve(__dirname, "../src/styles/brand.css"), "utf8");
    expect(css).toContain('.ez-root:has(> .ez-main [data-slot="brand-footer"]) > [data-slot="site-footer"]');
  });

  it("바닥글은 아래 고정 막대 바로 앞, 정보가 없으면 빈 칸만", () => {
    const foot = draw();
    expect(foot.nextElementSibling).toHaveAttribute("data-slot", "brand-bar");
    const { container } = render(<BrandLanding brand={brand} />);
    expect(container.querySelector('[data-slot="brand-footer"]')).toBeNull();
  });
});

describe("스토어 바닥글 사업자정보 확인", () => {
  const cases = Object.entries(templates).flatMap(([main, list]) => [
    ...(["shop", "stay", "class", "quote"].includes(main) ? [[main, undefined] as const] : []),
    ...list.map((t) => [main, t.skin] as const),
  ]);

  it.each(cases)("%s %s", (main, skin) => {
    const foot = render(<SiteFooter storeName="Loma" business={business} hosting="자사닷" policies={policies} main={main} skin={skin} />).container;
    const check = within(foot).getByRole("link", { name: "사업자정보 확인" });
    expect(check).toHaveAttribute("href", FTC);
    expect(check).toHaveAttribute("target", "_blank");
    expect(check).toHaveAttribute("rel", "noopener noreferrer");
    const none = render(<SiteFooter storeName="Loma" business={{ ...business, registration_no: "" }} hosting="자사닷" policies={policies} main={main} skin={skin} />).container;
    expect(within(none).queryByRole("link", { name: "사업자정보 확인" })).toBeNull();
  });
});

describe("결제 화면 한 줄 바닥글", () => {
  it("사업자 정보 줄 끝에 사업자정보 확인", () => {
    nav.path = "/checkout";
    const foot = render(<SiteFooter storeName="Loma" business={business} hosting="자사닷" policies={policies} />).container.querySelector('[data-variant="line"]') as HTMLElement;
    expect(items(foot).at(-1)).toBe("사업자정보 확인");
    const check = within(foot).getByRole("link", { name: "사업자정보 확인" });
    expect(check).toHaveAttribute("href", FTC);
    expect(check).toHaveAttribute("target", "_blank");
  });
});
