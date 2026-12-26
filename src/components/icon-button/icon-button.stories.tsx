import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Row, Section } from "../../__stories__/helpers";
import { Icon } from "../icon";
import { IconButton, IconButtonLink } from "./icon-button";

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  args: { "aria-label": "검색", children: <Icon name="search" size="lg" /> },
} satisfies Meta<typeof IconButton>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <>
      <Section title="muted">
        <Row>
          <IconButton aria-label="이전 주">
            <Icon name="back" size="sm" />
          </IconButton>
          <IconButton aria-label="다음 주" disabled>
            <Icon name="next" size="sm" />
          </IconButton>
          <IconButtonLink href="/search" aria-label="검색">
            <Icon name="search" size="lg" />
          </IconButtonLink>
        </Row>
      </Section>
      <Section title="fg">
        <Row>
          <IconButton tone="fg" aria-label="검색 열기">
            <Icon name="search" size="lg" />
          </IconButton>
          <IconButtonLink tone="fg" href="/orders" aria-label="예약 내역">
            <Icon name="calendar" size="lg" />
          </IconButtonLink>
        </Row>
      </Section>
    </>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
