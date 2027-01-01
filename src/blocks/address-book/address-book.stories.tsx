import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { addresses } from "../../__stories__/fixtures/commerce";
import { AddressBook } from "../../index";

const meta: Meta<typeof AddressBook> = {
  title: "Blocks/AddressBook",
  component: AddressBook,
  parameters: { layout: "padded" },
};
export default meta;

async function remove() {
  "use server";
}

function DefaultExample() {
  return (
    <AddressBook
      addresses={addresses}
      removeAction={remove}
      defaultAction={remove}
      addAction={async () => ({ ok: true })}
      mock
    />
  );
}

function EmptyExample() {
  return <AddressBook addresses={[]} removeAction={remove} addAction={async () => ({ ok: true })} mock />;
}

export const Default: StoryObj = { render: () => <DefaultExample /> };

export const Empty: StoryObj = { render: () => <EmptyExample /> };
