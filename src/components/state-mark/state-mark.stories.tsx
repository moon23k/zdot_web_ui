import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Row, Section } from "../../__stories__/helpers";
import { StateMark } from "./state-mark";

const meta = {
  title: "Components/StateMark",
  component: StateMark,
  args: { children: "답변 완료" },
} satisfies Meta<typeof StateMark>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <>
      <Section title="surface">
        <Row>
          <StateMark>답변 완료</StateMark>
          <StateMark tone="muted">문의 종료</StateMark>
        </Row>
      </Section>
      <Section title="dot">
        <Row>
          <StateMark variant="dot">배송 중</StateMark>
          <StateMark variant="dot" tone="muted">구매 확정</StateMark>
        </Row>
      </Section>
    </>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
