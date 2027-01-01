import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FooterFrame, MenuLinks } from "../../index";

const meta: Meta<typeof FooterFrame> = {
  title: "Blocks/FooterFrame",
  component: FooterFrame,
  parameters: { layout: "fullscreen" },
};
export default meta;

const items = [
  { label: "예약 조회", href: "/orders" },
  { label: "이용 안내", href: "/#rules" },
];

function DefaultExample({ instagram }: { instagram?: string }) {
  return (
    <FooterFrame name="로마 스테이" legal="주식회사 로마 · 대표 김대표" instagram={instagram} lead={<span className="ez:text-site-rank">02-123-4567</span>}>
      <nav aria-label="예약 안내" className="ez:flex ez:flex-col">
        <MenuLinks items={items} className="ez:text-site-note ez:leading-loose ez:text-muted ez:no-underline ez:hover:text-fg" />
      </nav>
    </FooterFrame>
  );
}

export const Default: StoryObj = { render: () => <DefaultExample /> };

export const WithInstagram: StoryObj = { render: () => <DefaultExample instagram="https://instagram.com" /> };
