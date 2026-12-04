import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { OrderDoneItems } from "../../index";

const meta: Meta<typeof OrderDoneItems> = {
  title: "Blocks/OrderDoneItems",
  component: OrderDoneItems,
  parameters: { layout: "padded" },
};
export default meta;

function SeveralExample() {
  return (
    <OrderDoneItems
      total={68000}
      items={[
        { product_name: "린넨 셔츠", image_url: "/sample/p1.jpg", quantity: 1 },
        { product_name: "코튼 팬츠", image_url: "/sample/p2.jpg", quantity: 1 },
      ]}
    />
  );
}

function SingleExample() {
  return <OrderDoneItems total={18000} items={[{ product_name: "딸기잼", image_url: null, quantity: 2 }]} />;
}

export const Several: StoryObj = { render: () => <SeveralExample /> };

export const Single: StoryObj = { render: () => <SingleExample /> };
