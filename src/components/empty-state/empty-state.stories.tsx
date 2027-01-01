import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Section } from "../../__stories__/helpers";
import { EmptyState } from "./empty-state";

const meta = {
  title: "Components/EmptyState",
  component: EmptyState,
  args: { title: "주문 없음", action: { label: "상품 보기", href: "/products" } },
} satisfies Meta<typeof EmptyState>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <>
      <Section title="body · action(primary)">
        <EmptyState title="주문 내역 없음" action={{ label: "쇼핑하기", href: "/products", variant: "primary" }} />
      </Section>
      <Section title="body · action(outline, onPress)">
        <EmptyState title="페이지를 불러오지 못했어요" action={{ label: "다시 시도", onPress: () => {} }} />
      </Section>
      <Section title="body · start">
        <EmptyState title="작성할 리뷰 없음" align="start" />
      </Section>
      <Section title="page · action(primary)">
        <EmptyState size="page" title="찾는 페이지가 없어요" action={{ label: "처음으로", href: "/", variant: "primary" }} />
      </Section>
    </>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
