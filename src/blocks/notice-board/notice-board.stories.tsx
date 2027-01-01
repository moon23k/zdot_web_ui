import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NoticeDetail, NoticeList } from "../../index";

const notices = [
  { title: "설 연휴 배송 안내", href: "/notices/n5", date: "2027-01-20", pinned: true },
  { title: "교환 · 반품 주소 변경", href: "/notices/n2", date: "2026-12-15", pinned: true },
  { title: "신상품 유자청 출시", href: "/notices/n4", date: "2027-01-12" },
  { title: "택배사 변경 안내", href: "/notices/n3", date: "2026-12-28" },
  { title: "과일청 선물 세트 예약 시작", href: "/notices/n1", date: "2026-12-10" },
];

const meta = {
  title: "Blocks/NoticeBoard",
  component: NoticeList,
  parameters: { layout: "padded" },
  args: { notices },
} satisfies Meta<typeof NoticeList>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Center: Story = {};

export const Wide: Story = { args: { layout: "wide" } };

export const Start: Story = { args: { layout: "start" } };

export const Aside: Story = { args: { layout: "aside" } };

export const Ledger: Story = { args: { layout: "ledger" } };

export const Split: Story = { args: { layout: "split" } };

export const NoPinned: Story = { args: { layout: "split", notices: notices.slice(2) } };

const article = {
  title: notices[2].title,
  date: notices[2].date,
  body: "유자청 500ml와 1L 판매를 1월 12일에 시작합니다\n\n겨울에 수확한 유자를 껍질째 얇게 썰어 설탕에 재웠습니다\n\n주문 상품은 1월 14일부터 주문 순서대로 발송합니다",
  prev: notices[3],
  next: notices[0],
};

export const Detail: Story = { render: () => <NoticeDetail {...article} /> };

export const DetailWide: Story = { render: () => <NoticeDetail {...article} layout="wide" /> };

export const DetailStart: Story = { render: () => <NoticeDetail {...article} next={null} layout="start" /> };
