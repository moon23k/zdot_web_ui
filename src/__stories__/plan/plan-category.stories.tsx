import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";
import { userEvent, within } from "storybook/test";
import { BuyBox } from "../../blocks/buy-box";
import { ProductGallery } from "../../blocks/product-gallery";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { DetailLayout } from "../../details";
import { SiteRenderer } from "../../renderer/site-renderer";
import type { SiteContext } from "../../renderer/registry";
import { CatalogView } from "../../sections/catalog-view/catalog-view";
import { SiteFooter } from "../../sections/site-footer/site-footer";
import { SiteHeader } from "../../sections/site-header/site-header";
import { resolveTemplate } from "../../templates";
import { ThemeRoot } from "../../theme/theme-root";
import { business, productDetail } from "../fixtures/commerce";
import products from "../fixtures/products.json";
import { detailData, homeSections } from "../fixtures/templates";

const meta: Meta = { title: "Plan/Category", parameters: { layout: "fullscreen" } };
export default meta;

type Letter = "a" | "b" | "c" | "d" | "e" | "f";
type Category = { id: string; name: string; children: { id: string; name: string }[] };

const tree: Category[] = [
  {
    id: "c1",
    name: "과일청",
    children: [
      { id: "c11", name: "자몽청" },
      { id: "c12", name: "유자청" },
      { id: "c13", name: "레몬청" },
    ],
  },
  {
    id: "c2",
    name: "잼",
    children: [
      { id: "c21", name: "딸기잼" },
      { id: "c22", name: "무화과잼" },
    ],
  },
  { id: "c3", name: "선물 세트", children: [] },
];

const PARENT = tree[0];

const NAMES = ["자몽청 500ml", "유자청 500ml", "레몬청 500ml", "자몽청 1L", "유자청 1L", "유자청 선물병"];
const goods = products.slice(0, 6).map((p, i) => ({ ...p, name: NAMES[i], sold_out: false, cover_url: `/sample/p${i + 1}.jpg` }));

const policies = [
  { key: "returns", title: "교환·반품 안내" },
  { key: "terms", title: "이용약관" },
  { key: "privacy", title: "개인정보처리방침" },
];

const context: SiteContext = {
  products: goods,
  categories: tree.map((c, i) => ({ id: c.id, name: c.name, cover_url: `/sample/c${i + 1}.jpg` })),
  faqs: [],
  shipping: { base_fee: 3000, free_threshold: 50000, return_fee: 3000, exchange_fee: 6000, return_days: 7 },
  storeName: "스토어 이름",
};

const href = (id: string) => `/products?category=${id}`;

function Frame({ letter, children }: { letter: Letter; children: ReactNode }) {
  const t = resolveTemplate("shop", letter);
  return (
    <ThemeRoot template={t}>
      <div style={{ background: "var(--ezd-surface)", color: "var(--ezd-text)", fontFamily: "var(--ezd-font-body)" }}>
        <SiteHeader name="스토어 이름" variant={t.header} main="shop" cartCount={2} categories={tree} notices />
        {children}
        <SiteFooter storeName="스토어 이름" business={business} hosting="몰닷" policies={policies} main="shop" skin={t.skin} notices />
      </div>
    </ThemeRoot>
  );
}

function HomePlan({ letter }: { letter: Letter }) {
  const t = resolveTemplate("shop", letter);
  return (
    <Frame letter={letter}>
      <main className="ez:mx-auto ez:grid ez:w-full ez:max-w-wrap ez:gap-section ez:px-page ez:py-8">
        <SiteRenderer page={{ sections: homeSections.shop }} context={context} template={t} />
      </main>
    </Frame>
  );
}

function ListPlan({ letter, child }: { letter: Letter; child?: string }) {
  const t = resolveTemplate("shop", letter);
  const picked = PARENT.children.find((c) => c.id === child);
  const shown = picked ? goods.filter((p) => p.name.startsWith(picked.name)) : goods;
  return (
    <Frame letter={letter}>
      <main className="ez:mx-auto ez:grid ez:w-full ez:max-w-wrap ez:px-page ez:py-8">
        <CatalogView
          skin={t.skin}
          title={PARENT.name}
          count={shown.length}
          crumbs={[]}
          chips={[
            { label: "전체", href: href(PARENT.id), on: !picked },
            ...PARENT.children.map((c) => ({ label: c.name, href: href(c.id), on: c === picked })),
          ]}
          sorts={[
            { label: "신상품순", href: href(PARENT.id), on: true },
            { label: "인기순", href: `${href(PARENT.id)}&sort=popular` },
            { label: "낮은 가격순", href: `${href(PARENT.id)}&sort=price_asc` },
            { label: "높은 가격순", href: `${href(PARENT.id)}&sort=price_desc` },
          ]}
          products={shown}
        />
      </main>
    </Frame>
  );
}

function ProductPlan({ letter }: { letter: Letter }) {
  const t = resolveTemplate("shop", letter);
  const kind = PARENT.children[0];
  const product = {
    ...productDetail,
    name: goods[0].name,
    cover_url: goods[0].cover_url,
    images: [],
    option_name: "용량",
    variants: productDetail.variants.slice(0, 2).map((v, i) => ({ ...v, label: ["500ml", "1L"][i] })),
  };
  return (
    <Frame letter={letter}>
      <main className="ez:mx-auto ez:grid ez:w-full ez:max-w-wrap ez:px-page ez:py-8">
        <DetailLayout
          slots={t.detail}
          data={detailData}
          nodes={{
            gallery: <ProductGallery images={[goods[0].cover_url, goods[3].cover_url]} name={product.name} />,
            buy: (
              <div className="ez:grid ez:gap-4">
                <Breadcrumbs
                  items={[
                    { label: "홈", href: "/" },
                    { label: PARENT.name, href: href(PARENT.id) },
                    { label: kind.name, href: href(kind.id) },
                    { label: product.name, href: `/products/${product.id}` },
                  ]}
                />
                <BuyBox product={product} addAction={async () => ({ ok: true })} />
              </div>
            ),
          }}
        />
      </main>
    </Frame>
  );
}

const hoverParent: StoryObj["play"] = async ({ canvasElement }) => {
  const menu = within(canvasElement).queryByRole("navigation", { name: "주요 메뉴" });
  const parent = menu && within(menu).queryByRole("link", { name: PARENT.name });
  if (parent) await userEvent.hover(parent);
};

const openMenu: StoryObj["play"] = async ({ canvasElement }) => {
  const button = within(canvasElement).queryByRole("button", { name: "메뉴" });
  if (button) await userEvent.click(button);
};

const drop = (letter: Letter): StoryObj => ({ name: `데스크톱 메뉴 · ${letter}`, render: () => (letter === "b" ? <HomePlan letter={letter} /> : <ListPlan letter={letter} />), play: hoverParent });
const drawer = (letter: Letter): StoryObj => ({ name: `모바일 메뉴 · ${letter}`, render: () => <HomePlan letter={letter} />, play: openMenu });
const list = (letter: Letter, child?: string): StoryObj => ({ name: `목록 · ${letter}${child ? " · 하위 선택" : ""}`, render: () => <ListPlan letter={letter} child={child} /> });

const path = (letter: Letter): StoryObj => ({ name: `상품 상세 경로 · ${letter}`, render: () => <ProductPlan letter={letter} /> });

export const DropA = drop("a");
export const DropB = drop("b");
export const DropC = drop("c");
export const DropD = drop("d");
export const DropE = drop("e");
export const DropF = drop("f");
export const DrawerA = drawer("a");
export const DrawerB = drawer("b");
export const DrawerC = drawer("c");
export const DrawerD = drawer("d");
export const DrawerE = drawer("e");
export const DrawerF = drawer("f");
export const ListA = list("a");
export const ListB = list("b");
export const ListC = list("c");
export const ListD = list("d");
export const ListE = list("e");
export const ListF = list("f");
export const ListChildA = list("a", "c11");
export const ListChildB = list("b", "c11");
export const ListChildC = list("c", "c11");
export const ListChildD = list("d", "c11");
export const ListChildE = list("e", "c11");
export const ListChildF = list("f", "c11");
export const PathA = path("a");
export const PathB = path("b");
export const PathC = path("c");
export const PathD = path("d");
export const PathE = path("e");
export const PathF = path("f");
