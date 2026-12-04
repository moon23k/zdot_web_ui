import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { OptionPicker } from "./option-picker";

const items = [
  { value: "s", label: "S" },
  { value: "m", label: "M" },
  { value: "l", label: "L", extra: "+3,000원" },
  { value: "xl", label: "XL", disabled: true },
];

const meta = {
  title: "Blocks/OptionPicker",
  component: OptionPicker,
  args: { name: "size", items, defaultValue: "m" },
} satisfies Meta<typeof OptionPicker>;
export default meta;

function Controlled() {
  const [value, setValue] = useState("s");
  return <OptionPicker name="size-live" items={items} value={value} onChange={setValue} />;
}

export const AllVariants: StoryObj<typeof meta> = {
  render: () => <Controlled />,
};

export const Playground: StoryObj<typeof meta> = {};
