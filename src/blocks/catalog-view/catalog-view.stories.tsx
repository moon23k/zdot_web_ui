import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import products from "../../__stories__/fixtures/products.json";
import { AnchorTabs, CatalogBar, CatalogView, Crumbs, FilterChips, Fold, ProductGallery, SortMenu } from "../../index";

const meta: Meta<typeof CatalogView> = {
  title: "Blocks/CatalogView",
  component: CatalogView,
  parameters: { layout: "padded" },
};
export default meta;

export const Default: StoryObj = {
  render: () => (
    <CatalogView
      skin="editorial"
      title="그릇"
      count={products.length}
      crumbs={[
        { label: "홈", href: "/" },
        { label: "그릇", href: "/products?category=c1" },
      ]}
      chips={[
        { label: "전체", href: "/products" },
        { label: "그릇", href: "/products?category=c1", on: true },
      ]}
      sorts={[
        { label: "신상품순", href: "/products", on: true },
        { label: "인기순", href: "/products?sort=popular" },
      ]}
      products={products}
      more="/products?cursor=2"
    />
  ),
};

export const Bar: StoryObj = {
  render: () => (
    <CatalogBar
      sort="links"
      count={products.length}
      sorts={[
        { label: "신상품순", href: "/products", on: true },
        { label: "인기순", href: "/products?sort=popular" },
      ]}
    >
      <FilterChips
        resetHref="/products"
        items={[
          { label: "할인 중", href: "/products", on: true },
          { label: "품절 제외", href: "/products?in_stock=1" },
        ]}
      />
    </CatalogBar>
  ),
};

export const Sort: StoryObj = {
  render: () => (
    <SortMenu
      sorts={[
        { label: "신상품순", href: "/products", on: true },
        { label: "인기순", href: "/products?sort=popular" },
      ]}
    />
  ),
};

export const Shelf: StoryObj = {
  render: () => (
    <CatalogView
      skin="catalog"
      title="전체 상품"
      count={products.length}
      crumbs={[{ label: "홈", href: "/" }]}
      chips={[{ label: "전체", href: "/products", on: true }]}
      sorts={[
        { label: "신상품순", href: "/products?sort=recent" },
        { label: "인기순", href: "/products", on: true },
      ]}
      products={products}
      shelf={{ cols_web: 5, cols_mobile: 1, ratio: "3:4", show_list_price: false, sort: "popular" }}
    />
  ),
};

export const Detail: StoryObj = {
  render: () => (
    <div className="ez:grid ez:gap-10">
      <Crumbs
        items={[
          { label: "홈", href: "/" },
          { label: products[0].name, href: "/products/1" },
        ]}
      />
      <ProductGallery images={products.map((p) => p.cover_url)} name={products[0].name} />
      <AnchorTabs
        items={[
          { label: "상세 정보", href: "#detail" },
          { label: "리뷰", href: "#reviews", count: 12 },
        ]}
      />
      <Fold title="상품 정보 제공 고시">
        <p>상세페이지 참조</p>
      </Fold>
    </div>
  ),
};
