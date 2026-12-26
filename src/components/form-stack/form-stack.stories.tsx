import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../button";
import { Field, Input } from "../field";
import { FormStack } from "./form-stack";

const meta = {
  title: "Components/FormStack",
  component: FormStack,
  args: {
    children: (
      <>
        <Field label="이름">
          <Input />
        </Field>
        <Field label="이메일">
          <Input type="email" />
        </Field>
        <Button>저장</Button>
      </>
    ),
  },
} satisfies Meta<typeof FormStack>;
export default meta;

export const Playground: StoryObj<typeof meta> = {};
