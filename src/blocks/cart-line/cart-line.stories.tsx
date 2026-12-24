import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { blockedLine, cartLines } from "../../__stories__/fixtures/commerce";
import { CartLine } from "../../index";

const meta: Meta<typeof CartLine> = {
  title: "Blocks/CartLine",
  component: CartLine,
  parameters: { layout: "padded" },
};
export default meta;

const noop = () => {};

function DefaultExample() {
  return (
    <ul className="ez:m-0 ez:list-none ez:p-0">
      <CartLine line={cartLines[0]} onQuantity={noop} onRemove={noop} />
      <CartLine line={{ ...cartLines[0], variant_id: "over", quantity: 5, stock_left: 5 }} onQuantity={noop} onRemove={noop} error="린넨 셔츠 재고가 부족해요" />
      <CartLine line={blockedLine} onQuantity={noop} onRemove={noop} />
    </ul>
  );
}

export const Default: StoryObj = { render: () => <DefaultExample /> };
