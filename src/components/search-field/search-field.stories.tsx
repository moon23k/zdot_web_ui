import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Icon } from "../icon";
import { IconButton } from "../icon-button";
import { SearchField } from "./search-field";

const meta = {
  title: "Components/SearchField",
  component: SearchField,
  args: { action: "/products", label: "상품 검색" },
} satisfies Meta<typeof SearchField>;
export default meta;

export const Playground: StoryObj<typeof meta> = {};

export const Filled: StoryObj<typeof meta> = { args: { defaultValue: "린넨" } };

export const Line: StoryObj<typeof meta> = {
  args: {
    variant: "line",
    defaultValue: "린넨",
    end: (
      <IconButton aria-label="닫기" tone="fg">
        <Icon name="x" />
      </IconButton>
    ),
  },
};
