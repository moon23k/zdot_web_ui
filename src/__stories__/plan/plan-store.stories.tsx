import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState, type ReactNode } from "react";
import { BuyBox } from "../../blocks/buy-box";
import { NoticeDetail, NoticeList } from "../../blocks/notice-board";
import { ProductGallery } from "../../blocks/product-gallery";
import { TopStrip } from "../../blocks/top-strip";
import { DetailLayout } from "../../details";
import type { DetailData } from "../../details/data";
import type { SiteContext } from "../../renderer/registry";
import { SiteRenderer } from "../../renderer/site-renderer";
import { Rows } from "../../sections/kit";
import { CatalogView } from "../../sections/catalog-view/catalog-view";
import { RelatedShelf } from "../../sections/shop/related";
import { SiteFooter } from "../../sections/site-footer/site-footer";
import { SiteHeader } from "../../sections/site-header/site-header";
import { resolveTemplate } from "../../templates";
import { ThemeRoot } from "../../theme/theme-root";
import { business, productDetail } from "../fixtures/commerce";
import products from "../fixtures/products.json";
import { detailData, homeSections } from "../fixtures/templates";

const meta: Meta = { title: "Plan/Store", parameters: { layout: "fullscreen" } };
export default meta;

type Letter = "a" | "b" | "c" | "d" | "e" | "f";

const NAMES = ["자몽청 500ml", "유자청 500ml", "레몬청 500ml", "딸기잼 300g", "무화과잼 300g", "자몽청 1L", "유자청 1L", "과일청 선물 세트"];
const goods = products.slice(0, 8).map((p, i) => ({ ...p, name: NAMES[i], sold_out: false, cover_url: `/sample/p${(i % 6) + 1}.jpg` }));

const categories = [
  {
    id: "c1",
    name: "과일청",
    children: [
      { id: "c11", name: "자몽청" },
      { id: "c12", name: "유자청" },
      { id: "c13", name: "레몬청" },
    ],
  },
  { id: "c2", name: "잼" },
  { id: "c3", name: "선물 세트" },
];

const shipping = { base_fee: 3000, free_threshold: 50000, return_fee: 3000, exchange_fee: 6000, return_days: 7 };

const context: SiteContext = {
  products: goods,
  categories: categories.map((c, i) => ({ ...c, cover_url: `/sample/p${i + 1}.jpg` })),
  faqs: [],
  shipping,
  storeName: "스토어 이름",
};

const POLICIES = [
  { key: "returns", title: "교환·반품 안내" },
  { key: "terms", title: "이용약관" },
  { key: "privacy", title: "개인정보처리방침" },
];

const NOTICES = [
  { title: "설 연휴 배송 안내", href: "/notices/n5", date: "2027-01-20", pinned: true },
  { title: "교환 · 반품 주소 변경", href: "/notices/n2", date: "2026-12-15", pinned: true },
  { title: "신상품 유자청 출시", href: "/notices/n4", date: "2027-01-12" },
  { title: "택배사 변경 안내", href: "/notices/n3", date: "2026-12-28" },
  { title: "과일청 선물 세트 예약 시작", href: "/notices/n1", date: "2026-12-10" },
];

const PRODUCT = {
  ...productDetail,
  name: "자몽청",
  list_price: 18000,
  sale_price: 18000,
  cover_url: "/sample/p1.jpg",
  option_name: "용량",
  non_returnable: false,
  variants: [
    { id: "v1", label: "500ml", price: 18000, in_stock: true, arrivals: 0 },
    { id: "v2", label: "1L", price: 32000, in_stock: true, arrivals: 0 },
  ],
};

const PATH = [
  { label: "홈", href: "/" },
  { label: "과일청", href: "/products?category=c1" },
  { label: "자몽청", href: "/products?category=c11" },
  { label: "자몽청 500ml", href: "/products/p1" },
];

const SORTS = [
  { label: "신상품순", href: "/products?sort=recent", on: true },
  { label: "인기순", href: "/products?sort=popular" },
  { label: "낮은 가격순", href: "/products?sort=price_asc" },
  { label: "높은 가격순", href: "/products?sort=price_desc" },
];

const BADGES = ["sold_out", "sale", "new", "best"] as const;

const badged = goods.map((p, i) => ({ ...p, sold_out: BADGES[i] === "sold_out", badge: BADGES[i] ?? null }));

const SEARCH = {
  categories: categories.map((c) => ({ label: c.name, href: `/products?category=${c.id}` })),
  popular: goods.slice(0, 4),
  find: async (query: string) => goods.filter((p) => p.name.includes(query)),
};

const CONDITIONS = {
  items: [
    { label: "할인 중", href: "/products", on: true },
    { label: "품절 제외", href: "/products?in_stock=1" },
  ],
  resetHref: "/products",
};

const NOTICE_BODY = "유자청 500ml와 1L 판매를 1월 12일에 시작합니다\n\n겨울에 수확한 유자를 껍질째 얇게 썰어 설탕에 재웠습니다\n\n주문 상품은 1월 14일부터 주문 순서대로 발송합니다";

function Frame({ letter, strip, social, notices, count = 2, children }: { letter: Letter; strip?: boolean; social?: boolean; notices?: boolean; count?: number; children: ReactNode }) {
  const t = resolveTemplate("shop", letter);
  return (
    <ThemeRoot template={t}>
      <div style={{ margin: -16, background: "var(--ezd-surface)", color: "var(--ezd-text)", fontFamily: "var(--ezd-font-body)" }}>
        {strip && <TopStrip text="설 연휴 전 발송은 2월 5일 주문까지" href="/notices/n5" layout={t.strip} />}
        <SiteHeader name="스토어 이름" variant={t.header} main="shop" cartCount={count} categories={categories} search={SEARCH} links={{ instagram: "https://instagram.com" }} />
        <main className="ez-main ez:mx-auto ez:grid ez:w-full ez:max-w-wrap ez:gap-section ez:px-page ez:py-8">{children}</main>
        <SiteFooter
          storeName="스토어 이름"
          business={business}
          hours="평일 10:00 – 17:00"
          hosting="몰닷"
          policies={POLICIES}
          links={social ? { instagram: "https://instagram.com" } : null}
          notices={notices}
          main="shop"
          skin={t.skin}
        />
      </div>
    </ThemeRoot>
  );
}

function HomePlan({ letter, strip, social }: { letter: Letter; strip?: boolean; social?: boolean }) {
  return (
    <Frame letter={letter} strip={strip} social={social}>
      <SiteRenderer page={{ sections: social ? homeSections.shop.slice(-1) : homeSections.shop }} context={context} template={resolveTemplate("shop", letter)} />
    </Frame>
  );
}

function DetailPlan({ letter }: { letter: Letter }) {
  const [count, setCount] = useState(2);
  const t = resolveTemplate("shop", letter);
  const data: DetailData = {
    ...detailData,
    info: [{ title: "상품 정보 고시", node: <Rows rows={[{ label: "식품의 유형", value: "과채가공품" }, { label: "내용량", value: "500ml" }]} /> }],
  };
  const add = async () => {
    setCount((n) => n + 1);
    return { ok: true, cart: { count: count + 1, total: 57000 } };
  };
  return (
    <Frame letter={letter} count={count}>
      <DetailLayout
        slots={t.detail}
        data={data}
        nodes={{
          gallery: <ProductGallery images={["/sample/p1.jpg", "/sample/p3.jpg", "/sample/p5.jpg"]} name={PRODUCT.name} />,
          buy: <BuyBox product={PRODUCT} addAction={add} confirm={t.confirm} crumbs={PATH} />,
          related: <RelatedShelf products={goods.slice(1, 5)} skin={t.skin} />,
        }}
      />
    </Frame>
  );
}

const PRODUCT_COUNTS = [3, 5, 2];

const tab = (label: string, selected: string, id?: string, count?: number) => ({ label, href: id ? `/products?category=${id}` : "/products", on: (id ?? "") === selected, count });

const ROOT_TABS = [tab("전체", ""), ...categories.map((c, i) => tab(c.name, "", c.id, PRODUCT_COUNTS[i]))];

const childTabs = (selected: string) => [tab("전체", selected, "c1"), ...(categories[0].children ?? []).map((c) => tab(c.name, selected, c.id))];

type ListState = { selected?: string; filter?: boolean; cart?: number };

function ListPlan({ letter, selected, filter, cart }: { letter: Letter } & ListState) {
  const t = resolveTemplate("shop", letter);
  return (
    <Frame letter={letter} count={cart}>
      <CatalogView
        title={selected ? categories[0].name : "전체 상품"}
        count={badged.length}
        crumbs={[]}
        chips={selected ? childTabs(selected) : ROOT_TABS}
        sorts={SORTS}
        conditions={filter ? CONDITIONS : null}
        products={badged}
        skin={t.skin}
      />
    </Frame>
  );
}

const list = (letter: Letter, state: ListState = { selected: "c1" }): StoryObj => ({
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/products", query: state.selected ? { category: state.selected } : {} } } },
  render: () => <ListPlan letter={letter} {...state} />,
});

const strip = (letter: Letter): StoryObj => ({ render: () => <HomePlan letter={letter} strip /> });
const social = (letter: Letter): StoryObj => ({ render: () => <HomePlan letter={letter} social /> });
const cart = (letter: Letter): StoryObj => ({ parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/products/p1" } } }, render: () => <DetailPlan letter={letter} /> });
const notice = (letter: Letter): StoryObj => ({
  render: () => (
    <Frame letter={letter} notices>
      <NoticeList notices={NOTICES} layout={resolveTemplate("shop", letter).notice} />
    </Frame>
  ),
});

const detail = (letter: Letter): StoryObj => ({
  render: () => (
    <Frame letter={letter} notices>
      <NoticeDetail title={NOTICES[2].title} date={NOTICES[2].date} body={NOTICE_BODY} prev={NOTICES[3]} next={NOTICES[0]} layout={resolveTemplate("shop", letter).notice} />
    </Frame>
  ),
});

export const StripA = strip("a");
export const StripB = strip("b");
export const StripC = strip("c");
export const StripD = strip("d");
export const StripE = strip("e");
export const StripF = strip("f");
export const SocialA = social("a");
export const SocialB = social("b");
export const SocialC = social("c");
export const SocialD = social("d");
export const SocialE = social("e");
export const SocialF = social("f");
export const ListE = list("e");
export const ListF = list("f");
export const ListChildE = list("e", { selected: "c11" });
export const ListChildF = list("f", { selected: "c11" });
export const ListFilterE = list("e", { filter: true });
export const ListFilterF = list("f", { filter: true });
export const ListRootE = list("e", {});
export const ListRootF = list("f", {});
export const ListD = list("d");
export const ListCartOverD = list("d", { selected: "c1", cart: 120 });

export const CartA = cart("a");
export const CartB = cart("b");
export const CartC = cart("c");
export const CartD = cart("d");
export const CartE = cart("e");
export const CartF = cart("f");
export const NoticeA = notice("a");
export const NoticeB = notice("b");
export const NoticeC = notice("c");
export const NoticeD = notice("d");
export const NoticeE = notice("e");
export const NoticeF = notice("f");
export const NoticeDetailA = detail("a");
export const NoticeDetailD = detail("d");
