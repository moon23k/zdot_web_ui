import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ReviewForm, ReviewWriteList } from "../../index";

const meta: Meta<typeof ReviewForm> = {
  title: "Blocks/ReviewForm",
  component: ReviewForm,
  parameters: { layout: "padded" },
};
export default meta;

function DefaultExample() {
  return <ReviewForm orderItemId="i1" productName="린넨 셔츠" option="M" imageSrc={null} action={async () => ({ ok: true })} />;
}

function StackExample() {
  return <ReviewForm layout="stack" orderItemId="i1" productName="린넨 셔츠" option="M" imageSrc={null} action={async () => ({ ok: true })} word="리뷰" />;
}

const waiting = [
  { order_item_id: "i1", product_name: "린넨 셔츠", option_label: "M", image_url: null, write_until: "2027-03-29T00:00:00Z" },
  { order_item_id: "i2", product_name: "머그컵", option_label: null, image_url: null, write_until: "2027-03-30T00:00:00Z" },
];

function ListExample() {
  return <ReviewWriteList items={waiting} action={async () => ({ ok: true })} word="리뷰" />;
}

export const Default: StoryObj = { render: () => <DefaultExample /> };

export const Stack: StoryObj = { render: () => <StackExample /> };

export const List: StoryObj = { render: () => <ListExample /> };
