import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Button } from "../button/button";
import { Field, TextArea } from "../field/field";
import { FormStack } from "../form-stack";
import { Modal } from "./modal";

const meta = {
  title: "Components/Modal",
  component: Modal,
  args: { open: true, title: "이의 신청", onOpenChange: () => {} },
} satisfies Meta<typeof Modal>;
export default meta;

function Example() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        이의 신청
      </Button>
      <Modal open={open} onOpenChange={setOpen} title="이의 신청">
        <FormStack>
          <Field label="이의 신청 사유" labelHidden>
            <TextArea name="note" />
          </Field>
          <Button type="submit" block>
            이의 신청
          </Button>
        </FormStack>
      </Modal>
    </>
  );
}

export const Default: StoryObj<typeof meta> = { render: () => <Example /> };
