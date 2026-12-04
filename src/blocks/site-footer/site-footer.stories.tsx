import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { business } from "../../__stories__/fixtures/commerce";
import { SiteFooter } from "../../index";

const meta: Meta<typeof SiteFooter> = {
  title: "Blocks/SiteFooter",
  component: SiteFooter,
  parameters: { layout: "padded" },
};
export default meta;

function DefaultExample() {
  return (
    <SiteFooter
      storeName="온기상점"
      business={business}
      hosting="자사닷"
      policies={[
        { key: "terms", title: "이용약관" },
        { key: "privacy", title: "개인정보처리방침" },
      ]}
    />
  );
}

function NoBusinessExample() {
  return (
    <SiteFooter
      storeName="온기상점"
      business={null}
      hosting="자사닷"
      policies={[
        { key: "terms", title: "이용약관" },
        { key: "privacy", title: "개인정보처리방침" },
      ]}
    />
  );
}

export const Default: StoryObj = { render: () => <DefaultExample /> };

export const NoBusiness: StoryObj = { render: () => <NoBusinessExample /> };

function StayExample() {
  return (
    <SiteFooter
      storeName="로렘 입숨"
      business={business}
      hosting="자사닷"
      hours="매일 10:00 – 20:00"
      main="stay"
      skin="showroom"
      sections={["hero", "room_list", "house_rules", "location", "reviews"]}
      policies={[
        { key: "returns", title: "취소 · 환불 규정" },
        { key: "terms", title: "이용약관" },
        { key: "privacy", title: "개인정보처리방침" },
      ]}
    />
  );
}

export const Stay: StoryObj = { name: "숙박 · 쇼룸", render: () => <StayExample /> };

function NoRegistrationExample() {
  return (
    <SiteFooter
      storeName="온기상점"
      business={{ ...business, registration_no: "" }}
      hosting="자사닷"
      policies={[
        { key: "terms", title: "이용약관" },
        { key: "privacy", title: "개인정보처리방침" },
      ]}
    />
  );
}

export const NoRegistration: StoryObj = { name: "사업자등록번호 없음", render: () => <NoRegistrationExample /> };
