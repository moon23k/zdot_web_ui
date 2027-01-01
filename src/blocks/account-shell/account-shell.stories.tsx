import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { orders } from "../../__stories__/fixtures/commerce";
import { AccountShell, Button, Field, FormStack, Input, LogoutButton, OrderList } from "../../index";

const meta: Meta<typeof AccountShell> = {
  title: "Blocks/AccountShell",
  component: AccountShell,
  parameters: { layout: "padded" },
};
export default meta;

function DefaultExample() {
  return (
    <AccountShell
      current="/orders"
      name="김온기"
      summary={[
        { label: "적립금", value: "3,200원" },
        { label: "쿠폰", value: "2" },
      ]}
      counts={{ "/me/likes": 4, "/me/coupons": 2 }}
    >
      <h1>주문 내역</h1>
      <OrderList orders={orders} />
    </AccountShell>
  );
}

function PlainExample() {
  return (
    <AccountShell current="/inquiries">
      <h1>문의</h1>
    </AccountShell>
  );
}

function ProfileExample() {
  return (
    <AccountShell current="/me" main="shop" name="김온기" summary={[{ label: "적립금", value: "3,200원" }]}>
      <div className="ez:grid ez:gap-8">
        <FormStack>
          <Field label="이름">
            <Input name="name" defaultValue="김온기" />
          </Field>
          <Field label="휴대폰 번호">
            <Input name="phone" defaultValue="010-1234-5678" />
          </Field>
          <Button type="submit">저장</Button>
        </FormStack>
        <LogoutButton action={async () => ({ redirect: "/" })} />
      </div>
    </AccountShell>
  );
}

export const Default: StoryObj = { render: () => <DefaultExample /> };

export const Plain: StoryObj = { render: () => <PlainExample /> };

export const Profile: StoryObj = { render: () => <ProfileExample /> };
