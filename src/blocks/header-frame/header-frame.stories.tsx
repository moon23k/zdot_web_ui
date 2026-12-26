import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HeaderFrame, MenuLinks } from "../../index";

const meta: Meta<typeof HeaderFrame> = {
  title: "Blocks/HeaderFrame",
  component: HeaderFrame,
  parameters: { layout: "fullscreen" },
};
export default meta;

const items = [
  { label: "객실", href: "/rooms" },
  { label: "갤러리", href: "/#gallery" },
  { label: "오시는 길", href: "/#location" },
];

const links = <MenuLinks items={items} className="ez:text-site-lead ez:text-muted ez:no-underline ez:hover:text-fg" currentClassName="ez:text-fg" />;

function DefaultExample() {
  return <HeaderFrame name="로마 스테이" nav={links} />;
}

function LinedExample() {
  return <HeaderFrame name="로마 스테이" nav={links} ground="surface" height="md" line />;
}

export const Default: StoryObj = { render: () => <DefaultExample /> };
export const Lined: StoryObj = { render: () => <LinedExample /> };
