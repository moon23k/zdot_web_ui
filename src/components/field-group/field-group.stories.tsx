import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Checkbox } from "../checkbox";
import { FieldGroup } from "./field-group";

const meta = {
  title: "Components/FieldGroup",
  component: FieldGroup,
  args: {
    label: "받을 소식",
    children: (
      <>
        <Checkbox label="재입고" />
        <Checkbox label="할인" />
      </>
    ),
  },
} satisfies Meta<typeof FieldGroup>;
export default meta;

export const Playground: StoryObj<typeof meta> = {};
