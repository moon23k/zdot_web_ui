import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { order } from "../../__stories__/fixtures/commerce";
import { ClaimForm } from "../../index";

const meta: Meta<typeof ClaimForm> = {
  title: "Blocks/ClaimForm",
  component: ClaimForm,
  parameters: { layout: "padded" },
};
export default meta;

const preview = async () => ({
  item_amount: 38000,
  delivery_fee: 0,
  withheld_back: 0,
  return_fee: 3000,
  coupon_clawback: 0,
  shipping_charge: 3000,
  cash: 32000,
  points: 2000,
  point_clawback: 0,
  point_shortfall: 0,
  exchange_fee: 0,
});

const exchangePreview = async () => ({
  item_amount: 0,
  delivery_fee: 0,
  withheld_back: 0,
  return_fee: 0,
  coupon_clawback: 0,
  shipping_charge: 0,
  cash: 0,
  points: 0,
  point_clawback: 0,
  point_shortfall: 0,
  exchange_fee: 6000,
});

function ReturnExample() {
  return <ClaimForm kind="return" items={order.items} imageSrc={{}} preview={preview} action={async () => ({ ok: true, message: "반품을 요청했어요" })} />;
}

export const Return: StoryObj = { render: () => <ReturnExample /> };

function ExchangeExample() {
  return <ClaimForm kind="exchange" items={order.items} imageSrc={{}} preview={exchangePreview} action={async () => ({ ok: true, message: "교환을 요청했어요" })} />;
}

export const Exchange: StoryObj = { render: () => <ExchangeExample /> };
