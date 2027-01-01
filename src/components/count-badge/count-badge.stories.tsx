import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CountBadge, Icon, IconButtonLink } from "../../core";

const meta: Meta<typeof CountBadge> = {
  title: "Components/CountBadge",
  component: CountBadge,
  args: { count: 2 },
  render: ({ count }) => (
    <IconButtonLink tone="fg" href="/cart" aria-label={count ? `장바구니 ${count}` : "장바구니"} className="ez:w-auto ez:min-w-11">
      <Icon name="bag" />
      <CountBadge count={count} />
    </IconButtonLink>
  ),
};
export default meta;

export const Playground: StoryObj<typeof CountBadge> = {};

export const TwoDigits: StoryObj<typeof CountBadge> = { args: { count: 12 } };

export const Over: StoryObj<typeof CountBadge> = { args: { count: 120 } };

export const Empty: StoryObj<typeof CountBadge> = { args: { count: 0 } };
