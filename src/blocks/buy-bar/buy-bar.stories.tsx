import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../../components/button";
import { Column, Section } from "../../__stories__/helpers";
import { BuyBar, BuyBarAmount } from "./buy-bar";

const meta = {
  title: "Blocks/BuyBar",
  component: BuyBar,
  args: { amount: 52000, children: <Button block>주문하기</Button> },
} satisfies Meta<typeof BuyBar>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <Column>
      <Section title="amount">
        <BuyBarAmount amount={120000} unit="1박" />
      </Section>
      <Section title="two buttons">
        <BuyBar>
          <Button variant="outline" className="ez:flex-1">
            장바구니
          </Button>
          <Button className="ez:flex-1">바로 구매</Button>
        </BuyBar>
      </Section>
    </Column>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
