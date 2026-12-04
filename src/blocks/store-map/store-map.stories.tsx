import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { storyPhotos } from "../../__stories__/fixtures/brand";
import { StoreMap, StorePin } from "./index";

const meta: Meta<typeof StoreMap> = {
  title: "Blocks/StoreMap",
  component: StoreMap,
  parameters: { layout: "padded" },
};
export default meta;

const address = "서울 마포구 와우산로 21";

export const Coords: StoryObj = {
  name: "좌표 · 로고",
  render: () => <StoreMap address={address} lat={37.5509} lng={126.9227} name="로마 베이커리" logo={storyPhotos.logo} className="ez:rounded-md" />,
};

export const AddressOnly: StoryObj = {
  name: "주소만 · 로고 없음",
  render: () => <StoreMap address={address} className="ez:rounded-md" />,
};

export const Blank: StoryObj = {
  name: "주소 없음",
  render: () => <StoreMap />,
};

export const Pin: StoryObj = {
  name: "핀",
  render: () => <StorePin logo={storyPhotos.logo} />,
};
