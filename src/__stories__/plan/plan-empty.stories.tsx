import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";
import { AccountShell } from "../../blocks/account-shell/account-shell";
import { AddressBook } from "../../blocks/address-book";
import { InquiryList } from "../../blocks/inquiry";
import { OrderList } from "../../blocks/order-list";
import { EmptyState } from "../../components/empty-state";

const meta: Meta = { title: "Plan/Empty", parameters: { layout: "fullscreen" } };
export default meta;

const done = async () => ({ ok: true as const });

function Shell({ current, children }: { current: string; children: ReactNode }) {
  return (
    <AccountShell current={current} main="shop" name="김온기" summary={[{ label: "적립금", value: "0원" }, { label: "쿠폰", value: "0" }]}>
      <div>{children}</div>
    </AccountShell>
  );
}

const story = (node: ReactNode): StoryObj => ({ render: () => <>{node}</> });

export const DoneOrders = story(
  <Shell current="/orders">
    <OrderList orders={[]} />
  </Shell>,
);

export const DoneLikes = story(
  <Shell current="/me/likes">
    <EmptyState title="찜한 상품 없음" action={{ label: "전체 상품", href: "/products", variant: "primary" }} />
  </Shell>,
);

export const DoneCoupons = story(
  <Shell current="/me/coupons">
    <EmptyState title="받은 쿠폰 없음" />
  </Shell>,
);

export const DoneInquiries = story(
  <Shell current="/inquiries">
    <InquiryList inquiries={[]} action={{ label: "문의하기", href: "/inquiries/new" }} />
  </Shell>,
);

export const DoneAddresses = story(
  <Shell current="/me/addresses">
    <AddressBook addresses={[]} removeAction={done} addAction={done} mock />
  </Shell>,
);

export const DoneNotFound = story(
  <EmptyState size="page" title="찾는 페이지가 없어요" action={{ label: "처음으로", href: "/", variant: "primary" }} />,
);

export const DonePaused = story(
  <EmptyState size="page" title="판매 일시 중지" action={{ label: "비회원 주문 조회", href: "/orders/lookup", variant: "primary" }} />,
);

export const DonePayLink = story(<EmptyState size="page" title="결제 링크를 찾을 수 없어요" />);
