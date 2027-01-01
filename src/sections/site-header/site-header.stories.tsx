import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteHeader } from "../../index";

const meta: Meta<typeof SiteHeader> = {
  title: "Blocks/SiteHeader",
  component: SiteHeader,
  parameters: { layout: "padded" },
};
export default meta;

function DefaultExample() {
  return <SiteHeader name="온기상점" cartCount={2} signedIn />;
}

function GuestExample() {
  return <SiteHeader name="온기상점 마포 본점 리빙 스튜디오 앤 쇼룸" />;
}

const categories = [
  { id: "c1", name: "과일청", children: [{ id: "c11", name: "자몽청" }, { id: "c12", name: "유자청" }, { id: "c13", name: "레몬청" }] },
  { id: "c2", name: "잼", children: [{ id: "c21", name: "딸기잼" }, { id: "c22", name: "무화과잼" }] },
  { id: "c3", name: "선물 세트" },
];

function CategoriesExample() {
  return <SiteHeader name="온기상점" variant="editorial" cartCount={2} categories={categories} notices links={{ instagram: "https://www.instagram.com/" }} />;
}

export const Categories: StoryObj = { name: "쇼핑몰 · 두 단계 카테고리", render: () => <CategoriesExample /> };

export const Default: StoryObj = { render: () => <DefaultExample /> };

export const Guest: StoryObj = { render: () => <GuestExample /> };

function StayExample() {
  return <SiteHeader name="로렘 입숨" main="stay" variant="catalog" sections={["hero", "booking_strip", "room_list", "amenities", "house_rules", "location"]} />;
}

export const Stay: StoryObj = { name: "숙박 · 홈에 있는 구획만 메뉴", render: () => <StayExample /> };

export const Product: StoryObj = {
  name: "쇼핑몰 · 상품 상세",
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/products/p1" } } },
  render: () => <SiteHeader name="온기상점" variant="aurora" cartCount={2} categories={categories} notices />,
};
