import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import products from "../../__stories__/fixtures/products.json";
import { CardBadge, CardText, ProductCard, ProductPrice } from "../../index";

const meta: Meta<typeof ProductCard> = {
  title: "Blocks/ProductCard",
  component: ProductCard,
  parameters: { layout: "padded" },
};
export default meta;

function DefaultExample() {
  return (
    <div className="ez:grid ez:max-w-md ez:grid-cols-2 ez:gap-gutter">
      <ProductCard product={products[2]} />
      <ProductCard product={products[0]} />
    </div>
  );
}

const long = { ...products[0], id: "long", name: "손으로 빚은 백자 찻잔과 받침 두 점 묶음 선물 포장" };

export const SameRow: StoryObj = {
  render: () => (
    <div className="ez:grid ez:max-w-3xl ez:grid-cols-4 ez:gap-gutter">
      <ProductCard product={{ ...long, badge: "sale" }} />
      <ProductCard product={{ ...products[0], badge: "new" }} />
      <ProductCard product={{ ...products[1], badge: "best" }} />
      <ProductCard product={{ ...products[1], id: "out", sold_out: true }} />
    </div>
  ),
};

const price = { price: "19,000원", list: "24,000원", rate: 20 };

export const Pieces: StoryObj = {
  render: () => (
    <div className="ez:grid ez:max-w-3xl ez:grid-cols-4 ez:items-start ez:gap-gutter">
      <div className="ez:flex ez:flex-wrap ez:gap-2">
        <CardBadge badge="sold_out" />
        <CardBadge badge="sale" />
        <CardBadge badge="new" />
        <CardBadge badge="best" pill />
      </div>
      <ProductPrice view={price} />
      <CardText view={{ name: products[0].name, ...price }} />
      <CardText view={null} />
    </div>
  ),
};

export const Default: StoryObj = { render: () => <DefaultExample /> };
