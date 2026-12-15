import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Column, Section } from "../../__stories__/helpers";
import { Skeleton, SkeletonDetail, SkeletonList } from "./skeleton";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  args: { shape: "text", lines: 3 },
} satisfies Meta<typeof Skeleton>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <>
      <Section title="shape">
        <Column>
          <Skeleton shape="text" lines={3} />
          <Skeleton shape="text" text="heading" span="long" />
          <Skeleton shape="media" />
          <Skeleton shape="circle" />
          <Skeleton shape="badge" />
          <Skeleton />
        </Column>
      </Section>
      <Section title="SkeletonList">
        <SkeletonList />
      </Section>
      <Section title="SkeletonList · media">
        <SkeletonList media rows={3} />
      </Section>
      <Section title="SkeletonDetail">
        <SkeletonDetail />
      </Section>
    </>
  ),
};

export const Playground: StoryObj<typeof meta> = {};
